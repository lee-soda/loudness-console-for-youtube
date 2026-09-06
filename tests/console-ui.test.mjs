import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { THEMES } from "../dist/shared/themes.js";

test("V1.0 beta exposes six original console themes", () => {
  assert.deepEqual(THEMES.map((theme) => theme.id), ["signal-graphite", "chromatic-noir", "studio-classic", "arctic-signal", "coral-circuit", "high-contrast"]);
  assert.equal(new Set(THEMES.map((theme) => theme.colors.shortTerm)).size, 6);
  assert.equal(new Set(THEMES.map((theme) => theme.name)).size, 6);
});

test("spectrogram renders newest history rows from the bottom with logarithmic Hz labels", async () => {
  const source = await readFile(new URL("../src/v3/content/canvas.ts", import.meta.url), "utf8");
  assert.match(source, /const from=Math\.floor\(row\*history\.length\/rows\)/);
  assert.match(source, /ctx\.drawImage\(raster,left,2,right-left,plotHeight\)/);
  assert.match(source, /\[20,50,100,200,500,1000,2000,5000,10000,20000\]/);
  assert.match(source, /Math\.log\(frequency\/20\)\/Math\.log\(1000\)/);
  assert.match(source, /index===labels\.length-1\?`\$\{label\} Hz`:label/);
  assert.doesNotMatch(source, /\$\{seconds\}s · Hz/);
});

test("linear console includes independent time and LU zoom plus live follow", async () => {
  const source = await readFile(new URL("../src/v3/content/index.tsx", import.meta.url), "utf8");
  assert.match(source, /event\.shiftKey/);
  assert.match(source, /timeEnd:null,follow:true/);
  assert.match(source, /onDblClick/);
});

test("legend values remain readable and the console supports a full-page mode", async () => {
  const [component, styles] = await Promise.all([
    readFile(new URL("../src/v3/content/index.tsx", import.meta.url), "utf8"),
    readFile(new URL("../src/v3/content/styles.ts", import.meta.url), "utf8"),
  ]);

  assert.match(component, /pageMode\?"full-page"/);
  assert.match(component, /ui\.windowView:ui\.fullPage/);
  assert.match(styles, /\.console\.full-page\{[^}]*--page-gutter:clamp\(14px,1\.5vmin,22px\);[^}]*inset:var\(--page-gutter\)!important;[^}]*width:auto!important;[^}]*height:auto!important/);
  assert.match(styles, /\.console\.full-page \.workspace\{[^}]*grid-template-rows:minmax\(0,1\.35fr\) minmax\(0,1fr\)/);
  assert.match(styles, /\.legend-item>strong\{[^}]*background:transparent!important/);
  assert.doesNotMatch(styles, /\.legend-item\.m>i,\.legend-item\.m strong/);
});

test("all professional meter panels expose animated accessible help", async () => {
  const [component, styles, i18n] = await Promise.all([
    readFile(new URL("../src/v3/content/index.tsx", import.meta.url), "utf8"),
    readFile(new URL("../src/v3/content/styles.ts", import.meta.url), "utf8"),
    readFile(new URL("../src/v3/i18n.ts", import.meta.url), "utf8"),
  ]);

  assert.match(component, /role="tooltip"/);
  assert.match(component, /id="continuous-help"/);
  assert.match(component, /id="true-peak-help"/);
  assert.match(component, /analysis-\$\{view\}-help/);
  assert.match(component, /id="stereo-help"/);
  assert.match(component, /id="lr-help"/);
  assert.match(component, /id=\{`\$\{kind\}-help`\}/);
  assert.match(styles, /transition:opacity 140ms ease,transform 140ms ease/);
  assert.match(styles, /\.meter-help:focus-within \.help-pop/);
  assert.match(styles, /\.continuous\{[^}]*grid-template-columns:minmax\(0,1fr\)/);
  for (const key of ["continuousHelp", "truePeakHelp", "rtaHelp", "spectrogramHelp", "scopeHelp", "stereoHelp", "rmsHelp", "vuHelp", "lrHelp"]) {
    assert.match(i18n, new RegExp(`${key}:`));
  }
});

