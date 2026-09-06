import { render } from "preact";
import { useCallback, useEffect, useMemo, useRef, useState } from "preact/hooks";
import { Activity, CircleCheck, CircleHelp, CircleStop, Download, Gauge, Keyboard, Languages, Maximize2, MessageSquare, Minimize2, Minus, PictureInPicture2, Plus, Radio, RotateCcw, Settings, Volume1, Volume2, VolumeX, X } from "lucide-preact";
import { strings, type UiStrings } from "../i18n";
import { PROFILES, getProfile } from "../presets";
import { downloadText, sessionCsv, sessionHtml } from "../reports";
import { classifySimpleLoudness, type SimpleLoudnessLevel } from "../simple-mode";
import { DEFAULT_THEME_ID, getTheme, THEMES, themeVariables } from "../themes";
import { COPYRIGHT_NOTICE, PRODUCT_NAME, PRODUCT_VERSION_LABEL, REPOSITORY_URL } from "../branding";
import type { ContinuousMode, Language, LinearViewport, MeasurementFrame, PlaybackState, QCEvent, SessionRecord, SessionState, StandardProfile, ThemeDefinition, ThemeId, UiMode, VisualizationFrame } from "../types";
import { parseYouTubeVideoId } from "../youtube";
import { MAX_RENDER_ARCHIVE_FRAMES } from "../limits";
import { continuousBounds, drawContinuous, drawRadar, drawRta, drawScope, drawSpectrogram, drawStereo } from "./canvas";
import { CONSOLE_STYLES } from "./styles";

declare global { interface Window { documentPictureInPicture?: { requestWindow(options: { width: number; height: number }): Promise<Window> } } }

const rootId = "youtube-loudness-console-v4";
document.getElementById("youtube-loudness-console-v3")?.remove();
document.getElementById(rootId)?.remove();
const host = document.createElement("div"); host.id = rootId; document.documentElement.append(host);
const ownerToken = crypto.randomUUID();
host.dataset.ownerToken = ownerToken;
const ownedHost = host;
const shadow = host.attachShadow({ mode: "closed" });
for (const type of ["click", "input", "change", "submit", "keydown", "pointerdown"] as const) {
  shadow.addEventListener(type, (event) => { if (!event.isTrusted) { event.preventDefault(); event.stopImmediatePropagation(); } }, true);
}
let retireCallback: (() => void) | null = null;
let retired = false;

function retireExtensionContext(): void {
  if (retired) return;
  retired = true;
  queueMicrotask(() => {
    try { retireCallback?.(); } catch { /* The detached tree is already inert. */ }
    if (ownedHost.dataset.ownerToken === ownerToken) ownedHost.remove();
  });
}

function extensionApiAvailable(): boolean {
  try { return typeof chrome !== "undefined" && Boolean(chrome.runtime?.id); }
  catch { return false; }
}

async function runtimeMessage<T = any>(message: unknown): Promise<T | undefined> {
  try {
    if (!extensionApiAvailable() || !chrome.runtime?.sendMessage) { retireExtensionContext(); return undefined; }
    return await chrome.runtime.sendMessage(message) as T;
  } catch (error) {
    if (!extensionApiAvailable() || String(error).includes("Extension context invalidated")) retireExtensionContext();
    return undefined;
  }
}

async function localStorageGet(keys: string[]): Promise<Record<string, any>> {
  try {
    if (!extensionApiAvailable()) { retireExtensionContext(); return {}; }
    const area = chrome.storage?.local;
    return area ? await area.get(keys) : {};
  } catch (error) {
    if (!extensionApiAvailable() || String(error).includes("Extension context invalidated")) retireExtensionContext();
    return {};
  }
}

async function localStorageSet(values: Record<string, unknown>): Promise<void> {
  try {
    if (!extensionApiAvailable()) { retireExtensionContext(); return; }
    const area = chrome.storage?.local;
    if (area) await area.set(values);
  } catch (error) {
    if (!extensionApiAvailable() || String(error).includes("Extension context invalidated")) retireExtensionContext();
  }
}

function runtimeUrl(path: string): string {
  try {
    if (!extensionApiAvailable()) { retireExtensionContext(); return ""; }
    return chrome.runtime.getURL(path);
  } catch { retireExtensionContext(); return ""; }
}

let reportFontDataPromise: Promise<string> | null = null;

function reportFontDataUrl(): Promise<string> {
  if (reportFontDataPromise) return reportFontDataPromise;
  reportFontDataPromise = (async () => {
    const url = runtimeUrl("dist/assets/PretendardVariable.woff2");
    if (!url) return "";
    const response = await fetch(url);
    if (!response.ok) return "";
    const bytes = new Uint8Array(await response.arrayBuffer());
    const chunks: string[] = [];
    for (let offset = 0; offset < bytes.length; offset += 0x8000) {
      chunks.push(String.fromCharCode(...bytes.subarray(offset, offset + 0x8000)));
    }
    return `data:font/woff2;base64,${btoa(chunks.join(""))}`;
  })().catch(() => "");
  return reportFontDataPromise;
}

function number(value: number | null | undefined, digits = 1): string { return Number.isFinite(value) ? Number(value).toFixed(digits) : "--.-"; }
function percentDb(value: number | null | undefined, min = -60, max = 0): number { return Number.isFinite(value) ? Math.max(0, Math.min(100, (Number(value) - min) / (max - min) * 100)) : 0; }
function formatTime(value: number | null | undefined): string { if (!Number.isFinite(value)) return "--:--:--"; const seconds = Math.max(0, Math.floor(Number(value))); return [Math.floor(seconds/3600),Math.floor(seconds/60)%60,seconds%60].map((part)=>String(part).padStart(2,"0")).join(":"); }
function locale(language: Language): string { return language === "ko" ? "ko-KR" : language === "ja" ? "ja-JP" : "en-US"; }
function clamp(value: number, min: number, max: number): number { return Math.max(min, Math.min(max, value)); }

function cleanYouTubeTitle(value: string | null | undefined): string {
  return (value ?? "").replace(/^\(\d+\)\s*/, "").replace(/\s*-\s*YouTube\s*$/, "").trim();
}

function readYouTubeTitle(): string {
  const candidates = [
    document.querySelector("ytd-watch-metadata h1 yt-formatted-string")?.textContent,
    document.querySelector("ytd-watch-flexy #title h1 yt-formatted-string")?.textContent,
    document.querySelector('meta[name="title"]')?.getAttribute("content"),
    document.querySelector('meta[property="og:title"]')?.getAttribute("content"),
    document.title
  ];
  return (candidates.map(cleanYouTubeTitle).find((title)=>title&&title!=="YouTube") ?? cleanYouTubeTitle(document.title)) || "YouTube";
}

