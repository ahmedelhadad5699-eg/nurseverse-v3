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

/** Base URL the content chunks live under (deep-link safe). */
export function contentBaseUrl(
  doc: { querySelector: (selector: string) => { src?: string } | null } | undefined =
    typeof document !== 'undefined' ? document : undefined,
  locationHref: string | undefined =
    typeof window !== 'undefined' ? window.location.href : undefined,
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

interface CacheStorageLike {
  match: (request: string) => Promise<unknown>;
}

/**
 * Fetch every content chunk so the service worker caches it.
 * Sequential on purpose: 19 chunks (~18.5 MB raw) on a phone
 * connection should not stampede, and progress stays truthful.
 */
export async function downloadContentForOffline(input: {
  fetchImpl?: typeof fetch;
  base?: string;
  onProgress?: (done: number, total: number) => void;
  cacheStorage?: CacheStorageLike | null;
} = {}): Promise<OfflineDownloadResult> {
  const fetchImpl = input.fetchImpl ?? fetch;
  const base = input.base ?? contentBaseUrl();
  const cacheStorage =
    input.cacheStorage !== undefined
      ? input.cacheStorage
      : typeof caches !== 'undefined'
        ? (caches as CacheStorageLike)
        : null;
  const failed: number[] = [];
  let downloaded = 0;
  let cached = 0;
  let totalBytes = 0;
  for (const level of CONTENT_LEVELS) {
    const url = contentChunkUrl(level, base);
    try {
      const res = await fetchImpl(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const text = await res.text();
      totalBytes += text.length;
      downloaded += 1;
      // A fetched pack is only "downloaded for offline" once it is really
      // in Cache Storage. On a first visit the service worker may not
      // control the page yet, so fetches bypass it and cache nothing —
      // that must be reported, not announced as success.
      if (cacheStorage && (await cacheStorage.match(url).catch(() => undefined))) {
        cached += 1;
      }
    } catch {
      failed.push(level);
    }
    input.onProgress?.(downloaded + failed.length, CONTENT_LEVELS.length);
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
