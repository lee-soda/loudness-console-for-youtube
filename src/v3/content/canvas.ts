import type { LinearViewport, MeasurementFrame, QCEvent, StandardProfile, ThemeDefinition, VisualizationFrame } from "../types";

function context(canvas: HTMLCanvasElement): { ctx: CanvasRenderingContext2D; width: number; height: number } | null {
  const rect = canvas.getBoundingClientRect(); if (rect.width < 2 || rect.height < 2) return null;
  const dpr = Math.min(devicePixelRatio || 1, 2); const pixelWidth = Math.round(rect.width * dpr); const pixelHeight = Math.round(rect.height * dpr);
  if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) { canvas.width = pixelWidth; canvas.height = pixelHeight; }
  const ctx = canvas.getContext("2d"); if (!ctx) return null; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, width: rect.width, height: rect.height };
}

function clamp(value: number, min: number, max: number): number { return Math.max(min, Math.min(max, value)); }
const spectrogramRasterCache = new WeakMap<HTMLCanvasElement, HTMLCanvasElement>();
const spectrogramColorCache = new Map<string, Uint8ClampedArray>();
function yFor(value: number, min: number, max: number, top: number, bottom: number): number { return bottom - (value - min) / (max - min) * (bottom - top); }
function formatSeconds(value: number): string { if (value >= 3600) return `${(value / 3600).toFixed(value >= 36000 ? 0 : 1)}h`; if (value >= 60) return `${Math.round(value / 60)}m`; return `${Math.round(value)}s`; }

export function continuousBounds(frames: MeasurementFrame[], viewport: LinearViewport): { start: number; end: number; latest: number; earliest: number } {
  const latest = frames.at(-1)?.elapsed ?? 0; const earliest = frames[0]?.elapsed ?? 0;
  const available = Math.max(2, latest - earliest); const span = viewport.timeSpan === Infinity ? available : clamp(viewport.timeSpan, 2, available);
  const requestedEnd = viewport.follow || viewport.timeEnd === null ? latest : viewport.timeEnd;
  const end = clamp(requestedEnd, earliest + Math.min(span, available), Math.max(latest, earliest + span));
  return { start: Math.max(earliest, end - span), end, latest, earliest };
}

