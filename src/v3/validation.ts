import { PROFILES } from "./presets";
import { THEMES } from "./themes";
import type { ContinuousMode, Language, LinearViewport, PlaybackState, ThemeId, UiMode } from "./types";
import { isYouTubeUrl, parseYouTubeVideoId } from "./youtube";

export function clampNumber(value: unknown, min: number, max: number, fallback: number): number {
  const number = Number(value);
  return Number.isFinite(number) ? Math.max(min, Math.min(max, number)) : fallback;
}

export function sanitizeLanguage(value: unknown, fallback: Language = "ko"): Language {
  return value === "ko" || value === "en" || value === "ja" ? value : fallback;
}

export function sanitizeThemeId(value: unknown, fallback: ThemeId): ThemeId {
  return THEMES.some((theme) => theme.id === value) ? value as ThemeId : fallback;
}

export function sanitizeContinuousMode(value: unknown, fallback: ContinuousMode = "linear"): ContinuousMode {
  return value === "radar" || value === "linear" ? value : fallback;
}

export function sanitizeUiMode(value: unknown, fallback: UiMode = "expert"): UiMode {
  return value === "simple" || value === "expert" ? value : fallback;
}

export function sanitizeRadarSeconds(value: unknown, fallback = 300): number {
  const number = Number(value);
  return [60, 300, 600, 1800].includes(number) ? number : fallback;
}

export function sanitizeLinearViewport(value: unknown, fallback: LinearViewport): LinearViewport {
  if (!value || typeof value !== "object") return fallback;
  const input = value as Partial<LinearViewport>;
  const minLu = clampNumber(input.minLu, -70, -3, fallback.minLu);
  const maxLu = clampNumber(input.maxLu, minLu + 6, 3, fallback.maxLu);
  const rawSpan = Number(input.timeSpan);
  const timeSpan = rawSpan === Infinity ? Infinity : clampNumber(rawSpan, 2, 8 * 60 * 60, fallback.timeSpan);
  const timeEnd = input.timeEnd === null ? null : clampNumber(input.timeEnd, 0, 8 * 60 * 60, 0);
  return { timeSpan, timeEnd, minLu, maxLu, follow: input.follow !== false };
}

export function sanitizePresetId(value: unknown, fallback = "youtube-reference"): string {
  return typeof value === "string" && PROFILES.some((profile) => profile.id === value) ? value : fallback;
}

export function sanitizeSessionId(value: unknown): string | null {
  return typeof value === "string" && value.length >= 1 && value.length <= 128 && /^[A-Za-z0-9_-]+$/.test(value) ? value : null;
}

function finiteOrNull(value: unknown, min: number, max: number): number | null {
  if (value === null || value === undefined) return null;
  const number = Number(value);
  return Number.isFinite(number) ? Math.max(min, Math.min(max, number)) : null;
}

export function sanitizePlayback(value: unknown): PlaybackState | null {
  if (!value || typeof value !== "object") return null;
  const input = value as Partial<PlaybackState>;
  if (typeof input.url !== "string" || input.url.length > 2_048 || !isYouTubeUrl(input.url)) return null;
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

export interface SafeCaptureOptions {
  presetId?: string;
  inputGainDb?: number;
  monitorGain?: number;
  language?: Language;
  themeId?: ThemeId;
  continuousMode?: ContinuousMode;
  linearViewport?: LinearViewport;
  radarSeconds?: number;
  uiMode?: UiMode;
}

export function sanitizeCaptureOptions(value: unknown, fallback: {
  presetId: string; inputGainDb: number; monitorGain: number; language: Language; themeId: ThemeId;
  continuousMode: ContinuousMode; linearViewport: LinearViewport; radarSeconds: number; uiMode: UiMode;
}): SafeCaptureOptions {
  const input = value && typeof value === "object" ? value as Record<string, unknown> : {};
  const options: SafeCaptureOptions = {};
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

