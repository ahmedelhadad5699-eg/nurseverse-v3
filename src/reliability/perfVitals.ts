/**
 * NurseVerse V3 — local Web Vitals field-performance telemetry (web only).
 *
 * What this is / is not:
 * - Real field measurements from THIS browser, via PerformanceObserver:
 *   LCP, CLS (session-window algorithm), INP (event timing, grouped by
 *   interaction), FCP, TTFB + navigation timings, and long-task counts.
 *   One capped record per page load, kept on-device only. Free: no SDK,
 *   no account, no server, and NOTHING is ever sent anywhere — there is
 *   deliberately no external-send path here (unlike the opt-in error log).
 * - Not a lab score and not a promise: values are whatever this device
 *   and network actually did. Settings shows them as measured, with the
 *   standard Web Vitals thresholds applied to the p75 across sessions
 *   (the field-data convention), and an honest empty state before any
 *   session has been recorded.
 *
 * Privacy contract (enforced by the record shape + parser, tested):
 * - No URL, route, page title, element/target name, user-agent, device
 *   id, account id or any free-form text is ever recorded. A record is
 *   only: timestamp, release/build stamp (same for every learner on that
 *   build), coarse navigation type, and numbers. CLS shift sources and
 *   LCP/event targets are read for nothing and stored nowhere.
 * - The learner can see, export and clear the records in Settings.
 *   NOTE for the coordinator: PERF_VITALS_STORAGE_KEY still needs a row
 *   in the local-data inventory (src/state/localData.ts) so full
 *   export/erasure cover it — that file was outside this front.
 *
 * Reliability contract: starting/flushing never throws and never blocks
 * first paint (App defers the start to idle; buffered observer entries
 * recover the early metrics). Unsupported entry types (Safari gaps)
 * degrade to null metrics, never to invented numbers. Writes are
 * serialized through a promise chain; storage failure degrades to
 * in-memory for the session. Persistence goes through safeStorage
 * (loadValidated/saveJson); quarantine is off because these aggregates
 * are disposable and a quarantine copy would be a second storage key.
 */
import { resolveReleaseStamp, sanitizeReleaseStamp } from './errorLog';
import { loadValidated, saveJson, type StorageLike } from './safeStorage';

export const PERF_VITALS_STORAGE_KEY = '@nurseverse/perf-vitals/v1';
/** Ring-buffer cap: oldest sessions drop first. */
export const PERF_VITALS_MAX_SESSIONS = 50;
/** Interactions tracked per session for INP; beyond this, new ids are ignored. */
const MAX_TRACKED_INTERACTIONS = 1000;
const MAX_MS = 600_000; // 10 min: anything larger is corrupt, not slow.
const MAX_CLS = 100;

export type NavigationKind = 'navigate' | 'reload' | 'back_forward' | 'prerender' | 'unknown';

export interface PerfVitalsSession {
  /** ISO time the page load started being measured. */
  at: string;
  /** Release/build measured (see errorLog.resolveReleaseStamp). */
  release: string;
  navigationType: NavigationKind;
  /** Largest Contentful Paint, ms. Null when unsupported/unobserved. */
  lcpMs: number | null;
  /** Cumulative Layout Shift (session-window). Null when unsupported. */
  cls: number | null;
  /** Interaction to Next Paint approximation, ms. Null until an interaction. */
  inpMs: number | null;
  /** First Contentful Paint, ms. */
  fcpMs: number | null;
  /** Time to First Byte (navigation responseStart), ms. */
  ttfbMs: number | null;
  domContentLoadedMs: number | null;
  loadMs: number | null;
  longTaskCount: number;
  longTaskTotalMs: number;
  longTaskMaxMs: number;
  /** Distinct interactions observed (event timing with an interactionId). */
  interactionCount: number;
}

export type PerfMetricName = 'lcp' | 'cls' | 'inp' | 'fcp' | 'ttfb';
export type PerfRating = 'good' | 'needs-improvement' | 'poor';

