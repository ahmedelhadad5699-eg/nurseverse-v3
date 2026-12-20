/**
 * NurseVerse V3 — offline lesson download (Phase 8, web/PWA).
 *
 * On web the curriculum lives in 19 JSON chunks fetched on demand.
 * The service worker now caches every chunk it serves
 * (stale-while-revalidate in public/sw.js), and this module gives the
 * learner an explicit "download all lessons for offline" control that
 * fetches every chunk once so the whole curriculum is on the device
 * before travelling. On native the content is bundled, so the control
 * reports that honestly instead of pretending to download.
 */

export const CONTENT_LEVELS = Array.from({ length: 19 }, (_, i) => i); // 0 legacy + 1..18

/**
 * The service worker's lesson-pack cache (public/sw.js CONTENT_CACHE).
 * Verification must open THIS cache: the GitHub Pages origin is shared
 * with other projects, so origin-wide caches.match() could "verify" a
 * pack that only exists in a foreign cache the worker will never serve.
 * Keep in sync with public/sw.js (pinned by contentCache.test.ts).
 */
export const CONTENT_CACHE_NAME = 'nurseverse-v3-content-v1';

/** Base URL the content chunks live under (deep-link safe). */
export function contentBaseUrl(
  doc:
    | { querySelector: (selector: string) => { src?: string } | null }
    | undefined = typeof document !== 'undefined' ? document : undefined,
  locationHref: string | undefined = typeof window !== 'undefined'
    ? window.location.href
    : undefined,
): string {
  const src = doc?.querySelector('script[src*="_expo/"]')?.src;
  if (src && src.includes('_expo/')) return src.split('_expo/')[0];
  if (locationHref) return new URL('./', locationHref).toString();
  return './';
}

export function contentChunkUrl(level: number, base: string): string {
  return new URL(`content/chunk-${level}.json`, base).toString();
}

export interface OfflineDownloadResult {
  downloaded: number;
  /** Packs verified present in Cache Storage after fetching. */
  cached: number;
  failed: number[];
  totalBytes: number;
}

interface CacheLike {
  match: (request: string) => Promise<unknown>;
  delete?: (request: string) => Promise<boolean>;
}

interface CacheStorageLike {
  open: (name: string) => Promise<CacheLike>;
}

/** A real chunk is `{level, lessons[], quizzes[]}` for its own level. */
function isValidChunk(text: string, level: number): boolean {
  try {
    const parsed: unknown = JSON.parse(text);
    if (typeof parsed !== 'object' || parsed === null) return false;
    const chunk = parsed as { level?: unknown; lessons?: unknown; quizzes?: unknown };
    return chunk.level === level && Array.isArray(chunk.lessons) && Array.isArray(chunk.quizzes);
  } catch {
    return false;
  }
}

function utf8Bytes(text: string): number {
  // text.length counts UTF-16 code units, understating Arabic content;
  // totalBytes should be bytes.
  return typeof TextEncoder !== 'undefined' ? new TextEncoder().encode(text).length : text.length;
}

/**
 * Fetch every content chunk so the service worker caches it.
 * Sequential on purpose: 19 chunks (~18.5 MB raw) on a phone
 * connection should not stampede, and progress stays truthful.
 *
 * A pack counts as downloaded only when its body is a valid chunk for
 * that level: a 200 HTML fallback page or a truncated/wrong-level body
 * must not be announced as offline-ready (the worker may already have
 * cached that poisoned body, so it is purged from the content cache).
 * Transient failures (network throw, 429, 5xx) get one retry — flaky
 * mobile connections are exactly when learners pre-download — while
 * deterministic failures (other 4xx, invalid body) fail immediately.
 */
