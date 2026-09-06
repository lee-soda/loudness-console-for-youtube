// src/v3/presets.ts
var ITU = "https://www.itu.int/rec/R-REC-BS.1770-5-202311-I/en";
var EBU = "https://tech.ebu.ch/files/live/sites/tech/files/shared/r/r128.pdf";
var EBU_STREAMING = "https://tech.ebu.ch/docs/r/r128s2.pdf";
var ATSC = "https://www.atsc.org/wp-content/uploads/2026/07/A85-2026-07-Annex-M.pdf";
var ARIB = "https://www.arib.or.jp/english/std_tr/broadcasting/tr-b32.html";
var PROFILES = [
  {
    id: "youtube-reference",
    name: "YouTube Platform Reference",
    shortName: "YouTube -14",
    category: "platform",
    document: "Observed platform reference",
    revision: "2026-08",
    sourceUrl: "https://support.google.com/youtube/",
    unit: "LUFS",
    targetLufs: -14,
    toleranceLu: 1,
    maxTruePeakDb: -1,
    vuReferenceDbfs: -18,
    scaleMin: -42,
    scaleMax: 0,
    method: "reference",
    advisory: true,
    note: "\uBE44\uACF5\uC2DD \uD50C\uB7AB\uD3FC \uCC38\uACE0\uAC12\uC785\uB2C8\uB2E4. YouTube\uAC00 \uACF5\uAC1C\uD55C \uB0A9\uD488 \uADDC\uACA9\uC774 \uC544\uB2D9\uB2C8\uB2E4.",
    verifiedAt: "2026-09-06"
  },
  {
    id: "itu-bs1770-5",
    name: "ITU-R BS.1770-5 Measurement",
    shortName: "ITU 1770",
    category: "measurement",
    document: "ITU-R BS.1770-5",
    revision: "2023-11",
    sourceUrl: ITU,
    unit: "LKFS",
    targetLufs: null,
    toleranceLu: 0.2,
    maxTruePeakDb: null,
    vuReferenceDbfs: -18,
    scaleMin: -48,
    scaleMax: 0,
    method: "bs1770-gated",
    note: "\uD0C0\uAC9F \uC5C6\uC774 \uCE21\uC815 \uC54C\uACE0\uB9AC\uC998\uB9CC \uC801\uC6A9\uD569\uB2C8\uB2E4.",
    verifiedAt: "2026-09-06"
  },
  {
    id: "ebu-r128",
    name: "EBU R128 Programme",
    shortName: "EBU -23",
    category: "standard",
    document: "EBU R128",
    revision: "v5 / 2023",
    sourceUrl: EBU,
    unit: "LUFS",
    targetLufs: -23,
    toleranceLu: 0.5,
    maxTruePeakDb: -1,
    vuReferenceDbfs: -18,
    scaleMin: -41,
    scaleMax: -5,
    method: "full-program",
    note: "\uB77C\uC774\uBE0C \uD504\uB85C\uADF8\uB7A8\uC740 \xB11 LU \uD5C8\uC6A9 \uBC94\uC704\uB97C \uC0AC\uC6A9\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
    verifiedAt: "2026-09-06"
  },
  {
    id: "ebu-r128-s2",
    name: "EBU R128 s2 Streaming",
    shortName: "EBU S2",
    category: "standard",
    document: "EBU R128 supplement 2",
    revision: "v3 / 2023",
    sourceUrl: EBU_STREAMING,
    unit: "LUFS",
    targetLufs: -23,
    targetRange: [-20, -16],
    toleranceLu: 0.5,
    maxTruePeakDb: -1,
    vuReferenceDbfs: -18,
    scaleMin: -41,
    scaleMax: -5,
    method: "full-program",
    note: "\uAE30\uBCF8\uC740 -23 LUFS\uC774\uBA70 -20~-16 LUFS\uB294 \uC81C\uC5B4\uB41C \uC801\uC751\uD615 \uBC30\uD3EC \uBC94\uC704\uC785\uB2C8\uB2E4.",
    verifiedAt: "2026-09-06"
  },
  {
    id: "atsc-a85-short",
    name: "ATSC A/85 Short Form",
    shortName: "A/85 Short",
    category: "standard",
    document: "ATSC A/85",
    revision: "2026-07",
    sourceUrl: ATSC,
    unit: "LKFS",
    targetLufs: -24,
    toleranceLu: 2,
    maxTruePeakDb: -2,
    vuReferenceDbfs: -20,
    scaleMin: -42,
    scaleMax: -6,
    method: "full-program",
    note: "\uB2E8\uD3B8 \uCF58\uD150\uCE20\uC758 full-program \uCE21\uC815\uC785\uB2C8\uB2E4.",
    verifiedAt: "2026-09-06"
  },
  {
    id: "atsc-a85-long",
    name: "ATSC A/85 Long Form Dialogue",
    shortName: "A/85 DLG",
    category: "standard",
    document: "ATSC A/85",
    revision: "2026-07",
    sourceUrl: ATSC,
    unit: "LKFS",
    targetLufs: -24,
    toleranceLu: 2,
    maxTruePeakDb: -2,
    vuReferenceDbfs: -20,
    scaleMin: -42,
    scaleMax: -6,
    method: "dialogue-anchor",
    note: "\uC0AC\uC6A9\uC790\uAC00 Dialogue \uAD6C\uAC04\uC744 \uC9C0\uC815\uD574\uC57C \uD310\uC815\uC774 \uC644\uB8CC\uB429\uB2C8\uB2E4.",
    verifiedAt: "2026-09-06"
  },
  {
    id: "atsc-a85-stream",
    name: "ATSC A/85 Streaming",
    shortName: "A/85 Stream",
    category: "standard",
    document: "ATSC A/85 Annex M",
    revision: "2026-07",
    sourceUrl: ATSC,
    unit: "LKFS",
    targetLufs: -24,
    targetRange: [-27, -23],
    toleranceLu: 2,
    maxTruePeakDb: -2,
    vuReferenceDbfs: -20,
    scaleMin: -45,
    scaleMax: -6,
    method: "full-program",
    note: "\uC11C\uBE44\uC2A4\uAC00 -27~-23 LKFS \uBC94\uC704\uC5D0\uC11C \uD558\uB098\uC758 \uD0C0\uAC9F\uC744 \uC815\uD569\uB2C8\uB2E4.",
    verifiedAt: "2026-09-06"
  },
  {
    id: "arib-tr-b32",
    name: "ARIB TR-B32",
    shortName: "ARIB -24",
    category: "standard",
    document: "ARIB TR-B32",
    revision: "1.6 / 2025",
    sourceUrl: ARIB,
    unit: "LKFS",
    targetLufs: -24,
    toleranceLu: 1,
    maxTruePeakDb: -1,
    vuReferenceDbfs: -20,
    scaleMin: -42,
    scaleMax: -6,
    method: "full-program",
    note: "\uC77C\uBCF8 \uB514\uC9C0\uD138 \uD154\uB808\uBE44\uC804 \uD504\uB85C\uADF8\uB7A8 \uC6B4\uC6A9 \uD504\uB85C\uD544\uC785\uB2C8\uB2E4.",
    verifiedAt: "2026-09-06"
  },
  {
    id: "smpte-calibration",
    name: "SMPTE Calibration Workflow",
    shortName: "SMPTE CAL",
    category: "calibration",
    document: "SMPTE calibration workflow",
    revision: "reference",
    sourceUrl: "https://www.smpte.org/standards/document-index",
    unit: "LKFS",
    targetLufs: null,
    toleranceLu: 0,
    maxTruePeakDb: null,
    vuReferenceDbfs: -20,
    scaleMin: -48,
    scaleMax: 0,
    method: "reference",
    advisory: true,
    note: "\uC77C\uBC18 SMPTE \uB2E8\uC77C \uB77C\uC6B0\uB4DC\uB2C8\uC2A4 \uD0C0\uAC9F\uC774 \uC544\uB2C8\uB77C -20 dBFS \uC815\uB82C\xB7\uCC44\uB110 \uD655\uC778\uC6A9\uC785\uB2C8\uB2E4.",
    verifiedAt: "2026-09-06"
  }
];
function getProfile(id) {
  return PROFILES.find((profile) => profile.id === id) ?? PROFILES[0];
}

