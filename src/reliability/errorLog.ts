/**
 * NurseVerse V3 — free, privacy-safe error monitoring (local-first).
 *
 * What this is / is not:
 * - A capped on-device ring buffer of scrubbed crash records. It costs
 *   nothing, needs no account and no third-party SDK, and by default
 *   NOTHING leaves the device.
 * - An OPTIONAL hook to POST the same scrubbed record to an endpoint
 *   the user/owner themselves supplies (e.g. a free-tier collector they
 *   control). It is OFF by default, has no built-in endpoint, and only
 *   sends after explicit opt-in in Settings with a valid HTTPS URL.
 *   There is no paid service anywhere in this path, and the app never
 *   claims reports were received — sending is best-effort fire-and-forget.
 *
 * Privacy contract (enforced by scrubText + the record shape, tested):
 * - No name, email, account id, device id, user-agent, route/URL, IP or
 *   free-form context is ever recorded. Only: timestamp, coarse source,
 *   error name, scrubbed+truncated message/stack, repeat count, a coarse
 *   platform tag ('web' | 'native'), and the app release/build stamp
 *   (which build crashed — the same stamp for every learner on it, so it
 *   identifies the build, never the person).
 * - Emails, phone-like numbers, URLs' query/fragment, bearer/JWT/API-key
 *   shaped tokens and `key=value` secrets are redacted before storage,
 *   so even a leaky error message cannot persist PII/credentials.
 * - The learner can see the count, export the log, and clear it in
 *   Settings; both storage keys are in the local-data inventory
 *   (src/state/localData.ts) so full export/erasure cover them too.
 *
 * Reliability contract: recording never throws and never blocks the UI;
 * writes are serialized through a promise chain so concurrent crashes
 * cannot overwrite each other; storage failure degrades to in-memory.
 */

/**
 * App release version. Keep in sync with app.json `expo.version` and
 * package.json `version` — errorLog.test.ts pins all three together so
 * a version bump cannot silently leave crash records stamped stale.
 * On web the per-publish build stamp (entry-bundle hash, set by the
 * early inline script in scripts/patch-web-html.mjs as
 * `window.__nvBuild`) is appended, because web publishes happen far
 * more often than version bumps and "which shell crashed" is exactly
 * what a stale-chunk report needs to answer.
 */
export const APP_RELEASE = '1.0.0';

/** Global set by the early inline web script; see patch-web-html.mjs. */
export const EARLY_ERROR_BUFFER_KEY = '__nvEarlyErrors';
export const BUILD_STAMP_KEY = '__nvBuild';
/** Boot errors buffered before the app (and this module) loads. */
export const EARLY_ERROR_BUFFER_MAX = 10;

const RELEASE_STAMP_PATTERN = /^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$/;

/**
 * A stamp is only ever our own build identifier, so it is validated
 * against a strict shape instead of scrubbed (scrubText would redact
 * the 32-char entry hash as an opaque token). Anything else — a
 * foreign script planting a value, a corrupt stored entry — degrades
 * to the plain release / 'unknown', never into the log verbatim.
 */
export function sanitizeReleaseStamp(raw: unknown): string | null {
  return typeof raw === 'string' && RELEASE_STAMP_PATTERN.test(raw) ? raw : null;
}

/** Current release/build stamp: `1.0.0` native, `1.0.0+web.<hash>` web. */
export function resolveReleaseStamp(
  target: Record<string, unknown> = globalThis as Record<string, unknown>,
): string {
  const build = sanitizeReleaseStamp(target[BUILD_STAMP_KEY]);
  return build ? `${APP_RELEASE}+web.${build}` : APP_RELEASE;
}

export const ERROR_LOG_STORAGE_KEY = '@nurseverse/error-log/v1';
export const ERROR_REPORTING_STORAGE_KEY = '@nurseverse/error-reporting/v1';
/** Ring-buffer cap: oldest records drop first. */
export const ERROR_LOG_MAX_ENTRIES = 50;
const MESSAGE_MAX_CHARS = 300;
const STACK_MAX_CHARS = 1200;
const STACK_MAX_LINES = 14; // JS stack head + component stack head
/** External sends per app session, however crashy the session gets. */
const MAX_SENDS_PER_SESSION = 20;

export type ErrorSource =
  'error-boundary' | 'window-error' | 'unhandled-rejection' | 'native-global' | 'manual';

