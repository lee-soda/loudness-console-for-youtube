// src/v3/simple-mode.ts
function classifySimpleLoudness(frame, targetLufs) {
  if (targetLufs === null) return { level: "no-target", referenceLufs: null, deltaLu: null };
  const shortTerm = frame?.loudness.shortTerm;
  if (!frame || frame.elapsed < 3 || typeof shortTerm !== "number" || !Number.isFinite(shortTerm)) return { level: "waiting", referenceLufs: null, deltaLu: null };
  const integrated = frame.loudness.integrated;
  const reference = frame.elapsed >= 10 && typeof integrated === "number" && Number.isFinite(integrated) ? integrated : shortTerm;
  const delta = reference - targetLufs;
  if (shortTerm > targetLufs + 5 || delta > 2) return { level: "loud", referenceLufs: reference, deltaLu: delta };
  if (delta >= -3) return { level: "appropriate", referenceLufs: reference, deltaLu: delta };
  if (delta >= -10) return { level: "quiet", referenceLufs: reference, deltaLu: delta };
  return { level: "too-quiet", referenceLufs: reference, deltaLu: delta };
}
export {
  classifySimpleLoudness
};
