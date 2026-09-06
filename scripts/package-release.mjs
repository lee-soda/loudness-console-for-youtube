import { cp, mkdir, readFile, rm } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { execFile } from "node:child_process";
import { promisify } from "node:util";

const exec = promisify(execFile);
const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const manifest = JSON.parse(await readFile(resolve(root, "manifest.json"), "utf8"));
const releaseRoot = resolve(root, "release");
const staging = resolve(releaseRoot, `loudness-console-for-youtube-${manifest.version}-beta`);
const archive = `${staging}.zip`;
const packagePaths = ["manifest.json", "dist", "assets", "_locales", "LICENSE", "SECURITY.md", "THIRD_PARTY_NOTICES.md", "THIRD_PARTY_LICENSES", "README.md", "README_en.md", "README_ko.md", "README_ja.md", "PRIVACY.md", "PRIVACY_en.md", "PRIVACY_ja.md"];

await rm(staging, { recursive: true, force: true });
await rm(archive, { force: true });
await mkdir(staging, { recursive: true });
for (const path of packagePaths) {
  await cp(resolve(root, path), resolve(staging, path), { recursive: true });
}
await exec("tar.exe", ["-a", "-c", "-f", archive, ...packagePaths], { cwd: staging });
const { stdout } = await exec("tar.exe", ["-tf", archive]);
const archiveEntries = stdout.split(/\r?\n/).filter(Boolean);
if (!archiveEntries.includes("manifest.json")) {
  throw new Error("Release archive must contain manifest.json at the ZIP root.");
}
console.log(`Created ${archive}`);
