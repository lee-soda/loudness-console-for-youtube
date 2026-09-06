import { getProfile } from "./presets";
import { getTheme } from "./themes";
import type { ContinuousMode, Language, LinearViewport, PlaybackState, QCEvent, SessionState, ThemeId, UiMode } from "./types";
import { canonicalYouTubeUrl, isYouTubeUrl, parseYouTubeVideoId } from "./youtube";
import { clampNumber, sanitizeCaptureOptions, sanitizeContinuousMode, sanitizeLanguage, sanitizeLinearViewport, sanitizePlayback, sanitizePresetId, sanitizeRadarSeconds, sanitizeSessionId, sanitizeUiMode } from "./validation";

const OFFSCREEN_URL = "dist/offscreen.html";
const STUDIO_URL = "dist/studio.html";
const MEASUREMENT_PORT = "measurement-owner";
const SESSION_KEY = "v4ActiveSession";
const LEGACY_SESSION_KEY = "v3ActiveSession";
let activeSession: SessionState | null = null;
let lastFrame: any = null;
let lastFrameSequence = -1;
let initialized = false;
let previousPlayback: PlaybackState | null = null;
let measurementOwnerPort: chrome.runtime.Port | null = null;

async function sendOffscreen(message: Record<string, unknown>): Promise<any> {
  return chrome.runtime.sendMessage({ target: "offscreen", ...message });
}

type SenderRole = "offscreen" | "studio" | "youtube" | "unknown";

function senderRole(sender: chrome.runtime.MessageSender): SenderRole {
  if (sender.id !== chrome.runtime.id) return "unknown";
  if (sender.url === chrome.runtime.getURL(OFFSCREEN_URL)) return "offscreen";
  if (sender.url === chrome.runtime.getURL(STUDIO_URL)) return "studio";
  if (sender.tab?.id && (sender.frameId ?? 0) === 0 && isYouTubeUrl(sender.url ?? sender.tab.url)) return "youtube";
  return "unknown";
}

function requireRole(sender: chrome.runtime.MessageSender, role: SenderRole): void {
  if (senderRole(sender) !== role) throw new Error("Unauthorized extension message.");
}

function requireActiveContent(sender: chrome.runtime.MessageSender): number {
  requireRole(sender, "youtube");
  const tabId = sender.tab?.id;
  if (!tabId || !activeSession || tabId !== activeSession.targetTabId) throw new Error("This tab does not own the active measurement.");
  return tabId;
}

async function stopOffscreenSafely(): Promise<void> {
  if (!await chrome.offscreen.hasDocument?.()) return;
  const response = await sendOffscreen({ type: "offscreen:stop" }).catch(() => null);
  if (response?.ok) return;
  await chrome.offscreen.closeDocument().catch(() => undefined);
  if (await chrome.offscreen.hasDocument?.()) throw new Error(response?.error ?? "The offscreen audio engine could not be stopped.");
}

async function ensureOffscreen(): Promise<void> {
  if (await chrome.offscreen.hasDocument?.()) return;
  try {
    await chrome.offscreen.createDocument({ url: OFFSCREEN_URL, reasons: [chrome.offscreen.Reason.USER_MEDIA], justification: "Measure captured YouTube audio locally while keeping it audible." });
  } catch (error) {
    if (!String(error).includes("single offscreen")) throw error;
  }
}

async function initialize(): Promise<void> {
  if (initialized) return;
  const stored = await chrome.storage.session.get([SESSION_KEY, LEGACY_SESSION_KEY]);
  activeSession = stored[SESSION_KEY] ?? stored[LEGACY_SESSION_KEY] ?? null;
  if (activeSession) {
    activeSession.captureEpoch ??= activeSession.id;
    activeSession.monitorGain = Number.isFinite(activeSession.monitorGain) ? activeSession.monitorGain : 1;
    const legacyStatus = activeSession.captureStatus as string;
    if (legacyStatus === "running" || legacyStatus === "starting") activeSession.captureStatus = "recovering";
  }
  initialized = true;
  if (activeSession && await chrome.offscreen.hasDocument?.()) {
    const state = await sendOffscreen({ type: "offscreen:get-state" }).catch(() => null);
    if (state?.session?.captureEpoch === activeSession.captureEpoch && state.audioState !== "closed") {
      const recovered = state.session as SessionState; recovered.captureStatus = "capturing"; activeSession = recovered;
      lastFrame = state.frame; lastFrameSequence = state.frame?.sequence ?? -1; await persist(); return;
    }
  }
  if (activeSession) {
    const orphan = activeSession; activeSession = null; await persist(); await restoreFor(orphan);
  }
}

