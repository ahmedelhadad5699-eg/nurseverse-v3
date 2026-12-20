/**
 * NurseVerse V3 — safe persisted-state loading/saving (reliability).
 *
 * Audit finding this addresses: most contexts parse stored JSON inside
 * try/catch and fall back to empty/default state on corruption — good —
 * but the next save then silently overwrites the corrupt payload, so
 * partially recoverable learner data (progress, forum, profile) is lost
 * forever with no trace. Record fields were also trusted as-is when the
 * top level was an object (e.g. quizBestScores could hold strings, NaN
 * or an array, poisoning downstream math).
 *
 * This module is storage-agnostic (inject AsyncStorage or a test fake):
 * - loadValidated: never throws; distinguishes empty / ok / corrupt /
 *   invalid-shape / storage-error / timeout, and quarantines a corrupt
 *   or invalid payload under `<key>/quarantine/v1` before returning the
 *   fallback, so a later save cannot destroy the only copy.
 * - saveJson: never throws; refuses oversized or unserializable values
 *   with a typed result instead of a silent catch, so callers can tell
 *   the learner their data is only in memory.
 * - sanitize helpers for the record/array shapes contexts persist.
 *
 * Quarantine keys hold a copy of learner data: they MUST be added to
 * the local-data inventory (src/state/localData.ts) for export/erasure
 * coverage when a context adopts loadValidated. Quarantine is capped
 * and skipped for secret-bearing keys unless explicitly allowed.
 */

export interface StorageLike {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
  removeItem?(key: string): Promise<void>;
}

export const QUARANTINE_SUFFIX = '/quarantine/v1';
/** Refuse to quarantine payloads larger than this (quota protection). */
export const QUARANTINE_MAX_BYTES = 256 * 1024;
/** Default save ceiling; AsyncStorage/localStorage quotas are ~5-6 MB. */
export const SAVE_MAX_BYTES = 4 * 1024 * 1024;

export function quarantineKey(key: string): string {
  return `${key}${QUARANTINE_SUFFIX}`;
}

export function utf8Bytes(text: string): number {
  return typeof TextEncoder !== 'undefined' ? new TextEncoder().encode(text).length : text.length;
}

export type ParseStoredResult =
  { ok: true; value: unknown } | { ok: false; reason: 'empty' | 'corrupt' };

/** Parse a stored payload without ever throwing. */
export function parseStoredJson(raw: string | null | undefined): ParseStoredResult {
  if (raw === null || raw === undefined || raw === '') return { ok: false, reason: 'empty' };
  try {
    return { ok: true, value: JSON.parse(raw) as unknown };
  } catch {
    return { ok: false, reason: 'corrupt' };
  }
}

export function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** Keep only string entries; non-arrays become []. */
export function sanitizeStringArray(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((entry): entry is string => typeof entry === 'string')
    : [];
}

/**
 * Keep only finite-number entries of a record (drops strings, NaN,
 * Infinity, nested objects and arrays — an array top level is not a
 * record). Optional clamp bounds each kept value.
 */
export function sanitizeFiniteNumberRecord(
  value: unknown,
  clamp?: { min?: number; max?: number },
): Record<string, number> {
  if (!isPlainRecord(value)) return {};
  const out: Record<string, number> = {};
  for (const [key, entry] of Object.entries(value)) {
    if (typeof entry !== 'number' || !Number.isFinite(entry)) continue;
    let next = entry;
    if (clamp?.min !== undefined) next = Math.max(clamp.min, next);
    if (clamp?.max !== undefined) next = Math.min(clamp.max, next);
    out[key] = next;
  }
  return out;
}

/**
 * Sanitize each entry of a record with `sanitizeEntry`; entries for
 * which it returns undefined are dropped, the rest of the record (and
 * the learner's other data) survives.
 */
export function sanitizeRecordEntries<T>(
  value: unknown,
  sanitizeEntry: (entry: unknown, key: string) => T | undefined,
): Record<string, T> {
  if (!isPlainRecord(value)) return {};
  const out: Record<string, T> = {};
  for (const [key, entry] of Object.entries(value)) {
    const sanitized = sanitizeEntry(entry, key);
    if (sanitized !== undefined) out[key] = sanitized;
  }
  return out;
}

export class StorageTimeoutError extends Error {
  constructor(key: string, timeoutMs: number) {
    super(`storage read for ${key} timed out after ${timeoutMs}ms`);
    this.name = 'StorageTimeoutError';
  }
}

