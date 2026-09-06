"use strict";
(() => {
  // src/v3/loudness-core.ts
  var EPSILON = 1e-12;
  var DB_FLOOR = -120;
  var BLOCK_SECONDS = 0.4;
  var HOP_SECONDS = 0.1;
  var SHORT_TERM_SECONDS = 3;
  var RMS_SECONDS = 0.3;
  var HISTOGRAM_MIN = -120;
  var HISTOGRAM_MAX = 20;
  var HISTOGRAM_STEP = 0.1;
  var HISTOGRAM_BINS = Math.round((HISTOGRAM_MAX - HISTOGRAM_MIN) / HISTOGRAM_STEP) + 1;
  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }
  function amplitudeToDb(value) {
    return value > EPSILON ? 20 * Math.log10(value) : DB_FLOOR;
  }
  function powerToDb(value) {
    return value > EPSILON ? 10 * Math.log10(value) : DB_FLOOR;
  }
  function dbToGain(db) {
    return 10 ** (db / 20);
  }
  function loudnessFromPower(power) {
    return power > EPSILON ? -0.691 + 10 * Math.log10(power) : -Infinity;
  }
  var LoudnessHistogram = class {
    counts = new Uint32Array(HISTOGRAM_BINS);
    powerSums = new Float64Array(HISTOGRAM_BINS);
    reset() {
      this.counts.fill(0);
      this.powerSums.fill(0);
    }
    add(power) {
      const loudness = loudnessFromPower(power);
      if (!Number.isFinite(loudness)) return;
      const index = clamp(Math.round((loudness - HISTOGRAM_MIN) / HISTOGRAM_STEP), 0, HISTOGRAM_BINS - 1);
      this.counts[index] += 1;
      this.powerSums[index] += power;
    }
    aggregateAbove(threshold) {
      const first = clamp(Math.ceil((threshold - HISTOGRAM_MIN) / HISTOGRAM_STEP), 0, HISTOGRAM_BINS - 1);
      let count = 0;
      let power = 0;
      for (let index = first; index < HISTOGRAM_BINS; index += 1) {
        count += this.counts[index];
        power += this.powerSums[index];
      }
      return { count, power };
    }
    integrated(relativeOffset = 10) {
      const absolute = this.aggregateAbove(-70);
      if (!absolute.count) return null;
      const relativeGate = loudnessFromPower(absolute.power / absolute.count) - relativeOffset;
      const gated = this.aggregateAbove(Math.max(-70, relativeGate));
      return gated.count ? loudnessFromPower(gated.power / gated.count) : null;
    }
    range() {
      const absolute = this.aggregateAbove(-70);
      if (absolute.count < 10) return null;
      const relativeGate = loudnessFromPower(absolute.power / absolute.count) - 20;
      const first = clamp(Math.ceil((Math.max(-70, relativeGate) - HISTOGRAM_MIN) / HISTOGRAM_STEP), 0, HISTOGRAM_BINS - 1);
      let eligible = 0;
      for (let index = first; index < HISTOGRAM_BINS; index += 1) eligible += this.counts[index];
      if (eligible < 2) return null;
      const quantile = (ratio) => {
        const target = (eligible - 1) * ratio;
        let seen = 0;
        for (let index = first; index < HISTOGRAM_BINS; index += 1) {
          const next = seen + this.counts[index];
          if (next > target) return HISTOGRAM_MIN + index * HISTOGRAM_STEP;
          seen = next;
        }
        return HISTOGRAM_MAX;
      };
      return quantile(0.95) - quantile(0.1);
    }
  };
  var Biquad = class {
    constructor(coefficients) {
      this.coefficients = coefficients;
    }
    coefficients;
    x1 = 0;
    x2 = 0;
    y1 = 0;
    y2 = 0;
    process(input) {
      const c = this.coefficients;
      const output = c.b0 * input + c.b1 * this.x1 + c.b2 * this.x2 - c.a1 * this.y1 - c.a2 * this.y2;
      this.x2 = this.x1;
      this.x1 = input;
      this.y2 = this.y1;
      this.y1 = Number.isFinite(output) ? output : 0;
      return this.y1;
    }
  };
  function kWeighting(sampleRate2) {
    if (Math.abs(sampleRate2 - 48e3) < 1) return [
      { b0: 1.53512485958697, b1: -2.69169618940638, b2: 1.19839281085285, a1: -1.69065929318241, a2: 0.73248077421585 },
      { b0: 1, b1: -2, b2: 1, a1: -1.99004745483398, a2: 0.99007225036621 }
    ];
    return [biquad(sampleRate2, "shelf", 1681.974450955533, 0.7071752369554196, 4), biquad(sampleRate2, "highpass", 38.13547087602444, 0.5003270373238773, 0)];
  }
  function biquad(sampleRate2, type, frequency, q, gainDb) {
    const omega = 2 * Math.PI * frequency / sampleRate2;
    const sin = Math.sin(omega);
    const cos = Math.cos(omega);
    const alpha = sin / (2 * q);
    let b0;
    let b1;
    let b2;
    let a0;
    let a1;
    let a2;
    if (type === "highpass") {
      b0 = (1 + cos) / 2;
      b1 = -(1 + cos);
      b2 = (1 + cos) / 2;
      a0 = 1 + alpha;
      a1 = -2 * cos;
      a2 = 1 - alpha;
    } else {
      const a = 10 ** (gainDb / 40);
      const beta = Math.sqrt(a) / q;
      b0 = a * (a + 1 + (a - 1) * cos + beta * sin);
      b1 = -2 * a * (a - 1 + (a + 1) * cos);
      b2 = a * (a + 1 + (a - 1) * cos - beta * sin);
      a0 = a + 1 - (a - 1) * cos + beta * sin;
      a1 = 2 * (a - 1 - (a + 1) * cos);
      a2 = a + 1 - (a - 1) * cos - beta * sin;
    }
    return { b0: b0 / a0, b1: b1 / a0, b2: b2 / a0, a1: a1 / a0, a2: a2 / a0 };
  }
  var TRUE_PEAK_PHASES = [
    [0.001708984375, 0.010986328125, -0.0196533203125, 0.033203125, -0.0594482421875, 0.1373291015625, 0.97216796875, -0.102294921875, 0.047607421875, -0.026611328125, 0.014892578125, -0.00830078125],
    [-0.0291748046875, 0.029296875, -0.0517578125, 0.089111328125, -0.16650390625, 0.465087890625, 0.77978515625, -0.2003173828125, 0.1015625, -0.0582275390625, 0.0330810546875, -0.0189208984375],
    [-0.0189208984375, 0.0330810546875, -0.0582275390625, 0.1015625, -0.2003173828125, 0.77978515625, 0.465087890625, -0.16650390625, 0.089111328125, -0.0517578125, 0.029296875, -0.0291748046875],
    [-0.00830078125, 0.014892578125, -0.026611328125, 0.047607421875, -0.102294921875, 0.97216796875, 0.1373291015625, -0.0594482421875, 0.033203125, -0.0196533203125, 0.010986328125, 0.001708984375]
  ];
  var TruePeakFir = class {
    history = new Float64Array(12);
    currentPeak = 0;
    maximumPeak = 0;
    process(input) {
      this.history.copyWithin(1, 0, 11);
      this.history[0] = input;
      for (const phase of TRUE_PEAK_PHASES) {
        let value = 0;
        for (let tap = 0; tap < 12; tap += 1) value += phase[tap] * this.history[tap];
        const peak = Math.abs(value);
        this.currentPeak = Math.max(this.currentPeak, peak);
        this.maximumPeak = Math.max(this.maximumPeak, peak);
      }
    }
    finishHop() {
      const peak = this.currentPeak;
      this.currentPeak = 0;
      return peak;
    }
  };
  var ChannelState = class {
    filters;
    truePeak = new TruePeakFir();
    currentSamplePeak = 0;
    maximumSamplePeak = 0;
    constructor(coefficients) {
      this.filters = coefficients.map((item) => new Biquad(item));
    }
    weighted(input) {
      return this.filters.reduce((value, filter) => filter.process(value), input);
    }
    peak(input) {
      const sample = Math.abs(input);
      this.currentSamplePeak = Math.max(this.currentSamplePeak, sample);
      this.maximumSamplePeak = Math.max(this.maximumSamplePeak, sample);
      this.truePeak.process(input);
    }
    finishHop() {
      const value = { sample: this.currentSamplePeak, truePeak: this.truePeak.finishHop() };
      this.currentSamplePeak = 0;
      return value;
    }
  };
  var LoudnessMeterCore = class {
    sampleRate;
    channelCount;
    sessionId;
    startedAt;
    captureEpoch;
    inputGainDb;
    targetLufs;
    toleranceLu;
    maxTruePeakDb;
    vuReferenceDbfs;
    hopSize;
    blockHops;
    shortHops;
    rmsHops;
    coefficients;
    channels = [];
    processedSamples = 0;
    hopSamples = 0;
    sequence = 0;
    weightedSums = [];
    rawSums = [];
    stereoSum = [0, 0, 0, 0, 0];
    hops = [];
    totalHistogram = new LoudnessHistogram();
    programHistogram = new LoudnessHistogram();
    dialogueHistogram = new LoudnessHistogram();
    lraHistogram = new LoudnessHistogram();
    vuPower = 0;
    vuChannelPowers = [];
    ad = false;
    adAvailable = false;
    dialogue = false;
    lraCounter = 0;
    constructor(options = {}) {
      this.sampleRate = options.sampleRate ?? 48e3;
      this.channelCount = Math.max(1, options.channelCount ?? 2);
      this.sessionId = options.sessionId ?? crypto.randomUUID?.() ?? String(Date.now());
      this.startedAt = options.startedAt ?? Date.now();
      this.captureEpoch = options.captureEpoch ?? this.sessionId;
      this.inputGainDb = options.inputGainDb ?? 0;
      this.targetLufs = options.targetLufs === void 0 ? -14 : options.targetLufs;
      this.toleranceLu = options.toleranceLu ?? 1;
      this.maxTruePeakDb = options.maxTruePeakDb === void 0 ? -1 : options.maxTruePeakDb;
      this.vuReferenceDbfs = options.vuReferenceDbfs ?? -18;
      this.hopSize = Math.max(1, Math.round(this.sampleRate * HOP_SECONDS));
      this.blockHops = Math.round(BLOCK_SECONDS / HOP_SECONDS);
      this.shortHops = Math.round(SHORT_TERM_SECONDS / HOP_SECONDS);
      this.rmsHops = Math.round(RMS_SECONDS / HOP_SECONDS);
      this.coefficients = kWeighting(this.sampleRate);
      this.reset();
    }
    configure(options) {
      if (Number.isFinite(options.inputGainDb)) this.inputGainDb = Number(options.inputGainDb);
      if (options.targetLufs === null || Number.isFinite(options.targetLufs)) this.targetLufs = options.targetLufs ?? null;
      if (Number.isFinite(options.toleranceLu)) this.toleranceLu = Number(options.toleranceLu);
      if (options.maxTruePeakDb === null || Number.isFinite(options.maxTruePeakDb)) this.maxTruePeakDb = options.maxTruePeakDb ?? null;
      if (Number.isFinite(options.vuReferenceDbfs)) this.vuReferenceDbfs = Number(options.vuReferenceDbfs);
      if (typeof options.isAd === "boolean") this.ad = options.isAd;
      if (typeof options.adDetectionAvailable === "boolean") this.adAvailable = options.adDetectionAvailable;
      if (typeof options.dialogueActive === "boolean") this.dialogue = options.dialogueActive;
    }
    reset() {
      this.processedSamples = 0;
      this.hopSamples = 0;
      this.weightedSums = Array(this.channelCount).fill(0);
      this.rawSums = Array(this.channelCount).fill(0);
      this.stereoSum = [0, 0, 0, 0, 0];
      this.hops = [];
      this.vuPower = 0;
      this.vuChannelPowers = Array(this.channelCount).fill(0);
      this.lraCounter = 0;
      this.totalHistogram.reset();
      this.programHistogram.reset();
      this.dialogueHistogram.reset();
      this.lraHistogram.reset();
      this.channels = Array.from({ length: this.channelCount }, () => new ChannelState(this.coefficients));
    }
    process(inputChannels) {
      if (!inputChannels.length) return [];
      const count = inputChannels[0]?.length ?? 0;
      const gain = dbToGain(this.inputGainDb);
      const frames = [];
      const vuCoefficient = Math.exp(-1 / (this.sampleRate * 0.3));
      for (let index = 0; index < count; index += 1) {
        const left = (inputChannels[0]?.[index] ?? 0) * gain;
        const right = (inputChannels[1]?.[index] ?? left) * gain;
        const mid = (left + right) * Math.SQRT1_2;
        const side = (left - right) * Math.SQRT1_2;
        this.stereoSum[0] += left * left;
        this.stereoSum[1] += right * right;
        this.stereoSum[2] += left * right;
        this.stereoSum[3] += mid * mid;
        this.stereoSum[4] += side * side;
        let rawPower = 0;
        for (let channelIndex = 0; channelIndex < this.channelCount; channelIndex += 1) {
          const raw = (inputChannels[channelIndex]?.[index] ?? inputChannels[0]?.[index] ?? 0) * gain;
          const state = this.channels[channelIndex];
          state.peak(raw);
          const weighted = state.weighted(raw);
          this.vuChannelPowers[channelIndex] = this.vuChannelPowers[channelIndex] * vuCoefficient + raw * raw * (1 - vuCoefficient);
          this.weightedSums[channelIndex] += weighted * weighted;
          this.rawSums[channelIndex] += raw * raw;
          rawPower += raw * raw;
        }
        this.vuPower = this.vuPower * vuCoefficient + rawPower / this.channelCount * (1 - vuCoefficient);
        this.hopSamples += 1;
        this.processedSamples += 1;
        if (this.hopSamples >= this.hopSize) frames.push(this.finishHop());
      }
      return frames;
    }
    finishHop() {
      const count = this.hopSamples || 1;
      const rawPowers = this.rawSums.map((sum) => sum / count);
      const hop = {
        weightedPowers: this.weightedSums.map((sum) => sum / count),
        rawPowers,
        rawPower: rawPowers.reduce((sum, power) => sum + power, 0) / this.channelCount,
        stereo: this.stereoSum.map((sum) => sum / count),
        ad: this.ad,
        dialogue: this.dialogue,
        peaks: this.channels.map((channel) => channel.finishHop())
      };
      this.hops.push(hop);
      if (this.hops.length > this.shortHops) this.hops.shift();
      this.weightedSums.fill(0);
      this.rawSums.fill(0);
      this.stereoSum.fill(0);
      this.hopSamples = 0;
      this.sequence += 1;
      if (this.hops.length >= this.blockHops) {
        const selected = this.hops.slice(-this.blockHops);
        const power = this.weightedPower(selected);
        this.totalHistogram.add(power);
        if (!selected.some((item) => item.ad)) this.programHistogram.add(power);
        if (selected.every((item) => item.dialogue)) this.dialogueHistogram.add(power);
      }
      return this.buildFrame(this.processedSamples / this.sampleRate, hop);
    }
    weightedPower(hops) {
      if (!hops.length) return 0;
      let total = 0;
      for (let channel = 0; channel < this.channelCount; channel += 1) total += hops.reduce((sum, hop) => sum + (hop.weightedPowers[channel] ?? 0), 0) / hops.length;
      return total;
    }
    buildFrame(elapsed, latest) {
      const momentary = this.hops.length >= this.blockHops ? loudnessFromPower(this.weightedPower(this.hops.slice(-this.blockHops))) : -Infinity;
      const shortTerm = this.hops.length >= this.shortHops ? loudnessFromPower(this.weightedPower(this.hops)) : -Infinity;
      this.lraCounter += 1;
      if (this.lraCounter % 10 === 0 && Number.isFinite(shortTerm)) this.lraHistogram.add(10 ** ((shortTerm + 0.691) / 10));
      const integrated = this.totalHistogram.integrated();
      const programIntegrated = this.programHistogram.integrated();
      const dialogueIntegrated = this.dialogueHistogram.integrated();
      const dynamicsHops = this.hops.slice(-this.rmsHops);
      const rawPower = dynamicsHops.reduce((sum, hop) => sum + hop.rawPower, 0) / Math.max(1, dynamicsHops.length);
      const perChannelRmsDb = Array.from({ length: this.channelCount }, (_, channel) => powerToDb(dynamicsHops.reduce((sum, hop) => sum + (hop.rawPowers[channel] ?? hop.rawPowers[0] ?? 0), 0) / Math.max(1, dynamicsHops.length)));
      const currentSample = Math.max(...latest.peaks.map((peak) => peak.sample), 0);
      const currentTruePeak = Math.max(...latest.peaks.map((peak) => peak.truePeak), 0);
      const maxSample = Math.max(...this.channels.map((channel) => channel.maximumSamplePeak), 0);
      const maxTruePeak = Math.max(...this.channels.map((channel) => channel.truePeak.maximumPeak), 0);
      const stereoHops = this.hops;
      const stereo = [0, 1, 2, 3, 4].map((i) => stereoHops.reduce((sum, hop) => sum + hop.stereo[i], 0) / Math.max(1, stereoHops.length));
      const leftDb = powerToDb(stereo[0]);
      const rightDb = powerToDb(stereo[1]);
      const midDb = powerToDb(stereo[3]);
      const sideDb = powerToDb(stereo[4]);
      const denominator = Math.sqrt(stereo[0] * stereo[1]);
      const correlation = denominator > EPSILON ? clamp(stereo[2] / denominator, -1, 1) : null;
      const truePeakDb = amplitudeToDb(currentTruePeak);
      const integratedValue = Number.isFinite(integrated) ? integrated : null;
      const shortValue = Number.isFinite(shortTerm) ? shortTerm : null;
      const target = this.targetLufs;
      const maxTp = this.maxTruePeakDb;
      const channelLayout = this.channelCount === 1 ? "mono" : this.channelCount === 2 ? "stereo" : "unknown-multichannel";
      const complianceState = channelLayout === "unknown-multichannel" ? "channel-map-unknown" : Math.abs(this.inputGainDb) > 1e-4 ? "adjusted" : "eligible";
      return {
        sessionId: this.sessionId,
        captureEpoch: this.captureEpoch,
        sequence: this.sequence,
        sampleRate: this.sampleRate,
        timestamp: Date.now(),
        wallClock: (/* @__PURE__ */ new Date()).toISOString(),
        elapsed,
        loudness: {
          momentary: Number.isFinite(momentary) ? momentary : null,
          shortTerm: shortValue,
          integrated: integratedValue,
          programIntegrated,
          dialogueIntegrated,
          range: this.lraHistogram.range(),
          programComplete: this.adAvailable,
          dialogueComplete: dialogueIntegrated !== null
        },
        peaks: {
          sampleDb: amplitudeToDb(currentSample),
          truePeakDb,
          maxSampleDb: amplitudeToDb(maxSample),
          maxTruePeakDb: amplitudeToDb(maxTruePeak),
          perChannelTruePeakDb: latest.peaks.map((peak) => amplitudeToDb(peak.truePeak)),
          perChannelMaxTruePeakDb: this.channels.map((channel) => amplitudeToDb(channel.truePeak.maximumPeak))
        },
        dynamics: {
          rmsDb: powerToDb(rawPower),
          perChannelRmsDb,
          vuDb: powerToDb(this.vuPower),
          vu: powerToDb(this.vuPower) - this.vuReferenceDbfs,
          perChannelVu: this.vuChannelPowers.map((power) => powerToDb(power) - this.vuReferenceDbfs),
          plr: integratedValue === null ? null : amplitudeToDb(maxTruePeak) - integratedValue,
          psr: shortValue === null ? null : truePeakDb - shortValue
        },
        stereo: {
          correlation,
          balanceDb: Number.isFinite(leftDb) && Number.isFinite(rightDb) ? rightDb - leftDb : null,
          width: stereo[3] > EPSILON ? clamp(Math.sqrt(stereo[4] / stereo[3]), 0, 9.99) : 0,
          monoDeviationDb: Number.isFinite(midDb) && Number.isFinite(sideDb) ? sideDb - midDb : null,
          leftDb,
          rightDb,
          midDb,
          sideDb,
          leftTruePeakDb: amplitudeToDb(latest.peaks[0]?.truePeak ?? 0),
          rightTruePeakDb: amplitudeToDb((latest.peaks[1] ?? latest.peaks[0])?.truePeak ?? 0)
        },
        flags: {
          clipped: currentSample >= 0.999,
          overTruePeak: maxTp !== null && truePeakDb > maxTp,
          belowTarget: target !== null && integratedValue !== null && integratedValue < target - this.toleranceLu,
          aboveTarget: target !== null && integratedValue !== null && integratedValue > target + this.toleranceLu,
          negativeCorrelation: correlation !== null && correlation < -0.1
        },
        config: { targetLufs: target, toleranceLu: this.toleranceLu, maxTruePeakDb: maxTp, vuReferenceDbfs: this.vuReferenceDbfs, inputGainDb: this.inputGainDb, channelCount: this.channelCount, channelLayout, complianceState }
      };
    }
  };

  // src/v3/worklet.ts
  var LoudnessProcessor = class extends AudioWorkletProcessor {
    meter = null;
    options;
    constructor(options) {
      super(options);
      this.options = options?.processorOptions ?? {};
      this.port.onmessage = (event) => {
        if (event.data?.type === "configure") this.meter?.configure(event.data.options ?? {});
        if (event.data?.type === "playback") this.meter?.configure(event.data.options ?? {});
        if (event.data?.type === "reset") this.meter?.reset();
        if (event.data?.type === "new-session") {
          this.options = { ...this.options, ...event.data.options ?? {} };
          this.meter = null;
        }
      };
    }
    process(inputs) {
      const channels = inputs[0];
      if (!channels?.length) return true;
      if (!this.meter) {
        this.meter = new LoudnessMeterCore({ ...this.options, sampleRate, channelCount: channels.length });
      }
      for (const frame of this.meter.process(channels)) this.port.postMessage({ type: "meter:frame", frame });
      return true;
    }
  };
  registerProcessor("youtube-loudness-v4", LoudnessProcessor);
})();