export interface ErrorLogEntry {
  /** ISO time of the first occurrence. */
  at: string;
  /** ISO time of the most recent repeat (== at when count is 1). */
  lastAt: string;
  source: ErrorSource;
  /** Error constructor name only (e.g. TypeError) — never user data. */
  name: string;
  /** Scrubbed + truncated message. */
  message: string;
  /** Scrubbed + truncated stack head, when available. */
  stack?: string;
  /** Consecutive identical crashes collapse into one entry. */
  count: number;
  platform: 'web' | 'native';
  /**
   * Release/build that crashed (see resolveReleaseStamp). Entries
   * stored before this field existed parse as 'unknown' — never
   * back-filled with the current build, which would lie about which
   * build produced them.
   */
  release: string;
}

export interface ErrorReportingPrefs {
  /** Explicit opt-in for external sending. Default false. */
  externalEnabled: boolean;
  /** User/owner-supplied HTTPS endpoint. Default '' (none built in). */
  endpoint: string;
}

export const DEFAULT_ERROR_REPORTING_PREFS: ErrorReportingPrefs = {
  externalEnabled: false,
  endpoint: '',
};

export interface ErrorLogStorage {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
  removeItem?(key: string): Promise<void>;
}

function defaultStorage(): ErrorLogStorage {
  // Lazy require: same pattern as competitions/diagnostic logic, keeps
  // this module importable in pure-logic tests without the native shim.
  const mod = require('@react-native-async-storage/async-storage') as {
    default?: ErrorLogStorage;
  } & ErrorLogStorage;
  return (mod.default ?? mod) as ErrorLogStorage;
}

/* ------------------------------------------------------------------ */
/* Scrubbing                                                           */
/* ------------------------------------------------------------------ */

const REDACTED = '[redacted]';

/**
 * Redact anything PII/credential-shaped from free text before it is
 * stored or sent. Order matters: structured secrets first, then the
 * generic long-token sweep.
 */
