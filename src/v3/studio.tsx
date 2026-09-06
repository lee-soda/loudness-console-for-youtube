import { render } from "preact";
import { useEffect, useMemo, useState } from "preact/hooks";
import { ExternalLink, Languages, Play, Radio, Trash2 } from "lucide-preact";
import { strings } from "./i18n";
import { getProfile } from "./presets";
import { DEFAULT_THEME_ID, getTheme, THEMES, themeVariables } from "./themes";
import { COPYRIGHT_NOTICE, INDEPENDENCE_NOTICE, PRODUCT_NAME, PRODUCT_VERSION_LABEL, REPOSITORY_URL } from "./branding";
import type { Language, MeasurementFrame, QCEvent, SessionRecord, ThemeId } from "./types";

interface LoadedSession { session: SessionRecord; frames: MeasurementFrame[]; events: QCEvent[] }

function fixed(value: number | null | undefined): string { return Number.isFinite(value) ? Number(value).toFixed(1) : "--.-"; }
function duration(session: LoadedSession): number { return session.frames.at(-1)?.elapsed ?? session.session.summary?.elapsed ?? 0; }
function formatDuration(value: number): string { const seconds=Math.max(0,Math.floor(value));return`${String(Math.floor(seconds/3600)).padStart(2,"0")}:${String(Math.floor(seconds/60)%60).padStart(2,"0")}:${String(seconds%60).padStart(2,"0")}`; }
async function runtimeMessage<T = any>(message: unknown): Promise<T | undefined> { try { return chrome.runtime?.id ? await chrome.runtime.sendMessage(message) as T : undefined; } catch { return undefined; } }
async function localStorageGet(keys: string[]): Promise<Record<string, any>> { try { return chrome.runtime?.id && chrome.storage?.local ? await chrome.storage.local.get(keys) : {}; } catch { return {}; } }
async function localStorageSet(values: Record<string, unknown>): Promise<void> { try { if (chrome.runtime?.id && chrome.storage?.local) await chrome.storage.local.set(values); } catch { /* The Studio page is reloading. */ } }

function CompareChart({ sessions, colors, empty, label, axisLabel }: { sessions: LoadedSession[]; colors: string[]; empty: string; label: string; axisLabel: string }) {
  if (!sessions.length) return <div class="compare-empty">{empty}</div>;
  const width=1000,height=270,left=44,bottom=height-25,min=-48,max=0;
  const path=(loaded:LoadedSession)=>{const frames=loaded.frames.filter((frame)=>frame.loudness.shortTerm!==null);const end=Math.max(1,frames.at(-1)?.elapsed??1);return frames.map((frame,index)=>{const x=left+frame.elapsed/end*(width-left-8);const y=bottom-(frame.loudness.shortTerm!-min)/(max-min)*(bottom-8);return`${index?"L":"M"}${x.toFixed(1)} ${Math.max(8,Math.min(bottom,y)).toFixed(1)}`;}).join(" ");};
  return <svg class="compare-chart" viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label}><rect width={width} height={height}/>{[-42,-36,-30,-24,-18,-12,-6].map((lu)=><g><line x1={left} y1={bottom-(lu-min)/(max-min)*(bottom-8)} x2={width-8} y2={bottom-(lu-min)/(max-min)*(bottom-8)}/><text x={left-8} y={bottom-(lu-min)/(max-min)*(bottom-8)+3}>{lu}</text></g>)}{sessions.map((loaded,index)=><path d={path(loaded)} style={{stroke:colors[index]}}/> )}<text class="axis-label" x={width-10} y={height-7}>{axisLabel.toUpperCase()}</text></svg>;
}

