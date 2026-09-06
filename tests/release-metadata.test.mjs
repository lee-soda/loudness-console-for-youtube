import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("V1.0 beta release metadata and attribution stay aligned", async () => {
  const [manifestText, packageText, readme, license, notices, component, consoleStyles, studio, studioStyles, reports, privacyEn, privacyKo, privacyJa] = await Promise.all([
    readFile(new URL("../manifest.json", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
    readFile(new URL("../README.md", import.meta.url), "utf8"),
    readFile(new URL("../LICENSE", import.meta.url), "utf8"),
    readFile(new URL("../THIRD_PARTY_NOTICES.md", import.meta.url), "utf8"),
    readFile(new URL("../src/v3/content/index.tsx", import.meta.url), "utf8"),
    readFile(new URL("../src/v3/content/styles.ts", import.meta.url), "utf8"),
    readFile(new URL("../src/v3/studio.tsx", import.meta.url), "utf8"),
    readFile(new URL("../src/v3/studio.css", import.meta.url), "utf8"),
    readFile(new URL("../src/v3/reports.ts", import.meta.url), "utf8"),
    readFile(new URL("../PRIVACY_en.md", import.meta.url), "utf8"),
    readFile(new URL("../PRIVACY.md", import.meta.url), "utf8"),
    readFile(new URL("../PRIVACY_ja.md", import.meta.url), "utf8")
  ]);
  const manifest = JSON.parse(manifestText); const packageJson = JSON.parse(packageText);

  assert.equal(manifest.version, "1.0.0");
  assert.equal(manifest.version_name, "V1.0 beta");
  assert.equal(packageJson.version, "1.0.0-beta.1");
  assert.equal(packageJson.author, "Lee Soda");
  assert.match(readme, /assistance of AI coding tools/);
  assert.match(readme, /not\s+affiliated with, sponsored by, or endorsed by YouTube or Google/);
  assert.match(license, /Copyright \(c\) 2026 Lee Soda/);
  assert.match(notices, /Pretendard/);
  assert.match(component, /COPYRIGHT_NOTICE/);
  assert.match(component, /href=\{REPOSITORY_URL\}/);
  assert.match(component, /PretendardVariable\.woff2/);
  assert.match(studio, /COPYRIGHT_NOTICE/);
  assert.match(studio, /href=\{REPOSITORY_URL\}/);
  for (const surface of [component, consoleStyles, studioStyles, reports]) {
    assert.match(surface, /Pretendard Variable/);
    assert.doesNotMatch(surface, /Arial|system-ui/);
  }
  for (const privacy of [privacyEn, privacyKo, privacyJa]) {
    assert.match(privacy, /Chrome Web Store User Data Policy|Chrome 웹 스토어 사용자 데이터 정책|Chromeウェブストアのユーザーデータポリシー/);
    assert.match(privacy, /Limited Use|제한적 사용|限定利用/);
    assert.match(privacy, /URL/);
    assert.match(privacy, /pause|일시정지|一時停止/);
    assert.match(privacy, /does not transmit|전송하지 않습니다|送信しません/);
  }
});