export async function downloadContentForOffline(
  input: {
    fetchImpl?: typeof fetch;
    base?: string;
    onProgress?: (done: number, total: number) => void;
    cacheStorage?: CacheStorageLike | null;
    /** Delay before the single transient retry; tests pass 0. */
    retryDelayMs?: number;
    /**
     * Per-attempt deadline covering fetch AND body read. Without it one
     * stalled connection hangs the whole sequential download forever with
     * frozen progress; a timeout is transient, so it gets the one retry.
     * Default 60s: a ~1 MB chunk on a slow phone link still fits.
     */
    timeoutMs?: number;
    /** Injectable for tests; defaults to navigator.storage.persist. */
    persistStorage?: () => Promise<boolean>;
  } = {},
): Promise<OfflineDownloadResult> {
  const fetchImpl = input.fetchImpl ?? fetch;
  const base = input.base ?? contentBaseUrl();
  const cacheStorage =
    input.cacheStorage !== undefined
      ? input.cacheStorage
      : typeof caches !== 'undefined'
        ? (caches as unknown as CacheStorageLike)
        : null;
  // Open the worker's content cache once, scoped — never caches.match().
  const contentCache = cacheStorage
    ? await cacheStorage.open(CONTENT_CACHE_NAME).catch(() => null)
    : null;
  const failed: number[] = [];
  let downloaded = 0;
  let cached = 0;
  let totalBytes = 0;
  for (const level of CONTENT_LEVELS) {
    const url = contentChunkUrl(level, base);
    let text: string | null = null;
    for (let attempt = 0; attempt < 2 && text === null; attempt += 1) {
      if (attempt > 0 && (input.retryDelayMs ?? 400) > 0) {
        await new Promise((resolve) => setTimeout(resolve, input.retryDelayMs ?? 400));
      }
      const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
      let timer: ReturnType<typeof setTimeout> | undefined;
      const deadline = new Promise<never>((_, reject) => {
        timer = setTimeout(() => {
          controller?.abort();
          reject(new Error('chunk download timed out'));
        }, input.timeoutMs ?? 60_000);
      });
      try {
        // Race, not just abort: a fetch/body that ignores the signal
        // must still not stall the remaining packs.
        const res = await Promise.race([
          fetchImpl(url, controller ? { signal: controller.signal } : undefined),
          deadline,
        ]);
        if (!res.ok) {
          const transient = res.status === 429 || res.status >= 500;
          if (transient && attempt === 0) continue;
          throw new Error(`HTTP ${res.status}`);
        }
        const body = await Promise.race([res.text(), deadline]);
        if (!isValidChunk(body, level)) {
          // Purge the poisoned copy the worker may have just cached, so
          // a later offline open cannot serve it as this level's pack.
          await contentCache?.delete?.(url).catch(() => undefined);
          throw new Error('invalid chunk');
        }
        text = body;
      } catch (error) {
        const deterministic =
          error instanceof Error &&
          (error.message === 'invalid chunk' || /^HTTP 4/.test(error.message));
        if (deterministic || attempt === 1) break;
        // Network throw / timeout / transient status: one retry.
      } finally {
        clearTimeout(timer);
      }
    }
    if (text === null) {
      failed.push(level);
    } else {
      totalBytes += utf8Bytes(text);
      downloaded += 1;
      // A fetched pack is only "downloaded for offline" once it is really
      // in the worker's content cache. On a first visit the service
      // worker may not control the page yet, so fetches bypass it and
      // cache nothing — that must be reported, not announced as success.
      if (contentCache && (await contentCache.match(url).catch(() => undefined))) {
        cached += 1;
      }
    }
    try {
      input.onProgress?.(downloaded + failed.length, CONTENT_LEVELS.length);
    } catch {
      // A broken progress listener must not abort the download or lose
      // the honest result for packs already fetched.
    }
  }
  // Ask the browser to exempt the downloaded packs from best-effort
  // eviction under storage pressure. Best-effort and silent: denial or
  // an unsupported runtime changes nothing about the honest result.
  if (cached > 0) {
    try {
      const persist =
        input.persistStorage ??
        (typeof navigator !== 'undefined' && navigator.storage?.persist
          ? () => navigator.storage.persist()
          : null);
      await persist?.().catch(() => false);
    } catch {
      // Storage persistence is a bonus, never a download failure.
    }
  }
  return { downloaded, cached, failed, totalBytes };
}

/** True when this runtime can cache web content (browser + SW). */
export function offlineDownloadSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof navigator !== 'undefined' &&
    'serviceWorker' in navigator
  );
}

/**
 * True only when a service worker actually controls this page, so chunk
 * fetches pass through it into Cache Storage. Waits for registration to
 * become ready first; on a first visit control may still be absent, in
 * which case the honest answer is "reload once, then download".
 */
export async function offlineDownloadControlled(): Promise<boolean> {
  if (!offlineDownloadSupported()) return false;
  try {
    await navigator.serviceWorker.ready;
  } catch {
    return false;
  }
  return navigator.serviceWorker.controller !== null;
}
