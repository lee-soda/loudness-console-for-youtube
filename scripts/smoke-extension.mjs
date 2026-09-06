import { spawn } from "node:child_process";
import { mkdtemp, readFile, readdir, rm } from "node:fs/promises";
import { existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import net from "node:net";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const chromeCandidates = [
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  join(process.env.LOCALAPPDATA ?? "", "Google\\Chrome\\Application\\chrome.exe"),
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/google-chrome-stable",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser"
];

function findChrome() {
  const fromEnv = process.env.CHROME_PATH;
  if (fromEnv && existsSync(fromEnv)) return fromEnv;
  return chromeCandidates.find((candidate) => candidate && existsSync(candidate));
}

function getFreePort() {
  return new Promise((resolvePort, reject) => {
    const server = net.createServer();
    server.on("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const address = server.address();
      server.close(() => resolvePort(address.port));
    });
  });
}

async function waitForJson(url, timeoutMs = 15000) {
  const started = Date.now();
  while (Date.now() - started < timeoutMs) {
    try {
      const response = await fetch(url);
      if (response.ok) return response.json();
    } catch {
      // Chrome is still starting.
    }
    await new Promise((resolveWait) => setTimeout(resolveWait, 250));
  }
  throw new Error(`Timed out waiting for ${url}`);
}

class CdpClient {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.nextId = 1;
    this.pending = new Map();
    this.events = [];
  }

  async connect() {
    this.ws = new WebSocket(this.wsUrl);
    this.ws.addEventListener("message", (event) => this.handleMessage(event));
    await new Promise((resolveOpen, reject) => {
      this.ws.addEventListener("open", resolveOpen, { once: true });
      this.ws.addEventListener("error", reject, { once: true });
    });
  }

  handleMessage(event) {
    const message = JSON.parse(event.data);
    if (message.id && this.pending.has(message.id)) {
      const { resolveMessage, rejectMessage } = this.pending.get(message.id);
      this.pending.delete(message.id);
      if (message.error) rejectMessage(new Error(message.error.message));
      else resolveMessage(message.result ?? {});
      return;
    }
    this.events.push(message);
  }

  send(method, params = {}, sessionId = undefined) {
    const id = this.nextId;
    this.nextId += 1;
    const payload = { id, method, params };
    if (sessionId) payload.sessionId = sessionId;
    this.ws.send(JSON.stringify(payload));
    return new Promise((resolveMessage, rejectMessage) => {
      this.pending.set(id, { resolveMessage, rejectMessage });
      setTimeout(() => {
        if (!this.pending.has(id)) return;
        this.pending.delete(id);
        rejectMessage(new Error(`CDP command timed out: ${method}`));
      }, 15000).unref();
    });
  }

  close() {
    this.ws?.close();
  }
}

async function findExtensionServiceWorker(cdp) {
  const started = Date.now();
  let latestTargets = [];
  while (Date.now() - started < 15000) {
    const { targetInfos } = await cdp.send("Target.getTargets");
    latestTargets = targetInfos;
    const worker = targetInfos.find((target) => (
      target.type === "service_worker" &&
      target.url.startsWith("chrome-extension://") &&
      target.url.endsWith("/dist/background.js")
    ));
    if (worker) return worker;
    await new Promise((resolveWait) => setTimeout(resolveWait, 250));
  }
  const summary = latestTargets.map((target) => `${target.type}:${target.url}`).slice(0, 20).join("\n");
  throw new Error(`Extension service worker target was not found. Observed targets:\n${summary}`);
}

async function findLoadedExtensionId(profile) {
  const started = Date.now();
  let observed = [];
  while (Date.now() - started < 15000) {
    const profileEntries = await readdir(profile, { withFileTypes: true }).catch(() => []);
    const preferencePaths = profileEntries
      .filter((entry) => entry.isDirectory())
      .map((entry) => join(profile, entry.name, "Preferences"));
    for (const preferencesPath of preferencePaths) {
      try {
        const preferences = JSON.parse(await readFile(preferencesPath, "utf8"));
        const settings = preferences.extensions?.settings ?? {};
        observed = Object.entries(settings).map(([id, setting]) => ({
          id,
          name: setting.manifest?.name,
          path: setting.path,
          state: setting.state,
          location: setting.location
        }));
        for (const [id, setting] of Object.entries(settings)) {
          const manifest = setting.manifest ?? {};
          const settingPath = String(setting.path ?? "");
          if (
            manifest.name === "Loudness Console for YouTube" ||
            settingPath.includes("Youtube Loudness Meter Chrome Extension") ||
            settingPath.includes("YouTube Loudness Meter Chrome Extension")
          ) {
            return id;
          }
        }
      } catch {
        // Preferences may not exist until Chrome finishes extension initialization.
      }
    }
    await new Promise((resolveWait) => setTimeout(resolveWait, 250));
  }
  findLoadedExtensionId.lastObserved = observed;
  return null;
}