function maximizeVolume(): unknown {
  const key = "__loudnessConsoleVolumeGuard"; const scope = window as any;
  if (scope[key]) window.clearInterval(scope[key]);
  const video = document.querySelector("video"); const player = document.querySelector("#movie_player") as any;
  const previous = { videoVolume: video?.volume ?? null, videoMuted: video?.muted ?? null, playerVolume: null as number | null, playerMuted: null as boolean | null };
  try {
    previous.playerVolume = typeof player?.getVolume === "function" ? player.getVolume() : null;
    previous.playerMuted = typeof player?.isMuted === "function" ? player.isMuted() : null;
    player?.unMute?.(); player?.setVolume?.(100);
  } catch { /* Media element fallback below. */ }
  if (video) { video.muted = false; video.volume = 1; }
  scope[key] = window.setInterval(() => {
    const currentVideo = document.querySelector("video"); const currentPlayer = document.querySelector("#movie_player") as any;
    try { if (currentPlayer?.isMuted?.()) currentPlayer.unMute(); if (currentPlayer?.getVolume?.() !== 100) currentPlayer.setVolume(100); } catch { /* Keep media element at reference level. */ }
    if (currentVideo) { currentVideo.muted = false; currentVideo.volume = 1; }
  }, 750);
  return previous;
}

function restoreVolume(previous: any): void {
  const key = "__loudnessConsoleVolumeGuard"; const scope = window as any;
  if (scope[key]) { window.clearInterval(scope[key]); delete scope[key]; }
  const video = document.querySelector("video"); const player = document.querySelector("#movie_player") as any;
  try {
    if (previous?.playerVolume !== null) player?.setVolume?.(previous.playerVolume);
    if (previous?.playerMuted === true) player?.mute?.(); else if (previous?.playerMuted === false) player?.unMute?.();
  } catch { /* Media element fallback below. */ }
  if (video) { if (previous?.videoVolume !== null) video.volume = previous.videoVolume; if (previous?.videoMuted !== null) video.muted = previous.videoMuted; }
}

function monitorGainFrom(previous: any): number {
  if (previous?.playerMuted === true || previous?.videoMuted === true) return 0;
  if (Number.isFinite(previous?.playerVolume)) return Math.max(0, Math.min(1, previous.playerVolume / 100));
  if (Number.isFinite(previous?.videoVolume)) return Math.max(0, Math.min(1, previous.videoVolume));
  return 1;
}

async function executeMain<T>(tabId: number, func: (...args: any[]) => T, args: unknown[] = []): Promise<T | null> {
  const [result] = await chrome.scripting.executeScript({ target: { tabId }, world: "MAIN", func, args });
  return (result?.result as T) ?? null;
}

async function restoreFor(session: SessionState | null): Promise<void> {
  if (!session?.volumeReference?.shouldRestore) return;
  await executeMain(session.targetTabId, restoreVolume, [session.volumeReference.previous]).catch(() => null);
}

async function persist(): Promise<void> {
  if (activeSession) await chrome.storage.session.set({ [SESSION_KEY]: activeSession });
  else await chrome.storage.session.remove([SESSION_KEY, LEGACY_SESSION_KEY]);
}

async function stopCapture(): Promise<{ ok: true }> {
  await initialize(); const stopped = activeSession;
  if (activeSession) { activeSession.captureStatus = "stopping"; await persist(); }
  try { await stopOffscreenSafely(); }
  catch (error) {
    if (activeSession) { activeSession.captureStatus = "error"; await persist(); }
    if (stopped?.targetTabId) await chrome.tabs.sendMessage(stopped.targetTabId, { type: "overlay:error", error: "오디오 캡처를 완전히 종료하지 못했습니다. 확장 프로그램을 다시 로드해 주세요." }).catch(() => undefined);
    throw error;
  } finally { await restoreFor(stopped); }
  activeSession = null; lastFrame = null; lastFrameSequence = -1; previousPlayback = null; measurementOwnerPort = null; await persist();
  if (stopped?.targetTabId) chrome.tabs.sendMessage(stopped.targetTabId, { type: "capture:stopped" }).catch(() => undefined);
  return { ok: true };
}