/** Standard Web Vitals thresholds: [good ≤, poor >]. */
export const PERF_THRESHOLDS: Record<PerfMetricName, [number, number]> = {
  lcp: [2500, 4000],
  cls: [0.1, 0.25],
  inp: [200, 500],
  fcp: [1800, 3000],
  ttfb: [800, 1800],
};

export function rateMetric(name: PerfMetricName, value: number | null): PerfRating | null {
  if (value === null || !Number.isFinite(value)) return null;
  const [good, poor] = PERF_THRESHOLDS[name];
  return value <= good ? 'good' : value > poor ? 'poor' : 'needs-improvement';
}

function defaultStorage(): StorageLike {
  // Lazy require, same pattern as errorLog: importable in pure tests.
  const mod = require('@react-native-async-storage/async-storage') as {
    default?: StorageLike;
  } & StorageLike;
  return (mod.default ?? mod) as StorageLike;
}

const roundMs = (v: number): number => Math.round(v);
const roundCls = (v: number): number => Math.round(v * 10000) / 10000;

function sanitizeMs(raw: unknown): number | null {
  return typeof raw === 'number' && Number.isFinite(raw) && raw >= 0
    ? roundMs(Math.min(raw, MAX_MS))
    : null;
}
function sanitizeCls(raw: unknown): number | null {
  return typeof raw === 'number' && Number.isFinite(raw) && raw >= 0
    ? roundCls(Math.min(raw, MAX_CLS))
    : null;
}
function sanitizeCount(raw: unknown, max: number): number {
  return typeof raw === 'number' && Number.isFinite(raw) && raw >= 0
    ? Math.min(Math.floor(raw), max)
    : 0;
}

const NAV_KINDS: readonly NavigationKind[] = [
  'navigate',
  'reload',
  'back_forward',
  'prerender',
  'unknown',
];

/**
 * Parse stored sessions; corrupt/foreign shapes degrade to []. Only the
 * known numeric fields survive — a planted url/name/ua field in storage
 * can never resurrect into the UI or an export. Never throws.
 */
export function parsePerfVitals(raw: string | null): PerfVitalsSession[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return sanitizeSessions(parsed);
  } catch {
    return [];
  }
}

function sanitizeSessions(items: unknown[]): PerfVitalsSession[] {
  const out: PerfVitalsSession[] = [];
  for (const item of items) {
    if (typeof item !== 'object' || item === null) continue;
    const s = item as Partial<PerfVitalsSession>;
    if (typeof s.at !== 'string' || !Number.isFinite(Date.parse(s.at))) continue;
    out.push({
      at: s.at,
      release:
        typeof s.release === 'string' &&
        s.release.length <= 80 &&
        s.release.split('+').every((part) => sanitizeReleaseStamp(part) !== null)
          ? s.release
          : 'unknown',
      navigationType: NAV_KINDS.includes(s.navigationType as NavigationKind)
        ? (s.navigationType as NavigationKind)
        : 'unknown',
      lcpMs: sanitizeMs(s.lcpMs),
      cls: sanitizeCls(s.cls),
      inpMs: sanitizeMs(s.inpMs),
      fcpMs: sanitizeMs(s.fcpMs),
      ttfbMs: sanitizeMs(s.ttfbMs),
      domContentLoadedMs: sanitizeMs(s.domContentLoadedMs),
      loadMs: sanitizeMs(s.loadMs),
      longTaskCount: sanitizeCount(s.longTaskCount, 100000),
      longTaskTotalMs: sanitizeMs(s.longTaskTotalMs) ?? 0,
      longTaskMaxMs: sanitizeMs(s.longTaskMaxMs) ?? 0,
      interactionCount: sanitizeCount(s.interactionCount, MAX_TRACKED_INTERACTIONS),
    });
  }
  return out.slice(-PERF_VITALS_MAX_SESSIONS);
}