export function drawContinuous(canvas: HTMLCanvasElement, frames: MeasurementFrame[], events: QCEvent[], profile: StandardProfile, viewport: LinearViewport, theme: ThemeDefinition): void {
  const value = context(canvas); if (!value) return; const { ctx, width, height } = value;
  const left = 42; const right = width - 10; const top = 10; const bottom = height - 25; const min = viewport.minLu; const max = viewport.maxLu;
  ctx.clearRect(0, 0, width, height); ctx.fillStyle = theme.colors.background; ctx.fillRect(0, 0, width, height);
  if (profile.targetLufs !== null) {
    const bandTop = yFor(profile.targetLufs + profile.toleranceLu, min, max, top, bottom);
    const bandBottom = yFor(profile.targetLufs - profile.toleranceLu, min, max, top, bottom);
    ctx.fillStyle = `${theme.colors.target}18`; ctx.fillRect(left, bandTop, right - left, bandBottom - bandTop);
  }
  ctx.font = '10px "Pretendard Variable", sans-serif'; ctx.textBaseline = "middle";
  const luStep = max - min <= 12 ? 2 : max - min <= 30 ? 3 : 6;
  ctx.textAlign = "right";
  for (let lu = Math.ceil(min / luStep) * luStep; lu <= max; lu += luStep) {
    const y = yFor(lu, min, max, top, bottom); ctx.strokeStyle = theme.colors.grid; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(left, y); ctx.lineTo(right, y); ctx.stroke(); ctx.fillStyle = theme.colors.textMuted; ctx.fillText(String(lu), left - 7, y);
  }
  const bounds = continuousBounds(frames, viewport); const span = Math.max(0.001, bounds.end - bounds.start);
  const xFor = (elapsed: number) => left + (elapsed - bounds.start) / span * (right - left);
  ctx.textAlign = "center"; ctx.textBaseline = "top";
  for (let tick = 0; tick <= 5; tick += 1) {
    const elapsed = bounds.start + span * tick / 5; const x = xFor(elapsed);
    ctx.strokeStyle = theme.colors.grid; ctx.beginPath(); ctx.moveTo(x, top); ctx.lineTo(x, bottom); ctx.stroke();
    ctx.fillStyle = theme.colors.textMuted; ctx.fillText(formatSeconds(elapsed), x, bottom + 6);
  }
  const visible = frames.filter((frame) => frame.elapsed >= bounds.start && frame.elapsed <= bounds.end);
  const drawSeries = (read: (frame: MeasurementFrame) => number | null, color: string, lineWidth: number, dash: number[] = []) => {
    const buckets = new Map<number, { min: number; max: number; last: number }>();
    for (const frame of visible) {
      const metric = read(frame); if (metric === null || !Number.isFinite(metric)) continue;
      const pixel = Math.round(xFor(frame.elapsed)); const current = buckets.get(pixel);
      if (current) { current.min = Math.min(current.min, metric); current.max = Math.max(current.max, metric); current.last = metric; }
      else buckets.set(pixel, { min: metric, max: metric, last: metric });
    }
    ctx.strokeStyle = color; ctx.lineWidth = lineWidth; ctx.setLineDash(dash); ctx.beginPath(); let started = false;
    for (const [pixel, bucket] of buckets) {
      const y = clamp(yFor(bucket.last, min, max, top, bottom), top, bottom);
      if (!started) { ctx.moveTo(pixel, y); started = true; } else ctx.lineTo(pixel, y);
      if (bucket.max - bucket.min > 0.15) { ctx.moveTo(pixel, clamp(yFor(bucket.max, min, max, top, bottom), top, bottom)); ctx.lineTo(pixel, clamp(yFor(bucket.min, min, max, top, bottom), top, bottom)); ctx.moveTo(pixel, y); }
    }
    if (started) ctx.stroke(); ctx.setLineDash([]);
  };
  drawSeries((frame) => frame.loudness.momentary, theme.colors.momentary, 1, [2, 3]);
  drawSeries((frame) => frame.loudness.shortTerm, theme.colors.shortTerm, 1.8);
  drawSeries((frame) => frame.loudness.integrated, theme.colors.integrated, 2.2);
  if (profile.targetLufs !== null) {
    const y = yFor(profile.targetLufs, min, max, top, bottom); ctx.setLineDash([6, 5]); ctx.strokeStyle = theme.colors.target; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(left, y); ctx.lineTo(right, y); ctx.stroke(); ctx.setLineDash([]);
  }
  for (const event of events.filter((item) => item.elapsed >= bounds.start && item.elapsed <= bounds.end)) {
    const x = xFor(event.elapsed); ctx.fillStyle = event.severity === "error" ? theme.colors.error : event.severity === "warning" ? theme.colors.warning : theme.colors.shortTerm;
    ctx.beginPath(); ctx.moveTo(x, bottom + 2); ctx.lineTo(x - 3, bottom + 9); ctx.lineTo(x + 3, bottom + 9); ctx.closePath(); ctx.fill();
  }
  if (!viewport.follow && bounds.latest > bounds.end + 0.1) {
    ctx.fillStyle = theme.colors.shortTerm; ctx.beginPath(); ctx.moveTo(right, top + 6); ctx.lineTo(right - 9, top + 1); ctx.lineTo(right - 9, top + 11); ctx.closePath(); ctx.fill();
  }
}