test("settings, language selection, stop control, and localized help remain unambiguous", async () => {
  const [component, styles, studio, i18n] = await Promise.all([
    readFile(new URL("../src/v3/content/index.tsx", import.meta.url), "utf8"),
    readFile(new URL("../src/v3/content/styles.ts", import.meta.url), "utf8"),
    readFile(new URL("../src/v3/studio.tsx", import.meta.url), "utf8"),
    readFile(new URL("../src/v3/i18n.ts", import.meta.url), "utf8"),
  ]);

  assert.match(component, /event\.composedPath\(\)/);
  assert.match(component, /data-settings-ui/);
  assert.match(component, /event\.key==="Escape"/);
  assert.match(component, /CircleStop/);
  assert.match(component, /class="icon-button stop-button"/);
  assert.match(styles, /\.icon-button\.stop-button\{/);
  assert.match(component, /<option value="ko">한국어<\/option><option value="en">English<\/option><option value="ja">日本語<\/option>/);
  assert.match(studio, /<option value="ko">한국어<\/option><option value="en">English<\/option><option value="ja">日本語<\/option>/);
  assert.doesNotMatch(component, /toggleLanguage/);
  assert.doesNotMatch(studio, /nextLanguage/);
  assert.match(component, /<ShortcutHelp ui=\{ui\}\/>/);
  assert.match(component, /id="programme-help"/);
  assert.match(component, /id="compliance-help"/);
  assert.doesNotMatch(component, /"OUTSIDE TARGET"/);
  assert.equal((i18n.match(/programmeHelp:/g) ?? []).length, 3);
  assert.equal((i18n.match(/complianceHelp:/g) ?? []).length, 3);
});

test("language dropdown keeps explicit high contrast across every meter theme", async () => {
  const [styles, studioStyles] = await Promise.all([
    readFile(new URL("../src/v3/content/styles.ts", import.meta.url), "utf8"),
    readFile(new URL("../src/v3/studio.css", import.meta.url), "utf8"),
  ]);

  for (const source of [styles, studioStyles]) {
    assert.match(source, /background:#0c0f12/);
    assert.match(source, /color:#f7f9fa/);
    assert.match(source, /color-scheme:dark/);
    assert.match(source, /select option\{/);
  }
});

test("live visualization bypasses full component rerenders and reuses FFT buffers", async () => {
  const [component, offscreen, canvas] = await Promise.all([
    readFile(new URL("../src/v3/content/index.tsx", import.meta.url), "utf8"),
    readFile(new URL("../src/v3/offscreen.ts", import.meta.url), "utf8"),
    readFile(new URL("../src/v3/content/canvas.ts", import.meta.url), "utf8"),
  ]);

  assert.doesNotMatch(component, /setVisualization/);
  assert.match(component, /visualizationListeners\.current/);
  assert.match(component, /slice\(-1200\)/);
  assert.match(component, /slice\(-MAX_RENDER_ARCHIVE_FRAMES\)/);
  assert.match(component, /viewport\.timeSpan>120\?archiveFrames:frames/);
  assert.match(offscreen, /getFloatFrequencyData\(frequency\)/);
  assert.doesNotMatch(offscreen, /function hannSpectrum/);
  assert.match(canvas, /rasterContext\.putImageData\(image,0,0\)/);
  assert.doesNotMatch(canvas, /rasterContext\.fillRect\(bin,row,1,1\)/);
});

test("the page cannot inspect or synthesize privileged shadow controls", async () => {
  const component = await readFile(new URL("../src/v3/content/index.tsx", import.meta.url), "utf8");
  assert.match(component, /attachShadow\(\{ mode: "closed" \}\)/);
  assert.match(component, /if \(!event\.isTrusted\)/);
  assert.doesNotMatch(component, /attachShadow\(\{ mode: "open" \}\)/);
  assert.doesNotMatch(component, /localStorage\.(?:getItem|setItem)/);
  assert.match(component, /v4ConsoleRect/);
});

test("simple and expert modes share metering while simple mode suspends visualization", async () => {
  const [component, background, offscreen] = await Promise.all([
    readFile(new URL("../src/v3/content/index.tsx", import.meta.url), "utf8"),
    readFile(new URL("../src/v3/background.ts", import.meta.url), "utf8"),
    readFile(new URL("../src/v3/offscreen.ts", import.meta.url), "utf8"),
  ]);

  assert.match(component, /uiMode==="simple"\?<SimpleConsole/);
  assert.match(component, /setUiMode\("simple"\)/);
  assert.match(component, /setUiMode\("expert"\)/);
  assert.match(component, /ui\.zoneTooQuiet/);
  assert.match(component, /ui\.zoneQuiet/);
  assert.match(component, /ui\.zoneGood/);
  assert.match(component, /ui\.zoneLoud/);
  assert.match(component, /result\.deltaLu/);
  assert.match(background, /v4UiMode/);
  assert.match(offscreen, /if \(!visualizationEnabled\) return/);
  assert.match(offscreen, /safe\.uiMode !== "simple"/);
});