// src/v3/themes.ts
var THEMES = [
  {
    id: "signal-graphite",
    name: "Signal Graphite",
    colors: {
      background: "#090b0d",
      surface: "#101316",
      surfaceRaised: "#181c20",
      border: "#343a40",
      grid: "#2a3035",
      text: "#f2f5f6",
      textMuted: "#919ba1",
      momentary: "#aeb8bd",
      shortTerm: "#42d7e8",
      integrated: "#ffc857",
      program: "#61e3b4",
      dialogue: "#b79cff",
      target: "#ffd36a",
      warning: "#ffb454",
      error: "#ff5967",
      stereo: "#74d6ff"
    }
  },
  {
    id: "chromatic-noir",
    name: "Chromatic Noir",
    colors: {
      background: "#07070a",
      surface: "#0e0e13",
      surfaceRaised: "#17171e",
      border: "#383541",
      grid: "#302d3a",
      text: "#f7f4fa",
      textMuted: "#a19aa9",
      momentary: "#9f93c8",
      shortTerm: "#2ee6ed",
      integrated: "#ff62bd",
      program: "#a4ed58",
      dialogue: "#ff9d4d",
      target: "#ffcf4a",
      warning: "#ffad42",
      error: "#ff4f68",
      stereo: "#c088ff"
    }
  },
  {
    id: "studio-classic",
    name: "Studio Classic",
    colors: {
      background: "#090a09",
      surface: "#111310",
      surfaceRaised: "#1a1d18",
      border: "#3b4038",
      grid: "#30352d",
      text: "#f3f4ed",
      textMuted: "#9da397",
      momentary: "#d8d9cf",
      shortTerm: "#66db71",
      integrated: "#f5dd4c",
      program: "#5bd5dc",
      dialogue: "#f2a04d",
      target: "#f7e65f",
      warning: "#ffb342",
      error: "#ff504d",
      stereo: "#8ee79a"
    }
  },
  {
    id: "arctic-signal",
    name: "Arctic Signal",
    colors: {
      background: "#080b0e",
      surface: "#10161a",
      surfaceRaised: "#182126",
      border: "#34444c",
      grid: "#29383f",
      text: "#f4fbff",
      textMuted: "#91a6b1",
      momentary: "#d0e2e9",
      shortTerm: "#56dff4",
      integrated: "#ffcf5a",
      program: "#69e5bf",
      dialogue: "#e48cff",
      target: "#fff07b",
      warning: "#ffad57",
      error: "#ff6070",
      stereo: "#79bfff"
    }
  },
  {
    id: "coral-circuit",
    name: "Coral Circuit",
    colors: {
      background: "#0d090b",
      surface: "#171012",
      surfaceRaised: "#21171a",
      border: "#4a363b",
      grid: "#392b2f",
      text: "#fff7f5",
      textMuted: "#b59b9d",
      momentary: "#d8c7c5",
      shortTerm: "#43d9d2",
      integrated: "#ff8d78",
      program: "#8ee36f",
      dialogue: "#c99bff",
      target: "#ffd166",
      warning: "#ffb24d",
      error: "#ff4f64",
      stereo: "#73c8ff"
    }
  },
  {
    id: "high-contrast",
    name: "High Contrast",
    colors: {
      background: "#000000",
      surface: "#0a0a0a",
      surfaceRaised: "#151515",
      border: "#737373",
      grid: "#404040",
      text: "#ffffff",
      textMuted: "#d0d0d0",
      momentary: "#ffffff",
      shortTerm: "#00e5ff",
      integrated: "#ffdf00",
      program: "#55ff9a",
      dialogue: "#dd8cff",
      target: "#fff27a",
      warning: "#ff9f1c",
      error: "#ff3b4f",
      stereo: "#66bfff"
    }
  }
];
var DEFAULT_THEME_ID = "signal-graphite";
var LEGACY_THEME_IDS = {
  "broadcast-graphite": "signal-graphite",
  "hardware-meter": "studio-classic"
};
function getTheme(id) {
  const normalized = id ? LEGACY_THEME_IDS[id] ?? id : DEFAULT_THEME_ID;
  return THEMES.find((theme) => theme.id === normalized) ?? THEMES[0];
}