async function settings(): Promise<{ presetId: string; inputGainDb: number; language: Language; themeId: ThemeId; continuousMode: ContinuousMode; linearViewport: LinearViewport; radarSeconds: number; uiMode: UiMode }> {
  const stored = await chrome.storage.local.get(["v4PresetId", "v4InputGainDb", "v4Language", "v4ThemeId", "v4ContinuousMode", "v4LinearViewport", "v4RadarSeconds", "v4UiMode", "v3PresetId", "v3InputGainDb", "v3Language", "presetId", "inputGainDb"]);
  const language = sanitizeLanguage(stored.v4Language, stored.v3Language === "en" ? "en" : "ko");
  const themeId = getTheme(stored.v4ThemeId).id;
  return {
    presetId: sanitizePresetId(stored.v4PresetId ?? stored.v3PresetId ?? stored.presetId),
    inputGainDb: clampNumber(stored.v4InputGainDb ?? stored.v3InputGainDb ?? stored.inputGainDb, -24, 24, 0), language, themeId,
    continuousMode: sanitizeContinuousMode(stored.v4ContinuousMode),
    linearViewport: sanitizeLinearViewport(stored.v4LinearViewport, { timeSpan: 60, timeEnd: null, minLu: -42, maxLu: 0, follow: true }),
    radarSeconds: sanitizeRadarSeconds(stored.v4RadarSeconds),
    uiMode: sanitizeUiMode(stored.v4UiMode)
  };
}

async function openOverlay(tabId: number): Promise<void> {
  const deliver = async (attempts: number): Promise<boolean> => {
    for (let attempt = 0; attempt < attempts; attempt += 1) {
      if (attempt) await new Promise((resolve) => setTimeout(resolve, Math.min(400, 50 * 2 ** attempt)));
      try { await chrome.tabs.sendMessage(tabId, { type: "overlay:open", session: activeSession }); return true; }
      catch { /* The content listener may still be starting. */ }
    }
    return false;
  };
  if (await deliver(2)) return;
  try { await chrome.scripting.executeScript({ target: { tabId }, files: ["dist/content.js"] }); }
  catch { throw new Error("YouTube 탭에 측정 콘솔을 불러오지 못했습니다. 페이지를 새로고침한 뒤 다시 눌러 주세요."); }
  if (!await deliver(6)) {
    throw new Error("YouTube 탭의 측정 콘솔과 연결하지 못했습니다. 페이지를 새로고침한 뒤 다시 눌러 주세요.");
  }
}

async function forwardToActiveTab(message: unknown): Promise<void> {
  if (activeSession?.targetTabId) await chrome.tabs.sendMessage(activeSession.targetTabId, message).catch(() => undefined);
}

async function streamIdFor(tabId: number): Promise<string> {
  return new Promise((resolve, reject) => {
    chrome.tabCapture.getMediaStreamId({ targetTabId: tabId }, (id) => {
      const error = chrome.runtime.lastError;
      if (error || !id) reject(new Error(error?.message ?? "탭 캡처 스트림 ID를 만들지 못했습니다.")); else resolve(id);
    });
  });
}