/* ------------------------------------------------------------------ */
/* Pure metric math (tested without a browser)                         */
/* ------------------------------------------------------------------ */

/**
 * Session-window CLS, as defined by web-vitals: shifts group into a
 * window while gaps stay under 1s and the window spans under 5s; CLS
 * is the largest window sum. Shifts within 500ms of input
 * (hadRecentInput) are excluded by the browser flag.
 */
export function createClsTracker(): {
  add(shift: { value: number; startTime: number; hadRecentInput?: boolean }): number;
  value(): number;
} {
  let cls = 0;
  let windowValue = 0;
  let windowStart = -Infinity;
  let lastShiftTime = -Infinity;
  return {
    add(shift) {
      if (
        shift.hadRecentInput ||
        !Number.isFinite(shift.value) ||
        shift.value < 0 ||
        !Number.isFinite(shift.startTime)
      ) {
        return cls;
      }
      if (shift.startTime - lastShiftTime > 1000 || shift.startTime - windowStart > 5000) {
        windowValue = 0;
        windowStart = shift.startTime;
      }
      windowValue += shift.value;
      lastShiftTime = shift.startTime;
      cls = Math.max(cls, windowValue);
      return cls;
    },
    value: () => cls,
  };
}

/**
 * INP from per-interaction latencies: the worst interaction, discounting
 * one outlier per 50 interactions (the web-vitals approximation of the
 * field definition). Null when nothing was interacted with.
 */
export function computeInp(interactionDurationsMs: readonly number[]): number | null {
  const valid = interactionDurationsMs.filter((d) => Number.isFinite(d) && d >= 0);
  if (valid.length === 0) return null;
  const sorted = [...valid].sort((a, b) => b - a);
  const ignore = Math.floor(sorted.length / 50);
  return roundMs(sorted[Math.min(ignore, sorted.length - 1)]);
}

/** Nearest-rank percentile; null on empty input. */
export function percentile(values: readonly number[], p: number): number | null {
  const valid = values.filter((v) => Number.isFinite(v)).sort((a, b) => a - b);
  if (valid.length === 0) return null;
  const rank = Math.ceil((Math.min(100, Math.max(0, p)) / 100) * valid.length);
  return valid[Math.max(0, rank - 1)];
}

export interface MetricSummary {
  /** Sessions that actually measured this metric. */
  count: number;
  median: number;
  p75: number;
  latest: number;
  /** Rating of the p75 (field convention), never of a single session. */
  rating: PerfRating;
}

export interface PerfVitalsSummary {
  sessionCount: number;
  lcp: MetricSummary | null;
  cls: MetricSummary | null;
  inp: MetricSummary | null;
  fcp: MetricSummary | null;
  ttfb: MetricSummary | null;
  longTaskTotal: number;
  latest: PerfVitalsSession | null;
}

function summarizeMetric(
  sessions: PerfVitalsSession[],
  name: PerfMetricName,
  pick: (s: PerfVitalsSession) => number | null,
): MetricSummary | null {
  const values = sessions.map(pick).filter((v): v is number => v !== null);
  if (values.length === 0) return null;
  const p75 = percentile(values, 75) as number;
  return {
    count: values.length,
    median: percentile(values, 50) as number,
    p75,
    latest: values[values.length - 1],
    rating: rateMetric(name, p75) as PerfRating,
  };
}

export function summarizePerfVitals(sessions: PerfVitalsSession[]): PerfVitalsSummary {
  return {
    sessionCount: sessions.length,
    lcp: summarizeMetric(sessions, 'lcp', (s) => s.lcpMs),
    cls: summarizeMetric(sessions, 'cls', (s) => s.cls),
    inp: summarizeMetric(sessions, 'inp', (s) => s.inpMs),
    fcp: summarizeMetric(sessions, 'fcp', (s) => s.fcpMs),
    ttfb: summarizeMetric(sessions, 'ttfb', (s) => s.ttfbMs),
    longTaskTotal: sessions.reduce((sum, s) => sum + s.longTaskCount, 0),
    latest: sessions[sessions.length - 1] ?? null,
  };
}

