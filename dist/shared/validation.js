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
export {
  clampNumber,
  sanitizeCaptureOptions,
  sanitizeContinuousMode,
  sanitizeLanguage,
  sanitizeLinearViewport,
  sanitizePlayback,
  sanitizePresetId,
  sanitizeRadarSeconds,
  sanitizeSessionId,
  sanitizeThemeId,
  sanitizeUiMode
};