async function evaluate(cdp, sessionId, expression) {
  const result = await cdp.send("Runtime.evaluate", {
    expression,
    awaitPromise: true,
    returnByValue: true
  }, sessionId);
  if (result.exceptionDetails) {
    throw new Error(result.exceptionDetails.text ?? "Runtime evaluation failed.");
  }
  return result.result?.value;
}

async function run() {
  const chromePath = findChrome();
  if (!chromePath) throw new Error("Chrome was not found. Set CHROME_PATH to run this smoke test.");

  const profile = await mkdtemp(join(tmpdir(), "yt-loudness-smoke-"));
  const port = await getFreePort();
  const chromeArgs = [
    "--disable-gpu",
    "--no-first-run",
    "--no-default-browser-check",
    "--autoplay-policy=no-user-gesture-required",
    "--disable-features=DisableLoadExtensionCommandLineSwitch",
    `--user-data-dir=${profile}`,
    `--remote-debugging-port=${port}`,
    `--disable-extensions-except=${root}`,
    `--load-extension=${root}`,
    "about:blank"
  ];
  if (process.env.SMOKE_HEADLESS !== "0") {
    chromeArgs.unshift("--headless=new");
  }

  const chrome = spawn(chromePath, chromeArgs, {
    stdio: ["ignore", "ignore", "pipe"]
  });

  const stderr = [];
  chrome.stderr.on("data", (chunk) => {
    const text = chunk.toString();
    if (!text.includes("DevTools listening")) stderr.push(text.trim());
  });

  let browserClient;
  try {
    const version = await waitForJson(`http://127.0.0.1:${port}/json/version`);
    browserClient = new CdpClient(version.webSocketDebuggerUrl);
    await browserClient.connect();

    const extensionId = await findLoadedExtensionId(profile);
    if (!extensionId) {
      const { targetInfos } = await browserClient.send("Target.getTargets");
      const observedTargets = targetInfos.map((target) => `${target.type}:${target.url}`).slice(0, 20).join("\n");
      throw new Error(
        "The extension was not registered by Chrome. Official Google Chrome 137+ blocks command-line unpacked extension loading in branded builds. " +
        "Run this smoke test with Chrome for Testing/Chromium via CHROME_PATH, or load the folder manually from chrome://extensions.\n" +
        `Observed targets:\n${observedTargets}\n` +
        `Observed extension settings: ${JSON.stringify(findLoadedExtensionId.lastObserved ?? [], null, 2)}`
      );
    }
    const studioUrl = `chrome-extension://${extensionId}/dist/studio.html`;
    const { targetId } = await browserClient.send("Target.createTarget", { url: studioUrl });
    const { sessionId } = await browserClient.send("Target.attachToTarget", { targetId, flatten: true });
    await browserClient.send("Page.enable", {}, sessionId);
    await browserClient.send("Runtime.enable", {}, sessionId);

    await evaluate(browserClient, sessionId, `new Promise((resolve) => {
      if (document.readyState === "complete" || document.readyState === "interactive") resolve(document.readyState);
      else document.addEventListener("DOMContentLoaded", () => resolve(document.readyState), { once: true });
    })`);

    const pageState = await evaluate(browserClient, sessionId, `(() => {
      const required = ["youtubeUrl", "openUrl", "usePlaying", "message"];
      return {
        title: document.title,
        hasRuntime: typeof chrome !== "undefined" && Boolean(chrome.runtime?.sendMessage),
        controls: required.map((id) => ({ id, exists: Boolean(document.getElementById(id)) })),
        message: document.getElementById("message")?.textContent
      };
    })()`);

    const sessionResponse = await evaluate(browserClient, sessionId, `chrome.runtime.sendMessage({ type: "session:get" })`);
    const sessionsResponse = await evaluate(browserClient, sessionId, `chrome.runtime.sendMessage({ type: "session:list" })`);

    const missingControls = pageState.controls.filter((control) => !control.exists).map((control) => control.id);
    if (pageState.title !== "Loudness Console for YouTube") {
      throw new Error(`Unexpected studio title: ${pageState.title}`);
    }
    if (!pageState.hasRuntime) {
      throw new Error("Extension runtime API is not available in the dashboard.");
    }
    if (missingControls.length) {
      throw new Error(`Missing controls: ${missingControls.join(", ")}`);
    }
    if (!sessionResponse?.ok) {
      throw new Error(`Service worker did not respond to session:get: ${JSON.stringify(sessionResponse)}`);
    }
    if (!sessionsResponse?.ok) {
      throw new Error(`Offscreen session store did not respond: ${JSON.stringify(sessionsResponse)}`);
    }

    console.log(JSON.stringify({
      ok: true,
      extensionId,
      studioUrl,
      pageState,
      sessionResponse,
      sessionsResponse,
      stderr: stderr.slice(-5)
    }, null, 2));
  } finally {
    browserClient?.close();
    chrome.kill();
    await new Promise((resolveExit) => chrome.once("exit", resolveExit)).catch(() => {});
    await rm(profile, { recursive: true, force: true });
  }
}

run().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