/* ------------------------------------------------------------------ */
/* Store (serialized writes, in-memory fallback)                       */
/* ------------------------------------------------------------------ */

let memorySessions: PerfVitalsSession[] | null = null;
let writeChain: Promise<unknown> = Promise.resolve();
const listeners = new Set<() => void>();

function notify(): void {
  listeners.forEach((listener) => {
    try {
      listener();
    } catch {
      // A broken listener must not break measurement.
    }
  });
}

/** Subscribe to session changes (Settings card). Returns unsubscribe. */
export function subscribePerfVitals(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export async function loadPerfVitals(
  storage: StorageLike = defaultStorage(),
): Promise<PerfVitalsSession[]> {
  const { value } = await loadValidated<PerfVitalsSession[]>(
    storage,
    PERF_VITALS_STORAGE_KEY,
    (parsed) => (Array.isArray(parsed) ? sanitizeSessions(parsed) : undefined),
    () => [],
    { quarantine: false },
  );
  memorySessions = value;
  return value;
}

/**
 * Insert or update one session (same at+release replaces in place, so a
 * page load flushed on hide and again on pagehide stays one record).
 * Fire-and-forget safe: never rejects.
 */
export function recordPerfVitalsSession(
  session: PerfVitalsSession,
  storage: StorageLike = defaultStorage(),
): Promise<PerfVitalsSession[]> {
  const clean = sanitizeSessions([session])[0];
  if (!clean) return Promise.resolve(memorySessions ?? []);
  const task = writeChain.then(async () => {
    const current = memorySessions ?? (await loadPerfVitals(storage));
    const idx = current.findIndex((s) => s.at === clean.at && s.release === clean.release);
    const next = (
      idx >= 0 ? [...current.slice(0, idx), clean, ...current.slice(idx + 1)] : [...current, clean]
    ).slice(-PERF_VITALS_MAX_SESSIONS);
    memorySessions = next;
    await saveJson(storage, PERF_VITALS_STORAGE_KEY, next, { maxBytes: 64 * 1024 });
    notify();
    return next;
  });
  writeChain = task.catch(() => undefined);
  return task.catch(() => memorySessions ?? []);
}

export async function clearPerfVitals(storage: StorageLike = defaultStorage()): Promise<void> {
  const task = writeChain.then(async () => {
    memorySessions = [];
    try {
      if (storage.removeItem) await storage.removeItem(PERF_VITALS_STORAGE_KEY);
      else await storage.setItem(PERF_VITALS_STORAGE_KEY, '[]');
    } catch {
      // Memory is cleared regardless; storage retry happens on next write.
    }
    notify();
  });
  writeChain = task.catch(() => undefined);
  await task.catch(() => undefined);
}

/** Export document: measured sessions + summary + honest privacy note. */
export function buildPerfVitalsExport(
  sessions: PerfVitalsSession[],
  now: Date = new Date(),
): {
  app: string;
  kind: string;
  exportedAt: string;
  release: string;
  note: string;
  summary: PerfVitalsSummary;
  sessions: PerfVitalsSession[];
} {
  return {
    app: 'nurseverse-v3',
    kind: 'local-web-vitals',
    exportedAt: now.toISOString(),
    release: resolveReleaseStamp(),
    note:
      'On-device Web Vitals field measurements from this browser only (LCP, CLS, INP, ' +
      'FCP, TTFB, long tasks). No URL, page, account, device id or user-agent is ' +
      'recorded, and nothing was sent anywhere. Ratings use standard thresholds on ' +
      'the p75 across sessions.',
    summary: summarizePerfVitals(sessions),
    sessions,
  };
}

/* ------------------------------------------------------------------ */
/* Capture (web only)                                                  */
/* ------------------------------------------------------------------ */

interface PerfEntryLike {
  entryType?: string;
  name?: string;
  startTime?: number;
  duration?: number;
  value?: number;
  hadRecentInput?: boolean;
  interactionId?: number;
  responseStart?: number;
  domContentLoadedEventEnd?: number;
  loadEventEnd?: number;
  type?: string;
}

interface ObserverLike {
  observe(options: { type: string; buffered?: boolean; durationThreshold?: number }): void;
  disconnect(): void;
}

export interface PerfVitalsTarget {
  document?: {
    visibilityState?: string;
    addEventListener?: unknown;
    removeEventListener?: unknown;
  };
  PerformanceObserver?: new (
    callback: (list: { getEntries(): PerfEntryLike[] }) => void,
  ) => ObserverLike;
  performance?: { getEntriesByType?: (type: string) => PerfEntryLike[] };
  addEventListener?: (type: string, handler: () => void, options?: unknown) => void;
  removeEventListener?: (type: string, handler: () => void, options?: unknown) => void;
}

export interface StartPerfVitalsOptions {
  storage?: StorageLike;
  target?: PerfVitalsTarget;
  now?: Date;
  /** Debounce before persisting metric updates. Default 1000ms. */
  flushDelayMs?: number;
}

let started = false;

/**
 * Start measuring this page load. Web-only: on native (no document /
 * PerformanceObserver) it is a no-op returning a no-op cleanup.
 * Idempotent per page load. Never throws.
 */
export function startPerfVitals(options: StartPerfVitalsOptions = {}): () => void {
  const target = options.target ?? (globalThis as unknown as PerfVitalsTarget);
  if (started || !target.document || typeof target.PerformanceObserver !== 'function') {
    return () => undefined;
  }
  started = true;
  const storage = options.storage ?? defaultStorage();
  const session: PerfVitalsSession = {
    at: (options.now ?? new Date()).toISOString(),
    release: resolveReleaseStamp(),
    navigationType: 'unknown',
    lcpMs: null,
    cls: null,
    inpMs: null,
    fcpMs: null,
    ttfbMs: null,
    domContentLoadedMs: null,
    loadMs: null,
    longTaskCount: 0,
    longTaskTotalMs: 0,
    longTaskMaxMs: 0,
    interactionCount: 0,
  };
  const clsTracker = createClsTracker();
  let clsSeen = false;
  const interactions = new Map<number, number>();
  let lcpFrozen = false;
  let dirty = false;
  let flushTimer: ReturnType<typeof setTimeout> | undefined;

  const readNavigation = () => {
    try {
      const nav = target.performance?.getEntriesByType?.('navigation')?.[0];
      if (!nav) return;
      if (NAV_KINDS.includes(nav.type as NavigationKind)) {
        session.navigationType = nav.type as NavigationKind;
      }
      if (nav.responseStart) session.ttfbMs = sanitizeMs(nav.responseStart);
      if (nav.domContentLoadedEventEnd) {
        session.domContentLoadedMs = sanitizeMs(nav.domContentLoadedEventEnd);
      }
      if (nav.loadEventEnd) session.loadMs = sanitizeMs(nav.loadEventEnd);
    } catch {
      // Navigation timing is best-effort; metrics stay null, never faked.
    }
  };

  const flush = () => {
    if (flushTimer) clearTimeout(flushTimer);
    flushTimer = undefined;
    readNavigation();
    if (clsSeen) session.cls = roundCls(clsTracker.value());
    session.inpMs = computeInp([...interactions.values()]);
    session.interactionCount = interactions.size;
    dirty = false;
    void recordPerfVitalsSession({ ...session }, storage);
  };
  const scheduleFlush = () => {
    dirty = true;
    if (flushTimer) return;
    flushTimer = setTimeout(flush, options.flushDelayMs ?? 1000);
  };

  const onEntries = (entries: PerfEntryLike[]) => {
    for (const entry of entries) {
      try {
        switch (entry.entryType) {
          case 'largest-contentful-paint':
            if (!lcpFrozen && typeof entry.startTime === 'number') {
              session.lcpMs = sanitizeMs(entry.startTime);
              scheduleFlush();
            }
            break;
          case 'layout-shift':
            if (typeof entry.value === 'number' && typeof entry.startTime === 'number') {
              clsSeen = true;
              clsTracker.add({
                value: entry.value,
                startTime: entry.startTime,
                hadRecentInput: entry.hadRecentInput,
              });
              scheduleFlush();
            }
            break;
          case 'paint':
            if (entry.name === 'first-contentful-paint' && typeof entry.startTime === 'number') {
              session.fcpMs = sanitizeMs(entry.startTime);
              scheduleFlush();
            }
            break;
          case 'event': {
            const id = entry.interactionId ?? 0;
            if (id > 0 && typeof entry.duration === 'number') {
              const prev = interactions.get(id);
              if (prev !== undefined || interactions.size < MAX_TRACKED_INTERACTIONS) {
                interactions.set(id, Math.max(prev ?? 0, entry.duration));
                scheduleFlush();
              }
            }
            break;
          }
          case 'longtask':
            if (typeof entry.duration === 'number' && entry.duration >= 0) {
              session.longTaskCount += 1;
              session.longTaskTotalMs = roundMs(session.longTaskTotalMs + entry.duration);
              session.longTaskMaxMs = Math.max(session.longTaskMaxMs, roundMs(entry.duration));
              scheduleFlush();
            }
            break;
          default:
            break;
        }
      } catch {
        // One malformed entry must not lose the rest.
      }
    }
  };

  const observers: ObserverLike[] = [];
  const observe = (type: string, extra?: { durationThreshold?: number }) => {
    try {
      const observer = new (
        target.PerformanceObserver as NonNullable<PerfVitalsTarget['PerformanceObserver']>
      )((list) => onEntries(list.getEntries()));
      // buffered: App starts us at idle, after first paint — the browser
      // replays early LCP/FCP/CLS/long-task entries instead of losing them.
      observer.observe({ type, buffered: true, ...extra });
      observers.push(observer);
    } catch {
      // Unsupported entry type in this browser: metric stays null.
    }
  };
  observe('largest-contentful-paint');
  observe('layout-shift');
  observe('paint');
  // 40ms is the event-timing floor web-vitals uses for INP.
  observe('event', { durationThreshold: 40 });
  observe('longtask');

  // LCP stops at first input by definition; later paints are not LCP.
  const freezeLcp = () => {
    lcpFrozen = true;
  };
  const onVisibility = () => {
    if (target.document?.visibilityState === 'hidden') flush();
  };
  const onPageHide = () => flush();
  try {
    target.addEventListener?.('pointerdown', freezeLcp, { once: true, capture: true });
    target.addEventListener?.('keydown', freezeLcp, { once: true, capture: true });
    target.addEventListener?.('visibilitychange', onVisibility);
    target.addEventListener?.('pagehide', onPageHide);
  } catch {
    // Listeners are best-effort; debounced flushes still persist.
  }

  readNavigation();
  scheduleFlush(); // persist the session even if no metric ever fires

  return () => {
    started = false;
    observers.forEach((observer) => {
      try {
        observer.disconnect();
      } catch {
        // Already disconnected.
      }
    });
    try {
      target.removeEventListener?.('pointerdown', freezeLcp, { capture: true });
      target.removeEventListener?.('keydown', freezeLcp, { capture: true });
      target.removeEventListener?.('visibilitychange', onVisibility);
      target.removeEventListener?.('pagehide', onPageHide);
    } catch {
      // Best-effort cleanup.
    }
    if (dirty || flushTimer) flush();
  };
}

/** Test seam: reset module state between suites. */
export function __resetPerfVitalsForTests(): void {
  memorySessions = null;
  writeChain = Promise.resolve();
  started = false;
  listeners.clear();
}