// src/v3/youtube.ts
function parseYouTubeVideoId(value) {
  if (!value) return null;
  const raw = value.trim();
  if (/^[A-Za-z0-9_-]{11}$/.test(raw)) return raw;
  try {
    const url = new URL(raw.startsWith("http") ? raw : `https://${raw}`);
    const host = url.hostname.replace(/^www\./, "").replace(/^m\./, "");
    let candidate = null;
    if (host === "youtu.be") candidate = url.pathname.split("/").filter(Boolean)[0] ?? null;
    if (host === "youtube.com" || host === "youtube-nocookie.com") {
      candidate = url.searchParams.get("v");
      if (!candidate) {
        const parts = url.pathname.split("/").filter(Boolean);
        if (["embed", "shorts", "live"].includes(parts[0])) candidate = parts[1] ?? null;
      }
    }
    return candidate && /^[A-Za-z0-9_-]{11}$/.test(candidate) ? candidate : null;
  } catch {
    return null;
  }
}
function canonicalYouTubeUrl(value) {
  const id = parseYouTubeVideoId(value);
  if (!id) return null;
  let seconds = 0;
  try {
    const url = new URL(value);
    const raw = url.searchParams.get("t") ?? url.searchParams.get("start");
    if (raw) seconds = parseTime(String(raw));
  } catch {
  }
  return `https://www.youtube.com/watch?v=${id}${seconds > 0 ? `&t=${seconds}s` : ""}`;
}
function parseTime(value) {
  if (/^\d+$/.test(value)) return Number(value);
  const match = value.match(/(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?/i);
  return Number(match?.[1] ?? 0) * 3600 + Number(match?.[2] ?? 0) * 60 + Number(match?.[3] ?? 0);
}
function isYouTubeUrl(value) {
  if (!value) return false;
  try {
    const host = new URL(value).hostname.replace(/^www\./, "").replace(/^m\./, "");
    return host === "youtube.com" || host === "youtu.be";
  } catch {
    return false;
  }
}

// src/v3/validation.ts
function clampNumber(value, min, max, fallback) {
  const number = Number(value);
  return Number.isFinite(number) ? Math.max(min, Math.min(max, number)) : fallback;
}
function sanitizeLanguage(value, fallback = "ko") {
  return value === "ko" || value === "en" || value === "ja" ? value : fallback;
}
function sanitizeThemeId(value, fallback) {
  return THEMES.some((theme) => theme.id === value) ? value : fallback;
}
function sanitizeContinuousMode(value, fallback = "linear") {
  return value === "radar" || value === "linear" ? value : fallback;
}
function sanitizeUiMode(value, fallback = "expert") {
  return value === "simple" || value === "expert" ? value : fallback;
}
function sanitizeRadarSeconds(value, fallback = 300) {
  const number = Number(value);
  return [60, 300, 600, 1800].includes(number) ? number : fallback;
}
function sanitizeLinearViewport(value, fallback) {
  if (!value || typeof value !== "object") return fallback;
  const input = value;
  const minLu = clampNumber(input.minLu, -70, -3, fallback.minLu);
  const maxLu = clampNumber(input.maxLu, minLu + 6, 3, fallback.maxLu);
  const rawSpan = Number(input.timeSpan);
  const timeSpan = rawSpan === Infinity ? Infinity : clampNumber(rawSpan, 2, 8 * 60 * 60, fallback.timeSpan);
  const timeEnd = input.timeEnd === null ? null : clampNumber(input.timeEnd, 0, 8 * 60 * 60, 0);
  return { timeSpan, timeEnd, minLu, maxLu, follow: input.follow !== false };
}
function sanitizePresetId(value, fallback = "youtube-reference") {
  return typeof value === "string" && PROFILES.some((profile) => profile.id === value) ? value : fallback;
}
function sanitizeSessionId(value) {
  return typeof value === "string" && value.length >= 1 && value.length <= 128 && /^[A-Za-z0-9_-]+$/.test(value) ? value : null;
}
function finiteOrNull(value, min, max) {
  if (value === null || value === void 0) return null;
  const number = Number(value);
  return Number.isFinite(number) ? Math.max(min, Math.min(max, number)) : null;
}
function sanitizePlayback(value) {
  if (!value || typeof value !== "object") return null;
  const input = value;
  if (typeof input.url !== "string" || input.url.length > 2048 || !isYouTubeUrl(input.url)) return null;
  const urlVideoId = parseYouTubeVideoId(input.url);
  if (!urlVideoId || input.videoId !== urlVideoId) return null;
  return {
    title: typeof input.title === "string" ? input.title.slice(0, 500) : "YouTube",
    url: input.url,
    videoId: urlVideoId,
    currentTime: finiteOrNull(input.currentTime, 0, 365 * 24 * 60 * 60),
    duration: finiteOrNull(input.duration, 0, 365 * 24 * 60 * 60),
    liveEdge: finiteOrNull(input.liveEdge, 0, 365 * 24 * 60 * 60),
    dvrOffset: finiteOrNull(input.dvrOffset, -365 * 24 * 60 * 60, 365 * 24 * 60 * 60),
    isLive: input.isLive === true,
    paused: input.paused === true,
    isAd: input.isAd === true,
    adDetectionAvailable: input.adDetectionAvailable === true,
    dialogueActive: input.dialogueActive === true,
    volume: finiteOrNull(input.volume, 0, 1),
    muted: typeof input.muted === "boolean" ? input.muted : null,
    updatedAt: Date.now()
  };
}
function sanitizeCaptureOptions(value, fallback) {
  const input = value && typeof value === "object" ? value : {};
  const options = {};
  if ("presetId" in input) options.presetId = sanitizePresetId(input.presetId, fallback.presetId);
  if ("inputGainDb" in input) options.inputGainDb = clampNumber(input.inputGainDb, -24, 24, fallback.inputGainDb);
  if ("monitorGain" in input) options.monitorGain = clampNumber(input.monitorGain, 0, 1, fallback.monitorGain);
  if ("language" in input) options.language = sanitizeLanguage(input.language, fallback.language);
  if ("themeId" in input) options.themeId = sanitizeThemeId(input.themeId, fallback.themeId);
  if ("continuousMode" in input) options.continuousMode = sanitizeContinuousMode(input.continuousMode, fallback.continuousMode);
  if ("linearViewport" in input) options.linearViewport = sanitizeLinearViewport(input.linearViewport, fallback.linearViewport);
  if ("radarSeconds" in input) options.radarSeconds = sanitizeRadarSeconds(input.radarSeconds, fallback.radarSeconds);
  if ("uiMode" in input) options.uiMode = sanitizeUiMode(input.uiMode, fallback.uiMode);
  return options;
}

// src/v3/background.ts
var OFFSCREEN_URL = "dist/offscreen.html";
var STUDIO_URL = "dist/studio.html";
var MEASUREMENT_PORT = "measurement-owner";
var SESSION_KEY = "v4ActiveSession";
var LEGACY_SESSION_KEY = "v3ActiveSession";
var activeSession = null;
var lastFrame = null;
var lastFrameSequence = -1;
var initialized = false;
var previousPlayback = null;
var measurementOwnerPort = null;
async function sendOffscreen(message) {
  return chrome.runtime.sendMessage({ target: "offscreen", ...message });
}
function senderRole(sender) {
  if (sender.id !== chrome.runtime.id) return "unknown";
  if (sender.url === chrome.runtime.getURL(OFFSCREEN_URL)) return "offscreen";
  if (sender.url === chrome.runtime.getURL(STUDIO_URL)) return "studio";
  if (sender.tab?.id && (sender.frameId ?? 0) === 0 && isYouTubeUrl(sender.url ?? sender.tab.url)) return "youtube";
  return "unknown";
}
function requireRole(sender, role) {
  if (senderRole(sender) !== role) throw new Error("Unauthorized extension message.");
}
function requireActiveContent(sender) {
  requireRole(sender, "youtube");
  const tabId = sender.tab?.id;
  if (!tabId || !activeSession || tabId !== activeSession.targetTabId) throw new Error("This tab does not own the active measurement.");
  return tabId;
}
async function stopOffscreenSafely() {
  if (!await chrome.offscreen.hasDocument?.()) return;
  const response = await sendOffscreen({ type: "offscreen:stop" }).catch(() => null);
  if (response?.ok) return;
  await chrome.offscreen.closeDocument().catch(() => void 0);
  if (await chrome.offscreen.hasDocument?.()) throw new Error(response?.error ?? "The offscreen audio engine could not be stopped.");
}
async function ensureOffscreen() {
  if (await chrome.offscreen.hasDocument?.()) return;
  try {
    await chrome.offscreen.createDocument({ url: OFFSCREEN_URL, reasons: [chrome.offscreen.Reason.USER_MEDIA], justification: "Measure captured YouTube audio locally while keeping it audible." });
  } catch (error) {
    if (!String(error).includes("single offscreen")) throw error;
  }
}
async function initialize() {
  if (initialized) return;
  const stored = await chrome.storage.session.get([SESSION_KEY, LEGACY_SESSION_KEY]);
  activeSession = stored[SESSION_KEY] ?? stored[LEGACY_SESSION_KEY] ?? null;
  if (activeSession) {
    activeSession.captureEpoch ??= activeSession.id;
    activeSession.monitorGain = Number.isFinite(activeSession.monitorGain) ? activeSession.monitorGain : 1;
    const legacyStatus = activeSession.captureStatus;
    if (legacyStatus === "running" || legacyStatus === "starting") activeSession.captureStatus = "recovering";
  }
  initialized = true;
  if (activeSession && await chrome.offscreen.hasDocument?.()) {
    const state = await sendOffscreen({ type: "offscreen:get-state" }).catch(() => null);
    if (state?.session?.captureEpoch === activeSession.captureEpoch && state.audioState !== "closed") {
      const recovered = state.session;
      recovered.captureStatus = "capturing";
      activeSession = recovered;
      lastFrame = state.frame;
      lastFrameSequence = state.frame?.sequence ?? -1;
      await persist();
      return;
    }
  }
  if (activeSession) {
    const orphan = activeSession;
    activeSession = null;
    await persist();
    await restoreFor(orphan);
  }
}
function maximizeVolume() {
  const key = "__loudnessConsoleVolumeGuard";
  const scope = window;
  if (scope[key]) window.clearInterval(scope[key]);
  const video = document.querySelector("video");
  const player = document.querySelector("#movie_player");
  const previous = { videoVolume: video?.volume ?? null, videoMuted: video?.muted ?? null, playerVolume: null, playerMuted: null };
  try {
    previous.playerVolume = typeof player?.getVolume === "function" ? player.getVolume() : null;
    previous.playerMuted = typeof player?.isMuted === "function" ? player.isMuted() : null;
    player?.unMute?.();
    player?.setVolume?.(100);
  } catch {
  }
  if (video) {
    video.muted = false;
    video.volume = 1;
  }
  scope[key] = window.setInterval(() => {
    const currentVideo = document.querySelector("video");
    const currentPlayer = document.querySelector("#movie_player");
    try {
      if (currentPlayer?.isMuted?.()) currentPlayer.unMute();
      if (currentPlayer?.getVolume?.() !== 100) currentPlayer.setVolume(100);
    } catch {
    }
    if (currentVideo) {
      currentVideo.muted = false;
      currentVideo.volume = 1;
    }
  }, 750);
  return previous;
}
function restoreVolume(previous) {
  const key = "__loudnessConsoleVolumeGuard";
  const scope = window;
  if (scope[key]) {
    window.clearInterval(scope[key]);
    delete scope[key];
  }
  const video = document.querySelector("video");
  const player = document.querySelector("#movie_player");
  try {
    if (previous?.playerVolume !== null) player?.setVolume?.(previous.playerVolume);
    if (previous?.playerMuted === true) player?.mute?.();
    else if (previous?.playerMuted === false) player?.unMute?.();
  } catch {
  }
  if (video) {
    if (previous?.videoVolume !== null) video.volume = previous.videoVolume;
    if (previous?.videoMuted !== null) video.muted = previous.videoMuted;
  }
}
function monitorGainFrom(previous) {
  if (previous?.playerMuted === true || previous?.videoMuted === true) return 0;
  if (Number.isFinite(previous?.playerVolume)) return Math.max(0, Math.min(1, previous.playerVolume / 100));
  if (Number.isFinite(previous?.videoVolume)) return Math.max(0, Math.min(1, previous.videoVolume));
  return 1;
}
async function executeMain(tabId, func, args = []) {
  const [result] = await chrome.scripting.executeScript({ target: { tabId }, world: "MAIN", func, args });
  return result?.result ?? null;
}
async function restoreFor(session) {
  if (!session?.volumeReference?.shouldRestore) return;
  await executeMain(session.targetTabId, restoreVolume, [session.volumeReference.previous]).catch(() => null);
}
async function persist() {
  if (activeSession) await chrome.storage.session.set({ [SESSION_KEY]: activeSession });
  else await chrome.storage.session.remove([SESSION_KEY, LEGACY_SESSION_KEY]);
}
async function stopCapture() {
  await initialize();
  const stopped = activeSession;
  if (activeSession) {
    activeSession.captureStatus = "stopping";
    await persist();
  }
  try {
    await stopOffscreenSafely();
  } catch (error) {
    if (activeSession) {
      activeSession.captureStatus = "error";
      await persist();
    }
    if (stopped?.targetTabId) await chrome.tabs.sendMessage(stopped.targetTabId, { type: "overlay:error", error: "\uC624\uB514\uC624 \uCEA1\uCC98\uB97C \uC644\uC804\uD788 \uC885\uB8CC\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uD655\uC7A5 \uD504\uB85C\uADF8\uB7A8\uC744 \uB2E4\uC2DC \uB85C\uB4DC\uD574 \uC8FC\uC138\uC694." }).catch(() => void 0);
    throw error;
  } finally {
    await restoreFor(stopped);
  }
  activeSession = null;
  lastFrame = null;
  lastFrameSequence = -1;
  previousPlayback = null;
  measurementOwnerPort = null;
  await persist();
  if (stopped?.targetTabId) chrome.tabs.sendMessage(stopped.targetTabId, { type: "capture:stopped" }).catch(() => void 0);
  return { ok: true };
}
async function settings() {
  const stored = await chrome.storage.local.get(["v4PresetId", "v4InputGainDb", "v4Language", "v4ThemeId", "v4ContinuousMode", "v4LinearViewport", "v4RadarSeconds", "v4UiMode", "v3PresetId", "v3InputGainDb", "v3Language", "presetId", "inputGainDb"]);
  const language = sanitizeLanguage(stored.v4Language, stored.v3Language === "en" ? "en" : "ko");
  const themeId = getTheme(stored.v4ThemeId).id;
  return {
    presetId: sanitizePresetId(stored.v4PresetId ?? stored.v3PresetId ?? stored.presetId),
    inputGainDb: clampNumber(stored.v4InputGainDb ?? stored.v3InputGainDb ?? stored.inputGainDb, -24, 24, 0),
    language,
    themeId,
    continuousMode: sanitizeContinuousMode(stored.v4ContinuousMode),
    linearViewport: sanitizeLinearViewport(stored.v4LinearViewport, { timeSpan: 60, timeEnd: null, minLu: -42, maxLu: 0, follow: true }),
    radarSeconds: sanitizeRadarSeconds(stored.v4RadarSeconds),
    uiMode: sanitizeUiMode(stored.v4UiMode)
  };
}
async function openOverlay(tabId) {
  const deliver = async (attempts) => {
    for (let attempt = 0; attempt < attempts; attempt += 1) {
      if (attempt) await new Promise((resolve) => setTimeout(resolve, Math.min(400, 50 * 2 ** attempt)));
      try {
        await chrome.tabs.sendMessage(tabId, { type: "overlay:open", session: activeSession });
        return true;
      } catch {
      }
    }
    return false;
  };
  if (await deliver(2)) return;
  try {
    await chrome.scripting.executeScript({ target: { tabId }, files: ["dist/content.js"] });
  } catch {
    throw new Error("YouTube \uD0ED\uC5D0 \uCE21\uC815 \uCF58\uC194\uC744 \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uD398\uC774\uC9C0\uB97C \uC0C8\uB85C\uACE0\uCE68\uD55C \uB4A4 \uB2E4\uC2DC \uB20C\uB7EC \uC8FC\uC138\uC694.");
  }
  if (!await deliver(6)) {
    throw new Error("YouTube \uD0ED\uC758 \uCE21\uC815 \uCF58\uC194\uACFC \uC5F0\uACB0\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uD398\uC774\uC9C0\uB97C \uC0C8\uB85C\uACE0\uCE68\uD55C \uB4A4 \uB2E4\uC2DC \uB20C\uB7EC \uC8FC\uC138\uC694.");
  }
}
async function forwardToActiveTab(message) {
  if (activeSession?.targetTabId) await chrome.tabs.sendMessage(activeSession.targetTabId, message).catch(() => void 0);
}
async function streamIdFor(tabId) {
  return new Promise((resolve, reject) => {
    chrome.tabCapture.getMediaStreamId({ targetTabId: tabId }, (id) => {
      const error = chrome.runtime.lastError;
      if (error || !id) reject(new Error(error?.message ?? "\uD0ED \uCEA1\uCC98 \uC2A4\uD2B8\uB9BC ID\uB97C \uB9CC\uB4E4\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4."));
      else resolve(id);
    });
  });
}
async function startForTab(tab, initialPlayback, deferOverlay = false) {
  await initialize();
  if (!tab.id || !isYouTubeUrl(tab.url)) throw new Error("\uC7AC\uC0DD \uC911\uC778 YouTube \uC601\uC0C1 \uD0ED\uC744 \uC5F4\uC5B4 \uC8FC\uC138\uC694.");
  const videoId = initialPlayback?.videoId ?? parseYouTubeVideoId(tab.url);
  if (!videoId) throw new Error("\uD604\uC7AC \uD0ED\uC5D0\uC11C YouTube video ID\uB97C \uCC3E\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.");
  if (activeSession?.targetTabId === tab.id && activeSession.captureStatus === "capturing") {
    await openOverlay(tab.id);
    return { ok: true, session: activeSession };
  }
  if (activeSession) await stopCapture();
  const streamId = await streamIdFor(tab.id);
  const userSettings = await settings();
  const profile = getProfile(userSettings.presetId);
  const previous = await executeMain(tab.id, maximizeVolume).catch(() => null);
  const monitorGain = monitorGainFrom(previous);
  await ensureOffscreen();
  activeSession = {
    id: crypto.randomUUID(),
    sourceKind: "youtube-tab",
    targetTabId: tab.id,
    url: tab.url ?? "",
    videoId,
    title: initialPlayback?.title ?? tab.title?.replace(/\s*-\s*YouTube\s*$/, "") ?? "YouTube",
    presetId: profile.id,
    startedAt: Date.now(),
    endedAt: null,
    captureStatus: "preparing",
    captureEpoch: crypto.randomUUID(),
    inputGainDb: userSettings.inputGainDb,
    monitorGain,
    playback: initialPlayback ?? null,
    volumeReference: { shouldRestore: previous !== null, previous }
  };
  await persist();
  const response = await sendOffscreen({ type: "offscreen:start", streamId, session: activeSession, profile, inputGainDb: activeSession.inputGainDb, monitorGain, preferences: userSettings });
  if (!response?.ok) {
    activeSession.captureStatus = "error";
    await persist();
    await restoreFor(activeSession);
    activeSession = null;
    await persist();
    throw new Error(response?.error ?? "\uD0ED \uC624\uB514\uC624 \uCEA1\uCC98\uB97C \uC2DC\uC791\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.");
  }
  activeSession.captureStatus = "capturing";
  await persist();
  if (!deferOverlay) await openOverlay(tab.id);
  return { ok: true, session: activeSession };
}
async function splitSession(playback) {
  if (!activeSession || !playback.videoId || playback.videoId === activeSession.videoId) return;
  const profile = getProfile(activeSession.presetId);
  const oldId = activeSession.id;
  activeSession = { ...activeSession, id: crypto.randomUUID(), captureEpoch: crypto.randomUUID(), videoId: playback.videoId, url: playback.url, title: playback.title, startedAt: Date.now(), playback };
  lastFrame = null;
  lastFrameSequence = -1;
  previousPlayback = null;
  await sendOffscreen({ type: "offscreen:new-session", session: activeSession, profile });
  await persist();
  chrome.tabs.sendMessage(activeSession.targetTabId, { type: "session:split", previousSessionId: oldId, session: activeSession }).catch(() => void 0);
}
async function resetSession(reason = "reset", profileId, inputGainDb) {
  if (!activeSession) return { ok: true, session: null };
  const oldId = activeSession.id;
  const profile = getProfile(profileId ?? activeSession.presetId);
  activeSession = {
    ...activeSession,
    id: crypto.randomUUID(),
    captureEpoch: crypto.randomUUID(),
    presetId: profile.id,
    inputGainDb: clampNumber(inputGainDb, -24, 24, activeSession.inputGainDb),
    startedAt: Date.now(),
    endedAt: null,
    captureStatus: "capturing"
  };
  lastFrame = null;
  lastFrameSequence = -1;
  previousPlayback = activeSession.playback;
  await sendOffscreen({ type: "offscreen:new-session", session: activeSession, profile, inputGainDb: activeSession.inputGainDb });
  await persist();
  chrome.tabs.sendMessage(activeSession.targetTabId, { type: "session:split", reason, previousSessionId: oldId, session: activeSession }).catch(() => void 0);
  return { ok: true, session: activeSession };
}
function makePlaybackEvent(type, label, playback, severity = "info") {
  return { type, label, severity, timestamp: Date.now(), mediaTime: playback.currentTime };
}
async function updatePlayback(playback) {
  if (!activeSession) return { ok: true };
  await splitSession(playback);
  if (!activeSession) return { ok: true };
  const prior = previousPlayback;
  const nextTitle = playback.title.trim();
  const metadataChanged = Boolean(nextTitle && activeSession.title !== nextTitle) || Boolean(playback.url && activeSession.url !== playback.url);
  activeSession.playback = playback;
  if (nextTitle) activeSession.title = nextTitle;
  if (playback.url) activeSession.url = playback.url;
  await sendOffscreen({ type: "offscreen:playback", playback });
  if (metadataChanged) {
    await persist();
    await forwardToActiveTab({ type: "session:metadata", session: activeSession });
  }
  if (prior) {
    if (prior.paused !== playback.paused) await sendOffscreen({ type: "offscreen:event", event: makePlaybackEvent(playback.paused ? "pause" : "resume", playback.paused ? "Playback paused" : "Playback resumed", playback) });
    if (prior.isAd !== playback.isAd) await sendOffscreen({ type: "offscreen:event", event: makePlaybackEvent("ad", playback.isAd ? "Advertisement started" : "Advertisement ended", playback) });
    if (prior.currentTime !== null && playback.currentTime !== null && !playback.paused && Math.abs(playback.currentTime - prior.currentTime) > 3) await sendOffscreen({ type: "offscreen:event", event: makePlaybackEvent("seek", "Timeline seek", playback, "warning") });
  }
  previousPlayback = playback;
  return { ok: true };
}
async function openStudio() {
  const url = chrome.runtime.getURL("dist/studio.html");
  const existing = await chrome.tabs.query({ url });
  const tab = existing[0] ?? await chrome.tabs.create({ url });
  if (tab.id) await chrome.tabs.update(tab.id, { active: true });
  return { ok: true, tabId: tab.id };
}
async function openUrl(raw) {
  const url = canonicalYouTubeUrl(raw);
  if (!url) throw new Error("\uC9C0\uC6D0\uB418\uB294 YouTube URL \uB610\uB294 video ID\uB97C \uC785\uB825\uD574 \uC8FC\uC138\uC694.");
  const tab = await chrome.tabs.create({ url, active: true });
  if (!tab.id) throw new Error("YouTube \uD0ED\uC744 \uB9CC\uB4E4\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.");
  const started = await startForTab(tab, null, true);
  await new Promise((resolve) => {
    const timeout = setTimeout(() => {
      chrome.tabs.onUpdated.removeListener(listener);
      resolve();
    }, 15e3);
    const listener = (tabId, info) => {
      if (tabId === tab.id && info.status === "complete") {
        clearTimeout(timeout);
        chrome.tabs.onUpdated.removeListener(listener);
        resolve();
      }
    };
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
    activeSession.url = ready.url ?? activeSession.url;
    activeSession.title = ready.title?.replace(/\s*-\s*YouTube\s*$/, "") ?? activeSession.title;
    await persist();
    await openOverlay(tab.id);
  }
  return { ok: true, tabId: tab.id };
}
async function handleAction(tab) {
  if (tab.id && isYouTubeUrl(tab.url) && parseYouTubeVideoId(tab.url)) await startForTab(tab);
  else await openStudio();
}
async function reportActionError(tab, error) {
  if (tab.id && isYouTubeUrl(tab.url)) {
    await openOverlay(tab.id).catch(() => void 0);
    await chrome.tabs.sendMessage(tab.id, { type: "overlay:error", error: error instanceof Error ? error.message : String(error) }).catch(() => void 0);
  }
}
chrome.action.onClicked.addListener((tab) => {
  void handleAction(tab).catch((error) => reportActionError(tab, error));
});
chrome.commands.onCommand.addListener((command) => {
  void (async () => {
    if (command !== "_execute_action") return;
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (tab) await handleAction(tab);
  })().catch(async (error) => {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true }).catch(() => []);
    if (tab) await reportActionError(tab, error);
  });
});
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  const run = async () => {
    await initialize();
    const role = senderRole(sender);
    const fromOffscreen = role === "offscreen";
    if (message?.type === "source:update") {
      requireActiveContent(sender);
      const playback = sanitizePlayback(message.playback);
      if (!playback) throw new Error("Invalid YouTube playback state.");
      return updatePlayback(playback);
    }
    if (message?.type === "capture:stop") {
      requireActiveContent(sender);
      return stopCapture();
    }
    if (message?.type === "capture:reset") {
      requireActiveContent(sender);
      return resetSession("reset");
    }
    if (message?.type === "capture:start-detected") {
      requireRole(sender, "studio");
      const tabs = await chrome.tabs.query({ url: ["https://www.youtube.com/*", "https://m.youtube.com/*"] });
      const candidates = tabs.filter((tab) => tab.id && parseYouTubeVideoId(tab.url)).sort((a, b) => Number(b.audible) - Number(a.audible) || Number(b.active) - Number(a.active));
      if (!candidates[0]) throw new Error("\uC7AC\uC0DD \uAC00\uB2A5\uD55C YouTube \uD0ED\uC744 \uCC3E\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.");
      return startForTab(candidates[0]);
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
      const trimChanged = Boolean(activeSession && options.inputGainDb !== void 0 && options.inputGainDb !== activeSession.inputGainDb);
      if (activeSession) {
        activeSession.presetId = profile.id;
        if (options.inputGainDb !== void 0) activeSession.inputGainDb = options.inputGainDb;
        if (options.monitorGain !== void 0) activeSession.monitorGain = options.monitorGain;
        await persist();
      }
      const storageUpdate = { v4PresetId: profile.id };
      if (options.inputGainDb !== void 0) storageUpdate.v4InputGainDb = options.inputGainDb;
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
      if (fromOffscreen) {
        await forwardToActiveTab(message);
        return { ok: true };
      }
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
      const sessionId = sanitizeSessionId(message.sessionId ?? activeSession?.id);
      if (!sessionId) throw new Error("Invalid session ID.");
      if (role === "youtube") {
        requireActiveContent(sender);
        if (sessionId !== activeSession?.id) throw new Error("This tab may load only its active session.");
      } else requireRole(sender, "studio");
      return sendOffscreen({ type: "offscreen:load-session", sessionId });
    }
    if (message?.type === "session:list") {
      requireRole(sender, "studio");
      await ensureOffscreen();
      return sendOffscreen({ type: "offscreen:list-sessions", limit: clampNumber(message.limit, 1, 100, 100) });
    }
    if (message?.type === "session:delete") {
      requireRole(sender, "studio");
      const sessionId = sanitizeSessionId(message.sessionId);
      if (!sessionId) throw new Error("Invalid session ID.");
      return sendOffscreen({ type: "offscreen:delete-session", sessionId });
    }
    if (message?.type === "studio:open-url") {
      requireRole(sender, "studio");
      if (typeof message.url !== "string" || message.url.length > 2048) throw new Error("Invalid YouTube URL.");
      return openUrl(message.url);
    }
    if (message?.type === "studio:open") {
      requireRole(sender, "studio");
      return openStudio();
    }
    if (message?.type === "meter:frame") {
      requireRole(sender, "offscreen");
      if (!activeSession || message.frame?.captureEpoch !== activeSession.captureEpoch || message.frame.sequence <= lastFrameSequence) return { ok: true, ignored: true };
      lastFrame = message.frame;
      lastFrameSequence = message.frame.sequence;
      await forwardToActiveTab({ type: "meter:frame", frame: message.frame, session: activeSession });
      return { ok: true };
    }
    if (message?.type === "capture:ended" && fromOffscreen) {
      const current = activeSession;
      if (current && current.captureEpoch === message.captureEpoch && current.captureStatus !== "stopping") {
        current.captureStatus = "error";
        await persist();
        await forwardToActiveTab({ type: "overlay:error", error: "\uC624\uB514\uC624 \uCEA1\uCC98\uAC00 \uC885\uB8CC\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uD655\uC7A5 \uC544\uC774\uCF58\uC744 \uB20C\uB7EC \uB2E4\uC2DC \uC2DC\uC791\uD558\uC138\uC694." });
        return stopCapture();
      }
    }
    if (message?.type === "visualization:frame") {
      requireRole(sender, "offscreen");
      await forwardToActiveTab(message);
      return { ok: true };
    }
    if (message?.type === "capture:started" || message?.type === "capture:stopped" || message?.type === "storage:pressure") {
      requireRole(sender, "offscreen");
      await forwardToActiveTab(message);
      return { ok: true };
    }
    return { ok: false, error: `Unknown message: ${message?.type ?? "none"}`, sender: sender.url };
  };
  run().then(sendResponse).catch((error) => sendResponse({ ok: false, error: error instanceof Error ? error.message : String(error) }));
  return true;
});
chrome.tabs.onRemoved.addListener((tabId) => {
  if (activeSession?.targetTabId === tabId) stopCapture().catch(() => void 0);
});
chrome.tabs.onUpdated.addListener((tabId, changeInfo) => {
  if (activeSession?.targetTabId === tabId && changeInfo.url && !isYouTubeUrl(changeInfo.url)) stopCapture().catch(() => void 0);
});
chrome.runtime.onConnect.addListener((port) => {
  const sender = port.sender;
  if (port.name !== MEASUREMENT_PORT || !sender || senderRole(sender) !== "youtube") {
    port.disconnect();
    return;
  }
  let boundEpoch = null;
  port.onMessage.addListener((message) => {
    void initialize().then(() => {
      if (message?.type !== "bind" && message?.type !== "heartbeat") return;
      const current = activeSession;
      if (!current || sender.tab?.id !== current.targetTabId || message.captureEpoch !== current.captureEpoch) {
        port.disconnect();
        return;
      }
      const previousOwner = measurementOwnerPort;
      measurementOwnerPort = port;
      if (previousOwner && previousOwner !== port) previousOwner.disconnect();
      boundEpoch = current.captureEpoch;
    }).catch(() => port.disconnect());
  });
  port.onDisconnect.addListener(() => {
    if (measurementOwnerPort !== port) return;
    measurementOwnerPort = null;
    if (boundEpoch && activeSession?.captureEpoch === boundEpoch && activeSession.targetTabId === sender.tab?.id) stopCapture().catch(() => void 0);
  });
});
