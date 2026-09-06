import test from "node:test";
import assert from "node:assert/strict";
import { PROFILES, getProfile } from "../dist/shared/presets.js";
import { sessionCsv, sessionHtml } from "../dist/shared/reports.js";

test("standards and platform references are separated", () => {
  assert.equal(getProfile("ebu-r128").targetLufs, -23);
  assert.equal(getProfile("atsc-a85-short").maxTruePeakDb, -2);
  assert.equal(getProfile("arib-tr-b32").maxTruePeakDb, -1);
  assert.equal(getProfile("youtube-reference").advisory, true);
  assert.equal(getProfile("youtube-reference").shortName, "YouTube -14");
  assert.equal(getProfile("smpte-calibration").targetLufs, null);
  assert.ok(PROFILES.every((profile) => profile.sourceUrl.startsWith("https://")));
  assert.ok(PROFILES.every((profile) => /^\d{4}-\d{2}-\d{2}$/.test(profile.verifiedAt)));
});

test("local reports contain charts and no remote executable code", () => {
  const profile = getProfile("ebu-r128");
  const frame = {
    sessionId: "s", timestamp: 1, wallClock: "2026-01-01T00:00:00.000Z", elapsed: 1,
    loudness: { momentary: -22, shortTerm: -23, integrated: -23, programIntegrated: -23, dialogueIntegrated: null, range: 3, programComplete: true, dialogueComplete: false },
    peaks: { sampleDb: -4, truePeakDb: -3, maxSampleDb: -4, maxTruePeakDb: -3, perChannelTruePeakDb: [-3,-3], perChannelMaxTruePeakDb: [-3,-3] },
    dynamics: { rmsDb: -25, vuDb: -25, vu: -7, plr: 20, psr: 20 },
    stereo: { correlation: 1, balanceDb: 0, width: 0, monoDeviationDb: -120, leftDb: -25, rightDb: -25, midDb: -22, sideDb: -120, leftTruePeakDb: -3, rightTruePeakDb: -3 },
    flags: { clipped: false, overTruePeak: false, belowTarget: false, aboveTarget: false, negativeCorrelation: false },
    config: { targetLufs: -23, toleranceLu: .5, maxTruePeakDb: -1, vuReferenceDbfs: -18, inputGainDb: 0, channelCount: 2 }
  };
  const session = { id: "s", sourceKind: "youtube-tab", targetTabId: 1, url: "https://youtube.com", videoId: "abcdefghijk", title: "<Test>", presetId: profile.id, startedAt: 1, endedAt: 2, captureStatus: "stopped", inputGainDb: 0, playback: null, profile, summary: frame, frameCount: 1, eventCount: 0 };
  const fontDataUrl = "data:font/woff2;base64,AA==";
  const html = sessionHtml(session, [frame, {...frame, elapsed: 2}], [], undefined, undefined, fontDataUrl);
  assert.match(html, /<svg/);
  assert.match(html, /Loudness radar/);
  assert.match(html, /schema v2/);
  assert.match(html, /&lt;Test&gt;/);
  assert.doesNotMatch(html, /<script/i);
  assert.match(html, /Content-Security-Policy/);
  assert.match(html, /default-src 'none'/);
  assert.doesNotMatch(html, /<(?:link|img|audio|video|iframe)[^>]+(?:src|href)=["']https:\/\//i);
  assert.match(html, /<a href="https:\/\/github\.com\/lee-soda\/loudness-console-for-youtube"/);
  assert.match(html, /font-family:"Pretendard Variable"/);
  assert.match(html, /data:font\/woff2;base64,AA==/);
  assert.doesNotMatch(html, /Arial|system-ui/);
  assert.match(sessionCsv([frame]), /program_integrated_lufs/);
});