/** Race a promise against a deadline; the loser is ignored, not awaited. */
export function withTimeout<T>(
  promise: Promise<T>,
  timeoutMs: number,
  makeError: () => Error,
): Promise<T> {
  if (!Number.isFinite(timeoutMs) || timeoutMs <= 0) return promise;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const deadline = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(makeError()), timeoutMs);
  });
  return Promise.race([promise, deadline]).finally(() => {
    if (timer !== undefined) clearTimeout(timer);
  });
}

export type LoadStatus = 'ok' | 'empty' | 'corrupt' | 'invalid' | 'storage-error' | 'timeout';

export interface LoadValidatedResult<T> {
  value: T;
  status: LoadStatus;
  /** True when the bad payload was copied to the quarantine key. */
  quarantined: boolean;
}

export interface LoadValidatedOptions {
  /** Deadline for the read; a hung store must not hang app boot. Default 5s, 0 disables. */
  timeoutMs?: number;
  /**
   * Copy corrupt/invalid payloads to `<key>/quarantine/v1`. Default true.
   * Pass false for secret-bearing keys (sessions, PIN hashes): a second
   * copy of a credential is worse than losing it.
   */
  quarantine?: boolean;
}

/**
 * Load and validate a persisted value. `validate` receives the parsed
 * JSON and returns the sanitized value, or undefined when the shape is
 * unusable. Never throws; on any failure returns `fallback` (call it
 * fresh per load so callers never share a mutated default object).
 */
export async function loadValidated<T>(
  storage: StorageLike,
  key: string,
  validate: (parsed: unknown) => T | undefined,
  fallback: () => T,
  options: LoadValidatedOptions = {},
): Promise<LoadValidatedResult<T>> {
  const timeoutMs = options.timeoutMs ?? 5000;
  let raw: string | null;
  try {
    raw = await withTimeout(
      storage.getItem(key),
      timeoutMs,
      () => new StorageTimeoutError(key, timeoutMs),
    );
  } catch (error) {
    return {
      value: fallback(),
      status: error instanceof StorageTimeoutError ? 'timeout' : 'storage-error',
      quarantined: false,
    };
  }

  const parsed = parseStoredJson(raw);
  if (!parsed.ok) {
    if (parsed.reason === 'empty')
      return { value: fallback(), status: 'empty', quarantined: false };
    const quarantined = await quarantinePayload(storage, key, raw as string, options);
    return { value: fallback(), status: 'corrupt', quarantined };
  }

  let validated: T | undefined;
  try {
    validated = validate(parsed.value);
  } catch {
    validated = undefined; // a throwing validator is an invalid shape, not a crash
  }
  if (validated === undefined) {
    const quarantined = await quarantinePayload(storage, key, raw as string, options);
    return { value: fallback(), status: 'invalid', quarantined };
  }
  return { value: validated, status: 'ok', quarantined: false };
}

async function quarantinePayload(
  storage: StorageLike,
  key: string,
  raw: string,
  options: LoadValidatedOptions,
): Promise<boolean> {
  if (options.quarantine === false) return false;
  if (utf8Bytes(raw) > QUARANTINE_MAX_BYTES) return false;
  try {
    // Keep the FIRST quarantined payload: it is closest to the original
    // data; later corruptions must not replace it.
    const existing = await storage.getItem(quarantineKey(key));
    if (existing !== null && existing !== '') return true;
    await storage.setItem(quarantineKey(key), raw);
    return true;
  } catch {
    return false;
  }
}

export type SaveJsonResult =
  | { ok: true; bytes: number }
  | { ok: false; reason: 'too-large' | 'unserializable' | 'storage-error'; bytes?: number };

/**
 * Serialize and persist a value. Never throws and never writes a
 * partial/oversized payload: quota failures and circular structures
 * come back as a typed result the caller can surface honestly instead
 * of the current silent-catch pattern.
 */
export async function saveJson(
  storage: StorageLike,
  key: string,
  value: unknown,
  options: { maxBytes?: number } = {},
): Promise<SaveJsonResult> {
  let text: string | undefined;
  try {
    text = JSON.stringify(value);
  } catch {
    return { ok: false, reason: 'unserializable' };
  }
  if (text === undefined) return { ok: false, reason: 'unserializable' };
  const bytes = utf8Bytes(text);
  if (bytes > (options.maxBytes ?? SAVE_MAX_BYTES)) {
    return { ok: false, reason: 'too-large', bytes };
  }
  try {
    await storage.setItem(key, text);
    return { ok: true, bytes };
  } catch {
    return { ok: false, reason: 'storage-error', bytes };
  }
}
