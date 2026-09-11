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

// src/v3/branding.ts
var PRODUCT_NAME = "Loudness Console for YouTube";
var PRODUCT_VERSION_LABEL = "V1.0.1 beta";
var COPYRIGHT_NOTICE = "\xA9 2026 Lee Soda";
var REPOSITORY_URL = "https://github.com/lee-soda/loudness-console-for-youtube";
var INDEPENDENCE_NOTICE = "Independent project. Not affiliated with or endorsed by YouTube or Google.";

// src/v3/reports.ts
function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}
function fixed(value, digits = 1) {
  return Number.isFinite(value) ? Number(value).toFixed(digits) : "";
}
function sessionCsv(frames) {
  const header = ["schema_version", "capture_epoch", "sequence", "sample_rate", "timestamp", "elapsed_s", "momentary_lufs", "short_term_lufs", "integrated_lufs", "program_integrated_lufs", "dialogue_integrated_lkfs", "lra_lu", "true_peak_dbtp", "max_true_peak_dbtp", "rms_dbfs", "vu", "plr_db", "psr_db", "correlation", "width", "balance_db", "compliance_state"];
  const rows = frames.map((frame) => [
    2,
    frame.captureEpoch,
    frame.sequence,
    frame.sampleRate,
    frame.wallClock,
    frame.elapsed.toFixed(3),
    fixed(frame.loudness.momentary, 2),
    fixed(frame.loudness.shortTerm, 2),
    fixed(frame.loudness.integrated, 2),
    fixed(frame.loudness.programIntegrated, 2),
    fixed(frame.loudness.dialogueIntegrated, 2),
    fixed(frame.loudness.range, 2),
    fixed(frame.peaks.truePeakDb, 2),
    fixed(frame.peaks.maxTruePeakDb, 2),
    fixed(frame.dynamics.rmsDb, 2),
    fixed(frame.dynamics.vu, 2),
    fixed(frame.dynamics.plr, 2),
    fixed(frame.dynamics.psr, 2),
    fixed(frame.stereo.correlation, 3),
    fixed(frame.stereo.width, 3),
    fixed(frame.stereo.balanceDb, 2),
    frame.config.complianceState
  ].map((value) => `"${String(value).replaceAll('"', '""')}"`).join(","));
  return [header.join(","), ...rows].join("\n");
}
function chartSvg(frames, target, theme) {
  const values = frames.filter((frame) => frame.loudness.shortTerm !== null);
  if (values.length < 2) return "<p>No continuous data recorded.</p>";
  const width = 1e3;
  const height = 270;
  const min = -48;
  const max = 0;
  const points = (key) => values.map((frame, index) => {
    const metric = frame.loudness[key] ?? min;
    const x = index / (values.length - 1) * width;
    const y = height - (metric - min) / (max - min) * height;
    return `${x.toFixed(1)},${Math.max(0, Math.min(height, y)).toFixed(1)}`;
  }).join(" ");
  const targetY = target === null ? null : height - (target - min) / (max - min) * height;
  const c = theme.colors;
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Continuous loudness chart"><rect width="100%" height="100%" fill="${c.background}"/>
    ${[-42, -36, -30, -24, -18, -12, -6].map((db) => `<line x1="0" y1="${height - (db - min) / (max - min) * height}" x2="${width}" y2="${height - (db - min) / (max - min) * height}" stroke="${c.grid}"/><text x="8" y="${height - (db - min) / (max - min) * height - 4}" fill="${c.textMuted}" font-size="11">${db}</text>`).join("")}
    ${targetY === null ? "" : `<line x1="0" y1="${targetY}" x2="${width}" y2="${targetY}" stroke="${c.target}" stroke-dasharray="8 6"/>`}
    <polyline points="${points("momentary")}" fill="none" stroke="${c.momentary}" stroke-width="1" stroke-dasharray="2 3"/><polyline points="${points("shortTerm")}" fill="none" stroke="${c.shortTerm}" stroke-width="2"/><polyline points="${points("integrated")}" fill="none" stroke="${c.integrated}" stroke-width="2.5"/></svg>`;
}
function radarSvg(frames, session, theme) {
  const values = frames.filter((frame) => frame.loudness.shortTerm !== null);
  const size = 420;
  const center = size / 2;
  const radius = 165;
  const inner = 48;
  const duration = Math.max(60, session.radarSeconds || 300);
  const latest = values.at(-1)?.elapsed ?? 0;
  const recent = values.filter((frame) => frame.elapsed >= latest - duration);
  const scale = (metric) => inner + Math.max(0, Math.min(1, (metric - session.profile.scaleMin) / (session.profile.scaleMax - session.profile.scaleMin))) * (radius - inner);
  const points = recent.map((frame) => {
    const angle = -Math.PI / 2 + frame.elapsed % duration / duration * Math.PI * 2;
    const r = scale(frame.loudness.shortTerm);
    return `${(center + Math.cos(angle) * r).toFixed(1)},${(center + Math.sin(angle) * r).toFixed(1)}`;
  }).join(" ");
  const c = theme.colors;
  return `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Loudness radar"><rect width="100%" height="100%" fill="${c.background}"/>${[0.25, 0.5, 0.75, 1].map((ratio) => `<circle cx="${center}" cy="${center}" r="${inner + (radius - inner) * ratio}" fill="none" stroke="${c.grid}"/>`).join("")}<polygon points="${center},${center} ${points}" fill="${c.shortTerm}44" stroke="${c.shortTerm}" stroke-width="2"/><line x1="${center}" y1="${center - radius - 10}" x2="${center}" y2="${center - radius + 8}" stroke="${c.target}" stroke-width="3"/><text x="${center}" y="${center - 8}" fill="${c.textMuted}" font-size="12" text-anchor="middle">INTEGRATED</text><text x="${center}" y="${center + 24}" fill="${c.integrated}" font-size="32" font-weight="700" text-anchor="middle">${fixed(session.summary?.loudness.integrated) || "--.-"}</text></svg>`;
}
var REPORT_TEXT = {
  ko: { report: "\uB77C\uC6B0\uB4DC\uB2C8\uC2A4 \uB9AC\uD3EC\uD2B8", integrated: "\uD1B5\uD569", program: "\uD504\uB85C\uADF8\uB7A8", short: "\uB2E8\uAE30", lra: "\uB77C\uC6B0\uB4DC\uB2C8\uC2A4 \uBC94\uC704", peak: "\uCD5C\uB300 \uD2B8\uB8E8 \uD53C\uD06C", events: "QC \uC774\uBCA4\uD2B8", noEvents: "QC \uC774\uBCA4\uD2B8 \uC5C6\uC74C", local: "\uC624\uB514\uC624\uB294 \uB85C\uCEEC\uC5D0\uC11C \uCC98\uB9AC\uB418\uC5C8\uC73C\uBA70 \uC774 \uB9AC\uD3EC\uD2B8\uC5D0 \uD3EC\uD568\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4.", independent: "YouTube \uB610\uB294 Google\uACFC \uC81C\uD734\uD558\uAC70\uB098 \uBCF4\uC99D\uBC1B\uC740 \uC81C\uD488\uC774 \uC544\uB2CC \uB3C5\uB9BD \uD504\uB85C\uC81D\uD2B8\uC785\uB2C8\uB2E4." },
  en: { report: "Loudness report", integrated: "Integrated", program: "Program", short: "Short-term", lra: "Loudness range", peak: "True Peak Max", events: "QC events", noEvents: "No QC events", local: "Audio was processed locally and was not included in this report.", independent: INDEPENDENCE_NOTICE },
  ja: { report: "\u30E9\u30A6\u30C9\u30CD\u30B9\u30EC\u30DD\u30FC\u30C8", integrated: "\u7D71\u5408", program: "\u30D7\u30ED\u30B0\u30E9\u30E0", short: "\u30B7\u30E7\u30FC\u30C8\u30BF\u30FC\u30E0", lra: "\u30E9\u30A6\u30C9\u30CD\u30B9\u30EC\u30F3\u30B8", peak: "\u6700\u5927\u30C8\u30A5\u30EB\u30FC\u30D4\u30FC\u30AF", events: "QC\u30A4\u30D9\u30F3\u30C8", noEvents: "QC\u30A4\u30D9\u30F3\u30C8\u306A\u3057", local: "\u97F3\u58F0\u306F\u30ED\u30FC\u30AB\u30EB\u3067\u51E6\u7406\u3055\u308C\u3001\u3053\u306E\u30EC\u30DD\u30FC\u30C8\u306B\u306F\u542B\u307E\u308C\u3066\u3044\u307E\u305B\u3093\u3002", independent: "YouTube \u307E\u305F\u306F Google \u3068\u63D0\u643A\u30FB\u627F\u8A8D\u3055\u308C\u305F\u88FD\u54C1\u3067\u306F\u306A\u3044\u72EC\u7ACB\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8\u3067\u3059\u3002" }
};
function sessionHtml(session, frames, events, selectedTheme, selectedLanguage, fontDataUrl) {
  const theme = selectedTheme ?? getTheme(session.themeId);
  const language = selectedLanguage ?? session.language ?? "ko";
  const text = REPORT_TEXT[language];
  const c = theme.colors;
  const summary = session.summary ?? frames.at(-1) ?? null;
  const profile = session.profile;
  const metric = (label, value, unit) => `<div class="metric"><span>${escapeHtml(label)}</span><strong>${escapeHtml(value || "--.-")}</strong><small>${escapeHtml(unit)}</small></div>`;
  const fontFace = fontDataUrl ? `@font-face{font-family:"Pretendard Variable";src:url("${escapeHtml(fontDataUrl)}") format("woff2");font-style:normal;font-weight:45 920;font-display:swap}` : "";
  return `<!doctype html><html lang="${language}"><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; font-src data:; img-src data:; base-uri 'none'; form-action 'none'"><meta name="viewport" content="width=device-width"><meta name="youtube-loudness-schema" content="2"><title>${escapeHtml(text.report)} - ${escapeHtml(session.title)}</title><style>
    ${fontFace}:root{color-scheme:dark;font-family:"Pretendard Variable",Pretendard,sans-serif;background:${c.background};color:${c.text}}body{margin:0;padding:32px;background:${c.background}}main{max-width:1120px;margin:auto}header{border-bottom:1px solid ${c.border};padding-bottom:20px}h1{font-size:24px;margin:0 0 8px}p,small,span{color:${c.textMuted}}a{color:${c.text};text-decoration:none}a:hover,a:focus{text-decoration:underline;color:${c.shortTerm}}.grid{display:grid;grid-template-columns:repeat(6,1fr);gap:1px;background:${c.border};margin:28px 0}.metric{background:${c.surface};padding:16px}.metric span,.metric small{display:block;font-size:11px;text-transform:uppercase}.metric strong{display:block;color:${c.integrated};font-size:30px;margin:8px 0}.charts{display:grid;grid-template-columns:minmax(0,2fr) minmax(280px,1fr);gap:16px}.charts svg{width:100%;height:100%;border:1px solid ${c.border}}table{width:100%;border-collapse:collapse;margin-top:28px}th,td{text-align:left;border-bottom:1px solid ${c.grid};padding:10px;font-size:12px}th{color:${c.textMuted}}.adjusted{color:${c.warning};font-weight:700}footer{display:flex;justify-content:space-between;gap:16px;margin-top:28px;padding-top:14px;border-top:1px solid ${c.border};font-size:11px}@media(max-width:800px){.grid{grid-template-columns:repeat(2,1fr)}.charts{grid-template-columns:1fr}footer{display:block}}
  </style></head><body><main><header><h1>${escapeHtml(session.title)}</h1><p>${escapeHtml(PRODUCT_NAME)} \xB7 ${escapeHtml(PRODUCT_VERSION_LABEL)} \xB7 ${escapeHtml(profile.name)} \xB7 ${new Date(session.startedAt).toLocaleString(language)} \xB7 decoded YouTube tab PCM \xB7 schema v2</p>${session.inputGainDb !== 0 ? `<p class="adjusted">ADJUSTED \xB7 Analysis Trim ${session.inputGainDb > 0 ? "+" : ""}${session.inputGainDb.toFixed(1)} dB</p>` : ""}</header><section class="grid">
    ${metric(text.integrated, fixed(summary?.loudness.integrated), profile.unit)}${metric(text.program, fixed(summary?.loudness.programIntegrated), profile.unit)}${metric(text.short, fixed(summary?.loudness.shortTerm), "LUFS")}${metric(text.lra, fixed(summary?.loudness.range), "LU")}${metric(text.peak, fixed(summary?.peaks.maxTruePeakDb), "dBTP")}${metric("PLR", fixed(summary?.dynamics.plr), "dB")}
  </section><section class="charts">${chartSvg(frames, profile.targetLufs, theme)}${radarSvg(frames, session, theme)}</section><table><thead><tr><th>Time</th><th>Type</th><th>Severity</th><th>${escapeHtml(text.events)}</th><th>Value</th></tr></thead><tbody>${events.map((event) => `<tr><td>${event.elapsed.toFixed(1)}s</td><td>${escapeHtml(event.type)}</td><td>${escapeHtml(event.severity)}</td><td>${escapeHtml(event.label)}</td><td>${fixed(event.value, 2)}</td></tr>`).join("") || `<tr><td colspan="5">${escapeHtml(text.noEvents)}</td></tr>`}</tbody></table><p><small>${escapeHtml(text.local)}</small></p><footer><a href="${escapeHtml(REPOSITORY_URL)}" target="_blank" rel="noopener noreferrer">${escapeHtml(COPYRIGHT_NOTICE)}</a><span>${escapeHtml(text.independent)}</span></footer></main></body></html>`;
}
function downloadText(filename, type, content) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1e3);
}
export {
  downloadText,
  sessionCsv,
  sessionHtml
};
