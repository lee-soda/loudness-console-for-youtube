import test from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir, stat } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const listing = JSON.parse(await readFile(resolve(root, "store-listing/listing-copy.json"), "utf8"));

test("store listing names and summaries match packaged locales", async () => {
  for (const locale of ["en", "ko", "ja"]) {
    const messages = JSON.parse(await readFile(resolve(root, `_locales/${locale}/messages.json`), "utf8"));
    assert.equal(listing[locale].name, messages.extensionName.message);
    assert.equal(listing[locale].summary, messages.extensionDescription.message);
    assert.ok(listing[locale].name.length <= 75, `${locale} name exceeds 75 characters`);
    assert.ok(listing[locale].summary.length <= 132, `${locale} summary exceeds 132 characters`);
    const detailedCopy = await readFile(resolve(root, "store-listing", listing[locale].copyFile), "utf8");
    assert.match(detailedCopy, new RegExp(listing[locale].name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  }
});

test("all localized and common screenshots are full-size PNG files", async () => {
  const screenshotRoot = resolve(root, "store-listing/screenshots");
  const expectedCounts = { en: 3, ko: 3, ja: 3, common: 2 };
  for (const [locale, expectedCount] of Object.entries(expectedCounts)) {
    const folder = resolve(screenshotRoot, locale);
    const names = (await readdir(folder)).filter((name) => name.endsWith(".png")).sort();
    assert.equal(names.length, expectedCount, `${locale} screenshot count`);
    for (const name of names) {
      const path = resolve(folder, name);
      const file = await readFile(path);
      const details = await stat(path);
      assert.deepEqual([...file.subarray(0, 8)], [137, 80, 78, 71, 13, 10, 26, 10]);
      assert.equal(file.readUInt32BE(16), 1280, `${locale}/${name} width`);
      assert.equal(file.readUInt32BE(20), 800, `${locale}/${name} height`);
      assert.ok(details.size > 30_000, `${locale}/${name} appears blank or over-compressed`);
    }
  }
});
