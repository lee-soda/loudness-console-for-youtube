import { getTheme } from "./themes";
import { COPYRIGHT_NOTICE, INDEPENDENCE_NOTICE, PRODUCT_NAME, PRODUCT_VERSION_LABEL, REPOSITORY_URL } from "./branding";
import type { Language, MeasurementFrame, QCEvent, SessionRecord, ThemeDefinition } from "./types";

function escapeHtml(value: unknown): string {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[char]!));
}

function fixed(value: number | null | undefined, digits = 1): string { return Number.isFinite(value) ? Number(value).toFixed(digits) : ""; }

export function sessionCsv(frames: MeasurementFrame[]): string {
  const header = ["schema_version", "capture_epoch", "sequence", "sample_rate", "timestamp", "elapsed_s", "momentary_lufs", "short_term_lufs", "integrated_lufs", "program_integrated_lufs", "dialogue_integrated_lkfs", "lra_lu", "true_peak_dbtp", "max_true_peak_dbtp", "rms_dbfs", "vu", "plr_db", "psr_db", "correlation", "width", "balance_db", "compliance_state"];
  const rows = frames.map((frame) => [
    2, frame.captureEpoch, frame.sequence, frame.sampleRate, frame.wallClock, frame.elapsed.toFixed(3), fixed(frame.loudness.momentary, 2), fixed(frame.loudness.shortTerm, 2), fixed(frame.loudness.integrated, 2),
    fixed(frame.loudness.programIntegrated, 2), fixed(frame.loudness.dialogueIntegrated, 2), fixed(frame.loudness.range, 2), fixed(frame.peaks.truePeakDb, 2),
    fixed(frame.peaks.maxTruePeakDb, 2), fixed(frame.dynamics.rmsDb, 2), fixed(frame.dynamics.vu, 2), fixed(frame.dynamics.plr, 2), fixed(frame.dynamics.psr, 2),
    fixed(frame.stereo.correlation, 3), fixed(frame.stereo.width, 3), fixed(frame.stereo.balanceDb, 2), frame.config.complianceState
  ].map((value) => `"${String(value).replaceAll("\"", "\"\"")}"`).join(","));
  return [header.join(","), ...rows].join("\n");
}

function chartSvg(frames: MeasurementFrame[], target: number | null, theme: ThemeDefinition): string {
  const values = frames.filter((frame) => frame.loudness.shortTerm !== null); if (values.length < 2) return "<p>No continuous data recorded.</p>";
  const width = 1000; const height = 270; const min = -48; const max = 0;
  const points = (key: "momentary" | "shortTerm" | "integrated") => values.map((frame, index) => {
    const metric = frame.loudness[key] ?? min; const x = index / (values.length - 1) * width; const y = height - (metric - min) / (max - min) * height;
    return `${x.toFixed(1)},${Math.max(0, Math.min(height, y)).toFixed(1)}`;
  }).join(" ");
  const targetY = target === null ? null : height - (target - min) / (max - min) * height; const c = theme.colors;
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Continuous loudness chart"><rect width="100%" height="100%" fill="${c.background}"/>
    ${[-42,-36,-30,-24,-18,-12,-6].map((db) => `<line x1="0" y1="${height-(db-min)/(max-min)*height}" x2="${width}" y2="${height-(db-min)/(max-min)*height}" stroke="${c.grid}"/><text x="8" y="${height-(db-min)/(max-min)*height-4}" fill="${c.textMuted}" font-size="11">${db}</text>`).join("")}
    ${targetY === null ? "" : `<line x1="0" y1="${targetY}" x2="${width}" y2="${targetY}" stroke="${c.target}" stroke-dasharray="8 6"/>`}
    <polyline points="${points("momentary")}" fill="none" stroke="${c.momentary}" stroke-width="1" stroke-dasharray="2 3"/><polyline points="${points("shortTerm")}" fill="none" stroke="${c.shortTerm}" stroke-width="2"/><polyline points="${points("integrated")}" fill="none" stroke="${c.integrated}" stroke-width="2.5"/></svg>`;
}

function radarSvg(frames: MeasurementFrame[], session: SessionRecord, theme: ThemeDefinition): string {
  const values = frames.filter((frame) => frame.loudness.shortTerm !== null); const size = 420; const center = size / 2; const radius = 165; const inner = 48; const duration = Math.max(60, session.radarSeconds || 300); const latest = values.at(-1)?.elapsed ?? 0;
  const recent = values.filter((frame) => frame.elapsed >= latest - duration); const scale = (metric: number) => inner + Math.max(0, Math.min(1, (metric-session.profile.scaleMin)/(session.profile.scaleMax-session.profile.scaleMin)))*(radius-inner);
  const points = recent.map((frame) => { const angle=-Math.PI/2+(frame.elapsed%duration)/duration*Math.PI*2;const r=scale(frame.loudness.shortTerm!);return`${(center+Math.cos(angle)*r).toFixed(1)},${(center+Math.sin(angle)*r).toFixed(1)}`; }).join(" ");
  const c=theme.colors;return`<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Loudness radar"><rect width="100%" height="100%" fill="${c.background}"/>${[.25,.5,.75,1].map((ratio)=>`<circle cx="${center}" cy="${center}" r="${inner+(radius-inner)*ratio}" fill="none" stroke="${c.grid}"/>`).join("")}<polygon points="${center},${center} ${points}" fill="${c.shortTerm}44" stroke="${c.shortTerm}" stroke-width="2"/><line x1="${center}" y1="${center-radius-10}" x2="${center}" y2="${center-radius+8}" stroke="${c.target}" stroke-width="3"/><text x="${center}" y="${center-8}" fill="${c.textMuted}" font-size="12" text-anchor="middle">INTEGRATED</text><text x="${center}" y="${center+24}" fill="${c.integrated}" font-size="32" font-weight="700" text-anchor="middle">${fixed(session.summary?.loudness.integrated)||"--.-"}</text></svg>`;
}