function readPlayback(dialogueActive: boolean): PlaybackState {
  const video = document.querySelector("video"); const duration = Number.isFinite(video?.duration) ? video!.duration : null;
  const liveByUi = Boolean(document.querySelector(".ytp-live, .ytp-live-badge, .ytp-live-badge-expanded, .ytp-live-badge.ytp-button"));
  const liveEdge = video?.seekable?.length ? video.seekable.end(video.seekable.length - 1) : null; const currentTime = Number.isFinite(video?.currentTime) ? video!.currentTime : null;
  const isLive = liveByUi || video?.duration === Infinity; const player = document.querySelector("#movie_player");
  return {
    title: readYouTubeTitle(), url: location.href, videoId: parseYouTubeVideoId(location.href), currentTime,
    duration, liveEdge, dvrOffset: isLive && liveEdge !== null && currentTime !== null ? Math.max(0, liveEdge-currentTime) : null,
    isLive, paused: video?.paused ?? true, isAd: Boolean(document.querySelector(".ad-showing, .ytp-ad-player-overlay, .video-ads.ytp-ad-module:not(:empty)")),
    adDetectionAvailable: Boolean(player), dialogueActive, volume: video?.volume ?? null, muted: video?.muted ?? null, updatedAt: Date.now()
  };
}

type VisualizationSubscription = (listener: (frame: VisualizationFrame) => void) => () => void;

function CanvasPanel({ kind, subscribe, spectrogramSeconds, spectrogramFloor, spectrogramCeiling, theme, sessionId }: { kind: string; subscribe: VisualizationSubscription; spectrogramSeconds: number; spectrogramFloor: number; spectrogramCeiling: number; theme: ThemeDefinition; sessionId?: string }) {
  const ref = useRef<HTMLCanvasElement>(null); const history = useRef<number[][]>([]); const lastSequence = useRef(-1);
  useEffect(() => { history.current = []; lastSequence.current = -1; }, [sessionId]);
  useEffect(() => {
    let animation = 0; let latest: VisualizationFrame | null = null;
    const draw = () => { animation = 0; if(!ref.current)return;if(kind==="rta")drawRta(ref.current,latest,theme);if(kind==="scope")drawScope(ref.current,latest,theme);if(kind==="spectrogram")drawSpectrogram(ref.current,history.current,spectrogramSeconds,theme,spectrogramFloor,spectrogramCeiling); };
    const unsubscribe = subscribe((visualization) => {
      if (visualization.sequence <= lastSequence.current) return;
      lastSequence.current = visualization.sequence; latest = visualization;
      if (kind === "spectrogram") { history.current.push(visualization.frequencyDb); const maxRows = Math.ceil(spectrogramSeconds * 15); if (history.current.length > maxRows) history.current.splice(0, history.current.length - maxRows); }
      if (!animation) animation = requestAnimationFrame(draw);
    });
    return()=>{unsubscribe();if(animation)cancelAnimationFrame(animation);};
  }, [kind, subscribe, spectrogramSeconds, spectrogramFloor, spectrogramCeiling, theme]);
  return <canvas class="canvas" ref={ref}/>;
}

function LinearCanvas({ frames, events, profile, viewport, setViewport, theme }: { frames: MeasurementFrame[]; events: QCEvent[]; profile: StandardProfile; viewport: LinearViewport; setViewport: (next: LinearViewport) => void; theme: ThemeDefinition }) {
  const ref=useRef<HTMLCanvasElement>(null); const drag=useRef<{x:number;y:number;viewport:LinearViewport}|null>(null);
  useEffect(()=>{const id=requestAnimationFrame(()=>{if(ref.current)drawContinuous(ref.current,frames,events,profile,viewport,theme);});return()=>cancelAnimationFrame(id);},[frames,events,profile,viewport,theme]);
  const zoom = (event: WheelEvent) => {
    event.preventDefault(); const canvas=ref.current;if(!canvas)return;const rect=canvas.getBoundingClientRect();const factor=Math.exp(event.deltaY*.0015);
    if(event.shiftKey){const span=viewport.maxLu-viewport.minLu;const nextSpan=clamp(span*factor,6,73);const ratio=clamp((event.clientY-rect.top-10)/Math.max(1,rect.height-35),0,1);const anchor=viewport.maxLu-ratio*span;let max=anchor+ratio*nextSpan;let min=max-nextSpan;if(max>3){min-=max-3;max=3;}if(min< -70){max+=-70-min;min=-70;}setViewport({...viewport,minLu:min,maxLu:max});return;}
    const bounds=continuousBounds(frames,viewport);const available=Math.max(2,bounds.latest-bounds.earliest);const current=Math.max(2,bounds.end-bounds.start);const nextSpan=clamp(current*factor,2,available);const ratio=clamp((event.clientX-rect.left-42)/Math.max(1,rect.width-52),0,1);const anchor=bounds.start+ratio*current;let end=anchor+(1-ratio)*nextSpan;end=clamp(end,bounds.earliest+nextSpan,Math.max(bounds.latest,bounds.earliest+nextSpan));setViewport({...viewport,timeSpan:nextSpan,timeEnd:end,follow:false});
  };
  const pointerDown=(event:PointerEvent)=>{drag.current={x:event.clientX,y:event.clientY,viewport:{...viewport}};(event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);};
  const pointerMove=(event:PointerEvent)=>{if(!drag.current||!ref.current)return;const rect=ref.current.getBoundingClientRect();const initial=drag.current.viewport;const bounds=continuousBounds(frames,initial);const timeShift=-(event.clientX-drag.current.x)/Math.max(1,rect.width-52)*(bounds.end-bounds.start);const luShift=(event.clientY-drag.current.y)/Math.max(1,rect.height-35)*(initial.maxLu-initial.minLu);let min=initial.minLu+luShift;let max=initial.maxLu+luShift;if(max>3){min-=max-3;max=3;}if(min< -70){max+=-70-min;min=-70;}setViewport({...initial,timeEnd:clamp(bounds.end+timeShift,bounds.earliest+(bounds.end-bounds.start),Math.max(bounds.latest,bounds.earliest+(bounds.end-bounds.start))),follow:false,minLu:min,maxLu:max});};
  return <canvas class="canvas interactive-canvas" ref={ref} onWheel={zoom as any} onPointerDown={pointerDown as any} onPointerMove={pointerMove as any} onPointerUp={()=>{drag.current=null;}} onDblClick={()=>setViewport({...viewport,minLu:profile.scaleMin,maxLu:profile.scaleMax,timeEnd:null,follow:true})}/>;
}

function RadarCanvas({ frames, events, profile, seconds, theme }: { frames: MeasurementFrame[]; events: QCEvent[]; profile: StandardProfile; seconds: number; theme: ThemeDefinition }) {
  const ref=useRef<HTMLCanvasElement>(null);useEffect(()=>{const id=requestAnimationFrame(()=>{if(ref.current)drawRadar(ref.current,frames,events,profile,seconds,theme);});return()=>cancelAnimationFrame(id);},[frames,events,profile,seconds,theme]);return <canvas class="canvas" ref={ref}/>;
}

