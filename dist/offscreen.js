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

// src/v3/limits.ts
var MAX_SESSION_SECONDS = 8 * 60 * 60;
var MAX_SESSION_FRAMES = MAX_SESSION_SECONDS;
var MAX_SESSION_EVENTS = 1e4;
var MAX_PENDING_FRAMES = 300;
var MAX_STORED_SESSIONS = 200;
var MAX_SESSION_LIST_LIMIT = MAX_STORED_SESSIONS + 1;

// src/v3/session-db.ts
var DB_NAME = "youtube-loudness-console";
var DB_VERSION = 2;
var databasePromise = null;
function requestResult(request) {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error("IndexedDB request failed."));
  });
}
function ensureIndex(store, name, keyPath, unique = false) {
  if (!store.indexNames.contains(name)) store.createIndex(name, keyPath, { unique });
}
function openDb() {
  if (databasePromise) return databasePromise;
  databasePromise = new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      const tx = request.transaction;
      const sessions = db.objectStoreNames.contains("sessions") ? tx.objectStore("sessions") : db.createObjectStore("sessions", { keyPath: "id" });
      const frames = db.objectStoreNames.contains("frames") ? tx.objectStore("frames") : db.createObjectStore("frames", { keyPath: "key" });
      const events = db.objectStoreNames.contains("events") ? tx.objectStore("events") : db.createObjectStore("events", { keyPath: "id" });
      ensureIndex(sessions, "startedAt", "startedAt");
      ensureIndex(sessions, "videoId", "videoId");
      ensureIndex(sessions, "endedAt", "endedAt");
      ensureIndex(frames, "sessionId", "sessionId");
      ensureIndex(frames, "sessionSecond", ["sessionId", "second"], true);
      ensureIndex(events, "sessionId", "sessionId");
      ensureIndex(events, "sessionElapsed", ["sessionId", "elapsed"]);
    };
    request.onsuccess = () => {
      const db = request.result;
      db.onversionchange = () => {
        db.close();
        databasePromise = null;
      };
      resolve(db);
    };
    request.onerror = () => {
      databasePromise = null;
      reject(request.error ?? new Error("Could not open IndexedDB."));
    };
  });
  return databasePromise;
}
async function transaction(stores, mode, run) {
  const db = await openDb();
  const tx = db.transaction(stores, mode);
  const completed = new Promise((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error ?? new Error("IndexedDB transaction failed."));
    tx.onabort = () => reject(tx.error ?? new Error("IndexedDB transaction aborted."));
  });
  const value = await run(tx);
  await completed;
  return value;
}
function normalizedSession(session) {
  return {
    ...session,
    schemaVersion: 2,
    captureEpoch: session.captureEpoch ?? session.id,
    monitorGain: Number.isFinite(session.monitorGain) ? session.monitorGain : 1,
    themeId: getTheme(session.themeId).id,
    language: session.language ?? "ko",
    continuousMode: session.continuousMode ?? "linear",
    linearViewport: session.linearViewport ?? { timeSpan: 60, timeEnd: null, minLu: session.profile?.scaleMin ?? -42, maxLu: session.profile?.scaleMax ?? 0, follow: true },
    radarSeconds: session.radarSeconds ?? 300,
    storageIncomplete: session.storageIncomplete ?? false,
    diagnostics: session.diagnostics ?? { droppedVisualizationFrames: 0, databaseErrors: 0, lastError: null }
  };
}
async function putSession(session) {
  await transaction(["sessions"], "readwrite", (tx) => {
    tx.objectStore("sessions").put(normalizedSession(session));
  });
}
async function putFrames(frames) {
  if (!frames.length) return;
  await transaction(["frames"], "readwrite", (tx) => {
    const store = tx.objectStore("frames");
    for (const frame of frames) {
      const second = Math.floor(frame.elapsed);
      store.put({ key: `${frame.sessionId}:${second}`, sessionId: frame.sessionId, second, frame });
    }
  });
}
async function putEvent(event) {
  await transaction(["events"], "readwrite", (tx) => {
    tx.objectStore("events").put(event);
  });
}
function cursorValues(source, range, direction = "next", limit = Infinity) {
  return new Promise((resolve, reject) => {
    const values = [];
    const request = source.openCursor(range, direction);
    request.onsuccess = () => {
      const cursor = request.result;
      if (!cursor || values.length >= limit) {
        resolve(values);
        return;
      }
      values.push(cursor.value);
      cursor.continue();
    };
    request.onerror = () => reject(request.error ?? new Error("IndexedDB cursor failed."));
  });
}
async function loadSession(sessionId) {
  return transaction(["sessions", "frames", "events"], "readonly", async (tx) => {
    const sessionRequest = requestResult(tx.objectStore("sessions").get(sessionId));
    const frameRequest = cursorValues(tx.objectStore("frames").index("sessionId"), IDBKeyRange.only(sessionId), "next", MAX_SESSION_FRAMES);
    const eventRequest = cursorValues(tx.objectStore("events").index("sessionId"), IDBKeyRange.only(sessionId), "next", MAX_SESSION_EVENTS);
    const [session, frameRows, events] = await Promise.all([sessionRequest, frameRequest, eventRequest]);
    return {
      session: session ? normalizedSession(session) : null,
      frames: frameRows.map((row) => row.frame).sort((a, b) => a.elapsed - b.elapsed),
      events: events.sort((a, b) => a.elapsed - b.elapsed)
    };
  });
}
async function listSessions(limit = 100) {
  return transaction(["sessions"], "readonly", async (tx) => {
    const store = tx.objectStore("sessions");
    const source = store.indexNames.contains("startedAt") ? store.index("startedAt") : store;
    const sessions = await cursorValues(source, void 0, "prev", Math.max(1, Math.min(MAX_SESSION_LIST_LIMIT, Math.floor(limit))));
    return sessions.map(normalizedSession);
  });
}
function deleteBySession(index, sessionId) {
  return new Promise((resolve, reject) => {
    const request = index.openCursor(IDBKeyRange.only(sessionId));
    request.onsuccess = () => {
      const cursor = request.result;
      if (!cursor) {
        resolve();
        return;
      }
      cursor.delete();
      cursor.continue();
    };
    request.onerror = () => reject(request.error ?? new Error("IndexedDB delete cursor failed."));
  });
}
async function deleteSession(sessionId) {
  await transaction(["sessions", "frames", "events"], "readwrite", async (tx) => {
    tx.objectStore("sessions").delete(sessionId);
    await Promise.all([
      deleteBySession(tx.objectStore("frames").index("sessionId"), sessionId),
      deleteBySession(tx.objectStore("events").index("sessionId"), sessionId)
    ]);
  });
}
async function enforceSessionRetention() {
  const sessions = await listSessions(MAX_STORED_SESSIONS + 1);
  for (const session of sessions.slice(MAX_STORED_SESSIONS)) await deleteSession(session.id);
}
async function storagePressure() {
  const estimate = await navigator.storage?.estimate?.();
  const usage = estimate?.usage ?? 0;
  const quota = estimate?.quota ?? 0;
  return { usage, quota, ratio: quota > 0 ? usage / quota : 0 };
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

// src/v3/offscreen.ts
var audioContext = null;
var mediaStream = null;
var sourceNode = null;
var monitorNode = null;
var silentNode = null;
var splitterNode = null;
var analyzers = [];
var timeDomainBuffers = [];
var frequencyBuffers = [];
var workletNode = null;
var visualizationTimer = null;
var persistenceTimer = null;
var activeSession = null;
var activeProfile = getProfile();
var lastFrame = null;
var inputGainDb = 0;
var frameCount = 0;
var eventCount = 0;
var lastSequence = -1;
var visualizationSequence = 0;
var visualizationInFlight = false;
var storageIncomplete = false;
var pendingFrames = /* @__PURE__ */ new Map();
var themeId = DEFAULT_THEME_ID;
var language = "ko";
var continuousMode = "linear";
var linearViewport = { timeSpan: 60, timeEnd: null, minLu: -42, maxLu: 0, follow: true };
var radarSeconds = 300;
var visualizationEnabled = true;
var diagnostics = { droppedVisualizationFrames: 0, databaseErrors: 0, lastError: null };
var lastFlags = { clipped: false, overTruePeak: false, negativeCorrelation: false };
function post(message) {
  try {
    if (!chrome.runtime?.id || !chrome.runtime?.sendMessage) return Promise.resolve(void 0);
    return chrome.runtime.sendMessage(message).catch(() => void 0);
  } catch {
    return Promise.resolve(void 0);
  }
}
async function flushFrames() {
  if (!pendingFrames.size || storageIncomplete) return;
  const frames = [...pendingFrames.values()];
  pendingFrames.clear();
  try {
    await putFrames(frames);
  } catch (error) {
    diagnostics.databaseErrors += 1;
    diagnostics.lastError = error instanceof Error ? error.message : String(error);
    storageIncomplete = true;
    pendingFrames.clear();
    post({ type: "storage:pressure", pressure: null, recordingStopped: true, reason: "database-error" });
  }
}
async function closeAudio() {
  if (visualizationTimer !== null) window.clearInterval(visualizationTimer);
  if (persistenceTimer !== null) window.clearInterval(persistenceTimer);
  visualizationTimer = null;
  persistenceTimer = null;
  await flushFrames();
  try {
    try {
      workletNode?.disconnect();
      sourceNode?.disconnect();
      monitorNode?.disconnect();
      splitterNode?.disconnect();
      silentNode?.disconnect();
    } catch {
    }
    for (const track of mediaStream?.getTracks() ?? []) track.stop();
    if (audioContext && audioContext.state !== "closed") await audioContext.close();
  } finally {
    audioContext = null;
    mediaStream = null;
    sourceNode = null;
    monitorNode = null;
    silentNode = null;
    splitterNode = null;
    analyzers = [];
    timeDomainBuffers = [];
    frequencyBuffers = [];
    workletNode = null;
  }
}
function recordFor(session, endedAt = null) {
  return {
    ...session,
    schemaVersion: 2,
    endedAt,
    captureStatus: endedAt ? "stopped" : session.captureStatus,
    profile: { ...activeProfile },
    summary: lastFrame,
    frameCount,
    eventCount,
    themeId,
    language,
    continuousMode,
    linearViewport,
    radarSeconds,
    storageIncomplete,
    diagnostics: { ...diagnostics }
  };
}
async function finalizeSession() {
  if (!activeSession) return;
  await flushFrames();
  if (!storageIncomplete) await putSession(recordFor(activeSession, Date.now()));
}
async function stopCapture() {
  const ended = activeSession;
  let finalizationError = null;
  try {
    await finalizeSession();
  } catch (error) {
    finalizationError = error instanceof Error ? error.message : String(error);
    diagnostics.databaseErrors += 1;
    diagnostics.lastError = finalizationError;
    storageIncomplete = true;
  } finally {
    await closeAudio().catch((error) => {
      finalizationError ??= error instanceof Error ? error.message : String(error);
    });
    activeSession = null;
    lastFrame = null;
    frameCount = 0;
    eventCount = 0;
    lastSequence = -1;
    visualizationSequence = 0;
    pendingFrames.clear();
    post({ type: "capture:stopped", session: ended, finalizationError });
  }
  return { finalizationError };
}
function makeAnalyzer() {
  if (!audioContext) throw new Error("Audio context is not ready.");
  const analyzer = audioContext.createAnalyser();
  analyzer.fftSize = 4096;
  analyzer.smoothingTimeConstant = 0.5;
  analyzer.minDecibels = -120;
  analyzer.maxDecibels = 0;
  analyzer.connect(silentNode);
  return analyzer;
}
function logFrequencyBins(linear, sampleRate) {
  const nyquist = sampleRate / 2;
  const result = new Array(256);
  for (let output = 0; output < result.length; output += 1) {
    const low = 20 * 1e3 ** (output / result.length);
    const high = 20 * 1e3 ** ((output + 1) / result.length);
    const from = Math.max(0, Math.floor(low / nyquist * linear[0].length));
    const to = Math.max(from + 1, Math.ceil(high / nyquist * linear[0].length));
    let power = 0;
    let count = 0;
    for (const channel of linear) for (let index = from; index < Math.min(to, channel.length); index += 1) {
      power += 10 ** ((channel[index] + inputGainDb) / 10);
      count += 1;
    }
    result[output] = count ? 10 * Math.log10(Math.max(1e-12, power / count)) : -120;
  }
  return result;
}
function decimateWaveform(left, right, size, trim) {
  const result = new Array(size);
  const stride = left.length / size;
  for (let output = 0; output < size; output += 1) {
    const from = Math.floor(output * stride);
    const to = Math.max(from + 1, Math.floor((output + 1) * stride));
    let sum = 0;
    for (let index = from; index < to; index += 1) sum += (left[index] + right[index]) * 0.5 * trim;
    result[output] = sum / (to - from);
  }
  return result;
}
function visualizationFrame() {
  if (!audioContext || !analyzers.length || !activeSession) return null;
  analyzers.forEach((analyzer, index) => {
    const time = timeDomainBuffers[index] ?? new Float32Array(analyzer.fftSize);
    const frequency = frequencyBuffers[index] ?? new Float32Array(analyzer.frequencyBinCount);
    timeDomainBuffers[index] = time;
    frequencyBuffers[index] = frequency;
    analyzer.getFloatTimeDomainData(time);
    analyzer.getFloatFrequencyData(frequency);
  });
  const trim = 10 ** (inputGainDb / 20);
  const left = timeDomainBuffers[0];
  const right = timeDomainBuffers[1] ?? left;
  const stereoPoints = [];
  const stride = Math.max(1, Math.floor(left.length / 192));
  for (let index = 0; index < left.length && stereoPoints.length < 192; index += stride) {
    const l = left[index] * trim;
    const r = right[index] * trim;
    stereoPoints.push([(l - r) * Math.SQRT1_2, (l + r) * Math.SQRT1_2]);
  }
  visualizationSequence += 1;
  return {
    captureEpoch: activeSession.captureEpoch,
    sequence: visualizationSequence,
    timestamp: Date.now(),
    frequencyDb: logFrequencyBins(frequencyBuffers, audioContext.sampleRate),
    waveform: decimateWaveform(left, right, 512, trim),
    stereoPoints,
    sampleRate: audioContext.sampleRate,
    fftSize: analyzers[0].fftSize
  };
}
async function sendVisualization() {
  if (!visualizationEnabled) return;
  if (visualizationInFlight) {
    diagnostics.droppedVisualizationFrames += 1;
    return;
  }
  const frame = visualizationFrame();
  if (!frame) return;
  visualizationInFlight = true;
  try {
    await post({ type: "visualization:frame", frame });
  } finally {
    visualizationInFlight = false;
  }
}
async function checkStorage() {
  let pressure;
  try {
    pressure = await storagePressure();
  } catch (error) {
    diagnostics.databaseErrors += 1;
    diagnostics.lastError = error instanceof Error ? error.message : String(error);
    storageIncomplete = true;
    pendingFrames.clear();
    return;
  }
  if (pressure.ratio >= 0.95) {
    storageIncomplete = true;
    pendingFrames.clear();
  }
  if (pressure.ratio >= 0.7) post({ type: "storage:pressure", pressure, recordingStopped: storageIncomplete });
}
async function storeFrame(frame) {
  if (!activeSession || frame.captureEpoch !== activeSession.captureEpoch || frame.sequence <= lastSequence) return;
  lastSequence = frame.sequence;
  lastFrame = frame;
  frameCount += 1;
  if (frame.elapsed >= MAX_SESSION_SECONDS) storageIncomplete = true;
  if (!storageIncomplete) {
    pendingFrames.set(Math.floor(frame.elapsed), frame);
    if (pendingFrames.size > MAX_PENDING_FRAMES) {
      storageIncomplete = true;
      pendingFrames.clear();
    }
  }
  if (frame.sequence % 100 === 0) {
    if (!storageIncomplete) {
      try {
        await putSession(recordFor(activeSession));
      } catch (error) {
        diagnostics.databaseErrors += 1;
        diagnostics.lastError = error instanceof Error ? error.message : String(error);
        storageIncomplete = true;
        pendingFrames.clear();
      }
    }
  }
  if (frame.sequence % 300 === 0) await checkStorage();
  const transitions = [
    ["clipped", "clip", "error", "Sample clipping", frame.peaks.sampleDb, 0],
    ["overTruePeak", "true-peak", "error", "True Peak limit exceeded", frame.peaks.truePeakDb, frame.config.maxTruePeakDb ?? void 0],
    ["negativeCorrelation", "phase", "warning", "Negative stereo correlation", frame.stereo.correlation ?? void 0, -0.1]
  ];
  for (const [flag, type, severity, label, value, threshold] of transitions) {
    if (frame.flags[flag] && !lastFlags[flag]) await addEvent({ type, severity, label, value, threshold });
    lastFlags[flag] = frame.flags[flag];
  }
  post({ type: "meter:frame", session: activeSession, frame });
}
async function addEvent(partial) {
  if (!activeSession) return null;
  const event = {
    id: partial.id ?? crypto.randomUUID(),
    sessionId: activeSession.id,
    type: partial.type,
    severity: partial.severity,
    timestamp: partial.timestamp ?? Date.now(),
    elapsed: partial.elapsed ?? lastFrame?.elapsed ?? 0,
    mediaTime: partial.mediaTime ?? activeSession.playback?.currentTime ?? null,
    label: partial.label,
    value: partial.value,
    threshold: partial.threshold
  };
  eventCount += 1;
  if (!storageIncomplete && eventCount <= MAX_SESSION_EVENTS) {
    try {
      await putEvent(event);
    } catch (error) {
      diagnostics.databaseErrors += 1;
      diagnostics.lastError = error instanceof Error ? error.message : String(error);
      storageIncomplete = true;
      pendingFrames.clear();
    }
  } else if (eventCount > MAX_SESSION_EVENTS) storageIncomplete = true;
  post({ type: "session:event", event });
  return event;
}
async function startCapture(message) {
  await stopCapture();
  const preferences = message.preferences;
  themeId = sanitizeThemeId(preferences?.themeId, themeId);
  language = sanitizeLanguage(preferences?.language, language);
  continuousMode = sanitizeContinuousMode(preferences?.continuousMode, continuousMode);
  linearViewport = sanitizeLinearViewport(preferences?.linearViewport, linearViewport);
  radarSeconds = sanitizeRadarSeconds(preferences?.radarSeconds, radarSeconds);
  visualizationEnabled = sanitizeUiMode(preferences?.uiMode, "expert") !== "simple";
  activeSession = message.session;
  activeProfile = getProfile(message.profile?.id ?? message.session.presetId);
  inputGainDb = clampNumber(message.inputGainDb, -24, 24, 0);
  lastFrame = null;
  frameCount = 0;
  eventCount = 0;
  lastSequence = -1;
  visualizationSequence = 0;
  storageIncomplete = false;
  pendingFrames.clear();
  diagnostics = { droppedVisualizationFrames: 0, databaseErrors: 0, lastError: null };
  lastFlags = { clipped: false, overTruePeak: false, negativeCorrelation: false };
  try {
    mediaStream = await navigator.mediaDevices.getUserMedia({ audio: { mandatory: { chromeMediaSource: "tab", chromeMediaSourceId: message.streamId } }, video: false });
    audioContext = new AudioContext({ latencyHint: "interactive" });
    await audioContext.audioWorklet.addModule(chrome.runtime.getURL("dist/worklet.js"));
    sourceNode = audioContext.createMediaStreamSource(mediaStream);
    monitorNode = audioContext.createGain();
    monitorNode.gain.value = clampNumber(message.monitorGain ?? activeSession.monitorGain, 0, 1, 1);
    silentNode = audioContext.createGain();
    silentNode.gain.value = 0;
    silentNode.connect(audioContext.destination);
    splitterNode = audioContext.createChannelSplitter(2);
    analyzers = [makeAnalyzer(), makeAnalyzer()];
    timeDomainBuffers = [];
    frequencyBuffers = [];
    workletNode = new AudioWorkletNode(audioContext, "youtube-loudness-v4", {
      numberOfInputs: 1,
      numberOfOutputs: 0,
      channelCountMode: "max",
      processorOptions: {
        sessionId: activeSession.id,
        captureEpoch: activeSession.captureEpoch,
        startedAt: activeSession.startedAt,
        inputGainDb,
        targetLufs: activeProfile.targetLufs,
        toleranceLu: activeProfile.toleranceLu,
        maxTruePeakDb: activeProfile.maxTruePeakDb,
        vuReferenceDbfs: activeProfile.vuReferenceDbfs
      }
    });
    workletNode.port.onmessage = (event) => {
      if (event.data?.type === "meter:frame") storeFrame(event.data.frame).catch(() => void 0);
    };
    sourceNode.connect(workletNode);
    sourceNode.connect(monitorNode);
    monitorNode.connect(audioContext.destination);
    sourceNode.connect(splitterNode);
    splitterNode.connect(analyzers[0], 0);
    splitterNode.connect(analyzers[1], 1);
    mediaStream.getAudioTracks()[0]?.addEventListener("ended", () => post({ type: "capture:ended", captureEpoch: activeSession?.captureEpoch }));
    visualizationTimer = window.setInterval(() => sendVisualization(), 67);
    persistenceTimer = window.setInterval(() => flushFrames(), 5e3);
    activeSession.captureStatus = "capturing";
    await putSession(recordFor(activeSession));
    await enforceSessionRetention();
    await audioContext.resume();
    post({ type: "capture:started", session: activeSession });
  } catch (error) {
    diagnostics.lastError = error instanceof Error ? error.message : String(error);
    if (activeSession) {
      activeSession.captureStatus = "error";
      await putSession(recordFor(activeSession));
    }
    await closeAudio();
    throw error;
  }
}
async function beginNewSession(message) {
  try {
    await finalizeSession();
  } catch (error) {
    diagnostics.databaseErrors += 1;
    diagnostics.lastError = error instanceof Error ? error.message : String(error);
    storageIncomplete = true;
    pendingFrames.clear();
  }
  activeSession = message.session;
  activeProfile = getProfile(message.profile?.id ?? message.session.presetId);
  inputGainDb = clampNumber(message.inputGainDb, -24, 24, activeSession.inputGainDb);
  lastFrame = null;
  frameCount = 0;
  eventCount = 0;
  lastSequence = -1;
  storageIncomplete = false;
  pendingFrames.clear();
  workletNode?.port.postMessage({ type: "new-session", options: {
    sessionId: activeSession.id,
    captureEpoch: activeSession.captureEpoch,
    startedAt: activeSession.startedAt,
    inputGainDb,
    targetLufs: activeProfile.targetLufs,
    toleranceLu: activeProfile.toleranceLu,
    maxTruePeakDb: activeProfile.maxTruePeakDb,
    vuReferenceDbfs: activeProfile.vuReferenceDbfs
  } });
  await putSession(recordFor(activeSession));
  await enforceSessionRetention();
}
function isServiceWorkerSender(sender) {
  if (sender.id !== chrome.runtime.id || sender.tab) return false;
  const backgroundUrl = chrome.runtime.getURL("dist/background.js");
  return !sender.url || sender.url === backgroundUrl;
}
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message?.target !== "offscreen") return false;
  if (!isServiceWorkerSender(sender)) {
    sendResponse({ ok: false, error: "Unauthorized offscreen command." });
    return false;
  }
  const run = async () => {
    if (message.type === "offscreen:start") {
      await startCapture(message);
      return { ok: true };
    }
    if (message.type === "offscreen:stop") {
      const result = await stopCapture();
      return { ok: true, ...result };
    }
    if (message.type === "offscreen:new-session") {
      await beginNewSession(message);
      return { ok: true };
    }
    if (message.type === "offscreen:configure") {
      const safe = sanitizeCaptureOptions(message.options, { presetId: activeProfile.id, inputGainDb, monitorGain: activeSession?.monitorGain ?? 1, language, themeId, continuousMode, linearViewport, radarSeconds, uiMode: visualizationEnabled ? "expert" : "simple" });
      if (safe.inputGainDb !== void 0) inputGainDb = safe.inputGainDb;
      if (safe.monitorGain !== void 0 && monitorNode) {
        monitorNode.gain.setTargetAtTime(safe.monitorGain, audioContext?.currentTime ?? 0, 0.02);
        if (activeSession) activeSession.monitorGain = safe.monitorGain;
      }
      if (safe.themeId) themeId = safe.themeId;
      if (safe.language) language = safe.language;
      if (safe.continuousMode) continuousMode = safe.continuousMode;
      if (safe.linearViewport) linearViewport = safe.linearViewport;
      if (safe.radarSeconds) radarSeconds = safe.radarSeconds;
      if (safe.uiMode) visualizationEnabled = safe.uiMode !== "simple";
      if (message.profile) activeProfile = getProfile(message.profile.id);
      workletNode?.port.postMessage({ type: "configure", options: safe });
      return { ok: true };
    }
    if (message.type === "offscreen:playback") {
      if (activeSession) {
        const playback = message.playback;
        activeSession.playback = playback;
        if (playback.title) activeSession.title = playback.title;
        if (playback.url) activeSession.url = playback.url;
      }
      workletNode?.port.postMessage({ type: "playback", options: { isAd: message.playback?.isAd, adDetectionAvailable: message.playback?.adDetectionAvailable, dialogueActive: message.playback?.dialogueActive } });
      return { ok: true };
    }
    if (message.type === "offscreen:reset") {
      workletNode?.port.postMessage({ type: "reset" });
      pendingFrames.clear();
      return { ok: true };
    }
    if (message.type === "offscreen:event") return { ok: true, event: await addEvent(message.event) };
    if (message.type === "offscreen:get-state") return { ok: true, frame: lastFrame, session: activeSession, audioState: audioContext?.state ?? "closed" };
    if (message.type === "offscreen:load-session") {
      const sessionId = sanitizeSessionId(message.sessionId ?? activeSession?.id);
      return { ok: true, ...await loadSession(sessionId ?? "") };
    }
    if (message.type === "offscreen:list-sessions") return { ok: true, sessions: await listSessions(clampNumber(message.limit, 1, 100, 100)) };
    if (message.type === "offscreen:delete-session") {
      const sessionId = sanitizeSessionId(message.sessionId);
      if (!sessionId) throw new Error("Invalid session ID.");
      await deleteSession(sessionId);
      return { ok: true };
    }
    return { ok: false, error: "Unknown offscreen message." };
  };
  run().then(sendResponse).catch((error) => sendResponse({ ok: false, error: error instanceof Error ? error.message : String(error) }));
  return true;
});
