/** Phase 8 offline lesson download: all 19 packs, honest failures. */
import { CONTENT_LEVELS, contentChunkUrl, downloadContentForOffline } from './contentCache';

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
      fetchImpl: (async () =>
        new Response(JSON.stringify({ lessons: [], quizzes: [] }), { status: 200 })) as typeof fetch,
      onProgress: (done) => progress.push(done),
    });
    expect(result.downloaded).toBe(19);
    expect(result.failed).toEqual([]);
    expect(progress[progress.length - 1]).toBe(19);
  });

  it('only counts packs verified in Cache Storage as cached', async () => {
    const result = await downloadContentForOffline({
      base: 'https://example.com/nurseverse-v3/',
      fetchImpl: (async () => new Response('{}', { status: 200 })) as typeof fetch,
      cacheStorage: { match: async () => undefined },
    });
    expect(result.downloaded).toBe(19);
    expect(result.cached).toBe(0);
    const verified = await downloadContentForOffline({
      base: 'https://example.com/nurseverse-v3/',
      fetchImpl: (async () => new Response('{}', { status: 200 })) as typeof fetch,
      cacheStorage: { match: async () => new Response('{}') },
    });
    expect(verified.cached).toBe(19);
  });

  it('reports failed packs instead of claiming full offline', async () => {
    const result = await downloadContentForOffline({
      base: 'https://example.com/nurseverse-v3/',
      fetchImpl: (async (url: string) =>
        url.includes('chunk-3')
          ? new Response('nope', { status: 404 })
          : new Response('{}', { status: 200 })) as typeof fetch,
    });
    expect(result.downloaded).toBe(18);
    expect(result.failed).toEqual([3]);
  });
});