function DynamicsRail({ kind, values, overall, helpText, helpLabel }: { kind: "rms" | "vu"; values: number[] | undefined; overall: number | null | undefined; helpText: string; helpLabel: string }) {
  const channels = [values?.[0] ?? overall ?? -100, values?.[1] ?? values?.[0] ?? overall ?? -100];
  const min = kind === "rms" ? -60 : -20; const max = kind === "rms" ? 0 : 3;
  const ticks = kind === "rms" ? [[-60, "-60"], [-36, "-36"], [-18, "-18"], [0, "0"]] : [[-20, "-20"], [-10, "-10"], [0, "0"], [3, "+3"]];
  const position = (value: number) => Math.max(0, Math.min(100, (value - min) / (max - min) * 100));
  const label = kind === "rms" ? "RMS · 300 ms" : "VU · 300 ms";
  return <div class={`dynamic-meter ${kind}`}>
    <div class="dynamic-head"><span class="dynamic-label"><span>{label}</span><MeterHelp id={`${kind}-help`} label={label} text={helpText} helpLabel={helpLabel}/></span><strong>{number(overall)}</strong></div>
    <div class="dynamic-channels">{channels.map((value, channel) => <div class="dynamic-channel"><b>{channel === 0 ? "L" : "R"}</b><div class="dynamic-track"><i style={{width:`${position(value)}%`}}/></div><em>{number(value)}</em></div>)}</div>
    <div class="dynamic-scale">{ticks.map(([value, label]) => <span style={{left:`${position(Number(value))}%`}}>{label}</span>)}</div>
  </div>;
}

function TruePeakChannel({ label, value }: { label: string; value: number | null | undefined }) {
  const hold=useRef({value:-60,until:0,last:performance.now()});const [display,setDisplay]=useState(-60);
  useEffect(()=>{let animation=0;const incoming=Number.isFinite(value)?Number(value):-60;const now=performance.now();if(incoming>=hold.current.value){hold.current.value=incoming;hold.current.until=now+1500;}hold.current.last=now;const tick=(time:number)=>{const elapsed=Math.max(0,(time-hold.current.last)/1000);hold.current.last=time;if(time>hold.current.until)hold.current.value=Math.max(incoming,hold.current.value-elapsed*18);setDisplay(hold.current.value);if(time<hold.current.until||hold.current.value>incoming+.05)animation=requestAnimationFrame(tick);};animation=requestAnimationFrame(tick);return()=>cancelAnimationFrame(animation);},[value]);
  return <div class="peak-channel"><div class="peak-track"><i class="peak-fill" style={{height:`${percentDb(value)}%`}}/><i class="peak-hold" style={{bottom:`${percentDb(display)}%`}}/></div><label>{label}</label></div>;
}

function MeterHelp({ id, label, text, helpLabel }: { id: string; label: string; text: string; helpLabel: string }) {
  return <span class="meter-help"><button type="button" class="help-button" aria-label={`${label} ${helpLabel}`} aria-describedby={id}><CircleHelp size={12}/></button><span id={id} class="help-pop" role="tooltip"><strong>{label}</strong><span>{text}</span></span></span>;
}

function ShortcutHelp({ ui }: { ui: UiStrings }) {
  const shortcuts = [
    ["Alt + Shift + L", ui.shortcutAction],
    ["Esc", ui.shortcutCloseSettings],
    [ui.mouseWheel, ui.shortcutTimeZoom],
    [ui.shiftWheel, ui.shortcutLuZoom],
    [ui.drag, ui.shortcutPan],
    [ui.doubleClick, ui.shortcutResetView]
  ];
  return <span class="shortcut-help"><button type="button" class="icon-button shortcut-help-button" title={ui.shortcuts} aria-label={ui.shortcuts} aria-describedby="shortcut-help-pop"><Keyboard size={15}/></button><span id="shortcut-help-pop" class="shortcut-pop" role="tooltip"><strong>{ui.shortcuts}</strong><span class="shortcut-list">{shortcuts.map(([key, description])=><span><kbd>{key}</kbd><em>{description}</em></span>)}</span></span></span>;
}

function SimpleConsole({ frame, profile, ui }: { frame: MeasurementFrame | null; profile: StandardProfile; ui: UiStrings }) {
  const result=classifySimpleLoudness(frame,profile.targetLufs);const elapsed=frame?.elapsed??0;const shortTerm=frame?.loudness.shortTerm;const longTerm=frame?.loudness.integrated;
  const presentations:Record<SimpleLoudnessLevel,{title:string;detail:string;icon:typeof Gauge}>={
    waiting:{title:ui.simpleWaitingTitle,detail:ui.simpleWaitingDetail,icon:Gauge},"no-target":{title:ui.simpleNoTargetTitle,detail:ui.simpleNoTargetDetail,icon:Gauge},
    loud:{title:ui.simpleLoudTitle,detail:ui.simpleLoudDetail,icon:Volume2},appropriate:{title:ui.simpleGoodTitle,detail:ui.simpleGoodDetail,icon:CircleCheck},
    quiet:{title:ui.simpleQuietTitle,detail:ui.simpleQuietDetail,icon:Volume1},"too-quiet":{title:ui.simpleTooQuietTitle,detail:ui.simpleTooQuietDetail,icon:VolumeX}
  };
  const presentation=presentations[result.level];const StatusIcon=presentation.icon;const marker=(value:number|null|undefined)=>profile.targetLufs===null||!Number.isFinite(value)?null:clamp(((Number(value)-profile.targetLufs)+12)/18*100,0,100);
  const shortPosition=marker(shortTerm);const longPosition=marker(longTerm);
  return <main class={`simple-workspace level-${result.level}`}>
    <section class="simple-status"><div class="simple-message"><span class="simple-eyebrow">{ui.currentSound}</span><div class="simple-title"><StatusIcon size={42}/><h1>{presentation.title}</h1></div><p>{presentation.detail}</p><div class="simple-reference"><span>{ui.assessmentValue}</span><strong>{number(result.referenceLufs)}</strong><small>{profile.unit}</small></div></div>
      <div class="simple-scale"><div class="simple-scale-summary"><span>{ui.targetDifference}</span><strong>{result.deltaLu===null?"--.- LU":`${result.deltaLu>=0?"+":""}${result.deltaLu.toFixed(1)} LU`}</strong></div><div class="simple-scale-labels"><span>-12 LU</span><strong>{ui.targetLufs}</strong><span>+6 LU</span></div><div class="simple-scale-track"><i><span>{ui.zoneTooQuiet}</span></i><i><span>{ui.zoneQuiet}</span></i><i><span>{ui.zoneGood}</span></i><i><span>{ui.zoneLoud}</span></i><b class="target-pin"/>{shortPosition!==null&&<b class="short-pin" style={{left:`${shortPosition}%`}}/>}{longPosition!==null&&<b class="long-pin" style={{left:`${longPosition}%`}}/>}</div><div class="simple-marker-key"><span><i class="short"/>{ui.shortTerm}</span><span><i class="long"/>{ui.longTerm}</span></div></div>
    </section>
    <section class="simple-metrics"><div><span>{ui.targetLufs}</span><strong>{number(profile.targetLufs)}</strong><small>{profile.unit}</small></div><div><span>{ui.shortTerm}</span><strong>{number(shortTerm)}</strong><small>LUFS</small></div><div><span>{ui.longTerm}</span><strong>{number(longTerm)}</strong><small>{profile.unit}</small></div><div><span>{ui.measuringFor}</span><strong class="duration-value">{formatTime(elapsed)}</strong><small>H:M:S</small></div></section>
  </main>;
}