async function startForTab(tab: chrome.tabs.Tab, initialPlayback?: PlaybackState | null, deferOverlay = false): Promise<{ ok: true; session: SessionState }> {
  await initialize();
  if (!tab.id || !isYouTubeUrl(tab.url)) throw new Error("재생 중인 YouTube 영상 탭을 열어 주세요.");
  const videoId = initialPlayback?.videoId ?? parseYouTubeVideoId(tab.url);
  if (!videoId) throw new Error("현재 탭에서 YouTube video ID를 찾지 못했습니다.");
  if (activeSession?.targetTabId === tab.id && activeSession.captureStatus === "capturing") { await openOverlay(tab.id); return { ok: true, session: activeSession }; }
  if (activeSession) await stopCapture();
  const streamId = await streamIdFor(tab.id); const userSettings = await settings(); const profile = getProfile(userSettings.presetId);
  const previous = await executeMain(tab.id, maximizeVolume).catch(() => null); const monitorGain = monitorGainFrom(previous);
  await ensureOffscreen();
  activeSession = {
    id: crypto.randomUUID(), sourceKind: "youtube-tab", targetTabId: tab.id, url: tab.url ?? "", videoId,
    title: initialPlayback?.title ?? tab.title?.replace(/\s*-\s*YouTube\s*$/, "") ?? "YouTube", presetId: profile.id,
    startedAt: Date.now(), endedAt: null, captureStatus: "preparing", captureEpoch: crypto.randomUUID(), inputGainDb: userSettings.inputGainDb,
    monitorGain, playback: initialPlayback ?? null, volumeReference: { shouldRestore: previous !== null, previous }
  };
  await persist();
  const response = await sendOffscreen({ type: "offscreen:start", streamId, session: activeSession, profile, inputGainDb: activeSession.inputGainDb, monitorGain, preferences: userSettings });
  if (!response?.ok) {
    activeSession.captureStatus = "error"; await persist(); await restoreFor(activeSession); activeSession = null; await persist();
    throw new Error(response?.error ?? "탭 오디오 캡처를 시작하지 못했습니다.");
  }
  activeSession.captureStatus = "capturing"; await persist(); if (!deferOverlay) await openOverlay(tab.id);
  return { ok: true, session: activeSession };
}

async function splitSession(playback: PlaybackState): Promise<void> {
  if (!activeSession || !playback.videoId || playback.videoId === activeSession.videoId) return;
  const profile = getProfile(activeSession.presetId); const oldId = activeSession.id;
  activeSession = { ...activeSession, id: crypto.randomUUID(), captureEpoch: crypto.randomUUID(), videoId: playback.videoId, url: playback.url, title: playback.title, startedAt: Date.now(), playback };
  lastFrame = null; lastFrameSequence = -1; previousPlayback = null;
  await sendOffscreen({ type: "offscreen:new-session", session: activeSession, profile }); await persist();
  chrome.tabs.sendMessage(activeSession.targetTabId, { type: "session:split", previousSessionId: oldId, session: activeSession }).catch(() => undefined);
}

async function resetSession(reason: "reset" | "trim" = "reset", profileId?: string, inputGainDb?: number): Promise<{ ok: true; session: SessionState | null }> {
  if (!activeSession) return { ok: true, session: null };
  const oldId = activeSession.id; const profile = getProfile(profileId ?? activeSession.presetId);
  activeSession = {
    ...activeSession, id: crypto.randomUUID(), captureEpoch: crypto.randomUUID(), presetId: profile.id,
    inputGainDb: clampNumber(inputGainDb, -24, 24, activeSession.inputGainDb),
    startedAt: Date.now(), endedAt: null, captureStatus: "capturing"
  };
  lastFrame = null; lastFrameSequence = -1; previousPlayback = activeSession.playback;
  await sendOffscreen({ type: "offscreen:new-session", session: activeSession, profile, inputGainDb: activeSession.inputGainDb }); await persist();
  chrome.tabs.sendMessage(activeSession.targetTabId, { type: "session:split", reason, previousSessionId: oldId, session: activeSession }).catch(() => undefined);
  return { ok: true, session: activeSession };
}

function makePlaybackEvent(type: QCEvent["type"], label: string, playback: PlaybackState, severity: QCEvent["severity"] = "info"): Partial<QCEvent> {
  return { type, label, severity, timestamp: Date.now(), mediaTime: playback.currentTime };
}

