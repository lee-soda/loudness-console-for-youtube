import test from "node:test";
import assert from "node:assert/strict";
import { LoudnessHistogram, LoudnessMeterCore, TruePeakFir, amplitudeToDb } from "../dist/shared/loudness-core.js";

function feedSine(meter, { seconds = 5, frequency = 1000, peakDb = -18, phase = 0 } = {}) {
  const sampleRate = meter.sampleRate;
  const amplitude = 10 ** (peakDb / 20);
  const chunk = 128;
  let latest = null;
  for (let offset = 0; offset < seconds * sampleRate; offset += chunk) {
    const length = Math.min(chunk, seconds * sampleRate - offset);
    const left = new Float32Array(length);
    for (let i = 0; i < length; i += 1) left[i] = amplitude * Math.sin(2 * Math.PI * frequency * (offset + i) / sampleRate + phase);
    const frames = meter.process([left, left]);
    if (frames.length) latest = frames.at(-1);
  }
  return latest;
}

test("BS.1770 stereo 1 kHz -18 dBFS peak reads approximately -18 LUFS", () => {
  const meter = new LoudnessMeterCore({ sampleRate: 48000, channelCount: 2, targetLufs: -18 });
  const frame = feedSine(meter);
  assert.ok(frame);
  assert.ok(Math.abs(frame.loudness.integrated - (-18)) < 0.2, String(frame.loudness.integrated));
  assert.ok(Math.abs(frame.loudness.momentary - (-18)) < 0.2);
});

test("VU reference is based on 300 ms RMS power", () => {
  const meter = new LoudnessMeterCore({ sampleRate: 48000, channelCount: 2, vuReferenceDbfs: -18 });
  const frame = feedSine(meter, { peakDb: -14.9897, seconds: 2 });
  assert.ok(Math.abs(frame.dynamics.vu) < 0.15, String(frame.dynamics.vu));
});

test("ITU 4-phase FIR detects inter-sample peaks", () => {
  const fir = new TruePeakFir();
  let samplePeak = 0;
  const amplitude = 0.9;
  for (let i = 0; i < 4000; i += 1) {
    const sample = amplitude * Math.sin(2 * Math.PI * 11025 * i / 48000 + Math.PI / 4);
    samplePeak = Math.max(samplePeak, Math.abs(sample));
    fir.process(sample);
  }
  assert.ok(fir.maximumPeak >= samplePeak);
  assert.ok(amplitudeToDb(fir.maximumPeak) > amplitudeToDb(samplePeak) + 0.05);
});

test("program and dialogue counters use tagged blocks", () => {
  const meter = new LoudnessMeterCore({ sampleRate: 48000, channelCount: 2 });
  meter.configure({ adDetectionAvailable: true, dialogueActive: true });
  let frame = feedSine(meter, { seconds: 2, peakDb: -24 });
  meter.configure({ isAd: true, dialogueActive: false });
  frame = feedSine(meter, { seconds: 2, peakDb: -8 });
  assert.equal(frame.loudness.programComplete, true);
  assert.equal(frame.loudness.dialogueComplete, true);
  assert.ok(frame.loudness.integrated > frame.loudness.programIntegrated + 5);
  assert.ok(Number.isFinite(frame.loudness.dialogueIntegrated));
});

test("measurement frames carry monotonic capture metadata", () => {
  const meter = new LoudnessMeterCore({ sampleRate: 44100, channelCount: 1, captureEpoch: "epoch-1" });
  const frame = feedSine(meter, { seconds: 4 });
  assert.equal(frame.captureEpoch, "epoch-1");
  assert.equal(frame.sampleRate, 44100);
  assert.ok(frame.sequence > 0);
  assert.equal(frame.config.channelLayout, "mono");
  assert.equal(frame.config.complianceState, "eligible");
});

test("measurement reset preserves monotonic frame sequencing", () => {
  const meter = new LoudnessMeterCore({ sampleRate: 48000, channelCount: 2, captureEpoch: "epoch-reset" });
  const before = feedSine(meter, { seconds: 1 });
  meter.reset();
  const after = feedSine(meter, { seconds: 1 });
  assert.ok(after.sequence > before.sequence);
  assert.ok(after.elapsed <= 1.01);
});

test("K-weighting remains stable at 96 kHz", () => {
  const meter = new LoudnessMeterCore({ sampleRate: 96000, channelCount: 2 });
  const frame = feedSine(meter, { seconds: 4, peakDb: -18 });
  assert.ok(Math.abs(frame.loudness.integrated - (-18)) < 0.35, String(frame.loudness.integrated));
});

test("histogram accumulators remain fixed-cost for long sessions", () => {
  const histogram = new LoudnessHistogram();
  const power = 10 ** ((-23 + 0.691) / 10);
  for (let index = 0; index < 1_000_000; index += 1) histogram.add(power);
  assert.ok(Math.abs(histogram.integrated() - (-23)) < 0.11);
});
