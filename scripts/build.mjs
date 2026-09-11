import { build, context } from "esbuild";
import { cp, mkdir, rm, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const outdir = resolve(root, "dist");
const watch = process.argv.includes("--watch");
const release = process.argv.includes("--release");

const common = {
  bundle: true,
  sourcemap: !release,
  target: "chrome116",
  logLevel: "info",
  legalComments: "none"
};

const entries = [
  { entryPoints: [resolve(root, "src/v3/background.ts")], outfile: resolve(outdir, "background.js"), format: "esm" },
  { entryPoints: [resolve(root, "src/v3/offscreen.ts")], outfile: resolve(outdir, "offscreen.js"), format: "esm" },
  { entryPoints: [resolve(root, "src/v3/worklet.ts")], outfile: resolve(outdir, "worklet.js"), format: "iife" },
  { entryPoints: [resolve(root, "src/v3/content/index.tsx")], outfile: resolve(outdir, "content.js"), format: "iife" },
  { entryPoints: [resolve(root, "src/v3/studio.tsx")], outfile: resolve(outdir, "studio.js"), format: "iife" },
  { entryPoints: [resolve(root, "src/v3/loudness-core.ts")], outfile: resolve(outdir, "shared/loudness-core.js"), format: "esm" },
  { entryPoints: [resolve(root, "src/v3/youtube.ts")], outfile: resolve(outdir, "shared/youtube.js"), format: "esm" },
  { entryPoints: [resolve(root, "src/v3/presets.ts")], outfile: resolve(outdir, "shared/presets.js"), format: "esm" },
  { entryPoints: [resolve(root, "src/v3/reports.ts")], outfile: resolve(outdir, "shared/reports.js"), format: "esm" },
  { entryPoints: [resolve(root, "src/v3/themes.ts")], outfile: resolve(outdir, "shared/themes.js"), format: "esm" },
  { entryPoints: [resolve(root, "src/v3/simple-mode.ts")], outfile: resolve(outdir, "shared/simple-mode.js"), format: "esm" },
  { entryPoints: [resolve(root, "src/v3/validation.ts")], outfile: resolve(outdir, "shared/validation.js"), format: "esm" },
  { entryPoints: [resolve(root, "src/v3/limits.ts")], outfile: resolve(outdir, "shared/limits.js"), format: "esm" }
];

async function copyAssets() {
  await mkdir(resolve(outdir, "assets"), { recursive: true });
  for (const name of ["offscreen.html", "studio.html", "studio.css"]) {
    await cp(resolve(root, `src/v3/${name}`), resolve(outdir, name));
  }
  const fontCandidates = [
    resolve(root, "node_modules/pretendard/dist/web/variable/woff2/PretendardVariable.woff2"),
    resolve(root, "node_modules/pretendard/dist/web/variable/PretendardVariable.woff2")
  ];
  const font = fontCandidates.find(existsSync);
  if (font) await cp(font, resolve(outdir, "assets/PretendardVariable.woff2"));
  else await writeFile(resolve(outdir, "assets/.font-missing"), "Run npm install to bundle Pretendard.\n");
}

await copyAssets();

if (watch) {
  const contexts = await Promise.all(entries.map((options) => context({ ...common, ...options })));
  await Promise.all(contexts.map((item) => item.watch()));
  console.log("Watching V1.0.1 beta extension sources...");
} else {
  await Promise.all(entries.map((options) => build({ ...common, ...options })));
  if (release) {
    await Promise.all(entries.map((options) => rm(`${options.outfile}.map`, { force: true })));
    await rm(resolve(outdir, "assets/.font-missing"), { force: true });
  }
}
