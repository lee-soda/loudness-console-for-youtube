import { getProfile } from "./presets";
import { DEFAULT_THEME_ID } from "./themes";
import { deleteSession, listSessions, loadSession, putEvent, putFrames, putSession, storagePressure } from "./session-db";
import type { ContinuousMode, Language, LinearViewport, MeasurementFrame, PlaybackState, QCEvent, SessionRecord, SessionState, StandardProfile, ThemeId, UiMode, VisualizationFrame } from "./types";

let audioContext: AudioContext | null = null;
let mediaStream: MediaStream | null = null;
let sourceNode: MediaStreamAudioSourceNode | null = null;
let monitorNode: GainNode | null = null;
let silentNode: GainNode | null = null;
let splitterNode: ChannelSplitterNode | null = null;
let analyzers: AnalyserNode[] = [];
let timeDomainBuffers: Array<Float32Array<ArrayBuffer>> = [];
let frequencyBuffers: Array<Float32Array<ArrayBuffer>> = [];
let workletNode: AudioWorkletNode | null = null;
let visualizationTimer: number | null = null;
let persistenceTimer: number | null = null;
let activeSession: SessionState | null = null;
let activeProfile: StandardProfile = getProfile();
let lastFrame: MeasurementFrame | null = null;
let inputGainDb = 0;
let frameCount = 0;
let eventCount = 0;
let lastSequence = -1;
let visualizationSequence = 0;
let visualizationInFlight = false;
let storageIncomplete = false;
let pendingFrames = new Map<number, MeasurementFrame>();
let themeId: ThemeId = DEFAULT_THEME_ID;
let language: Language = "ko";
let continuousMode: ContinuousMode = "linear";
let linearViewport: LinearViewport = { timeSpan: 60, timeEnd: null, minLu: -42, maxLu: 0, follow: true };
let radarSeconds = 300;
let visualizationEnabled = true;
let diagnostics = { droppedVisualizationFrames: 0, databaseErrors: 0, lastError: null as string | null };
let lastFlags = { clipped: false, overTruePeak: false, negativeCorrelation: false };

function post(message: unknown): Promise<unknown> {
  try {
    if (!chrome.runtime?.id || !chrome.runtime?.sendMessage) return Promise.resolve(undefined);
    return chrome.runtime.sendMessage(message).catch(() => undefined);
  } catch { return Promise.resolve(undefined); }
}

async function flushFrames(): Promise<void> {
  if (!pendingFrames.size || storageIncomplete) return;
  const frames = [...pendingFrames.values()]; pendingFrames.clear();
  try { await putFrames(frames); }
  catch (error) {
    diagnostics.databaseErrors += 1; diagnostics.lastError = error instanceof Error ? error.message : String(error);
    for (const frame of frames) pendingFrames.set(Math.floor(frame.elapsed), frame);
  }
}

async function closeAudio(): Promise<void> {
  if (visualizationTimer !== null) window.clearInterval(visualizationTimer);
  if (persistenceTimer !== null) window.clearInterval(persistenceTimer);
  visualizationTimer = null; persistenceTimer = null; await flushFrames();
  try { workletNode?.disconnect(); sourceNode?.disconnect(); monitorNode?.disconnect(); splitterNode?.disconnect(); silentNode?.disconnect(); } catch { /* Already disconnected. */ }
  for (const track of mediaStream?.getTracks() ?? []) track.stop();
  if (audioContext && audioContext.state !== "closed") await audioContext.close();
  audioContext = null; mediaStream = null; sourceNode = null; monitorNode = null; silentNode = null; splitterNode = null; analyzers = []; timeDomainBuffers = []; frequencyBuffers = []; workletNode = null;
}

function recordFor(session: SessionState, endedAt: number | null = null): SessionRecord {
  return {
    ...session, schemaVersion: 2, endedAt, captureStatus: endedAt ? "stopped" : session.captureStatus,
    profile: { ...activeProfile }, summary: lastFrame, frameCount, eventCount, themeId, language, continuousMode,
    linearViewport, radarSeconds, storageIncomplete, diagnostics: { ...diagnostics }
  };
}

async function finalizeSession(): Promise<void> {
  if (!activeSession) return;
  await flushFrames(); await putSession(recordFor(activeSession, Date.now()));
}

async function stopCapture(): Promise<void> {
  await finalizeSession(); const ended = activeSession; await closeAudio();
  activeSession = null; lastFrame = null; frameCount = 0; eventCount = 0; lastSequence = -1; visualizationSequence = 0;
  pendingFrames.clear(); post({ type: "capture:stopped", session: ended });
}

