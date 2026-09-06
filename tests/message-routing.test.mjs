import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("offscreen measurement and visualization frames are relayed to the captured tab", async () => {
  const source = await readFile(new URL("../src/v3/background.ts", import.meta.url), "utf8");
  assert.match(source, /fromOffscreen = role === "offscreen"/);
  assert.match(source, /message\?\.type === "meter:frame"[\s\S]*requireRole\(sender, "offscreen"\)[\s\S]*forwardToActiveTab/);
  assert.match(source, /message\?\.type === "visualization:frame"[\s\S]*forwardToActiveTab\(message\)/);
});

test("offscreen QC events are forwarded instead of being recorded recursively", async () => {
  const source = await readFile(new URL("../src/v3/background.ts", import.meta.url), "utf8");
  assert.match(source, /message\?\.type === "session:event"[\s\S]*if \(fromOffscreen\)[\s\S]*forwardToActiveTab\(message\)/);
  assert.match(source, /requireActiveContent\(sender\)[\s\S]*sendOffscreen\(\{ type: "offscreen:event"[\s\S]*type: "dialogue"/);
});

test("offscreen receives preferences without using unavailable storage APIs", async () => {
  const [background, offscreen] = await Promise.all([
    readFile(new URL("../src/v3/background.ts", import.meta.url), "utf8"),
    readFile(new URL("../src/v3/offscreen.ts", import.meta.url), "utf8"),
  ]);

  assert.match(background, /type: "offscreen:start"[\s\S]*preferences: userSettings/);
  assert.doesNotMatch(offscreen, /chrome\.storage/);
  assert.match(offscreen, /message\.preferences/);
});

test("YouTube SPA metadata updates the live console and stored session title", async () => {
  const [content, background, offscreen] = await Promise.all([
    readFile(new URL("../src/v3/content/index.tsx", import.meta.url), "utf8"),
    readFile(new URL("../src/v3/background.ts", import.meta.url), "utf8"),
    readFile(new URL("../src/v3/offscreen.ts", import.meta.url), "utf8"),
  ]);

  assert.match(content, /function readYouTubeTitle/);
  assert.match(content, /ytd-watch-metadata h1 yt-formatted-string/);
  assert.match(content, /message\?\.type==="session:metadata"/);
  assert.match(content, /const sourceTitle=playback\?\.title\|\|session\?\.title/);
  assert.match(background, /activeSession\.title = nextTitle/);
  assert.match(background, /type: "session:metadata", session: activeSession/);
  assert.match(offscreen, /activeSession\.title = playback\.title/);
});

test("extension reloads retire stale page contexts without uncaught API errors", async () => {
  const [content, background, offscreen, build] = await Promise.all([
    readFile(new URL("../src/v3/content/index.tsx", import.meta.url), "utf8"),
    readFile(new URL("../src/v3/background.ts", import.meta.url), "utf8"),
    readFile(new URL("../src/v3/offscreen.ts", import.meta.url), "utf8"),
    readFile(new URL("../scripts/build.mjs", import.meta.url), "utf8"),
  ]);

  assert.match(content, /function retireExtensionContext/);
  assert.match(content, /ownedHost\.dataset\.ownerToken === ownerToken/);
  assert.match(content, /async function localStorageGet/);
  assert.match(content, /async function localStorageSet/);
  assert.doesNotMatch(content, /chrome\.storage\.local\.(?:get|set)/);
  assert.match(background, /const deliver = async \(attempts: number\)/);
  assert.match(background, /if \(!await deliver\(6\)\)/);
  assert.match(background, /void handleAction\(tab\)\.catch/);
  assert.match(offscreen, /if \(!chrome\.runtime\?\.id \|\| !chrome\.runtime\?\.sendMessage\)/);
  assert.doesNotMatch(build, /await rm\(outdir, \{ recursive: true/);
});
