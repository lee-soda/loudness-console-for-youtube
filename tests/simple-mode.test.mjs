import assert from "node:assert/strict";
import test from "node:test";
import { classifySimpleLoudness } from "../dist/shared/simple-mode.js";

function frame(integrated, shortTerm = integrated, elapsed = 20) {
  return { elapsed, loudness: { integrated, shortTerm } };
}

test("simple mode waits for a stable short-term window", () => {
  assert.equal(classifySimpleLoudness(frame(-14, -14, 2.9), -14).level, "waiting");
  assert.equal(classifySimpleLoudness(frame(-14, null, 20), -14).level, "waiting");
});

test("simple mode separates loud, appropriate, quiet, and too-quiet ranges", () => {
  assert.equal(classifySimpleLoudness(frame(-11), -14).level, "loud");
  assert.equal(classifySimpleLoudness(frame(-16), -14).level, "appropriate");
  assert.equal(classifySimpleLoudness(frame(-20), -14).level, "quiet");
  assert.equal(classifySimpleLoudness(frame(-25), -14).level, "too-quiet");
});

test("a large short-term excursion raises a loud warning", () => {
  assert.equal(classifySimpleLoudness(frame(-15, -8), -14).level, "loud");
});

test("targetless measurement profiles do not invent an assessment", () => {
  assert.equal(classifySimpleLoudness(frame(-18), null).level, "no-target");
});