function makeAnalyzer(): AnalyserNode {
  if (!audioContext) throw new Error("Audio context is not ready.");
  const analyzer = audioContext.createAnalyser(); analyzer.fftSize = 4096; analyzer.smoothingTimeConstant = 0.5; analyzer.minDecibels = -120; analyzer.maxDecibels = 0;
  analyzer.connect(silentNode!); return analyzer;
}

function logFrequencyBins(linear: Float32Array[], sampleRate: number): number[] {
  const nyquist = sampleRate / 2; const result = new Array<number>(256);
  for (let output = 0; output < result.length; output += 1) {
    const low = 20 * (1000 ** (output / result.length)); const high = 20 * (1000 ** ((output + 1) / result.length));
    const from = Math.max(0, Math.floor(low / nyquist * linear[0].length)); const to = Math.max(from + 1, Math.ceil(high / nyquist * linear[0].length));
    let power = 0; let count = 0;
    for (const channel of linear) for (let index = from; index < Math.min(to, channel.length); index += 1) { power += 10 ** ((channel[index] + inputGainDb) / 10); count += 1; }
    result[output] = count ? 10 * Math.log10(Math.max(1e-12, power / count)) : -120;
  }
  return result;
}

function decimateWaveform(left: Float32Array, right: Float32Array, size: number, trim: number): number[] {
  const result = new Array<number>(size); const stride = left.length / size;
  for (let output = 0; output < size; output += 1) {
    const from = Math.floor(output * stride); const to = Math.max(from + 1, Math.floor((output + 1) * stride)); let sum = 0;
    for (let index = from; index < to; index += 1) sum += ((left[index] + right[index]) * 0.5) * trim;
    result[output] = sum / (to - from);
  }
  return result;
}

function visualizationFrame(): VisualizationFrame | null {
  if (!audioContext || !analyzers.length || !activeSession) return null;
  analyzers.forEach((analyzer, index) => {
    const time = timeDomainBuffers[index] ?? new Float32Array(analyzer.fftSize);
    const frequency = frequencyBuffers[index] ?? new Float32Array(analyzer.frequencyBinCount);
    timeDomainBuffers[index] = time; frequencyBuffers[index] = frequency;
    analyzer.getFloatTimeDomainData(time); analyzer.getFloatFrequencyData(frequency);
  });
  const trim = 10 ** (inputGainDb / 20); const left = timeDomainBuffers[0]; const right = timeDomainBuffers[1] ?? left;
  const stereoPoints: Array<[number, number]> = []; const stride = Math.max(1, Math.floor(left.length / 192));
  for (let index = 0; index < left.length && stereoPoints.length < 192; index += stride) {
    const l = left[index] * trim; const r = right[index] * trim; stereoPoints.push([(l - r) * Math.SQRT1_2, (l + r) * Math.SQRT1_2]);
  }
  visualizationSequence += 1;
  return {
    captureEpoch: activeSession.captureEpoch, sequence: visualizationSequence, timestamp: Date.now(),
    frequencyDb: logFrequencyBins(frequencyBuffers, audioContext.sampleRate), waveform: decimateWaveform(left, right, 512, trim),
    stereoPoints, sampleRate: audioContext.sampleRate, fftSize: analyzers[0].fftSize
  };
}

async function sendVisualization(): Promise<void> {
  if (!visualizationEnabled) return;
  if (visualizationInFlight) { diagnostics.droppedVisualizationFrames += 1; return; }
  const frame = visualizationFrame(); if (!frame) return;
  visualizationInFlight = true;
  try { await post({ type: "visualization:frame", frame }); }
  finally { visualizationInFlight = false; }
}

async function checkStorage(): Promise<void> {
  const pressure = await storagePressure();
  if (pressure.ratio >= 0.95) { storageIncomplete = true; pendingFrames.clear(); }
  if (pressure.ratio >= 0.7) post({ type: "storage:pressure", pressure, recordingStopped: storageIncomplete });
}

async function storeFrame(frame: MeasurementFrame): Promise<void> {
  if (!activeSession || frame.captureEpoch !== activeSession.captureEpoch || frame.sequence <= lastSequence) return;
  lastSequence = frame.sequence; lastFrame = frame; frameCount += 1;
  if (!storageIncomplete) pendingFrames.set(Math.floor(frame.elapsed), frame);
  if (frame.sequence % 100 === 0) {
    try { await putSession(recordFor(activeSession)); }
    catch (error) { diagnostics.databaseErrors += 1; diagnostics.lastError = error instanceof Error ? error.message : String(error); }
  }
  if (frame.sequence % 300 === 0) await checkStorage();
  const transitions: Array<[keyof typeof lastFlags, QCEvent["type"], QCEvent["severity"], string, number | undefined, number | undefined]> = [
    ["clipped", "clip", "error", "Sample clipping", frame.peaks.sampleDb, 0],
    ["overTruePeak", "true-peak", "error", "True Peak limit exceeded", frame.peaks.truePeakDb, frame.config.maxTruePeakDb ?? undefined],
    ["negativeCorrelation", "phase", "warning", "Negative stereo correlation", frame.stereo.correlation ?? undefined, -0.1]
  ];
  for (const [flag, type, severity, label, value, threshold] of transitions) {
    if (frame.flags[flag] && !lastFlags[flag]) await addEvent({ type, severity, label, value, threshold });
    lastFlags[flag] = frame.flags[flag];
  }
  post({ type: "meter:frame", session: activeSession, frame });
}