async function updatePlayback(playback: PlaybackState): Promise<{ ok: true }> {
  if (!activeSession) return { ok: true };
  await splitSession(playback); if (!activeSession) return { ok: true };
  const prior = previousPlayback; const nextTitle = playback.title.trim();
  const metadataChanged = Boolean(nextTitle && activeSession.title !== nextTitle) || Boolean(playback.url && activeSession.url !== playback.url);
  activeSession.playback = playback;
  if (nextTitle) activeSession.title = nextTitle;
  if (playback.url) activeSession.url = playback.url;
  await sendOffscreen({ type: "offscreen:playback", playback });
  if (metadataChanged) { await persist(); await forwardToActiveTab({ type: "session:metadata", session: activeSession }); }
  if (prior) {
    if (prior.paused !== playback.paused) await sendOffscreen({ type: "offscreen:event", event: makePlaybackEvent(playback.paused ? "pause" : "resume", playback.paused ? "Playback paused" : "Playback resumed", playback) });
    if (prior.isAd !== playback.isAd) await sendOffscreen({ type: "offscreen:event", event: makePlaybackEvent("ad", playback.isAd ? "Advertisement started" : "Advertisement ended", playback) });
    if (prior.currentTime !== null && playback.currentTime !== null && !playback.paused && Math.abs(playback.currentTime - prior.currentTime) > 3) await sendOffscreen({ type: "offscreen:event", event: makePlaybackEvent("seek", "Timeline seek", playback, "warning") });
  }
  previousPlayback = playback; return { ok: true };
}

async function openStudio(): Promise<{ ok: true; tabId?: number }> {
  const url = chrome.runtime.getURL("dist/studio.html"); const existing = await chrome.tabs.query({ url }); const tab = existing[0] ?? await chrome.tabs.create({ url });
  if (tab.id) await chrome.tabs.update(tab.id, { active: true }); return { ok: true, tabId: tab.id };
}

async function openUrl(raw: string): Promise<{ ok: true; tabId: number }> {
  const url = canonicalYouTubeUrl(raw); if (!url) throw new Error("지원되는 YouTube URL 또는 video ID를 입력해 주세요.");
  const tab = await chrome.tabs.create({ url, active: true }); if (!tab.id) throw new Error("YouTube 탭을 만들지 못했습니다.");
  const started = await startForTab(tab, null, true);
  await new Promise<void>((resolve) => {
    const timeout = setTimeout(() => { chrome.tabs.onUpdated.removeListener(listener); resolve(); }, 15000);
    const listener = (tabId: number, info: chrome.tabs.TabChangeInfo) => { if (tabId === tab.id && info.status === "complete") { clearTimeout(timeout); chrome.tabs.onUpdated.removeListener(listener); resolve(); } };
    chrome.tabs.onUpdated.addListener(listener);
  });
  const ready = await chrome.tabs.get(tab.id);
  if (activeSession?.id === started.session.id) {
    const previous = await executeMain(tab.id, maximizeVolume).catch(() => null);
    if (previous !== null) {
      activeSession.volumeReference = { shouldRestore: true, previous };
      activeSession.monitorGain = monitorGainFrom(previous);
      await sendOffscreen({ type: "offscreen:configure", options: { monitorGain: activeSession.monitorGain } });
    }
    activeSession.url = ready.url ?? activeSession.url; activeSession.title = ready.title?.replace(/\s*-\s*YouTube\s*$/, "") ?? activeSession.title;
    await persist(); await openOverlay(tab.id);
  }
  return { ok: true, tabId: tab.id };
}

async function handleAction(tab: chrome.tabs.Tab): Promise<void> {
  if (tab.id && isYouTubeUrl(tab.url) && parseYouTubeVideoId(tab.url)) await startForTab(tab); else await openStudio();
}

async function reportActionError(tab: chrome.tabs.Tab, error: unknown): Promise<void> {
  if (tab.id && isYouTubeUrl(tab.url)) {
    await openOverlay(tab.id).catch(() => undefined);
    await chrome.tabs.sendMessage(tab.id, { type: "overlay:error", error: error instanceof Error ? error.message : String(error) }).catch(() => undefined);
  }
}

chrome.action.onClicked.addListener((tab) => { void handleAction(tab).catch((error) => reportActionError(tab, error)); });

