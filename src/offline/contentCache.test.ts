/** Phase 8 offline lesson download: all 19 packs, honest failures. */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  CONTENT_CACHE_NAME,
  CONTENT_LEVELS,
  contentChunkUrl,
  downloadContentForOffline,
} from './contentCache';

/** A valid chunk body for the level named in the request URL. */
const chunkBody = (url: string) => {
  const level = Number(/chunk-(\d+)\.json/.exec(url)?.[1]);
  return JSON.stringify({ level, lessons: [{ id: 'x' }], quizzes: [] });
};
const okFetch = (async (url: string) =>
  new Response(chunkBody(url), { status: 200 })) as typeof fetch;
const cacheWith = (hit: boolean, deleted?: string[], opened?: string[]) => ({
  open: async (name: string) => {
    opened?.push(name);
    return {
      match: async () => (hit ? new Response('{}') : undefined),
      delete: async (url: string) => {
        deleted?.push(url);
        return true;
      },
    };
  },
});

describe('offline content download', () => {
  it('covers legacy chunk 0 plus levels 1-18', () => {
    expect(CONTENT_LEVELS).toHaveLength(19);
    expect(CONTENT_LEVELS[0]).toBe(0);
    expect(CONTENT_LEVELS[18]).toBe(18);
    expect(contentChunkUrl(8, 'https://example.com/nurseverse-v3/')).toBe(
      'https://example.com/nurseverse-v3/content/chunk-8.json',
    );
  });

  it('downloads every pack and reports progress', async () => {
    const progress: number[] = [];
    const result = await downloadContentForOffline({
      base: 'https://example.com/nurseverse-v3/',
      fetchImpl: okFetch,
      onProgress: (done) => progress.push(done),
    });
    expect(result.downloaded).toBe(19);
    expect(result.failed).toEqual([]);
    expect(progress[progress.length - 1]).toBe(19);
  });

  it('only counts packs verified in Cache Storage as cached', async () => {
    const result = await downloadContentForOffline({
      base: 'https://example.com/nurseverse-v3/',
      fetchImpl: okFetch,
      cacheStorage: cacheWith(false),
    });
    expect(result.downloaded).toBe(19);
    expect(result.cached).toBe(0);
    const verified = await downloadContentForOffline({
      base: 'https://example.com/nurseverse-v3/',
      fetchImpl: okFetch,
      cacheStorage: cacheWith(true),
    });
    expect(verified.cached).toBe(19);
  });

  it('reports failed packs instead of claiming full offline', async () => {
    const result = await downloadContentForOffline({
      base: 'https://example.com/nurseverse-v3/',
      fetchImpl: (async (url: string) =>
        url.includes('chunk-3')
          ? new Response('nope', { status: 404 })
          : new Response(chunkBody(url), { status: 200 })) as typeof fetch,
    });
    expect(result.downloaded).toBe(18);
    expect(result.failed).toEqual([3]);
  });

  it('verifies only in the worker content cache, scoped by name', async () => {
    const opened: string[] = [];
    const result = await downloadContentForOffline({
      base: 'https://example.com/nurseverse-v3/',
      fetchImpl: okFetch,
      cacheStorage: cacheWith(true, undefined, opened),
    });
    expect(opened).toEqual([CONTENT_CACHE_NAME]);
    expect(result.cached).toBe(19);
    // The name must stay in sync with the service worker that owns it.
    const sw = readFileSync(join(__dirname, '../../public/sw.js'), 'utf8');
    expect(sw).toContain(`const CONTENT_CACHE = '${CONTENT_CACHE_NAME}'`);
  });

  it('rejects a 200 HTML fallback / wrong-level body and purges it from cache', async () => {
    const deleted: string[] = [];
    const result = await downloadContentForOffline({
      base: 'https://example.com/nurseverse-v3/',
      retryDelayMs: 0,
      fetchImpl: (async (url: string) => {
        if (url.includes('chunk-2')) return new Response('<html>shell</html>', { status: 200 });
        if (url.includes('chunk-5'))
          return new Response(JSON.stringify({ level: 9, lessons: [], quizzes: [] }), {
            status: 200,
          });
        return new Response(chunkBody(url), { status: 200 });
      }) as typeof fetch,
      cacheStorage: cacheWith(true, deleted),
    });
    expect(result.downloaded).toBe(17);
    expect(result.failed).toEqual([2, 5]);
    expect(result.cached).toBe(17);
    expect(deleted.some((u) => u.includes('chunk-2'))).toBe(true);
    expect(deleted.some((u) => u.includes('chunk-5'))).toBe(true);
  });

  it('retries a transient network/5xx failure once, never a 404', async () => {
    const calls = new Map<string, number>();
    const result = await downloadContentForOffline({
      base: 'https://example.com/nurseverse-v3/',
      retryDelayMs: 0,
      fetchImpl: (async (url: string) => {
        const n = (calls.get(url) ?? 0) + 1;
        calls.set(url, n);
        if (url.includes('chunk-1') && n === 1) throw new TypeError('network down');
        if (url.includes('chunk-4') && n === 1) return new Response('err', { status: 503 });
        if (url.includes('chunk-6')) return new Response('nope', { status: 404 });
        if (url.includes('chunk-7')) return new Response('err', { status: 500 });
        return new Response(chunkBody(url), { status: 200 });
      }) as typeof fetch,
    });
    expect(result.failed).toEqual([6, 7]);
    expect(result.downloaded).toBe(17);
    const countFor = (frag: string) => [...calls.entries()].find(([u]) => u.includes(frag))?.[1];
    expect(countFor('chunk-1')).toBe(2);
    expect(countFor('chunk-4')).toBe(2);
    expect(countFor('chunk-6')).toBe(1); // deterministic: no retry
    expect(countFor('chunk-7')).toBe(2); // retried once, then honest failure
  });

  it('a stalled pack times out, retries once, and does not hang the rest', async () => {
    const calls = new Map<string, number>();
    const result = await downloadContentForOffline({
      base: 'https://example.com/nurseverse-v3/',
      retryDelayMs: 0,
      timeoutMs: 20,
      fetchImpl: (async (url: string) => {
        calls.set(url, (calls.get(url) ?? 0) + 1);
        if (url.includes('chunk-3')) return new Promise<Response>(() => undefined);
        if (url.includes('chunk-4')) {
          // Headers arrive, body stalls.
          return { ok: true, status: 200, text: () => new Promise<string>(() => undefined) };
        }
        return new Response(chunkBody(url), { status: 200 });
      }) as unknown as typeof fetch,
    });
    expect(result.failed).toEqual([3, 4]);
    expect(result.downloaded).toBe(17);
    const countFor = (frag: string) => [...calls.entries()].find(([u]) => u.includes(frag))?.[1];
    expect(countFor('chunk-3')).toBe(2); // timeout is transient: one retry
    expect(countFor('chunk-4')).toBe(2);
  });

  it('a throwing progress listener does not abort the download', async () => {
    const result = await downloadContentForOffline({
      base: 'https://example.com/nurseverse-v3/',
      fetchImpl: okFetch,
      onProgress: () => {
        throw new Error('listener bug');
      },
    });
    expect(result.downloaded).toBe(19);
    expect(result.failed).toEqual([]);
  });

  it('totalBytes counts UTF-8 bytes, not UTF-16 code units', async () => {
    const arabic = 'تمريض'; // 5 chars, 10 UTF-8 bytes
    const result = await downloadContentForOffline({
      base: 'https://example.com/nurseverse-v3/',
      fetchImpl: (async (url: string) => {
        const level = Number(/chunk-(\d+)\.json/.exec(url)?.[1]);
        return new Response(JSON.stringify({ level, lessons: [arabic], quizzes: [] }), {
          status: 200,
        });
      }) as typeof fetch,
    });
    const one = JSON.stringify({ level: 0, lessons: [arabic], quizzes: [] });
    expect(result.totalBytes).toBeGreaterThan(one.length * 19);
  });
});