function App() {
  const [visible,setVisible]=useState(false); const [session,setSession]=useState<SessionState|null>(null); const [frame,setFrame]=useState<MeasurementFrame|null>(null);
  const [frames,setFrames]=useState<MeasurementFrame[]>([]); const [archiveFrames,setArchiveFrames]=useState<MeasurementFrame[]>([]); const [events,setEvents]=useState<QCEvent[]>([]);
  const [view,setView]=useState("rta"); const [settingsOpen,setSettingsOpen]=useState(false); const [pageMode,setPageMode]=useState(false); const [uiMode,setUiMode]=useState<UiMode>("expert"); const [language,setLanguage]=useState<Language>("ko"); const [compact,setCompact]=useState(innerWidth<900);
  const [profileId,setProfileId]=useState("youtube-reference"); const [trim,setTrim]=useState(0); const [monitorGain,setMonitorGain]=useState(1); const [dialogue,setDialogue]=useState(false); const [notice,setNotice]=useState("");
  const [themeId,setThemeId]=useState<ThemeId>(DEFAULT_THEME_ID);const [continuousMode,setContinuousMode]=useState<ContinuousMode>("linear");const [range,setRange]=useState(60);const [radarSeconds,setRadarSeconds]=useState(300);const [spectrogramSeconds,setSpectrogramSeconds]=useState(30);const [spectrogramFloor,setSpectrogramFloor]=useState(-100);const [spectrogramCeiling,setSpectrogramCeiling]=useState(-20);const [axis,setAxis]=useState<"time"|"lu">("time");
  const [viewport,setViewport]=useState<LinearViewport>({timeSpan:60,timeEnd:null,minLu:-42,maxLu:0,follow:true});
  const panelRef=useRef<HTMLDivElement>(null); const pipRef=useRef<Window|null>(null); const pageModeRef=useRef(false); const visualizationRef=useRef<VisualizationFrame|null>(null); const visualizationListeners=useRef(new Set<(frame:VisualizationFrame)=>void>()); const dragging=useRef<{x:number;y:number;left:number;top:number}|null>(null);const lastMeterSequence=useRef(-1);const lastVisualSequence=useRef(-1);
  const profile=getProfile(profileId);const theme=getTheme(themeId);const ui=strings(language);
  const subscribeVisualization=useCallback<VisualizationSubscription>((listener)=>{visualizationListeners.current.add(listener);if(visualizationRef.current)listener(visualizationRef.current);return()=>visualizationListeners.current.delete(listener);},[]);

  useEffect(()=>{localStorageGet(["v4Language","v4ThemeId","v4ContinuousMode","v4LinearViewport","v4RadarSeconds","v4SpectrogramFloor","v4SpectrogramCeiling","v4SpectrogramSeconds","v4AnalysisView","v4UiMode","v3Language"]).then((stored)=>{setLanguage(["ko","en","ja"].includes(stored.v4Language)?stored.v4Language:stored.v3Language==="en"?"en":"ko");setThemeId(getTheme(stored.v4ThemeId).id);setContinuousMode(stored.v4ContinuousMode==="radar"?"radar":"linear");setUiMode(stored.v4UiMode==="simple"?"simple":"expert");if(["rta","spectrogram","scope","stereo"].includes(stored.v4AnalysisView))setView(stored.v4AnalysisView);if(stored.v4LinearViewport)setViewport(stored.v4LinearViewport);if([60,300,600,1800].includes(stored.v4RadarSeconds))setRadarSeconds(stored.v4RadarSeconds);if([15,30,120].includes(stored.v4SpectrogramSeconds))setSpectrogramSeconds(stored.v4SpectrogramSeconds);if(Number.isFinite(stored.v4SpectrogramFloor))setSpectrogramFloor(clamp(stored.v4SpectrogramFloor,-120,-60));if(Number.isFinite(stored.v4SpectrogramCeiling))setSpectrogramCeiling(clamp(stored.v4SpectrogramCeiling,-40,0));});},[]);
  useEffect(()=>{if(!settingsOpen)return;const closeOutside=(event:PointerEvent)=>{const isSettings=event.composedPath().some((node)=>node instanceof Element&&node.hasAttribute("data-settings-ui"));if(!isSettings)setSettingsOpen(false);};const closeOnEscape=(event:KeyboardEvent)=>{if(event.key==="Escape")setSettingsOpen(false);};document.addEventListener("pointerdown",closeOutside,true);window.addEventListener("keydown",closeOnEscape);return()=>{document.removeEventListener("pointerdown",closeOutside,true);window.removeEventListener("keydown",closeOnEscape);};},[settingsOpen]);
  useEffect(()=>{
    const listener=(message:any)=>{
      if(message?.type==="overlay:open"){setVisible(true);if(message.session){setSession(message.session);setProfileId(message.session.presetId);setTrim(message.session.inputGainDb??0);setMonitorGain(message.session.monitorGain??1);runtimeMessage({type:"session:load",sessionId:message.session.id}).then((response)=>{setArchiveFrames(response?.frames??[]);setEvents(response?.events??[]);if(response?.session){setThemeId(response.session.themeId??themeId);setContinuousMode(response.session.continuousMode??"linear");setRadarSeconds(response.session.radarSeconds??300);if(response.session.linearViewport)setViewport(response.session.linearViewport);}});}}
      if(message?.type==="overlay:error"){setVisible(true);setNotice(message.error??ui.startFailed);}
      if(message?.type==="capture:stopped"){setSession(null);setFrame(null);setFrames([]);setArchiveFrames([]);setEvents([]);visualizationRef.current=null;lastMeterSequence.current=-1;lastVisualSequence.current=-1;setNotice(ui.stopped);}
      if(message?.type==="session:split"){setSession(message.session);setFrames([]);setArchiveFrames([]);setEvents([]);visualizationRef.current=null;lastMeterSequence.current=-1;lastVisualSequence.current=-1;setNotice(message.reason==="reset"||message.reason==="trim"?ui.measurementReset:ui.split);}
      if(message?.type==="session:metadata")setSession((current)=>current?.id===message.session?.id?message.session:current);
      if(message?.type==="meter:frame"){if(message.frame.captureEpoch!==message.session?.captureEpoch||message.frame.sequence<=lastMeterSequence.current)return;lastMeterSequence.current=message.frame.sequence;setFrame(message.frame);setSession((current)=>{if(current&&current.id===message.session.id&&current.playback?.updatedAt===message.session.playback?.updatedAt&&current.captureStatus===message.session.captureStatus)return current;return message.session;});setFrames((current)=>[...current,message.frame].slice(-1200));setArchiveFrames((current)=>{const second=Math.floor(message.frame.elapsed);const last=current.at(-1);if(last&&Math.floor(last.elapsed)===second)return current;return[...current,message.frame].slice(-MAX_RENDER_ARCHIVE_FRAMES);});}
      if(message?.type==="visualization:frame"){if(session&&message.frame.captureEpoch!==session.captureEpoch)return;if(message.frame.sequence<=lastVisualSequence.current)return;lastVisualSequence.current=message.frame.sequence;visualizationRef.current=message.frame;for(const listener of visualizationListeners.current)listener(message.frame);}
      if(message?.type==="session:event")setEvents((current)=>[...current,message.event].slice(-2000));
      if(message?.type==="storage:pressure")setNotice(message.recordingStopped?ui.storage95:ui.storage70);
    };try { if (!extensionApiAvailable()) { retireExtensionContext(); return; } chrome.runtime.onMessage.addListener(listener); } catch { retireExtensionContext(); return; }
    runtimeMessage({type:"session:get"}).then((response)=>{if(response?.session?.videoId===parseYouTubeVideoId(location.href)){setSession(response.session);setFrame(response.frame);setProfileId(response.session.presetId);setTrim(response.session.inputGainDb??0);setMonitorGain(response.session.monitorGain??1);runtimeMessage({type:"session:load",sessionId:response.session.id}).then((loaded)=>{setArchiveFrames(loaded?.frames??[]);setEvents(loaded?.events??[]);});}});
    return()=>{try{chrome.runtime?.onMessage?.removeListener(listener);}catch{/* Extension was reloaded. */}};
  },[language,session?.captureEpoch]);

  useEffect(()=>{if(!session)return;let port:chrome.runtime.Port|null=null;let heartbeat:number|null=null;try{port=chrome.runtime.connect({name:"measurement-owner"});const announce=()=>port?.postMessage({type:"heartbeat",captureEpoch:session.captureEpoch});port.postMessage({type:"bind",captureEpoch:session.captureEpoch});heartbeat=window.setInterval(announce,20_000);}catch{retireExtensionContext();}return()=>{if(heartbeat!==null)window.clearInterval(heartbeat);try{port?.disconnect();}catch{/* The extension context already ended. */}};},[session?.captureEpoch]);

  useEffect(()=>{if(!session)return;const send=()=>{void runtimeMessage({type:"source:update",playback:readPlayback(dialogue)});};const timer=window.setInterval(send,500);const navigate=()=>window.setTimeout(send,100);document.addEventListener("yt-navigate-finish",navigate as EventListener);document.querySelector("video")?.addEventListener("loadedmetadata",send);send();return()=>{clearInterval(timer);document.removeEventListener("yt-navigate-finish",navigate as EventListener);document.querySelector("video")?.removeEventListener("loadedmetadata",send);};},[session?.id,dialogue]);
  useEffect(()=>{const onFullscreen=()=>{const target=document.fullscreenElement??document.documentElement;if(host&&host.parentElement!==target)target.append(host);};document.addEventListener("fullscreenchange",onFullscreen);return()=>document.removeEventListener("fullscreenchange",onFullscreen);},[]);
  useEffect(()=>{const media=matchMedia("(max-width: 900px)");const update=()=>setCompact(media.matches);update();media.addEventListener("change",update);return()=>media.removeEventListener("change",update);},[]);
  useEffect(()=>{if(!session)return;const timer=setTimeout(()=>{void runtimeMessage({type:"capture:configure",options:{themeId,language,continuousMode,linearViewport:viewport,radarSeconds,uiMode}});},300);return()=>clearTimeout(timer);},[session?.id,themeId,language,continuousMode,viewport,radarSeconds,uiMode]);
  useEffect(()=>{void localStorageSet({v4AnalysisView:view,v4SpectrogramSeconds:spectrogramSeconds,v4SpectrogramFloor:spectrogramFloor,v4SpectrogramCeiling:spectrogramCeiling});},[view,spectrogramSeconds,spectrogramFloor,spectrogramCeiling]);
  useEffect(()=>{const doc=pipRef.current?.document;if(!doc)return;const set=(id:string,value:string)=>{const node=doc.getElementById(id);if(node)node.textContent=value;};set("pip-profile",profile.shortName);set("pip-i",number(frame?.loudness.integrated));set("pip-s",number(frame?.loudness.shortTerm));set("pip-tp",number(frame?.peaks.maxTruePeakDb));doc.body.style.background=theme.colors.background;},[frame,profileId,themeId]);
  useEffect(()=>{let saveTimer:number|null=null;void localStorageGet(["v4ConsoleRect"]).then((stored)=>{const value=stored.v4ConsoleRect;if(!value||typeof value!=="object"||!panelRef.current)return;const rect=value as Record<string,unknown>;const x=Number(rect.x),y=Number(rect.y),width=Number(rect.width),height=Number(rect.height);if(![x,y,width,height].every(Number.isFinite))return;panelRef.current.style.setProperty("--x",`${Math.max(8,Math.min(innerWidth-200,x))}px`);panelRef.current.style.setProperty("--y",`${Math.max(8,Math.min(innerHeight-100,y))}px`);panelRef.current.style.width=`${Math.max(720,Math.min(innerWidth-16,width))}px`;panelRef.current.style.height=`${Math.max(520,Math.min(innerHeight-16,height))}px`;});const observer=new ResizeObserver(()=>{if(saveTimer!==null)window.clearTimeout(saveTimer);saveTimer=window.setTimeout(()=>saveRect(),250);});if(panelRef.current)observer.observe(panelRef.current);return()=>{observer.disconnect();if(saveTimer!==null)window.clearTimeout(saveTimer);};},[]);
  const saveRect=()=>{if(pageModeRef.current)return;const rect=panelRef.current?.getBoundingClientRect();if(rect)void localStorageSet({v4ConsoleRect:{x:rect.x,y:rect.y,width:rect.width,height:rect.height}});};
  const pointerDown=(event:PointerEvent)=>{if(pageModeRef.current||(event.target as HTMLElement).closest("button,select,input"))return;const rect=panelRef.current?.getBoundingClientRect();if(!rect)return;dragging.current={x:event.clientX,y:event.clientY,left:rect.left,top:rect.top};(event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);};
  const pointerMove=(event:PointerEvent)=>{if(!dragging.current||!panelRef.current)return;const x=Math.max(8,Math.min(innerWidth-panelRef.current.offsetWidth-8,dragging.current.left+event.clientX-dragging.current.x));const y=Math.max(8,Math.min(innerHeight-40,dragging.current.top+event.clientY-dragging.current.y));panelRef.current.style.setProperty("--x",`${x}px`);panelRef.current.style.setProperty("--y",`${y}px`);};
  const pointerUp=()=>{dragging.current=null;saveRect();};
  const togglePageMode=()=>{const next=!pageModeRef.current;if(next)saveRect();pageModeRef.current=next;setPageMode(next);setSettingsOpen(false);};
  const configure=async(nextProfile=profileId,nextTrim=trim,nextMonitor=monitorGain)=>{setProfileId(nextProfile);setTrim(nextTrim);setMonitorGain(nextMonitor);await runtimeMessage({type:"capture:configure",options:{presetId:nextProfile,inputGainDb:nextTrim,monitorGain:nextMonitor}});};
  const stop=async()=>{await runtimeMessage({type:"capture:stop"});setVisible(false);};
  const reset=async()=>{await runtimeMessage({type:"capture:reset"});setFrames([]);setArchiveFrames([]);setEvents([]);visualizationRef.current=null;};
  const markDialogue=()=>{const next=!dialogue;setDialogue(next);void runtimeMessage({type:"session:event",event:{type:"dialogue",severity:"info",label:next?ui.dialogueStarted:ui.dialogueEnded}});};
  const setQuickRange=(next:number)=>{setRange(next);setViewport((current)=>({...current,timeSpan:next,timeEnd:null,follow:true}));};
  const adjustZoom=(factor:number)=>setViewport((current)=>{if(axis==="lu"){const span=current.maxLu-current.minLu;const next=clamp(span*factor,6,73);const center=(current.maxLu+current.minLu)/2;let min=center-next/2,max=center+next/2;if(max>3){min-=max-3;max=3;}if(min< -70){max+=-70-min;min=-70;}return{...current,minLu:min,maxLu:max};}const latest=archiveFrames.at(-1)?.elapsed??frames.at(-1)?.elapsed??2;const earliest=archiveFrames[0]?.elapsed??frames[0]?.elapsed??0;const available=Math.max(2,latest-earliest);const span=current.timeSpan===Infinity?available:current.timeSpan;return{...current,timeSpan:clamp(span*factor,2,available),timeEnd:null,follow:true};});
  const fitView=()=>setViewport({timeSpan:range,timeEnd:null,minLu:profile.scaleMin,maxLu:profile.scaleMax,follow:true});
  const exportSession=async(kind:"html"|"csv"|"json")=>{if(!session)return;const response=await runtimeMessage({type:"session:load",sessionId:session.id});if(!response?.session)return;const record=response.session as SessionRecord;const name=`loudness-${record.videoId}-${Date.now()}`;if(kind==="csv")downloadText(`${name}.csv`,"text/csv",sessionCsv(response.frames));if(kind==="json")downloadText(`${name}.json`,"application/json",JSON.stringify({schemaVersion:2,...response},null,2));if(kind==="html"){const fontDataUrl=await reportFontDataUrl();downloadText(`${name}.html`,"text/html",sessionHtml(record,response.frames,response.events,theme,language,fontDataUrl));}};
  const openPip=async()=>{if(!window.documentPictureInPicture){setNotice(ui.pipUnavailable);return;}const pip=await window.documentPictureInPicture.requestWindow({width:440,height:260});const c=theme.colors;pip.document.body.innerHTML=`<style>@font-face{font-family:"Pretendard Variable";src:url('${runtimeUrl("dist/assets/PretendardVariable.woff2")}') format("woff2");font-style:normal;font-weight:45 920;font-display:swap}body{margin:0;background:${c.background};color:${c.text};font-family:"Pretendard Variable",Pretendard,sans-serif;display:grid;grid-template-rows:38px 1fr}header{padding:10px;border-bottom:1px solid ${c.border};color:${c.textMuted};font-size:11px}main{display:grid;grid-template-columns:1.5fr 1fr;gap:1px;background:${c.border}.m,.s{background:${c.surface};padding:16px}.m span,.s small{display:block;color:${c.textMuted};font-size:10px}.m strong{display:block;color:${c.integrated};font-size:54px;margin-top:10px}.s{display:grid;align-content:center}.s strong{font-size:25px}</style><header>LOUDNESS CONSOLE · <span id="pip-profile">${profile.shortName}</span></header><main><div class=m><span>${ui.integrated.toUpperCase()}</span><strong id="pip-i">${number(frame?.loudness.integrated)}</strong><small>${profile.unit}</small></div><div class=s><small>${ui.shortTerm.toUpperCase()}</small><strong id="pip-s">${number(frame?.loudness.shortTerm)}</strong><small>${ui.truePeak.toUpperCase()} ${ui.maximum.toUpperCase()}</small><strong id="pip-tp">${number(frame?.peaks.maxTruePeakDb)}</strong></div></main>`;pipRef.current=pip;pip.addEventListener("pagehide",()=>{if(pipRef.current===pip)pipRef.current=null;},{once:true});};

  const activeIntegrated=profile.method==="dialogue-anchor"?frame?.loudness.dialogueIntegrated:frame?.loudness.integrated;const delta=profile.targetLufs!==null&&activeIntegrated!==null&&activeIntegrated!==undefined?activeIntegrated-profile.targetLufs:null;
  const complianceState=frame?.config.complianceState==="channel-map-unknown"?"channel-map-unknown":frame?.config.complianceState==="adjusted"?"adjusted":profile.method==="dialogue-anchor"&&!frame?.loudness.dialogueComplete?"incomplete":frame?.flags.overTruePeak?"true-peak-fail":frame?.flags.aboveTarget||frame?.flags.belowTarget?"outside-target":"nominal";
  const complianceLabels={"channel-map-unknown":ui.channelMapUnknown,adjusted:ui.adjusted,incomplete:ui.incomplete,"true-peak-fail":ui.truePeakFail,"outside-target":ui.outsideTarget,nominal:ui.nominal};const compliance=complianceLabels[complianceState];
  const complianceClass=complianceState==="true-peak-fail"?"error":complianceState==="nominal"?"":"warn";const playback=session?.playback;const sourceTitle=playback?.title||session?.title||ui.sourceFallback;const timeLabel=playback?.isLive?`${new Date(frame?.timestamp??Date.now()).toLocaleTimeString(locale(language),{hour12:false})} · ${formatTime(frame?.elapsed)} · DVR -${number(playback.dvrOffset,1)}s`: `${formatTime(playback?.currentTime)} / ${formatTime(playback?.duration)}`;
  const groups=useMemo(()=>({standard:PROFILES.filter((item)=>item.category==="standard"||item.category==="measurement"),platform:PROFILES.filter((item)=>item.category==="platform"),calibration:PROFILES.filter((item)=>item.category==="calibration")}),[]);
  const analysisViews=compact?[["rta","RTA"],["spectrogram","Spectrogram"],["scope","Scope"],["stereo","Stereo"]]:[["rta","RTA"],["spectrogram","Spectrogram"],["scope","Scope"]];
  const linearFrames=viewport.timeSpan===Infinity||viewport.timeSpan>120?archiveFrames:frames;const radarFrames=archiveFrames.length?archiveFrames:frames;
  const analysisHelp=view==="spectrogram"?{label:"Spectrogram",text:ui.spectrogramHelp}:view==="scope"?{label:"Scope",text:ui.scopeHelp}:view==="stereo"?{label:ui.stereo,text:ui.stereoHelp}:{label:"RTA",text:ui.rtaHelp};
  return <div ref={panelRef} class={`console ${visible?"":"hidden"} ${pageMode?"full-page":""}`} data-theme={themeId} style={themeVariables(theme) as any}>
    <header class="titlebar" onPointerDown={pointerDown as any} onPointerMove={pointerMove as any} onPointerUp={pointerUp}>
      <span class="brand" title={PRODUCT_NAME}>{PRODUCT_NAME}</span><span class="version">{PRODUCT_VERSION_LABEL}</span><div class="ui-mode-switch" role="group" aria-label={ui.displayMode}><button class={uiMode==="simple"?"active":""} onClick={()=>setUiMode("simple")}><Gauge size={12}/>{ui.simpleMode}</button><button class={uiMode==="expert"?"active":""} onClick={()=>setUiMode("expert")}><Activity size={12}/>{ui.expertMode}</button></div><span class="spacer"/><span class="status"><i class="status-dot"/>{session?ui.capturing:ui.standby}</span>
      <ShortcutHelp ui={ui}/><button class={`icon-button ${dialogue?"dialogue-on":""}`} title={ui.dialogueAnchor} aria-label={ui.dialogueAnchor} onClick={markDialogue}><MessageSquare size={15}/></button><button class="icon-button" title={ui.meterPip} aria-label={ui.meterPip} onClick={openPip}><PictureInPicture2 size={15}/></button><button class={`icon-button ${pageMode?"active":""}`} title={pageMode?ui.windowView:ui.fullPage} aria-label={pageMode?ui.windowView:ui.fullPage} onClick={togglePageMode}>{pageMode?<Minimize2 size={15}/>:<Maximize2 size={15}/>}</button><button class="icon-button" title={ui.resetMeasurement} aria-label={ui.resetMeasurement} onClick={reset}><RotateCcw size={15}/></button><button class="icon-button" data-settings-ui title={ui.settings} aria-label={ui.settings} onClick={()=>setSettingsOpen(!settingsOpen)}><Settings size={15}/></button><button class="icon-button stop-button" title={ui.stopMeasurement} aria-label={ui.stopMeasurement} onClick={stop}><CircleStop size={17}/></button><button class="icon-button" title={ui.hideConsole} aria-label={ui.hideConsole} onClick={()=>setVisible(false)}><X size={16}/></button>
      {settingsOpen&&<div class="settings-pop" data-settings-ui><h3>{ui.settings}</h3><div class="field"><label>{ui.trim}</label><input type="number" min="-24" max="24" step="0.1" value={trim} onChange={(event)=>configure(profileId,clamp(Number(event.currentTarget.value),-24,24),monitorGain)}/></div><div class="field monitor-field"><label>{ui.monitor}</label><div><input type="range" min="0" max="1" step="0.01" value={monitorGain} onInput={(event)=>configure(profileId,trim,Number(event.currentTarget.value))}/><output>{Math.round(monitorGain*100)}%</output></div></div><div class="field"><label>{ui.vuReference}</label><input value={`${profile.vuReferenceDbfs} dBFS`} disabled/></div><div class="field"><label>{ui.spectrumFloor}</label><input type="number" min="-120" max="-60" step="1" value={spectrogramFloor} onChange={(event)=>setSpectrogramFloor(clamp(Number(event.currentTarget.value),-120,-60))}/></div><div class="field"><label>{ui.spectrumCeiling}</label><input type="number" min="-40" max="0" step="1" value={spectrogramCeiling} onChange={(event)=>setSpectrogramCeiling(clamp(Number(event.currentTarget.value),-40,0))}/></div><div class="theme-field"><label>{ui.theme}</label><div class="theme-options">{THEMES.map((item)=><button class={themeId===item.id?"active":""} title={item.name} onClick={()=>setThemeId(item.id)}><span>{[item.colors.shortTerm,item.colors.integrated,item.colors.program,item.colors.error].map((color)=><i style={{background:color}}/>)}</span><b>{item.name}</b></button>)}</div></div><div class="field"><label for="console-language">{ui.language}</label><div class="language-select"><Languages size={14}/><select id="console-language" value={language} aria-label={ui.language} onChange={(event)=>setLanguage(event.currentTarget.value as Language)}><option value="ko">한국어</option><option value="en">English</option><option value="ja">日本語</option></select></div></div><div class="field"><label>{ui.export}</label><div class="export-buttons"><button title={ui.htmlReport} aria-label={ui.htmlReport} onClick={()=>exportSession("html")}><Download size={14}/></button><button title="CSV" onClick={()=>exportSession("csv")}>CSV</button><button title="JSON" onClick={()=>exportSession("json")}>JSON</button></div></div></div>}
    </header>
    <div class={`sourcebar ${uiMode==="simple"?"simple-sourcebar":""}`}><div class="source"><span class={`badge ${playback?.isLive?"live":""}`}>{playback?.isLive?"LIVE":ui.video.toUpperCase()}</span><strong title={sourceTitle}>{sourceTitle}</strong></div>{uiMode==="expert"&&<span class="timecode">{timeLabel}</span>}{uiMode==="expert"&&<span class={`badge trim ${trim!==0?"trim-badge":""}`}>TRIM {trim>=0?"+":""}{trim.toFixed(1)}</span>}<select class="profile-select" value={profileId} onChange={(event)=>configure(event.currentTarget.value,trim,monitorGain)}><optgroup label={ui.standards}>{groups.standard.map((item)=><option value={item.id}>{item.shortName}</option>)}</optgroup><optgroup label={ui.platform}>{groups.platform.map((item)=><option value={item.id}>{item.shortName}</option>)}</optgroup><optgroup label={ui.calibration}>{groups.calibration.map((item)=><option value={item.id}>{item.shortName}</option>)}</optgroup></select></div>
    {uiMode==="simple"?<SimpleConsole frame={frame} profile={profile} ui={ui}/>:<main class="workspace">
      <section class="panel continuous has-help"><div class="panel-head continuous-head"><strong>{ui.continuous}</strong><MeterHelp id="continuous-help" label={ui.continuous} text={ui.continuousHelp} helpLabel={ui.help}/><span>{profile.targetLufs===null?ui.measureOnly.toUpperCase():`${ui.target.toUpperCase()} ${profile.targetLufs} ${profile.unit}`}</span><div class="mode-tabs"><button class={continuousMode==="linear"?"active":""} onClick={()=>setContinuousMode("linear")}>{ui.linear}</button><button class={continuousMode==="radar"?"active":""} onClick={()=>setContinuousMode("radar")}>{ui.radar}</button></div>{continuousMode==="linear"?<><div class="axis-tabs"><button class={axis==="time"?"active":""} onClick={()=>setAxis("time")}>{ui.timeAxis}</button><button class={axis==="lu"?"active":""} onClick={()=>setAxis("lu")}>{ui.loudnessAxis}</button></div><div class="graph-tools"><button title={ui.zoomOut} aria-label={ui.zoomOut} onClick={()=>adjustZoom(1.35)}><Minus size={13}/></button><button title={ui.zoomIn} aria-label={ui.zoomIn} onClick={()=>adjustZoom(.74)}><Plus size={13}/></button><button title={ui.fit} aria-label={ui.fit} onClick={fitView}><Maximize2 size={13}/></button><button class={viewport.follow?"active":""} title={ui.follow} onClick={()=>setViewport((current)=>({...current,timeEnd:null,follow:true}))}><Radio size={13}/><span>LIVE</span></button></div><div class="range-tabs">{[[10,"10s"],[60,"1m"],[600,"10m"],[Infinity,ui.full]].map(([value,label])=><button class={range===value?"active":""} onClick={()=>setQuickRange(value as number)}>{label}</button>)}</div></>:<div class="range-tabs radar-range">{[[60,"1m"],[300,"5m"],[600,"10m"],[1800,"30m"]].map(([value,label])=><button class={radarSeconds===value?"active":""} onClick={()=>setRadarSeconds(value as number)}>{label}</button>)}</div>}</div>{continuousMode==="linear"?<LinearCanvas frames={linearFrames} events={events} profile={profile} viewport={viewport} setViewport={setViewport} theme={theme}/>:<RadarCanvas frames={radarFrames} events={events} profile={profile} seconds={radarSeconds} theme={theme}/>}<div class="legend"><div class="legend-item m"><i/><span>M</span><strong>{number(frame?.loudness.momentary)}</strong></div><div class="legend-item s"><i/><span>S</span><strong>{number(frame?.loudness.shortTerm)}</strong></div><div class="legend-item i"><i/><span>I · {ui.all.toUpperCase()}</span><strong>{number(frame?.loudness.integrated)}</strong></div><div class="legend-item p"><i/><span>I · {ui.program.toUpperCase()}</span><strong>{frame?.loudness.programComplete?number(frame?.loudness.programIntegrated):ui.incompleteShort}</strong></div><div class="legend-item d"><i/><span>I · {ui.dialogue.toUpperCase()}</span><strong>{number(frame?.loudness.dialogueIntegrated)}</strong></div></div></section>
      <section class="panel master has-help"><div class="master-title"><span>{ui.programme}</span><MeterHelp id="programme-help" label={ui.programme} text={ui.programmeHelp} helpLabel={ui.help}/></div><div class="master-value"><strong>{number(activeIntegrated)}</strong><small>{profile.unit}</small></div><div class="master-stack"><div class="metric-row"><span>{ui.targetDelta}</span><strong>{delta===null?"--.-":`${delta>=0?"+":""}${delta.toFixed(1)}`}</strong></div><div class="metric-row"><span>{ui.range}</span><strong>{number(frame?.loudness.range)}</strong></div><div class="metric-row"><span>PLR / PSR</span><strong>{number(frame?.dynamics.plr)} / {number(frame?.dynamics.psr)}</strong></div><div class="metric-row"><span>{ui.events}</span><strong>{events.length}</strong></div></div><div class={`compliance ${complianceClass}`}><div class="compliance-label"><span>{profile.advisory?ui.referenceLabel:ui.complianceLabel}</span><MeterHelp id="compliance-help" label={profile.advisory?ui.referenceLabel:ui.complianceLabel} text={ui.complianceHelp} helpLabel={ui.help}/></div><strong>{compliance}</strong></div></section>
      <section class="panel peak-panel has-help"><div class="panel-head"><strong>{ui.truePeak}</strong><MeterHelp id="true-peak-help" label={ui.truePeak} text={ui.truePeakHelp} helpLabel={ui.help}/></div><div class="peak-grid"><TruePeakChannel label="L" value={frame?.stereo.leftTruePeakDb}/><TruePeakChannel label="R" value={frame?.stereo.rightTruePeakDb}/></div><div class="peak-readout"><div><span>{ui.current.toUpperCase()}</span><strong>{number(frame?.peaks.truePeakDb)}</strong></div><div><span>{ui.maximum.toUpperCase()}</span><strong>{number(frame?.peaks.maxTruePeakDb)}</strong></div></div></section>
      <section class="panel analysis has-help"><div class="panel-head"><strong>{ui.analysis}</strong><MeterHelp id={`analysis-${view}-help`} label={analysisHelp.label} text={analysisHelp.text} helpLabel={ui.help}/>{view==="spectrogram"&&<div class="range-tabs spectrogram-range">{[[15,"15s"],[30,"30s"],[120,"2m"]].map(([value,label])=><button class={spectrogramSeconds===value?"active":""} onClick={()=>setSpectrogramSeconds(value as number)}>{label}</button>)}</div>}<div class="view-tabs">{analysisViews.map(([id,label])=><button class={view===id?"active":""} onClick={()=>setView(id)}>{label}</button>)}</div></div>{view==="stereo"?<div class="compact-stereo"><StereoCanvas subscribe={subscribeVisualization} theme={theme}/><div class="compact-stereo-stats"><span>CORR <strong>{number(frame?.stereo.correlation,2)}</strong></span><span>WIDTH <strong>{number(frame?.stereo.width,2)}</strong></span><span>BAL <strong>{number(frame?.stereo.balanceDb)}</strong></span></div></div>:<CanvasPanel kind={view} subscribe={subscribeVisualization} spectrogramSeconds={spectrogramSeconds} spectrogramFloor={spectrogramFloor} spectrogramCeiling={spectrogramCeiling} theme={theme} sessionId={session?.id}/>}</section>
      <section class="panel stereo has-help"><div class="panel-head"><strong>{ui.stereo}</strong><MeterHelp id="stereo-help" label={ui.stereo} text={ui.stereoHelp} helpLabel={ui.help}/><span>L / R · M / S</span></div><StereoCanvas subscribe={subscribeVisualization} theme={theme}/><div class="stereo-stats"><div><span>CORRELATION</span><strong>{number(frame?.stereo.correlation,2)}</strong></div><div><span>WIDTH</span><strong>{number(frame?.stereo.width,2)}</strong></div><div><span>BALANCE</span><strong>{number(frame?.stereo.balanceDb)}</strong></div></div></section>
      <section class="panel dynamics has-help"><h3><span>RMS / VU · L/R</span><MeterHelp id="lr-help" label="L/R" text={ui.lrHelp} helpLabel={ui.help}/></h3><DynamicsRail kind="rms" values={frame?.dynamics.perChannelRmsDb} overall={frame?.dynamics.rmsDb} helpText={ui.rmsHelp} helpLabel={ui.help}/><DynamicsRail kind="vu" values={frame?.dynamics.perChannelVu} overall={frame?.dynamics.vu} helpText={ui.vuHelp} helpLabel={ui.help}/><div class="dynamic-pairs"><div><span>MID</span><strong>{number(frame?.stereo.midDb)}</strong></div><div><span>SIDE</span><strong>{number(frame?.stereo.sideDb)}</strong></div></div></section>
    </main>}<footer class={`footer ${uiMode==="simple"?"simple-footer":""}`}>{uiMode==="expert"&&<span>{profile.document} · {profile.revision} · {profile.verifiedAt}</span>}{uiMode==="expert"&&<span>{frame?.config.channelCount??2} CH / {((frame?.sampleRate??48000)/1000).toFixed(1)} kHz</span>}{notice&&<span class="alert">{notice}</span>}<a class="copyright" href={REPOSITORY_URL} target="_blank" rel="noopener noreferrer" title="GitHub">{COPYRIGHT_NOTICE}</a><span class="privacy">{ui.local}</span></footer>
  </div>;
}

function StereoCanvas({subscribe,theme}:{subscribe:VisualizationSubscription;theme:ThemeDefinition}){const ref=useRef<HTMLCanvasElement>(null);useEffect(()=>{let animation=0;let latest:VisualizationFrame|null=null;const unsubscribe=subscribe((frame)=>{latest=frame;if(!animation)animation=requestAnimationFrame(()=>{animation=0;if(ref.current)drawStereo(ref.current,latest,theme);});});return()=>{unsubscribe();if(animation)cancelAnimationFrame(animation);};},[subscribe,theme]);return <canvas class="canvas" ref={ref}/>;}

const style=document.createElement("style");style.textContent=CONSOLE_STYLES.replace("__FONT_URL__",runtimeUrl("dist/assets/PretendardVariable.woff2"));shadow.append(style);const mount=document.createElement("div");shadow.append(mount);render(<App/>,mount);retireCallback=()=>render(null,mount);