chrome.commands.onCommand.addListener((command) => { void (async () => {
  if (command !== "_execute_action") return;
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true }); if (tab) await handleAction(tab);
})().catch(async (error) => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true }).catch(() => []); if (tab) await reportActionError(tab, error);
}); });

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  const run = async (): Promise<any> => {
    await initialize(); const role = senderRole(sender); const fromOffscreen = role === "offscreen";
    if (message?.type === "source:update") {
      requireActiveContent(sender); const playback = sanitizePlayback(message.playback);
      if (!playback) throw new Error("Invalid YouTube playback state.");
      return updatePlayback(playback);
    }
    if (message?.type === "capture:stop") { requireActiveContent(sender); return stopCapture(); }
    if (message?.type === "capture:reset") { requireActiveContent(sender); return resetSession("reset"); }
    if (message?.type === "capture:start-detected") {
      requireRole(sender, "studio");
      const tabs = await chrome.tabs.query({ url: ["https://www.youtube.com/*", "https://m.youtube.com/*"] });
      const candidates = tabs.filter((tab) => tab.id && parseYouTubeVideoId(tab.url)).sort((a, b) => Number(b.audible) - Number(a.audible) || Number(b.active) - Number(a.active));
      if (!candidates[0]) throw new Error("재생 가능한 YouTube 탭을 찾지 못했습니다."); return startForTab(candidates[0]);
    }
    if (message?.type === "source:detect-youtube") {
      requireRole(sender, "studio");
      const tabs = await chrome.tabs.query({ url: ["https://www.youtube.com/*", "https://m.youtube.com/*"] });
      const candidates = tabs.filter((tab) => tab.id && parseYouTubeVideoId(tab.url)).sort((a, b) => Number(b.audible) - Number(a.audible));
      return { ok: true, source: candidates[0] ?? null, candidates };
    }
    if (message?.type === "capture:configure") {
      requireActiveContent(sender);
      const currentSettings = await settings();
      const options = sanitizeCaptureOptions(message.options, { ...currentSettings, monitorGain: activeSession?.monitorGain ?? 1, presetId: activeSession?.presetId ?? currentSettings.presetId, inputGainDb: activeSession?.inputGainDb ?? currentSettings.inputGainDb });
      const profile = getProfile(options.presetId ?? activeSession?.presetId);
      const trimChanged = Boolean(activeSession && options.inputGainDb !== undefined && options.inputGainDb !== activeSession.inputGainDb);
      if (activeSession) {
        activeSession.presetId = profile.id;
        if (options.inputGainDb !== undefined) activeSession.inputGainDb = options.inputGainDb;
        if (options.monitorGain !== undefined) activeSession.monitorGain = options.monitorGain;
        await persist();
      }
      const storageUpdate: Record<string, unknown> = { v4PresetId: profile.id };
      if (options.inputGainDb !== undefined) storageUpdate.v4InputGainDb = options.inputGainDb;
      if (options.themeId) storageUpdate.v4ThemeId = options.themeId;
      if (options.language) storageUpdate.v4Language = options.language;
      if (options.continuousMode) storageUpdate.v4ContinuousMode = options.continuousMode;
      if (options.linearViewport) storageUpdate.v4LinearViewport = options.linearViewport;
      if (options.radarSeconds) storageUpdate.v4RadarSeconds = options.radarSeconds;
      if (options.uiMode) storageUpdate.v4UiMode = options.uiMode;
      await chrome.storage.local.set(storageUpdate);
      if (trimChanged) return resetSession("trim", profile.id, Number(options.inputGainDb));
      return sendOffscreen({ type: "offscreen:configure", profile, options: { ...options, targetLufs: profile.targetLufs, toleranceLu: profile.toleranceLu, maxTruePeakDb: profile.maxTruePeakDb, vuReferenceDbfs: profile.vuReferenceDbfs } });
    }
    if (message?.type === "session:event") {
      if (fromOffscreen) { await forwardToActiveTab(message); return { ok: true }; }
      requireActiveContent(sender);
      if (message.event?.type !== "dialogue") throw new Error("Unsupported content event.");
      return sendOffscreen({ type: "offscreen:event", event: { type: "dialogue", severity: "info", label: String(message.event.label ?? "Dialogue marker").slice(0, 160) } });
    }
    if (message?.type === "session:get") {
      if (role !== "studio") requireActiveContent(sender);
      const state = await sendOffscreen({ type: "offscreen:get-state" }).catch(() => null);
      return { ok: true, session: activeSession ?? state?.session ?? null, frame: lastFrame ?? state?.frame ?? null };
    }
    if (message?.type === "session:load") {
      const sessionId = sanitizeSessionId(message.sessionId ?? activeSession?.id); if (!sessionId) throw new Error("Invalid session ID.");
      if (role === "youtube") { requireActiveContent(sender); if (sessionId !== activeSession?.id) throw new Error("This tab may load only its active session."); }
      else requireRole(sender, "studio");
      return sendOffscreen({ type: "offscreen:load-session", sessionId });
    }
    if (message?.type === "session:list") { requireRole(sender, "studio"); await ensureOffscreen(); return sendOffscreen({ type: "offscreen:list-sessions", limit: clampNumber(message.limit, 1, 100, 100) }); }
    if (message?.type === "session:delete") { requireRole(sender, "studio"); const sessionId = sanitizeSessionId(message.sessionId); if (!sessionId) throw new Error("Invalid session ID."); return sendOffscreen({ type: "offscreen:delete-session", sessionId }); }
    if (message?.type === "studio:open-url") { requireRole(sender, "studio"); if (typeof message.url !== "string" || message.url.length > 2_048) throw new Error("Invalid YouTube URL."); return openUrl(message.url); }
    if (message?.type === "studio:open") { requireRole(sender, "studio"); return openStudio(); }
    if (message?.type === "meter:frame") {
      requireRole(sender, "offscreen");
      if (!activeSession || message.frame?.captureEpoch !== activeSession.captureEpoch || message.frame.sequence <= lastFrameSequence) return { ok: true, ignored: true };
      lastFrame = message.frame; lastFrameSequence = message.frame.sequence; await forwardToActiveTab({ type: "meter:frame", frame: message.frame, session: activeSession }); return { ok: true };
    }
    if (message?.type === "capture:ended" && fromOffscreen) {
      const current = activeSession;
      if (current && current.captureEpoch === message.captureEpoch && current.captureStatus !== "stopping") {
        current.captureStatus = "error"; await persist(); await forwardToActiveTab({ type: "overlay:error", error: "오디오 캡처가 종료되었습니다. 확장 아이콘을 눌러 다시 시작하세요." }); return stopCapture();
      }
    }
    if (message?.type === "visualization:frame") { requireRole(sender, "offscreen"); await forwardToActiveTab(message); return { ok: true }; }
    if (message?.type === "capture:started" || message?.type === "capture:stopped" || message?.type === "storage:pressure") {
      requireRole(sender, "offscreen"); await forwardToActiveTab(message); return { ok: true };
    }
    return { ok: false, error: `Unknown message: ${message?.type ?? "none"}`, sender: sender.url };
  };
  run().then(sendResponse).catch((error) => sendResponse({ ok: false, error: error instanceof Error ? error.message : String(error) }));
  return true;
});