export function scrubText(input: string): string {
  let text = input;
  // key=value / key: value secrets (token, password, api_key, auth, …)
  text = text.replace(
    /\b(password|passwd|pwd|pin|token|secret|api[_-]?key|access[_-]?token|refresh[_-]?token|authorization|auth|session|cookie)\b\s*[:=]\s*\S+/gi,
    `$1=${REDACTED}`,
  );
  // Known credential shapes, wherever they appear (provider keys,
  // Supabase secret/publishable keys, GitHub/AWS/Google/Slack tokens,
  // PEM blocks). The generic 32+ sweep below misses short/segmented
  // forms like sk-… or AKIA… (20 chars).
  text = text.replace(
    /-----BEGIN [A-Z ]*PRIVATE KEY-----[\s\S]*?(?:-----END [A-Z ]*PRIVATE KEY-----|$)/g,
    REDACTED,
  );
  text = text.replace(
    /\b(?:sb_secret_|sb_publishable_|sk-|ghp_|gho_|github_pat_|xox[baprs]-)[A-Za-z0-9_-]{8,}\b/g,
    REDACTED,
  );
  text = text.replace(/\bAKIA[A-Z0-9]{16}\b/g, REDACTED);
  text = text.replace(/\bAIza[A-Za-z0-9_-]{20,}\b/g, REDACTED);
  // Bearer credentials
  text = text.replace(/\bBearer\s+[A-Za-z0-9._~+/-]+=*/gi, `Bearer ${REDACTED}`);
  // JWTs (three base64url segments)
  text = text.replace(/\beyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\b/g, REDACTED);
  // URLs first (before email sweep eats user:pass@host as an
  // email and leaves the username behind): keep scheme+host+path, keep scheme+host+path (useful, not personal), drop query/fragment
  text = text.replace(/https?:\/\/[^\s'")\]]+/gi, (url) => {
    // Drop embedded credentials (https://user:pass@host) — keeping
    // scheme+host+path must never keep the userinfo.
    const noCreds = url.replace(/^(https?:\/\/)[^/@\s]+@/i, `$1${REDACTED}@`);
    const cut = noCreds.search(/[?#]/);
    return cut === -1 ? noCreds : `${noCreds.slice(0, cut)}?${REDACTED}`;
  });
  // Email addresses
  text = text.replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, REDACTED);
  // UUIDs (account/record ids)
  text = text.replace(
    /\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b/gi,
    REDACTED,
  );
  // Phone-like runs (7+ digits with separators / leading +)
  text = text.replace(/\+?\d[\d\s().-]{6,}\d/g, (run) =>
    run.replace(/\D/g, '').length >= 7 ? REDACTED : run,
  );
  // Long opaque tokens (hex/base64-ish, 32+ chars) — keys, hashes, ids.
  // File paths / identifiers with separators do not match as one run.
  text = text.replace(/\b[A-Za-z0-9+/=_-]{32,}\b/g, REDACTED);
  return text;
}

function truncate(text: string, max: number): string {
  return text.length <= max ? text : `${text.slice(0, max)}…`;
}

function scrubStack(
  stack: string | undefined,
  maxLines: number = STACK_MAX_LINES,
  maxChars: number = STACK_MAX_CHARS,
): string | undefined {
  if (!stack) return undefined;
  const lines = scrubText(stack).split('\n').slice(0, maxLines);
  const joined = truncate(lines.join('\n'), maxChars);
  return joined || undefined;
}

/** Coerce any thrown value into a scrubbed record. Pure; never throws. */
export function toErrorLogEntry(
  error: unknown,
  source: ErrorSource,
  now: Date = new Date(),
  componentStack?: string | null,
  release: string = resolveReleaseStamp(),
): ErrorLogEntry {
  let name = 'Error';
  let message = 'Unknown error';
  let stack: string | undefined;
  try {
    if (error instanceof Error) {
      name = error.name || 'Error';
      message = error.message || name;
      stack = error.stack;
    } else if (typeof error === 'string' && error) {
      message = error;
    } else if (error !== null && error !== undefined) {
      message = String(error);
    }
  } catch {
    // A hostile thrown object (throwing toString) still records safely.
    message = 'Unknown error';
  }
  const at = (Number.isFinite(now.getTime()) ? now : new Date()).toISOString();
  const entry: ErrorLogEntry = {
    at,
    lastAt: at,
    source,
    name: truncate(scrubText(name), 80),
    message: truncate(scrubText(message), MESSAGE_MAX_CHARS),
    count: 1,
    platform: typeof document !== 'undefined' ? 'web' : 'native',
    // `+` is outside the stamp pattern, so validate the two halves of
    // `1.0.0+web.<hash>` separately; a caller-supplied stamp that does
    // not match our own shape falls back to the current release.
    release:
      release.split('+').every((part) => sanitizeReleaseStamp(part) !== null) &&
      release.length <= 80
        ? release
        : resolveReleaseStamp(),
  };
  // Keep BOTH stacks: the JS stack says where it threw, the React
  // component stack says which screen/tree — dropping either (the old
  // `stack ?? componentStack`) halves the diagnostic value.
  // Cap each stack separately: a long JS stack must not push the
  // component stack past the line cap (and vice versa).
  const scrubbedStack =
    [
      scrubStack(stack, 8, 800),
      componentStack ? scrubStack(`Component stack:${componentStack}`, 6, 400) : undefined,
    ]
      .filter(Boolean)
      .join('\n') || undefined;
  if (scrubbedStack) entry.stack = scrubbedStack;
  return entry;
}

/* ------------------------------------------------------------------ */
/* Parsing / prefs validation                                          */
/* ------------------------------------------------------------------ */

const SOURCES: readonly ErrorSource[] = [
  'error-boundary',
  'window-error',
  'unhandled-rejection',
  'native-global',
  'manual',
];

/** Parse a stored log; corrupt/foreign shapes degrade to []. Never throws. */
export function parseErrorLog(raw: string | null): ErrorLogEntry[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const out: ErrorLogEntry[] = [];
    for (const item of parsed) {
      if (typeof item !== 'object' || item === null) continue;
      const e = item as Partial<ErrorLogEntry>;
      if (
        typeof e.at !== 'string' ||
        !Number.isFinite(Date.parse(e.at)) ||
        typeof e.name !== 'string' ||
        typeof e.message !== 'string' ||
        !SOURCES.includes(e.source as ErrorSource)
      ) {
        continue;
      }
      // Re-scrub on read: a log written by an older/buggier build must
      // not resurrect unscrubbed text into export or external sends.
      out.push({
        at: e.at,
        lastAt:
          typeof e.lastAt === 'string' && Number.isFinite(Date.parse(e.lastAt)) ? e.lastAt : e.at,
        source: e.source as ErrorSource,
        name: truncate(scrubText(e.name), 80),
        message: truncate(scrubText(e.message), MESSAGE_MAX_CHARS),
        ...(typeof e.stack === 'string' && e.stack ? { stack: scrubStack(e.stack) } : {}),
        count:
          typeof e.count === 'number' && Number.isFinite(e.count) && e.count >= 1
            ? Math.min(Math.floor(e.count), 100000)
            : 1,
        platform: e.platform === 'web' ? 'web' : 'native',
        release:
          typeof e.release === 'string' &&
          e.release.length <= 80 &&
          e.release.split('+').every((part) => sanitizeReleaseStamp(part) !== null)
            ? e.release
            : 'unknown',
      });
    }
    return out.slice(-ERROR_LOG_MAX_ENTRIES);
  } catch {
    return [];
  }
}

