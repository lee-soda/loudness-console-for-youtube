export type ProfileCategory = "measurement" | "standard" | "platform" | "calibration" | "custom";
export type MeasurementMethod = "bs1770-gated" | "full-program" | "dialogue-anchor" | "reference";
export type CaptureStatus = "idle" | "preparing" | "capturing" | "recovering" | "stopping" | "stopped" | "error";
export type ComplianceState = "eligible" | "channel-map-unknown" | "adjusted" | "incomplete";
export type Language = "ko" | "en" | "ja";
export type ThemeId =
  | "signal-graphite"
  | "chromatic-noir"
  | "studio-classic"
  | "arctic-signal"
  | "coral-circuit"
  | "high-contrast";
export type ContinuousMode = "linear" | "radar";
export type UiMode = "expert" | "simple";

export interface ThemeDefinition {
  id: ThemeId;
  name: string;
  colors: {
    background: string; surface: string; surfaceRaised: string; border: string; grid: string;
    text: string; textMuted: string; momentary: string; shortTerm: string; integrated: string;
    program: string; dialogue: string; target: string; warning: string; error: string; stereo: string;
  };
}

export interface LinearViewport {
  timeSpan: number;
  timeEnd: number | null;
  minLu: number;
  maxLu: number;
  follow: boolean;
}

export interface StandardProfile {
  id: string;
  name: string;
  shortName: string;
  category: ProfileCategory;
  document: string;
  revision: string;
  sourceUrl: string;
  unit: "LUFS" | "LKFS";
  targetLufs: number | null;
  targetRange?: [number, number];
  toleranceLu: number;
  maxTruePeakDb: number | null;
  vuReferenceDbfs: number;
  scaleMin: number;
  scaleMax: number;
  method: MeasurementMethod;
  advisory?: boolean;
  note: string;
  verifiedAt: string;
}

export interface PlaybackState {
  title: string;
  url: string;
  videoId: string | null;
  currentTime: number | null;
  duration: number | null;
  liveEdge: number | null;
  dvrOffset: number | null;
  isLive: boolean;
  paused: boolean;
  isAd: boolean;
  adDetectionAvailable: boolean;
  dialogueActive: boolean;
  volume: number | null;
  muted: boolean | null;
  updatedAt: number;
}

export interface StereoMetrics {
  correlation: number | null;
  balanceDb: number | null;
  width: number;
  monoDeviationDb: number | null;
  leftDb: number;
  rightDb: number;
  midDb: number;
  sideDb: number;
  leftTruePeakDb: number;
  rightTruePeakDb: number;
}

export interface MeasurementFrame {
  sessionId: string;
  captureEpoch: string;
  sequence: number;
  sampleRate: number;
  timestamp: number;
  wallClock: string;
  elapsed: number;
  loudness: {
    momentary: number | null;
    shortTerm: number | null;
    integrated: number | null;
    programIntegrated: number | null;
    dialogueIntegrated: number | null;
    range: number | null;
    programComplete: boolean;
    dialogueComplete: boolean;
  };
  peaks: {
    sampleDb: number;
    truePeakDb: number;
    maxSampleDb: number;
    maxTruePeakDb: number;
    perChannelTruePeakDb: number[];
    perChannelMaxTruePeakDb: number[];
  };
  dynamics: {
    rmsDb: number;
    perChannelRmsDb: number[];
    vuDb: number;
    vu: number;
    perChannelVu: number[];
    plr: number | null;
    psr: number | null;
  };
  stereo: StereoMetrics;
  flags: {
    clipped: boolean;
    overTruePeak: boolean;
    belowTarget: boolean;
    aboveTarget: boolean;
    negativeCorrelation: boolean;
  };
  config: {
    targetLufs: number | null;
    toleranceLu: number;
    maxTruePeakDb: number | null;
    vuReferenceDbfs: number;
    inputGainDb: number;
    channelCount: number;
    channelLayout: "mono" | "stereo" | "unknown-multichannel";
    complianceState: ComplianceState;
  };
}

export interface VisualizationFrame {
  captureEpoch: string;
  sequence: number;
  timestamp: number;
  frequencyDb: number[];
  waveform: number[];
  stereoPoints: Array<[number, number]>;
  sampleRate: number;
  fftSize: number;
}

export type QCEventType = "ad" | "seek" | "pause" | "resume" | "video-change" | "reset" | "true-peak" | "clip" | "phase" | "dialogue" | "note";

export interface QCEvent {
  id: string;
  sessionId: string;
  type: QCEventType;
  severity: "info" | "warning" | "error";
  timestamp: number;
  elapsed: number;
  mediaTime: number | null;
  label: string;
  value?: number;
  threshold?: number;
}

export interface SessionState {
  id: string;
  sourceKind: "youtube-tab";
  targetTabId: number;
  url: string;
  videoId: string;
  title: string;
  presetId: string;
  startedAt: number;
  endedAt: number | null;
  captureStatus: CaptureStatus;
  captureEpoch: string;
  inputGainDb: number;
  monitorGain: number;
  playback: PlaybackState | null;
  volumeReference?: { shouldRestore: boolean; previous: unknown };
}

export interface SessionRecord extends SessionState {
  schemaVersion: 2;
  profile: StandardProfile;
  summary: MeasurementFrame | null;
  frameCount: number;
  eventCount: number;
  themeId: ThemeId;
  language: Language;
  continuousMode: ContinuousMode;
  linearViewport: LinearViewport;
  radarSeconds: number;
  storageIncomplete: boolean;
  diagnostics: {
    droppedVisualizationFrames: number;
    databaseErrors: number;
    lastError: string | null;
  };
}

export type RuntimeMessage =
  | { type: "overlay:open" | "overlay:hide" }
  | { type: "capture:stop" | "capture:reset" | "session:get" | "source:detect-youtube" }
  | { type: "capture:configure"; options: Record<string, unknown> }
  | { type: "source:update"; playback: PlaybackState }
  | { type: "session:metadata"; session: SessionState }
  | { type: "session:event"; event: QCEvent }
  | { type: "session:load"; sessionId?: string }
  | { type: "session:list" }
  | { type: "session:delete"; sessionId: string }
  | { type: "studio:open-url"; url: string }
  | { type: "meter:frame"; frame: MeasurementFrame; session: SessionState }
  | { type: "visualization:frame"; frame: VisualizationFrame };
