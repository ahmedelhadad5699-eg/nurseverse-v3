/**
 * v92 page-loading guards: every raw network fetch in the learner
 * path carries a deadline. fetchWithRetry/fetchWithTimeout existed
 * but only the AI providers used them — content chunks (lesson
 * loading), the drug reference and the narration index still used
 * bare fetch(), so one stalled connection hung the screen forever.
 * These source guards pin the wiring so it cannot silently regress;
 * the deadline/retry behaviour itself is covered by
 * fetchWithRetry.test.ts.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const read = (rel: string) => readFileSync(join(__dirname, rel), 'utf8');

describe('learner-path fetches carry a deadline (v92)', () => {
  it('web content chunks use fetchWithRetry, never bare fetch', () => {
    const repo = read('../content/repository.web.ts');
    expect(repo).toContain('fetchWithRetry(url');
    expect(repo).not.toMatch(/await fetch\(/);
  });

  it('drug reference default fetcher uses fetchWithRetry', () => {
    const drug = read('../content/drugReference.ts');
    expect(drug).toContain('fetchWithRetry(url');
    expect(drug).not.toContain('(url) => fetch(url)');
  });

  it('narration index and .b64 track use fetchWithTimeout', () => {
    const player = read('../components/lesson/NarrationPlayer.tsx');
    expect(player).toContain("fetchWithTimeout(resolveAsset('audio/index.json')");
    expect(player).toContain('fetchWithTimeout(trackUrl(file)');
    expect(player).not.toMatch(/[^a-zA-Z]fetch\(/);
  });

  it('live-smoke accepts the shell-suffixed build stamp', () => {
    const smoke = read('../../scripts/live-smoke.mjs');
    expect(smoke).toContain("(?:-v\\d+)?)'");
  });

  it('student account requests use a deadline, never bare fetchImpl (v93)', () => {
    const remote = read('../student/remote.ts');
    expect(remote).toContain('fetchWithTimeout(url, init, { fetchImpl, timeoutMs })');
    expect(remote).not.toContain('await fetchImpl(');
    // sign-in, sign-up, recover, refresh, logout, delete all routed
    expect(remote.match(/await timedFetch\(fetchImpl,/g)?.length).toBeGreaterThanOrEqual(14);
  });

  it('certificates/reviews/instructor requests use a deadline, never bare fetchImpl (v94)', () => {
    for (const [rel, min] of [
      ['../certificates/remote.ts', 4],
      ['../reviews/remote.ts', 5],
      ['../instructor/remote.ts', 8],
    ] as const) {
      const remote = read(rel);
      expect(remote).toContain(
        'fetchWithTimeout(url, init, { fetchImpl, timeoutMs: REMOTE_TIMEOUT_MS })',
      );
      expect(remote).not.toContain('await fetchImpl(');
      expect(remote.match(/await timedFetch\(fetchImpl,/g)?.length).toBeGreaterThanOrEqual(min);
    }
  });
  it('supabase client requests carry a deadline via global fetch (v95)', () => {
    const client = read('../backend/supabase.ts');
    expect(client).toContain('global: { fetch: supabaseDeadlineFetch }');
    expect(client).toContain('fetchWithTimeout(input, init, { fetchImpl, timeoutMs })');
    expect(client).toContain("url.includes('/storage/v1/')");
  });
});