/**
 * An endpoint is acceptable only as HTTPS with no embedded credentials,
 * query or fragment (those are where tokens hide). Plain HTTP is allowed
 * solely for localhost development collectors.
 */
export function validateErrorEndpoint(
  raw: string,
): { ok: true; endpoint: string } | { ok: false; reason: string } {
  const endpoint = raw.trim();
  if (!endpoint) return { ok: false, reason: 'Enter an endpoint URL first.' };
  let url: URL;
  try {
    url = new URL(endpoint);
  } catch {
    return { ok: false, reason: 'That is not a valid URL.' };
  }
  const isLocalhost = url.hostname === 'localhost' || url.hostname === '127.0.0.1';
  // Never a legitimate learner collector: cloud metadata / link-local
  // / unspecified addresses. (RFC1918 LAN collectors stay allowed —
  // that is the owner's own network, opted in explicitly.)
  if (
    url.hostname === '0.0.0.0' ||
    url.hostname === '[::]' ||
    /^169\.254\./.test(url.hostname) ||
    url.hostname === 'metadata.google.internal'
  ) {
    return { ok: false, reason: 'That endpoint host is not allowed.' };
  }
  if (url.protocol !== 'https:' && !(url.protocol === 'http:' && isLocalhost)) {
    return { ok: false, reason: 'Endpoint must use HTTPS (HTTP only for localhost).' };
  }
  if (url.username || url.password) {
    return { ok: false, reason: 'Endpoint must not contain a username or password.' };
  }
  if (url.search || url.hash) {
    return {
      ok: false,
      reason:
        'Endpoint must not contain a query string or fragment (tokens belong in server config, not the URL).',
    };
  }
  return { ok: true, endpoint: url.toString() };
}

export function parseErrorReportingPrefs(raw: string | null): ErrorReportingPrefs {
  if (!raw) return { ...DEFAULT_ERROR_REPORTING_PREFS };
  try {
    const parsed = JSON.parse(raw) as Partial<ErrorReportingPrefs>;
    const endpoint = typeof parsed.endpoint === 'string' ? parsed.endpoint : '';
    const valid = endpoint ? validateErrorEndpoint(endpoint) : null;
    return {
      // Opt-in only counts with a valid endpoint: a corrupt pref can
      // never switch sending on by itself.
      externalEnabled: parsed.externalEnabled === true && valid?.ok === true,
      endpoint: valid?.ok ? valid.endpoint : '',
    };
  } catch {
    return { ...DEFAULT_ERROR_REPORTING_PREFS };
  }
}

/* ------------------------------------------------------------------ */
/* Store (serialized writes, in-memory fallback)                       */
/* ------------------------------------------------------------------ */

let memoryLog: ErrorLogEntry[] | null = null;
let writeChain: Promise<unknown> = Promise.resolve();
let sendsThisSession = 0;
const listeners = new Set<() => void>();

function notify(): void {
  listeners.forEach((listener) => {
    try {
      listener();
    } catch {
      // A broken listener must not break error recording.
    }
  });
}