export function drawRadar(canvas: HTMLCanvasElement, frames: MeasurementFrame[], events: QCEvent[], profile: StandardProfile, seconds: number, theme: ThemeDefinition): void {
  const value = context(canvas); if (!value) return; const { ctx, width, height } = value; const cx = width / 2; const cy = height / 2 + 2;
  const radius = Math.max(35, Math.min(width, height) * 0.39); const inner = radius * 0.22; const latest = frames.at(-1)?.elapsed ?? 0; const start = Math.max(0, latest - seconds * 2);
  ctx.clearRect(0, 0, width, height); ctx.fillStyle = theme.colors.background; ctx.fillRect(0, 0, width, height);
  ctx.strokeStyle = theme.colors.grid; ctx.lineWidth = 1;
  for (let ring = 1; ring <= 4; ring += 1) { ctx.beginPath(); ctx.arc(cx, cy, inner + (radius - inner) * ring / 4, 0, Math.PI * 2); ctx.stroke(); }
  const radial = (loudness: number) => inner + clamp((loudness - profile.scaleMin) / (profile.scaleMax - profile.scaleMin), 0, 1) * (radius - inner);
  if (profile.targetLufs !== null) {
    ctx.strokeStyle = `${theme.colors.target}66`; ctx.lineWidth = Math.max(3, radial(profile.targetLufs + profile.toleranceLu) - radial(profile.targetLufs - profile.toleranceLu));
    ctx.beginPath(); ctx.arc(cx, cy, radial(profile.targetLufs), 0, Math.PI * 2); ctx.stroke();
  }
  const visible = frames.filter((frame) => frame.elapsed >= start && frame.loudness.shortTerm !== null);
  const drawRevolution = (age: 0 | 1) => {
    const revolution = visible.filter((frame) => Math.floor((latest - frame.elapsed) / seconds) === age); if (revolution.length < 2) return;
    ctx.beginPath(); ctx.moveTo(cx, cy);
    for (const frame of revolution) {
      const angle = -Math.PI / 2 + (frame.elapsed % seconds) / seconds * Math.PI * 2; const r = radial(frame.loudness.shortTerm!);
      ctx.lineTo(cx + Math.cos(angle) * r, cy + Math.sin(angle) * r);
    }
    ctx.closePath(); ctx.fillStyle = `${theme.colors.shortTerm}${age ? "20" : "50"}`; ctx.fill();
    ctx.strokeStyle = `${theme.colors.shortTerm}${age ? "55" : "dd"}`; ctx.lineWidth = age ? 1 : 1.5; ctx.stroke();
  };
  drawRevolution(1); drawRevolution(0);
  ctx.font = '9px "Pretendard Variable", sans-serif'; ctx.fillStyle = theme.colors.textMuted; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  for (let tick = 0; tick < 12; tick += 1) {
    const angle = -Math.PI / 2 + tick / 12 * Math.PI * 2; const outer = radius + 7; const innerTick = radius + (tick % 3 === 0 ? 0 : 3);
    ctx.strokeStyle = theme.colors.textMuted; ctx.beginPath(); ctx.moveTo(cx + Math.cos(angle) * innerTick, cy + Math.sin(angle) * innerTick); ctx.lineTo(cx + Math.cos(angle) * outer, cy + Math.sin(angle) * outer); ctx.stroke();
    if (tick % 3 === 0) ctx.fillText(formatSeconds(seconds * tick / 12), cx + Math.cos(angle) * (radius + 20), cy + Math.sin(angle) * (radius + 20));
  }
  ctx.strokeStyle = theme.colors.target; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx, cy - radius - 9); ctx.lineTo(cx, cy - radius + 6); ctx.stroke();
  const current = frames.at(-1); const momentary = current?.loudness.momentary;
  if (momentary !== null && momentary !== undefined) {
    const normalized = clamp((momentary - profile.scaleMin) / (profile.scaleMax - profile.scaleMin), 0, 1);
    ctx.strokeStyle = theme.colors.momentary; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(cx, cy, radius + 10, -Math.PI / 2, -Math.PI / 2 + normalized * Math.PI * 2); ctx.stroke();
  }
  for (const event of events.filter((event) => event.elapsed >= latest - seconds)) {
    const angle = -Math.PI / 2 + (event.elapsed % seconds) / seconds * Math.PI * 2; ctx.fillStyle = event.severity === "error" ? theme.colors.error : event.severity === "warning" ? theme.colors.warning : theme.colors.shortTerm;
    ctx.beginPath(); ctx.arc(cx + Math.cos(angle) * (radius + 10), cy + Math.sin(angle) * (radius + 10), 2.5, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = theme.colors.textMuted; ctx.font = '9px "Pretendard Variable", sans-serif'; ctx.fillText("INTEGRATED", cx, cy - 15);
  ctx.fillStyle = theme.colors.integrated; ctx.font = '700 26px "Pretendard Variable", sans-serif'; ctx.fillText(Number.isFinite(current?.loudness.integrated) ? current!.loudness.integrated!.toFixed(1) : "--.-", cx, cy + 8);
  ctx.fillStyle = theme.colors.textMuted; ctx.font = '10px "Pretendard Variable", sans-serif'; ctx.fillText(formatSeconds(latest), cx, cy + 29);
}

const OCTAVES = [20,25,31.5,40,50,63,80,100,125,160,200,250,315,400,500,630,800,1000,1250,1600,2000,2500,3150,4000,5000,6300,8000,10000,12500,16000,20000];
function logBin(frequency: number, length: number): number { return clamp(Math.round(Math.log(frequency / 20) / Math.log(1000) * (length - 1)), 0, length - 1); }

export function drawRta(canvas: HTMLCanvasElement, frame: VisualizationFrame | null, theme: ThemeDefinition): void {
  const value = context(canvas); if (!value) return; const { ctx, width, height } = value; ctx.clearRect(0,0,width,height); ctx.fillStyle=theme.colors.background;ctx.fillRect(0,0,width,height);
  if (!frame) return; const barWidth = width / OCTAVES.length;
  OCTAVES.forEach((frequency, index) => {
    const db = frame.frequencyDb[logBin(frequency, frame.frequencyDb.length)] ?? -120; const ratio = clamp((db + 84) / 84, 0, 1); const h = ratio * (height - 22);
    ctx.fillStyle = db > -12 ? theme.colors.error : db > -24 ? theme.colors.warning : theme.colors.shortTerm; ctx.fillRect(index * barWidth + 1, height - 19 - h, Math.max(1, barWidth - 2), h);
    if (index % 4 === 0) { ctx.fillStyle=theme.colors.textMuted;ctx.font='9px "Pretendard Variable",sans-serif';ctx.fillText(frequency>=1000?`${frequency/1000}k`:String(frequency),index*barWidth,height-5); }
  });
}

export function drawScope(canvas: HTMLCanvasElement, frame: VisualizationFrame | null, theme: ThemeDefinition): void {
  const value=context(canvas);if(!value)return;const{ctx,width,height}=value;ctx.clearRect(0,0,width,height);ctx.fillStyle=theme.colors.background;ctx.fillRect(0,0,width,height);
  ctx.strokeStyle=theme.colors.grid;ctx.beginPath();ctx.moveTo(0,height/2);ctx.lineTo(width,height/2);ctx.stroke();if(!frame?.waveform.length)return;
  ctx.strokeStyle=theme.colors.shortTerm;ctx.lineWidth=1.2;ctx.beginPath();frame.waveform.forEach((sample,index)=>{const x=index/(frame.waveform.length-1)*width;const y=height/2-sample*height*.42;if(index===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);});ctx.stroke();
}

function spectrogramColors(theme: ThemeDefinition, floor: number, ceiling: number): Uint8ClampedArray {
  const key = `${theme.id}:${floor}:${ceiling}`; const cached = spectrogramColorCache.get(key); if (cached) return cached;
  if (spectrogramColorCache.size > 32) spectrogramColorCache.clear();
  const result = new Uint8ClampedArray(256 * 4);
  const parse = (hex: string): [number, number, number] => {
    const value = hex.replace("#", "");
    return [Number.parseInt(value.slice(0, 2), 16), Number.parseInt(value.slice(2, 4), 16), Number.parseInt(value.slice(4, 6), 16)];
  };
  const stops = [theme.colors.background, theme.colors.stereo, theme.colors.shortTerm, theme.colors.integrated, theme.colors.warning, theme.colors.text].map(parse);
  for (let index = 0; index < 256; index += 1) {
    const position = index / 255 * (stops.length - 1); const from = Math.min(stops.length - 2, Math.floor(position)); const amount = position - from;
    const offset = index * 4;
    result[offset] = Math.round(stops[from][0] + (stops[from + 1][0] - stops[from][0]) * amount);
    result[offset + 1] = Math.round(stops[from][1] + (stops[from + 1][1] - stops[from][1]) * amount);
    result[offset + 2] = Math.round(stops[from][2] + (stops[from + 1][2] - stops[from][2]) * amount);
    result[offset + 3] = 255;
  }
  spectrogramColorCache.set(key, result); return result;
}

export function drawSpectrogram(canvas: HTMLCanvasElement, history: number[][], _seconds: number, theme: ThemeDefinition, floor = -100, ceiling = -20): void {
  const value=context(canvas);if(!value)return;const{ctx,width,height}=value;const bottom=height-22;const left=2;const right=width-2;
  ctx.clearRect(0,0,width,height);ctx.fillStyle=theme.colors.background;ctx.fillRect(0,0,width,height);const plotHeight=bottom-2;
  if(history.length){const rows=Math.min(history.length,Math.max(1,Math.floor(plotHeight)));let raster=spectrogramRasterCache.get(canvas);if(!raster){raster=document.createElement("canvas");spectrogramRasterCache.set(canvas,raster);}if(raster.width!==256)raster.width=256;if(raster.height!==rows)raster.height=rows;const rasterContext=raster.getContext("2d")!;const image=rasterContext.createImageData(256,rows);const pixels=image.data;const colors=spectrogramColors(theme,floor,ceiling);const span=Math.max(1,ceiling-floor);for(let row=0;row<rows;row+=1){const from=Math.floor(row*history.length/rows);const to=Math.max(from+1,Math.floor((row+1)*history.length/rows));for(let bin=0;bin<256;bin+=1){let db=-120;for(let source=from;source<to;source+=1)db=Math.max(db,history[source]?.[bin]??-120);const color=Math.round(clamp((db-floor)/span,0,1)*255)*4;const offset=(row*256+bin)*4;pixels[offset]=colors[color];pixels[offset+1]=colors[color+1];pixels[offset+2]=colors[color+2];pixels[offset+3]=255;}}rasterContext.putImageData(image,0,0);ctx.imageSmoothingEnabled=false;ctx.drawImage(raster,left,2,right-left,plotHeight);}
  const labels=[20,50,100,200,500,1000,2000,5000,10000,20000];ctx.font='8px "Pretendard Variable",sans-serif';ctx.textBaseline="top";
  labels.forEach((frequency,index)=>{const x=left+Math.log(frequency/20)/Math.log(1000)*(right-left);ctx.strokeStyle=`${theme.colors.grid}aa`;ctx.beginPath();ctx.moveTo(x,2);ctx.lineTo(x,bottom);ctx.stroke();ctx.fillStyle=theme.colors.textMuted;ctx.textAlign=index===0?"left":index===labels.length-1?"right":"center";const label=frequency>=1000?`${frequency/1000}k`:String(frequency);ctx.fillText(index===labels.length-1?`${label} Hz`:label,x,bottom+5);});
}

export function drawStereo(canvas: HTMLCanvasElement, frame: VisualizationFrame | null, theme: ThemeDefinition): void {
  const value=context(canvas);if(!value)return;const{ctx,width,height}=value;const cx=width/2,cy=height/2,r=Math.min(width,height)*.4;ctx.clearRect(0,0,width,height);ctx.fillStyle=theme.colors.background;ctx.fillRect(0,0,width,height);
  ctx.strokeStyle=theme.colors.grid;ctx.lineWidth=1;for(let i=1;i<=4;i++){ctx.beginPath();ctx.arc(cx,cy,r*i/4,0,Math.PI*2);ctx.stroke();}ctx.beginPath();ctx.moveTo(cx-r,cy);ctx.lineTo(cx+r,cy);ctx.moveTo(cx,cy-r);ctx.lineTo(cx,cy+r);ctx.stroke();if(!frame)return;
  ctx.globalCompositeOperation="lighter";frame.stereoPoints.forEach(([side,mid],index)=>{const age=index/frame.stereoPoints.length;ctx.fillStyle=`${theme.colors.stereo}${Math.round((.12+age*.62)*255).toString(16).padStart(2,"0")}`;ctx.fillRect(cx+side*r-1,cy-mid*r-1,2,2);});ctx.globalCompositeOperation="source-over";
  ctx.fillStyle=theme.colors.textMuted;ctx.font='10px "Pretendard Variable",sans-serif';ctx.fillText("L",cx-r-14,cy);ctx.fillText("R",cx+r+7,cy);ctx.fillText("M",cx-4,cy-r-7);
}