const REPORT_TEXT = {
  ko: { report: "라우드니스 리포트", integrated: "통합", program: "프로그램", short: "단기", lra: "라우드니스 범위", peak: "최대 트루 피크", events: "QC 이벤트", noEvents: "QC 이벤트 없음", local: "오디오는 로컬에서 처리되었으며 이 리포트에 포함되지 않았습니다.", independent: "YouTube 또는 Google과 제휴하거나 보증받은 제품이 아닌 독립 프로젝트입니다." },
  en: { report: "Loudness report", integrated: "Integrated", program: "Program", short: "Short-term", lra: "Loudness range", peak: "True Peak Max", events: "QC events", noEvents: "No QC events", local: "Audio was processed locally and was not included in this report.", independent: INDEPENDENCE_NOTICE },
  ja: { report: "ラウドネスレポート", integrated: "統合", program: "プログラム", short: "ショートターム", lra: "ラウドネスレンジ", peak: "最大トゥルーピーク", events: "QCイベント", noEvents: "QCイベントなし", local: "音声はローカルで処理され、このレポートには含まれていません。", independent: "YouTube または Google と提携・承認された製品ではない独立プロジェクトです。" }
};

export function sessionHtml(session: SessionRecord, frames: MeasurementFrame[], events: QCEvent[], selectedTheme?: ThemeDefinition, selectedLanguage?: Language, fontDataUrl?: string): string {
  const theme = selectedTheme ?? getTheme(session.themeId); const language = selectedLanguage ?? session.language ?? "ko"; const text = REPORT_TEXT[language]; const c = theme.colors;
  const summary = session.summary ?? frames.at(-1) ?? null; const profile = session.profile;
  const metric = (label: string, value: string, unit: string) => `<div class="metric"><span>${escapeHtml(label)}</span><strong>${escapeHtml(value || "--.-")}</strong><small>${escapeHtml(unit)}</small></div>`;
  const fontFace = fontDataUrl ? `@font-face{font-family:"Pretendard Variable";src:url("${escapeHtml(fontDataUrl)}") format("woff2");font-style:normal;font-weight:45 920;font-display:swap}` : "";
  return `<!doctype html><html lang="${language}"><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; font-src data:; img-src data:; base-uri 'none'; form-action 'none'"><meta name="viewport" content="width=device-width"><meta name="youtube-loudness-schema" content="2"><title>${escapeHtml(text.report)} - ${escapeHtml(session.title)}</title><style>
    ${fontFace}:root{color-scheme:dark;font-family:"Pretendard Variable",Pretendard,sans-serif;background:${c.background};color:${c.text}}body{margin:0;padding:32px;background:${c.background}}main{max-width:1120px;margin:auto}header{border-bottom:1px solid ${c.border};padding-bottom:20px}h1{font-size:24px;margin:0 0 8px}p,small,span{color:${c.textMuted}}a{color:${c.text};text-decoration:none}a:hover,a:focus{text-decoration:underline;color:${c.shortTerm}}.grid{display:grid;grid-template-columns:repeat(6,1fr);gap:1px;background:${c.border};margin:28px 0}.metric{background:${c.surface};padding:16px}.metric span,.metric small{display:block;font-size:11px;text-transform:uppercase}.metric strong{display:block;color:${c.integrated};font-size:30px;margin:8px 0}.charts{display:grid;grid-template-columns:minmax(0,2fr) minmax(280px,1fr);gap:16px}.charts svg{width:100%;height:100%;border:1px solid ${c.border}}table{width:100%;border-collapse:collapse;margin-top:28px}th,td{text-align:left;border-bottom:1px solid ${c.grid};padding:10px;font-size:12px}th{color:${c.textMuted}}.adjusted{color:${c.warning};font-weight:700}footer{display:flex;justify-content:space-between;gap:16px;margin-top:28px;padding-top:14px;border-top:1px solid ${c.border};font-size:11px}@media(max-width:800px){.grid{grid-template-columns:repeat(2,1fr)}.charts{grid-template-columns:1fr}footer{display:block}}
  </style></head><body><main><header><h1>${escapeHtml(session.title)}</h1><p>${escapeHtml(PRODUCT_NAME)} · ${escapeHtml(PRODUCT_VERSION_LABEL)} · ${escapeHtml(profile.name)} · ${new Date(session.startedAt).toLocaleString(language)} · decoded YouTube tab PCM · schema v2</p>${session.inputGainDb!==0?`<p class="adjusted">ADJUSTED · Analysis Trim ${session.inputGainDb>0?"+":""}${session.inputGainDb.toFixed(1)} dB</p>`:""}</header><section class="grid">
    ${metric(text.integrated, fixed(summary?.loudness.integrated), profile.unit)}${metric(text.program, fixed(summary?.loudness.programIntegrated), profile.unit)}${metric(text.short, fixed(summary?.loudness.shortTerm), "LUFS")}${metric(text.lra, fixed(summary?.loudness.range), "LU")}${metric(text.peak, fixed(summary?.peaks.maxTruePeakDb), "dBTP")}${metric("PLR", fixed(summary?.dynamics.plr), "dB")}
  </section><section class="charts">${chartSvg(frames, profile.targetLufs,theme)}${radarSvg(frames,session,theme)}</section><table><thead><tr><th>Time</th><th>Type</th><th>Severity</th><th>${escapeHtml(text.events)}</th><th>Value</th></tr></thead><tbody>${events.map((event) => `<tr><td>${event.elapsed.toFixed(1)}s</td><td>${escapeHtml(event.type)}</td><td>${escapeHtml(event.severity)}</td><td>${escapeHtml(event.label)}</td><td>${fixed(event.value,2)}</td></tr>`).join("") || `<tr><td colspan="5">${escapeHtml(text.noEvents)}</td></tr>`}</tbody></table><p><small>${escapeHtml(text.local)}</small></p><footer><a href="${escapeHtml(REPOSITORY_URL)}" target="_blank" rel="noopener noreferrer">${escapeHtml(COPYRIGHT_NOTICE)}</a><span>${escapeHtml(text.independent)}</span></footer></main></body></html>`;
}

export function downloadText(filename: string, type: string, content: string): void {
  const url = URL.createObjectURL(new Blob([content], { type })); const anchor = document.createElement("a"); anchor.href = url; anchor.download = filename; anchor.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