/** Subscribe to log changes (Settings count). Returns unsubscribe. */
export function subscribeErrorLog(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export async function loadErrorLog(
  storage: ErrorLogStorage = defaultStorage(),
): Promise<ErrorLogEntry[]> {
  try {
    const entries = parseErrorLog(await storage.getItem(ERROR_LOG_STORAGE_KEY));
    memoryLog = entries;
    return entries;
  } catch {
    return memoryLog ?? [];
  }
}

export async function loadErrorReportingPrefs(
  storage: ErrorLogStorage = defaultStorage(),
): Promise<ErrorReportingPrefs> {
  try {
    return parseErrorReportingPrefs(await storage.getItem(ERROR_REPORTING_STORAGE_KEY));
  } catch {
    return { ...DEFAULT_ERROR_REPORTING_PREFS };
  }
}

export async function saveErrorReportingPrefs(
  prefs: ErrorReportingPrefs,
  storage: ErrorLogStorage = defaultStorage(),
): Promise<ErrorReportingPrefs> {
  const normalized = parseErrorReportingPrefs(JSON.stringify(prefs));
  try {
    await storage.setItem(ERROR_REPORTING_STORAGE_KEY, JSON.stringify(normalized));
  } catch {
    // Prefs stay session-only if storage is unavailable; sending state
    // the learner sees still comes from the returned normalized value.
  }
  return normalized;
}

export type FetchLike = (
  url: string,
  init: {
    method: string;
    headers: Record<string, string>;
    body: string;
    signal?: AbortSignal;
  },
) => Promise<unknown>;

/** A collector that hangs must never stall error recording. */
export const ERROR_SEND_TIMEOUT_MS = 5000;

/**
 * Best-effort POST of ONE scrubbed entry to the opted-in endpoint.
 * No credentials, no cookies, no retry storm; failures are swallowed
 * (the local log remains the source of truth). Returns whether a send
 * was attempted-and-accepted by fetch, for honest UI/tests.
 */
export async function sendEntryToEndpoint(
  entry: ErrorLogEntry,
  prefs: ErrorReportingPrefs,
  fetchImpl?: FetchLike,
): Promise<boolean> {
  if (!prefs.externalEnabled) return false;
  const valid = validateErrorEndpoint(prefs.endpoint);
  if (!valid.ok) return false;
  if (sendsThisSession >= MAX_SENDS_PER_SESSION) return false;
  const doFetch =
    fetchImpl ?? (typeof fetch !== 'undefined' ? (fetch as unknown as FetchLike) : undefined);
  if (!doFetch) return false;
  sendsThisSession += 1;
  // recordError awaits this inside its serialized write chain, so an
  // endpoint that accepts the connection and never answers would
  // block every later crash record (and clear) for the session.
  // Bound it: abort signal where available + a hard race regardless.
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : undefined;
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    await Promise.race([
      doFetch(valid.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ app: 'nurseverse-v3', kind: 'error', entry }),
        ...(controller ? { signal: controller.signal } : {}),
      }),
      new Promise<never>((_resolve, reject) => {
        timer = setTimeout(() => {
          controller?.abort();
          reject(new Error('error-report send timed out'));
        }, ERROR_SEND_TIMEOUT_MS);
      }),
    ]);
    return true;
  } catch {
    return false;
  } finally {
    if (timer) clearTimeout(timer);
  }
}

export interface RecordErrorOptions {
  source?: ErrorSource;
  componentStack?: string | null;
  storage?: ErrorLogStorage;
  fetchImpl?: FetchLike;
  now?: Date;
}

/**
 * Record a crash locally (always) and externally (only if opted in).
 * Fire-and-forget safe: resolves with the stored entry, never rejects.
 * Consecutive identical crashes collapse into a count, and repeats do
 * not re-send externally.
 */