chrome.tabs.onRemoved.addListener((tabId) => { if (activeSession?.targetTabId === tabId) stopCapture().catch(() => undefined); });
chrome.tabs.onUpdated.addListener((tabId, changeInfo) => {
  if (activeSession?.targetTabId === tabId && changeInfo.url && !isYouTubeUrl(changeInfo.url)) stopCapture().catch(() => undefined);
});

chrome.runtime.onConnect.addListener((port) => {
  const sender = port.sender;
  if (port.name !== MEASUREMENT_PORT || !sender || senderRole(sender) !== "youtube") { port.disconnect(); return; }
  let boundEpoch: string | null = null;
  port.onMessage.addListener((message) => {
    void initialize().then(() => {
      if (message?.type !== "bind" && message?.type !== "heartbeat") return;
      const current = activeSession;
      if (!current || sender.tab?.id !== current.targetTabId || message.captureEpoch !== current.captureEpoch) { port.disconnect(); return; }
      const previousOwner = measurementOwnerPort; measurementOwnerPort = port;
      if (previousOwner && previousOwner !== port) previousOwner.disconnect();
      boundEpoch = current.captureEpoch;
    }).catch(() => port.disconnect());
  });
  port.onDisconnect.addListener(() => {
    if (measurementOwnerPort !== port) return;
    measurementOwnerPort = null;
    if (boundEpoch && activeSession?.captureEpoch === boundEpoch && activeSession.targetTabId === sender.tab?.id) stopCapture().catch(() => undefined);
  });
});
