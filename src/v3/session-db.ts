import type { MeasurementFrame, QCEvent, SessionRecord } from "./types";
import { MAX_SESSION_EVENTS, MAX_SESSION_FRAMES, MAX_SESSION_LIST_LIMIT, MAX_STORED_SESSIONS } from "./limits";
import { getTheme } from "./themes";

const DB_NAME = "youtube-loudness-console";
const DB_VERSION = 2;
let databasePromise: Promise<IDBDatabase> | null = null;

function requestResult<T>(request: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error("IndexedDB request failed."));
  });
}

function ensureIndex(store: IDBObjectStore, name: string, keyPath: string | string[], unique = false): void {
  if (!store.indexNames.contains(name)) store.createIndex(name, keyPath, { unique });
}

function openDb(): Promise<IDBDatabase> {
  if (databasePromise) return databasePromise;
  databasePromise = new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result; const tx = request.transaction!;
      const sessions = db.objectStoreNames.contains("sessions") ? tx.objectStore("sessions") : db.createObjectStore("sessions", { keyPath: "id" });
      const frames = db.objectStoreNames.contains("frames") ? tx.objectStore("frames") : db.createObjectStore("frames", { keyPath: "key" });
      const events = db.objectStoreNames.contains("events") ? tx.objectStore("events") : db.createObjectStore("events", { keyPath: "id" });
      ensureIndex(sessions, "startedAt", "startedAt"); ensureIndex(sessions, "videoId", "videoId"); ensureIndex(sessions, "endedAt", "endedAt");
      ensureIndex(frames, "sessionId", "sessionId"); ensureIndex(frames, "sessionSecond", ["sessionId", "second"], true);
      ensureIndex(events, "sessionId", "sessionId"); ensureIndex(events, "sessionElapsed", ["sessionId", "elapsed"]);
    };
    request.onsuccess = () => {
      const db = request.result;
      db.onversionchange = () => { db.close(); databasePromise = null; };
      resolve(db);
    };
    request.onerror = () => { databasePromise = null; reject(request.error ?? new Error("Could not open IndexedDB.")); };
  });
  return databasePromise;
}

async function transaction<T>(stores: string[], mode: IDBTransactionMode, run: (tx: IDBTransaction) => Promise<T> | T): Promise<T> {
  const db = await openDb(); const tx = db.transaction(stores, mode);
  const completed = new Promise<void>((resolve, reject) => {
    tx.oncomplete = () => resolve(); tx.onerror = () => reject(tx.error ?? new Error("IndexedDB transaction failed."));
    tx.onabort = () => reject(tx.error ?? new Error("IndexedDB transaction aborted."));
  });
  const value = await run(tx); await completed; return value;
}

function normalizedSession(session: SessionRecord): SessionRecord {
  return {
    ...session,
    schemaVersion: 2,
    captureEpoch: session.captureEpoch ?? session.id,
    monitorGain: Number.isFinite(session.monitorGain) ? session.monitorGain : 1,
    themeId: getTheme(session.themeId).id,
    language: session.language ?? "ko",
    continuousMode: session.continuousMode ?? "linear",
    linearViewport: session.linearViewport ?? { timeSpan: 60, timeEnd: null, minLu: session.profile?.scaleMin ?? -42, maxLu: session.profile?.scaleMax ?? 0, follow: true },
    radarSeconds: session.radarSeconds ?? 300,
    storageIncomplete: session.storageIncomplete ?? false,
    diagnostics: session.diagnostics ?? { droppedVisualizationFrames: 0, databaseErrors: 0, lastError: null }
  };
}

export async function putSession(session: SessionRecord): Promise<void> {
  await transaction(["sessions"], "readwrite", (tx) => { tx.objectStore("sessions").put(normalizedSession(session)); });
}

export async function putFrame(frame: MeasurementFrame): Promise<void> { await putFrames([frame]); }

