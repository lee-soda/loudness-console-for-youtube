import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";

const manifest = JSON.parse(await readFile(new URL("../manifest.json", import.meta.url), "utf8"));

assert.equal(manifest.manifest_version, 3);
assert.equal(typeof manifest.name, "string");
assert.equal(manifest.version, "1.0.1");
assert.equal(manifest.version_name, "V1.0.1 beta");
assert.equal(manifest.default_locale, "en");
assert.ok(manifest.permissions.includes("tabCapture"));
assert.ok(manifest.permissions.includes("offscreen"));
assert.ok(!manifest.permissions.includes("tabs"));
assert.ok(!manifest.permissions.includes("activeTab"));
assert.equal(manifest.action.default_popup, undefined);
assert.equal(manifest.commands._execute_action.suggested_key.default, "Alt+Shift+L");
assert.equal(manifest.icons[128], "assets/icons/icon-128.png");
assert.equal(manifest.background.service_worker, "dist/background.js");
assert.equal(manifest.background.type, "module");
assert.ok(manifest.content_scripts.some((entry) => entry.js.includes("dist/content.js")));
assert.ok(manifest.content_security_policy.extension_pages.includes("script-src 'self'"));
assert.ok(!manifest.content_security_policy.extension_pages.includes("frame-src"));
assert.deepEqual(manifest.host_permissions, ["https://www.youtube.com/*", "https://m.youtube.com/*"]);

console.log("manifest ok");
