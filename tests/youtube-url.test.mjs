import test from "node:test";
import assert from "node:assert/strict";
import { canonicalYouTubeUrl, parseYouTubeVideoId } from "../dist/shared/youtube.js";

const id = "-rvoeSBd1u8";
test("parses supported YouTube URL shapes", () => {
  for (const value of [`https://www.youtube.com/watch?v=${id}`, `https://youtu.be/${id}`, `https://www.youtube.com/embed/${id}`, `https://www.youtube.com/live/${id}`, `https://www.youtube.com/shorts/${id}`, id]) {
    assert.equal(parseYouTubeVideoId(value), id, value);
  }
});
test("canonical URL preserves a requested start time without embedding", () => {
  assert.equal(canonicalYouTubeUrl(`https://www.youtube.com/watch?v=${id}&t=2h17m`), `https://www.youtube.com/watch?v=${id}&t=8220s`);
  assert.equal(parseYouTubeVideoId("https://example.com/watch?v=-rvoeSBd1u8"), null);
});