function App() {
  const [url,setUrl]=useState("https://www.youtube.com/watch?v=-rvoeSBd1u8&t=8220s");const [message,setMessage]=useState("");const [sessions,setSessions]=useState<SessionRecord[]>([]);
  const [selected,setSelected]=useState<string[]>([]);const [loaded,setLoaded]=useState<Record<string,LoadedSession>>({});const [language,setLanguage]=useState<Language>("ko");const [themeId,setThemeId]=useState<ThemeId>(DEFAULT_THEME_ID);
  const theme=getTheme(themeId);const text=strings(language);const refresh=async()=>{const response=await runtimeMessage({type:"session:list",limit:100});setSessions(response?.sessions??[]);};
  useEffect(()=>{void refresh();localStorageGet(["v4Language","v4ThemeId","v3Language"]).then((stored)=>{setLanguage(["ko","en","ja"].includes(stored.v4Language)?stored.v4Language:stored.v3Language==="en"?"en":"ko");setThemeId(getTheme(stored.v4ThemeId).id);});},[]);
  useEffect(()=>{for(const id of selected){if(loaded[id])continue;runtimeMessage({type:"session:load",sessionId:id}).then((response)=>{if(response?.session)setLoaded((current)=>({...current,[id]:response as LoadedSession}));});}},[selected]);
  useEffect(()=>{document.documentElement.lang=language;void localStorageSet({v4Language:language,v4ThemeId:themeId});},[language,themeId]);
  const openUrl=async()=>{setMessage(text.openingYouTube);const response=await runtimeMessage({type:"studio:open-url",url});setMessage(response?.ok?text.attachedToTab:response?.error??text.connectionFailed);};
  const usePlaying=async()=>{setMessage(text.findingPlaying);const response=await runtimeMessage({type:"capture:start-detected"});setMessage(response?.ok?text.playingAttached:response?.error??text.noPlayable);};
  const remove=async(id:string)=>{await runtimeMessage({type:"session:delete",sessionId:id});setSelected((current)=>current.filter((item)=>item!==id));setLoaded((current)=>{const next={...current};delete next[id];return next;});await refresh();};
  const toggleSelected=(id:string)=>setSelected((current)=>{if(current.includes(id))return current.filter((item)=>item!==id);if(current.length>=4){setMessage(text.selectFour);return current;}return[...current,id];});
  const comparisons=useMemo(()=>selected.map((id)=>loaded[id]).filter(Boolean),[selected,loaded]);const comparisonColors=[theme.colors.shortTerm,theme.colors.integrated,theme.colors.program,theme.colors.dialogue];
  return <div class="studio" style={themeVariables(theme) as any}>
    <header class="studio-header"><div class="brand"><strong>{PRODUCT_NAME}</strong><span>{PRODUCT_VERSION_LABEL} / {text.localPcm.toUpperCase()}</span></div><div class="studio-controls"><select value={themeId} aria-label={text.theme} onChange={(event)=>setThemeId(event.currentTarget.value as ThemeId)}>{THEMES.map((item)=><option value={item.id}>{item.name}</option>)}</select><div class="studio-language"><Languages size={15}/><select value={language} title={text.language} aria-label={text.language} onChange={(event)=>setLanguage(event.currentTarget.value as Language)}><option value="ko">한국어</option><option value="en">English</option><option value="ja">日本語</option></select></div></div></header>
    <main class="studio-main"><section class="launch"><h1>{text.sourceTitle}</h1><p>{text.sourceDescription}</p><div class="url-row"><input id="youtubeUrl" value={url} onInput={(event)=>setUrl(event.currentTarget.value)} onKeyDown={(event)=>{if(event.key==="Enter")openUrl();}} aria-label="YouTube URL"/><button id="openUrl" class="button" onClick={openUrl}><ExternalLink size={17}/>{text.openUrl}</button></div><div class="actions"><button id="usePlaying" class="button secondary" onClick={usePlaying}><Play size={17}/>{text.usePlaying}</button></div><div id="message" class="notice">{message}</div></section>
      <section class="review"><div class="section-title"><h2>{text.compare}</h2><span>{selected.length} / 4</span></div><CompareChart sessions={comparisons} colors={comparisonColors} empty={text.noSelection} label={text.comparisonChartLabel} axisLabel={text.normalizedElapsedTime}/>{comparisons.length>0&&<div class="comparison-table"><div class="comparison-head"><span>{text.profile}</span><span>{text.duration}</span><span>{text.integrated}</span><span>LRA</span><span>MAX TP</span><span>QC</span></div>{comparisons.map((item,index)=><div class="comparison-row"><strong><i style={{background:comparisonColors[index]}}/>{item.session.title}</strong><span>{formatDuration(duration(item))}</span><span>{fixed(item.session.summary?.loudness.integrated)}</span><span>{fixed(item.session.summary?.loudness.range)}</span><span>{fixed(item.session.summary?.peaks.maxTruePeakDb)}</span><span>{item.events.length}{item.session.storageIncomplete?` · ${text.incompleteShort}`:""}</span></div>)}</div>}</section>
      <section class="sessions"><h2><Radio size={14}/>{text.recent}</h2>{sessions.length===0?<div class="session-empty">{text.empty}</div>:sessions.map((session)=><div class={`session-row ${selected.includes(session.id)?"selected":""}`} key={session.id}><input type="checkbox" checked={selected.includes(session.id)} onChange={()=>toggleSelected(session.id)} aria-label={text.compare}/><button class="session-select" onClick={()=>toggleSelected(session.id)}><strong>{session.title}</strong><span>{new Date(session.startedAt).toLocaleString(language)} · {getProfile(session.presetId).shortName}{session.storageIncomplete?` · ${text.storageIncomplete}`:""}</span></button><button class="delete-button" title={text.remove} onClick={()=>remove(session.id)}><Trash2 size={16}/></button></div>)}</section>
    </main><footer class="studio-footer"><a href={REPOSITORY_URL} target="_blank" rel="noopener noreferrer">{COPYRIGHT_NOTICE}</a><span>{INDEPENDENCE_NOTICE}</span></footer>
  </div>;
}

render(<App/>,document.getElementById("studio-root")!);
