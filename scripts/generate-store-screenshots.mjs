import { spawn } from "node:child_process";
import { createReadStream, existsSync } from "node:fs";
import { mkdir, mkdtemp, rm, stat, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import net from "node:net";
import { tmpdir } from "node:os";
import { dirname, extname, join, normalize, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const chromeCandidates = [
  process.env.CHROME_PATH,
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  join(process.env.LOCALAPPDATA ?? "", "Google\\Chrome\\Application\\chrome.exe"),
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/google-chrome-stable",
  "/usr/bin/chromium"
].filter(Boolean);

const chromePath = chromeCandidates.find((candidate) => existsSync(candidate));
if (!chromePath) throw new Error("Google Chrome was not found. Set CHROME_PATH and run again.");

const shots = [
  ...["en", "ko", "ja"].flatMap((lang) => [
    { path: `store-listing/screenshots/${lang}/01_expert_linear.png`, query: { lang, mode: "expert", continuous: "linear", view: "rta", theme: "signal-graphite" } },
    { path: `store-listing/screenshots/${lang}/02_radar_spectrogram.png`, query: { lang, mode: "expert", continuous: "radar", view: "spectrogram", theme: "chromatic-noir", live: "1" } },
    { path: `store-listing/screenshots/${lang}/03_simple_mode.png`, query: { lang, mode: "simple", continuous: "linear", view: "rta", theme: "studio-classic" } }
  ]),
  { path: "store-listing/screenshots/common/01_complete_console.png", query: { lang: "en", mode: "expert", continuous: "linear", view: "scope", theme: "high-contrast", live: "1" } },
  { path: "store-listing/screenshots/common/02_signal_analysis.png", query: { lang: "en", mode: "expert", continuous: "radar", view: "spectrogram", theme: "arctic-signal", live: "1" } }
];

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".woff2": "font/woff2",
  ".png": "image/png"
};

function getFreePort() {
  return new Promise((resolvePort, reject) => {
    const server = net.createServer();
    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const address = server.address();
      server.close(() => resolvePort(address.port));
    });
  });
}

function serveWorkspace() {
  const server = createServer(async (request, response) => {
    try {
      const requestPath = decodeURIComponent(new URL(request.url ?? "/", "http://127.0.0.1").pathname);
      const relativePath = requestPath.replace(/^\/+/, "") || "tests/visual-harness.html";
      const filePath = normalize(resolve(root, relativePath));
      if (filePath !== root && !filePath.startsWith(`${root}${sep}`)) {
        response.writeHead(403).end("Forbidden");
        return;
      }
      const details = await stat(filePath);
      if (!details.isFile()) throw new Error("Not a file");
      response.writeHead(200, {
        "Content-Type": mimeTypes[extname(filePath)] ?? "application/octet-stream",
        "Cache-Control": "no-store"
      });
      createReadStream(filePath).pipe(response);
    } catch {
      response.writeHead(404).end("Not found");
    }
  });
  return new Promise((resolveServer, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => resolveServer(server));
  });
}

async function waitForJson(url, timeoutMs = 15_000) {
  const started = Date.now();
  while (Date.now() - started < timeoutMs) {
    try {
      const response = await fetch(url);
      if (response.ok) return response.json();
    } catch {
      // Chrome is still starting.
    }
    await new Promise((resolveWait) => setTimeout(resolveWait, 200));
  }
  throw new Error(`Timed out waiting for ${url}`);
}

class CdpClient {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.nextId = 1;
    this.pending = new Map();
  }

  async connect() {
    this.ws = new WebSocket(this.wsUrl);
    this.ws.addEventListener("message", (event) => this.handleMessage(event));
    await new Promise((resolveOpen, rejectOpen) => {
      this.ws.addEventListener("open", resolveOpen, { once: true });
      this.ws.addEventListener("error", rejectOpen, { once: true });
    });
  }

  handleMessage(event) {
    const message = JSON.parse(event.data);
    if (!message.id || !this.pending.has(message.id)) return;
    const { resolveMessage, rejectMessage } = this.pending.get(message.id);
    this.pending.delete(message.id);
    if (message.error) rejectMessage(new Error(message.error.message));
    else resolveMessage(message.result ?? {});
  }

  send(method, params = {}, sessionId = undefined) {
    const id = this.nextId++;
    const payload = { id, method, params };
    if (sessionId) payload.sessionId = sessionId;
    this.ws.send(JSON.stringify(payload));
    return new Promise((resolveMessage, rejectMessage) => {
      this.pending.set(id, { resolveMessage, rejectMessage });
      setTimeout(() => {
        if (!this.pending.has(id)) return;
        this.pending.delete(id);
        rejectMessage(new Error(`CDP command timed out: ${method}`));
      }, 15_000).unref();
    });
  }

  close() {
    this.ws?.close();
  }
}

const webServer = await serveWorkspace();
const debugPort = await getFreePort();
const profile = await mkdtemp(join(tmpdir(), "loudness-store-capture-"));
const chrome = spawn(chromePath, [
  "--headless=new",
  "--disable-gpu",
  "--hide-scrollbars",
  "--no-first-run",
  "--no-default-browser-check",
  `--remote-debugging-port=${debugPort}`,
  `--user-data-dir=${profile}`,
  "about:blank"
], { stdio: ["ignore", "ignore", "pipe"] });

let cdp;
try {
  const address = webServer.address();
  if (!address || typeof address === "string") throw new Error("Could not determine local preview port.");
  const version = await waitForJson(`http://127.0.0.1:${debugPort}/json/version`);
  cdp = new CdpClient(version.webSocketDebuggerUrl);
  await cdp.connect();
  const { targetId } = await cdp.send("Target.createTarget", { url: "about:blank" });
  const { sessionId } = await cdp.send("Target.attachToTarget", { targetId, flatten: true });
  await cdp.send("Page.enable", {}, sessionId);
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: 1280,
    height: 800,
    deviceScaleFactor: 1,
    mobile: false,
    screenWidth: 1280,
    screenHeight: 800
  }, sessionId);

  for (const shot of shots) {
    const outputPath = resolve(root, shot.path);
    await mkdir(dirname(outputPath), { recursive: true });
    await rm(outputPath, { force: true });
    const query = new URLSearchParams(shot.query);
    const url = `http://127.0.0.1:${address.port}/tests/visual-harness.html?${query}`;
    await cdp.send("Page.navigate", { url }, sessionId);
    await new Promise((resolveWait) => setTimeout(resolveWait, 2_600));
    const result = await cdp.send("Page.captureScreenshot", {
      format: "png",
      fromSurface: true,
      captureBeyondViewport: false,
      clip: { x: 0, y: 0, width: 1280, height: 800, scale: 1 }
    }, sessionId);
    await writeFile(outputPath, Buffer.from(result.data, "base64"));
    console.log(`Created ${shot.path}`);
  }
} finally {
  cdp?.close();
  chrome.kill();
  await new Promise((resolveExit) => chrome.once("exit", resolveExit)).catch(() => {});
  await new Promise((resolveClose) => webServer.close(resolveClose));
  await rm(profile, { recursive: true, force: true });
}