async function addEvent(partial: Pick<QCEvent, "type" | "severity" | "label"> & Partial<QCEvent>): Promise<QCEvent | null> {
  if (!activeSession) return null;
  const event: QCEvent = {
    id: partial.id ?? crypto.randomUUID(), sessionId: activeSession.id, type: partial.type, severity: partial.severity,
    timestamp: partial.timestamp ?? Date.now(), elapsed: partial.elapsed ?? lastFrame?.elapsed ?? 0,
    mediaTime: partial.mediaTime ?? activeSession.playback?.currentTime ?? null, label: partial.label, value: partial.value, threshold: partial.threshold
  };
  eventCount += 1;
  try { await putEvent(event); } catch (error) { diagnostics.databaseErrors += 1; diagnostics.lastError = error instanceof Error ? error.message : String(error); }
  post({ type: "session:event", event }); return event;
}

async function startCapture(message: { streamId: string; session: SessionState; profile: StandardProfile; inputGainDb: number; monitorGain?: number; preferences?: { themeId?: ThemeId; language?: Language; continuousMode?: ContinuousMode; linearViewport?: LinearViewport; radarSeconds?: number; uiMode?: UiMode } }): Promise<void> {
  await stopCapture();
  const preferences = message.preferences;
  if (preferences?.themeId) themeId = preferences.themeId;
  if (preferences?.language) language = preferences.language;
  if (preferences?.continuousMode) continuousMode = preferences.continuousMode;
  if (preferences?.linearViewport) linearViewport = preferences.linearViewport;
  if (preferences?.radarSeconds) radarSeconds = preferences.radarSeconds;
  visualizationEnabled = preferences?.uiMode !== "simple";
  activeSession = message.session; activeProfile = message.profile ?? getProfile(message.session.presetId); inputGainDb = message.inputGainDb ?? 0;
  lastFrame = null; frameCount = 0; eventCount = 0; lastSequence = -1; visualizationSequence = 0; storageIncomplete = false; pendingFrames.clear();
  diagnostics = { droppedVisualizationFrames: 0, databaseErrors: 0, lastError: null }; lastFlags = { clipped: false, overTruePeak: false, negativeCorrelation: false };
  try {
    mediaStream = await navigator.mediaDevices.getUserMedia({ audio: { mandatory: { chromeMediaSource: "tab", chromeMediaSourceId: message.streamId } } as MediaTrackConstraints, video: false });
    audioContext = new AudioContext({ latencyHint: "interactive" });
    await audioContext.audioWorklet.addModule(chrome.runtime.getURL("dist/worklet.js"));
    sourceNode = audioContext.createMediaStreamSource(mediaStream); monitorNode = audioContext.createGain(); monitorNode.gain.value = message.monitorGain ?? activeSession.monitorGain ?? 1;
    silentNode = audioContext.createGain(); silentNode.gain.value = 0; silentNode.connect(audioContext.destination);
    splitterNode = audioContext.createChannelSplitter(2); analyzers = [makeAnalyzer(), makeAnalyzer()]; timeDomainBuffers = []; frequencyBuffers = [];
    workletNode = new AudioWorkletNode(audioContext, "youtube-loudness-v4", {
      numberOfInputs: 1, numberOfOutputs: 0, channelCountMode: "max",
      processorOptions: {
        sessionId: activeSession.id, captureEpoch: activeSession.captureEpoch, startedAt: activeSession.startedAt, inputGainDb,
        targetLufs: activeProfile.targetLufs, toleranceLu: activeProfile.toleranceLu, maxTruePeakDb: activeProfile.maxTruePeakDb, vuReferenceDbfs: activeProfile.vuReferenceDbfs
      }
    });
    workletNode.port.onmessage = (event) => { if (event.data?.type === "meter:frame") storeFrame(event.data.frame).catch(() => undefined); };
    sourceNode.connect(workletNode); sourceNode.connect(monitorNode); monitorNode.connect(audioContext.destination);
    sourceNode.connect(splitterNode); splitterNode.connect(analyzers[0], 0); splitterNode.connect(analyzers[1], 1);
    mediaStream.getAudioTracks()[0]?.addEventListener("ended", () => post({ type: "capture:ended", captureEpoch: activeSession?.captureEpoch }));
    visualizationTimer = window.setInterval(() => sendVisualization(), 67); persistenceTimer = window.setInterval(() => flushFrames(), 5000);
    activeSession.captureStatus = "capturing"; await putSession(recordFor(activeSession)); await audioContext.resume(); post({ type: "capture:started", session: activeSession });
  } catch (error) {
    diagnostics.lastError = error instanceof Error ? error.message : String(error);
    if (activeSession) { activeSession.captureStatus = "error"; await putSession(recordFor(activeSession)); }
    await closeAudio(); throw error;
  }
}