export async function putFrames(frames: MeasurementFrame[]): Promise<void> {
  if (!frames.length) return;
  await transaction(["frames"], "readwrite", (tx) => {
    const store = tx.objectStore("frames");
    for (const frame of frames) {
      const second = Math.floor(frame.elapsed);
      store.put({ key: `${frame.sessionId}:${second}`, sessionId: frame.sessionId, second, frame });
    }
  });
}

export async function putEvent(event: QCEvent): Promise<void> {
  await transaction(["events"], "readwrite", (tx) => { tx.objectStore("events").put(event); });
}

function cursorValues<T>(source: IDBIndex | IDBObjectStore, range?: IDBKeyRange, direction: IDBCursorDirection = "next", limit = Infinity): Promise<T[]> {
  return new Promise((resolve, reject) => {
    const values: T[] = []; const request = source.openCursor(range, direction);
    request.onsuccess = () => {
      const cursor = request.result;
      if (!cursor || values.length >= limit) { resolve(values); return; }
      values.push(cursor.value as T); cursor.continue();
    };
    request.onerror = () => reject(request.error ?? new Error("IndexedDB cursor failed."));
  });
}

export async function loadSession(sessionId: string): Promise<{ session: SessionRecord | null; frames: MeasurementFrame[]; events: QCEvent[] }> {
  return transaction(["sessions", "frames", "events"], "readonly", async (tx) => {
    const sessionRequest = requestResult(tx.objectStore("sessions").get(sessionId)) as Promise<SessionRecord | undefined>;
    const frameRequest = cursorValues<{ frame: MeasurementFrame }>(tx.objectStore("frames").index("sessionId"), IDBKeyRange.only(sessionId), "next", MAX_SESSION_FRAMES);
    const eventRequest = cursorValues<QCEvent>(tx.objectStore("events").index("sessionId"), IDBKeyRange.only(sessionId), "next", MAX_SESSION_EVENTS);
    const [session, frameRows, events] = await Promise.all([sessionRequest, frameRequest, eventRequest]);
    return {
      session: session ? normalizedSession(session) : null,
      frames: frameRows.map((row) => row.frame).sort((a, b) => a.elapsed - b.elapsed),
      events: events.sort((a, b) => a.elapsed - b.elapsed)
    };
  });
}

export async function listSessions(limit = 100): Promise<SessionRecord[]> {
  return transaction(["sessions"], "readonly", async (tx) => {
    const store = tx.objectStore("sessions");
    const source = store.indexNames.contains("startedAt") ? store.index("startedAt") : store;
    const sessions = await cursorValues<SessionRecord>(source, undefined, "prev", Math.max(1, Math.min(MAX_SESSION_LIST_LIMIT, Math.floor(limit))));
    return sessions.map(normalizedSession);
  });
}

function deleteBySession(index: IDBIndex, sessionId: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const request = index.openCursor(IDBKeyRange.only(sessionId));
    request.onsuccess = () => { const cursor = request.result; if (!cursor) { resolve(); return; } cursor.delete(); cursor.continue(); };
    request.onerror = () => reject(request.error ?? new Error("IndexedDB delete cursor failed."));
  });
}

export async function deleteSession(sessionId: string): Promise<void> {
  await transaction(["sessions", "frames", "events"], "readwrite", async (tx) => {
    tx.objectStore("sessions").delete(sessionId);
    await Promise.all([
      deleteBySession(tx.objectStore("frames").index("sessionId"), sessionId),
      deleteBySession(tx.objectStore("events").index("sessionId"), sessionId)
    ]);
  });
}

export async function enforceSessionRetention(): Promise<void> {
  const sessions = await listSessions(MAX_STORED_SESSIONS + 1);
  for (const session of sessions.slice(MAX_STORED_SESSIONS)) await deleteSession(session.id);
}

export async function storagePressure(): Promise<{ usage: number; quota: number; ratio: number }> {
  const estimate = await navigator.storage?.estimate?.(); const usage = estimate?.usage ?? 0; const quota = estimate?.quota ?? 0;
  return { usage, quota, ratio: quota > 0 ? usage / quota : 0 };
}
