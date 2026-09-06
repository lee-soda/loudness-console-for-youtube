import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import {
  clampNumber,
  sanitizeCaptureOptions,
  sanitizeLinearViewport,
  sanitizePlayback,
  sanitizeSessionId,
} from "../dist/shared/validation.js";
import {
  MAX_PENDING_FRAMES,
  MAX_RENDER_ARCHIVE_FRAMES,
  MAX_SESSION_EVENTS,
  MAX_SESSION_SECONDS,
} from "../dist/shared/limits.js";

test("privileged runtime routes require an exact sender role and target tab", async () => {
  const source = await readFile(new URL("../src/v3/background.ts", import.meta.url), "utf8");
  assert.match(source, /function senderRole/);
  assert.match(source, /function requireActiveContent/);
  assert.match(source, /message\?\.type === "source:update"[\s\S]*requireActiveContent\(sender\)/);
  assert.match(source, /message\?\.type === "capture:stop"[^\n]*requireActiveContent\(sender\)/);
  assert.match(source, /message\?\.type === "session:list"[^\n]*requireRole\(sender, "studio"\)/);
  assert.match(source, /message\?\.type === "meter:frame"[\s\S]*requireRole\(sender, "offscreen"\)/);
});

test("capture ownership follows the content document and rejects off-target navigation", async () => {
  const [background, content] = await Promise.all([
    readFile(new URL("../src/v3/background.ts", import.meta.url), "utf8"),
    readFile(new URL("../src/v3/content/index.tsx", import.meta.url), "utf8"),
  ]);
  assert.match(background, /MEASUREMENT_PORT = "measurement-owner"/);
  assert.match(background, /port\.onDisconnect\.addListener/);
  assert.match(background, /chrome\.tabs\.onUpdated\.addListener/);
  assert.match(background, /changeInfo\.url && !isYouTubeUrl\(changeInfo\.url\)/);
  assert.match(content, /chrome\.runtime\.connect\(\{name:"measurement-owner"\}\)/);
  assert.match(content, /window\.setInterval\(announce,20_000\)/);
});

test("offscreen commands are service-worker-only and teardown survives persistence errors", async () => {
  const source = await readFile(new URL("../src/v3/offscreen.ts", import.meta.url), "utf8");
  assert.match(source, /function isServiceWorkerSender/);
  assert.match(source, /Unauthorized offscreen command/);
  assert.match(source, /try \{ await finalizeSession\(\); \}[\s\S]*finally \{[\s\S]*await closeAudio\(\)/);
  assert.match(source, /storageIncomplete = true; pendingFrames\.clear\(\)/);
});

test("security validators clamp settings and reject malformed source data", () => {
  assert.equal(clampNumber(80, 0, 1, 0), 1);
  assert.equal(clampNumber(-80, -24, 24, 0), -24);
  assert.equal(sanitizeSessionId("../../other"), null);
  assert.equal(sanitizePlayback({ url: "https://example.com/watch?v=-rvoeSBd1u8", videoId: "-rvoeSBd1u8" }), null);
  assert.equal(sanitizePlayback({ url: "https://www.youtube.com/watch?v=-rvoeSBd1u8", videoId: "wrong-video" }), null);
  const viewport = sanitizeLinearViewport({ timeSpan: 999_999, timeEnd: -8, minLu: -500, maxLu: 900, follow: "yes" }, { timeSpan: 60, timeEnd: null, minLu: -42, maxLu: 0, follow: true });
  assert.deepEqual(viewport, { timeSpan: 28_800, timeEnd: 0, minLu: -70, maxLu: 3, follow: true });
  const options = sanitizeCaptureOptions({ inputGainDb: 900, monitorGain: -4, radarSeconds: 99, language: "xx" }, { presetId: "youtube-reference", inputGainDb: 0, monitorGain: 1, language: "ko", themeId: "signal-graphite", continuousMode: "linear", linearViewport: { timeSpan: 60, timeEnd: null, minLu: -42, maxLu: 0, follow: true }, radarSeconds: 300, uiMode: "expert" });
  assert.deepEqual(options, { inputGainDb: 24, monitorGain: 0, radarSeconds: 300, language: "ko" });
});

test("long-session limits preserve the two-hour acceptance case with bounded growth", () => {
  assert.equal(MAX_SESSION_SECONDS, 28_800);
  assert.equal(MAX_RENDER_ARCHIVE_FRAMES, 28_800);
  assert.equal(MAX_SESSION_EVENTS, 10_000);
  assert.equal(MAX_PENDING_FRAMES, 300);
});

test("extension CSP and release payload include the security policy", async () => {
  const [manifestText, packager] = await Promise.all([
    readFile(new URL("../manifest.json", import.meta.url), "utf8"),
    readFile(new URL("../scripts/package-release.mjs", import.meta.url), "utf8"),
  ]);
  const manifest = JSON.parse(manifestText);
  assert.match(manifest.content_security_policy.extension_pages, /object-src 'none'/);
  assert.match(manifest.content_security_policy.extension_pages, /base-uri 'none'/);
  assert.match(packager, /"SECURITY\.md"/);
});