async function beginNewSession(message: { session: SessionState; profile: StandardProfile; inputGainDb?: number }): Promise<void> {
  await finalizeSession(); activeSession = message.session; activeProfile = message.profile; inputGainDb = Number.isFinite(message.inputGainDb) ? Number(message.inputGainDb) : activeSession.inputGainDb; lastFrame = null; frameCount = 0; eventCount = 0; lastSequence = -1; pendingFrames.clear();
  workletNode?.port.postMessage({ type: "new-session", options: {
    sessionId: activeSession.id, captureEpoch: activeSession.captureEpoch, startedAt: activeSession.startedAt, inputGainDb,
    targetLufs: activeProfile.targetLufs, toleranceLu: activeProfile.toleranceLu, maxTruePeakDb: activeProfile.maxTruePeakDb, vuReferenceDbfs: activeProfile.vuReferenceDbfs
  } });
  await putSession(recordFor(activeSession));
}

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message?.target !== "offscreen") return false;
  const run = async (): Promise<unknown> => {
    if (message.type === "offscreen:start") { await startCapture(message); return { ok: true }; }
    if (message.type === "offscreen:stop") { await stopCapture(); return { ok: true }; }
    if (message.type === "offscreen:new-session") { await beginNewSession(message); return { ok: true }; }
    if (message.type === "offscreen:configure") {
      if (Number.isFinite(message.options?.inputGainDb)) inputGainDb = message.options.inputGainDb;
      if (Number.isFinite(message.options?.monitorGain) && monitorNode) { monitorNode.gain.setTargetAtTime(message.options.monitorGain, audioContext?.currentTime ?? 0, 0.02); if (activeSession) activeSession.monitorGain = message.options.monitorGain; }
      if (message.options?.themeId) themeId = message.options.themeId;
      if (message.options?.language) language = message.options.language;
      if (message.options?.continuousMode) continuousMode = message.options.continuousMode;
      if (message.options?.linearViewport) linearViewport = message.options.linearViewport;
      if (message.options?.radarSeconds) radarSeconds = message.options.radarSeconds;
      if (message.options?.uiMode) visualizationEnabled = message.options.uiMode !== "simple";
      if (message.profile) activeProfile = message.profile;
      workletNode?.port.postMessage({ type: "configure", options: message.options ?? {} }); return { ok: true };
    }
    if (message.type === "offscreen:playback") {
      if (activeSession) {
        const playback = message.playback as PlaybackState; activeSession.playback = playback;
        if (playback.title) activeSession.title = playback.title;
        if (playback.url) activeSession.url = playback.url;
      }
      workletNode?.port.postMessage({ type: "playback", options: { isAd: message.playback?.isAd, adDetectionAvailable: message.playback?.adDetectionAvailable, dialogueActive: message.playback?.dialogueActive } }); return { ok: true };
    }
    if (message.type === "offscreen:reset") { workletNode?.port.postMessage({ type: "reset" }); pendingFrames.clear(); return { ok: true }; }
    if (message.type === "offscreen:event") return { ok: true, event: await addEvent(message.event) };
    if (message.type === "offscreen:get-state") return { ok: true, frame: lastFrame, session: activeSession, audioState: audioContext?.state ?? "closed" };
    if (message.type === "offscreen:load-session") return { ok: true, ...(await loadSession(message.sessionId ?? activeSession?.id ?? "")) };
    if (message.type === "offscreen:list-sessions") return { ok: true, sessions: await listSessions(message.limit ?? 100) };
    if (message.type === "offscreen:delete-session") { await deleteSession(message.sessionId); return { ok: true }; }
    return { ok: false, error: "Unknown offscreen message." };
  };
  run().then(sendResponse).catch((error) => sendResponse({ ok: false, error: error instanceof Error ? error.message : String(error) }));
  return true;
});