export function recordError(
  error: unknown,
  options: RecordErrorOptions = {},
): Promise<ErrorLogEntry> {
  const entry = toErrorLogEntry(
    error,
    options.source ?? 'manual',
    options.now ?? new Date(),
    options.componentStack,
  );
  const storage = options.storage ?? defaultStorage();
  const task = writeChain.then(async () => {
    const current = memoryLog ?? (await loadErrorLog(storage));
    const last = current[current.length - 1];
    const isRepeat =
      last !== undefined &&
      last.source === entry.source &&
      last.name === entry.name &&
      last.message === entry.message &&
      // Same crash on a NEW build is new information (the fix did not
      // fix it / the stale shell is still out there) — never collapse
      // it into the previous build's entry.
      last.release === entry.release;
    const next = isRepeat
      ? [...current.slice(0, -1), { ...last, count: last.count + 1, lastAt: entry.at }]
      : [...current, entry].slice(-ERROR_LOG_MAX_ENTRIES);
    memoryLog = next;
    try {
      await storage.setItem(ERROR_LOG_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // In-memory copy above still serves Settings export this session.
    }
    notify();
    if (!isRepeat) {
      const prefs = await loadErrorReportingPrefs(storage);
      await sendEntryToEndpoint(entry, prefs, options.fetchImpl);
    }
    return isRepeat ? next[next.length - 1] : entry;
  });
  // Keep the chain alive even if one write somehow fails.
  writeChain = task.catch(() => undefined);
  return task.catch(() => entry);
}

export async function clearErrorLog(storage: ErrorLogStorage = defaultStorage()): Promise<void> {
  const task = writeChain.then(async () => {
    memoryLog = [];
    try {
      if (storage.removeItem) await storage.removeItem(ERROR_LOG_STORAGE_KEY);
      else await storage.setItem(ERROR_LOG_STORAGE_KEY, '[]');
    } catch {
      // Memory is cleared regardless; storage retry happens on next write.
    }
    notify();
  });
  writeChain = task.catch(() => undefined);
  await task.catch(() => undefined);
}

/** Export document: scrubbed entries + an honest privacy note. */
export function buildErrorLogExport(
  entries: ErrorLogEntry[],
  now: Date = new Date(),
): {
  app: string;
  kind: string;
  exportedAt: string;
  /** Build that produced this export; each entry carries its own. */
  release: string;
  note: string;
  entries: ErrorLogEntry[];
} {
  return {
    app: 'nurseverse-v3',
    kind: 'local-error-log',
    exportedAt: now.toISOString(),
    release: resolveReleaseStamp(),
    note:
      'On-device crash log. Messages/stacks were scrubbed of emails, tokens and URL ' +
      'queries before storage; no name, account id or device id is recorded. ' +
      'Each entry is stamped with the app release/build that crashed. ' +
      'Nothing was sent anywhere unless external reporting was switched on in Settings.',
    entries,
  };
}

/* ------------------------------------------------------------------ */
/* Global handlers                                                     */
/* ------------------------------------------------------------------ */

export interface GlobalErrorTarget {
  addEventListener?: (type: string, handler: (event: never) => void) => void;
  removeEventListener?: (type: string, handler: (event: never) => void) => void;
  /** Early inline boot-error buffer (web); drained on install. */
  [EARLY_ERROR_BUFFER_KEY]?: unknown;
  [BUILD_STAMP_KEY]?: unknown;
  ErrorUtils?: {
    getGlobalHandler?: () => ((error: unknown, isFatal?: boolean) => void) | undefined;
    setGlobalHandler?: (handler: (error: unknown, isFatal?: boolean) => void) => void;
  };
}

let installed = false;

interface EarlyErrorRecord {
  at?: unknown;
  source?: unknown;
  name?: unknown;
  message?: unknown;
  stack?: unknown;
}

/**
 * Drain the early inline boot-error buffer (web).
 *
 * Why it exists: installGlobalErrorHandlers runs from a React effect,
 * so a crash while the entry bundle itself evaluates (or before first
 * render) was invisible — exactly the blank-navy-page failures that
 * are hardest to diagnose from a learner report. A tiny inline script
 * in the HTML head (scripts/patch-web-html.mjs, CSP 'unsafe-inline'
 * already allows it) buffers up to EARLY_ERROR_BUFFER_MAX raw
 * {at, source, name, message, stack} records in memory only.
 *
 * Safety contract:
 * - Memory only, never persisted by the inline script; if the app
 *   never boots, nothing is stored or sent (honest limit).
 * - Raw text is scrubbed here by the normal recordError path before
 *   storage or any opted-in send — the inline script deliberately
 *   does not duplicate the scrubber (drift + head weight).
 * - The buffer is nulled BEFORE recording, which both prevents a
 *   double-drain and switches the inline listeners off (they check
 *   the array on every event), so live errors are recorded once by
 *   the handlers below, not again from the buffer.
 * - Shape is validated defensively: a foreign/corrupt buffer can at
 *   worst produce capped, scrubbed, unknown-error records.
 * Returns how many records were drained.
 */
export function drainEarlyErrorBuffer(
  target: GlobalErrorTarget = globalThis as unknown as GlobalErrorTarget,
  record: (error: unknown, source: ErrorSource, at: Date) => void = (error, source, at) => {
    void recordError(error, { source, now: at });
  },
  now: Date = new Date(),
): number {
  const raw = target[EARLY_ERROR_BUFFER_KEY];
  if (!Array.isArray(raw) || raw.length === 0) {
    if (Array.isArray(raw)) target[EARLY_ERROR_BUFFER_KEY] = null;
    return 0;
  }
  target[EARLY_ERROR_BUFFER_KEY] = null;
  let drained = 0;
  for (const item of raw.slice(0, EARLY_ERROR_BUFFER_MAX)) {
    try {
      const rec = (typeof item === 'object' && item !== null ? item : {}) as EarlyErrorRecord;
      const source: ErrorSource =
        rec.source === 'unhandled-rejection' ? 'unhandled-rejection' : 'window-error';
      const error = new Error(
        typeof rec.message === 'string' && rec.message ? rec.message : 'Unknown boot error',
      );
      if (typeof rec.name === 'string' && rec.name) error.name = rec.name;
      if (typeof rec.stack === 'string' && rec.stack) error.stack = rec.stack;
      // Preserve boot time, but a planted/absurd timestamp (future,
      // epoch, NaN) must not corrupt the log's chronology.
      const atMs = typeof rec.at === 'number' ? rec.at : NaN;
      const at =
        Number.isFinite(atMs) &&
        atMs <= now.getTime() + 60_000 &&
        atMs >= now.getTime() - 7 * 24 * 60 * 60 * 1000
          ? new Date(atMs)
          : now;
      record(error, source, at);
      drained += 1;
    } catch {
      // One malformed record must not lose the rest of the buffer.
    }
  }
  return drained;
}

/**
 * Wire window 'error' + 'unhandledrejection' (web) and React Native's
 * ErrorUtils global handler (native, chained — the previous handler
 * still runs, so fatal-error behaviour is unchanged). Idempotent;
 * returns an uninstaller. Recording is fire-and-forget.
 */
export function installGlobalErrorHandlers(
  target: GlobalErrorTarget = globalThis as unknown as GlobalErrorTarget,
  record: (error: unknown, source: ErrorSource, at?: Date) => void = (error, source, at) => {
    void recordError(error, { source, ...(at ? { now: at } : {}) });
  },
): () => void {
  if (installed) return () => undefined;
  installed = true;
  // Boot errors first, so the log stays chronological; draining also
  // switches the inline buffer off before the live handlers attach.
  drainEarlyErrorBuffer(target, (error, source, at) => record(error, source, at));
  const cleanups: Array<() => void> = [];

  if (target.addEventListener && target.removeEventListener) {
    const onError = (event: { error?: unknown; message?: string }) => {
      record(event.error ?? event.message ?? 'Unknown window error', 'window-error');
    };
    const onRejection = (event: { reason?: unknown }) => {
      record(event.reason ?? 'Unhandled promise rejection', 'unhandled-rejection');
    };
    target.addEventListener('error', onError as (event: never) => void);
    target.addEventListener('unhandledrejection', onRejection as (event: never) => void);
    cleanups.push(() => {
      target.removeEventListener?.('error', onError as (event: never) => void);
      target.removeEventListener?.('unhandledrejection', onRejection as (event: never) => void);
    });
  }

  const errorUtils = target.ErrorUtils;
  if (errorUtils?.setGlobalHandler) {
    const previous = errorUtils.getGlobalHandler?.();
    errorUtils.setGlobalHandler((error, isFatal) => {
      record(error, 'native-global');
      previous?.(error, isFatal);
    });
    cleanups.push(() => {
      if (previous) errorUtils.setGlobalHandler?.(previous);
    });
  }

  return () => {
    installed = false;
    cleanups.forEach((cleanup) => cleanup());
  };
}

/** Test seam: reset module state between suites. */
export function __resetErrorLogForTests(): void {
  memoryLog = null;
  writeChain = Promise.resolve();
  sendsThisSession = 0;
  installed = false;
  listeners.clear();
  const g = globalThis as Record<string, unknown>;
  delete g[EARLY_ERROR_BUFFER_KEY];
  delete g[BUILD_STAMP_KEY];
}
