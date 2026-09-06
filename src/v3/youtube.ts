export function parseYouTubeVideoId(value: string | null | undefined): string | null {
  if (!value) return null;
  const raw = value.trim();
  if (/^[A-Za-z0-9_-]{11}$/.test(raw)) return raw;
  try {
    const url = new URL(raw.startsWith("http") ? raw : `https://${raw}`);
    const host = url.hostname.replace(/^www\./, "").replace(/^m\./, "");
    let candidate: string | null = null;
    if (host === "youtu.be") candidate = url.pathname.split("/").filter(Boolean)[0] ?? null;
    if (host === "youtube.com" || host === "youtube-nocookie.com") {
      candidate = url.searchParams.get("v");
      if (!candidate) {
        const parts = url.pathname.split("/").filter(Boolean);
        if (["embed", "shorts", "live"].includes(parts[0])) candidate = parts[1] ?? null;
      }
    }
    return candidate && /^[A-Za-z0-9_-]{11}$/.test(candidate) ? candidate : null;
  } catch {
    return null;
  }
}

export function canonicalYouTubeUrl(value: string): string | null {
  const id = parseYouTubeVideoId(value);
  if (!id) return null;
  let seconds = 0;
  try {
    const url = new URL(value);
    const raw = url.searchParams.get("t") ?? url.searchParams.get("start");
    if (raw) seconds = parseTime(String(raw));
  } catch { /* A raw video ID has no URL metadata. */ }
  return `https://www.youtube.com/watch?v=${id}${seconds > 0 ? `&t=${seconds}s` : ""}`;
}

function parseTime(value: string): number {
  if (/^\d+$/.test(value)) return Number(value);
  const match = value.match(/(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?/i);
  return Number(match?.[1] ?? 0) * 3600 + Number(match?.[2] ?? 0) * 60 + Number(match?.[3] ?? 0);
}

export function isYouTubeUrl(value?: string): boolean {
  if (!value) return false;
  try {
    const host = new URL(value).hostname.replace(/^www\./, "").replace(/^m\./, "");
    return host === "youtube.com" || host === "youtu.be";
  } catch { return false; }
}
