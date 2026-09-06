import { LoudnessMeterCore, type LoudnessOptions } from "./loudness-core";

declare const sampleRate: number;
declare function registerProcessor(name: string, processorCtor: typeof AudioWorkletProcessor): void;
declare class AudioWorkletProcessor {
  readonly port: MessagePort;
  constructor(options?: AudioWorkletNodeOptions);
}

interface ProcessorOptions extends LoudnessOptions { sessionId: string }

class LoudnessProcessor extends AudioWorkletProcessor {
  private meter: LoudnessMeterCore | null = null;
  private options: ProcessorOptions;

  constructor(options?: AudioWorkletNodeOptions) {
    super(options);
    this.options = (options?.processorOptions ?? {}) as ProcessorOptions;
    this.port.onmessage = (event) => {
      if (event.data?.type === "configure") this.meter?.configure(event.data.options ?? {});
      if (event.data?.type === "playback") this.meter?.configure(event.data.options ?? {});
      if (event.data?.type === "reset") this.meter?.reset();
      if (event.data?.type === "new-session") {
        this.options = { ...this.options, ...(event.data.options ?? {}) };
        this.meter = null;
      }
    };
  }

  process(inputs: Float32Array[][]): boolean {
    const channels = inputs[0];
    if (!channels?.length) return true;
    if (!this.meter) {
      this.meter = new LoudnessMeterCore({ ...this.options, sampleRate, channelCount: channels.length });
    }
    for (const frame of this.meter.process(channels)) this.port.postMessage({ type: "meter:frame", frame });
    return true;
  }
}

registerProcessor("youtube-loudness-v4", LoudnessProcessor);
