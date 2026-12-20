/**
 * Reliability: network deadline + transient-only retry. Deterministic
 * failures must not be retried; a stalled connection must not hang.
 */
import {
  FetchTimeoutError,
  fetchWithRetry,
  fetchWithTimeout,
  isTransientStatus,
} from './fetchWithRetry';

function fakeResponse(status: number, headers: Record<string, string> = {}): Response {
  return {
    ok: status >= 200 && status < 300,
    status,
    headers: { get: (name: string) => headers[name.toLowerCase()] ?? null },
    body: { cancel: async () => undefined },
  } as unknown as Response;
}

const noSleep = async () => undefined;

describe('isTransientStatus', () => {
  it('429 and 5xx only', () => {
    expect([429, 500, 502, 503].every(isTransientStatus)).toBe(true);
    expect([200, 400, 401, 403, 404, 422].some(isTransientStatus)).toBe(false);
  });
});

describe('fetchWithRetry', () => {
  it('retries 503 then succeeds', async () => {
    const statuses = [503, 503, 200];
    let calls = 0;
    const res = await fetchWithRetry('https://example.invalid/x', undefined, {
      fetchImpl: (async () => fakeResponse(statuses[calls++])) as typeof fetch,
      sleep: noSleep,
      random: () => 0,
    });
    expect(res.status).toBe(200);
    expect(calls).toBe(3);
  });

  it('does not retry deterministic 404', async () => {
    let calls = 0;
    const res = await fetchWithRetry('https://example.invalid/x', undefined, {
      fetchImpl: (async () => {
        calls += 1;
        return fakeResponse(404);
      }) as typeof fetch,
      sleep: noSleep,
    });
    expect(res.status).toBe(404);
    expect(calls).toBe(1);
  });

  it('returns the last transient response when retries run out', async () => {
    let calls = 0;
    const res = await fetchWithRetry('https://example.invalid/x', undefined, {
      retries: 1,
      fetchImpl: (async () => {
        calls += 1;
        return fakeResponse(500);
      }) as typeof fetch,
      sleep: noSleep,
    });
    expect(res.status).toBe(500);
    expect(calls).toBe(2);
  });

  it('retries network throws, then throws the last error', async () => {
    let calls = 0;
    await expect(
      fetchWithRetry('https://example.invalid/x', undefined, {
        retries: 2,
        fetchImpl: (async () => {
          calls += 1;
          throw new Error('offline');
        }) as typeof fetch,
        sleep: noSleep,
      }),
    ).rejects.toThrow('offline');
    expect(calls).toBe(3);
  });

  it('honours Retry-After, capped by maxDelayMs', async () => {
    const delays: number[] = [];
    const statuses = [429, 200];
    let calls = 0;
    await fetchWithRetry('https://example.invalid/x', undefined, {
      maxDelayMs: 5000,
      fetchImpl: (async () =>
        fakeResponse(statuses[calls++], { 'retry-after': '60' })) as typeof fetch,
      sleep: async (ms) => {
        delays.push(ms);
      },
    });
    expect(delays).toEqual([5000]);
  });

  it('backoff grows exponentially (jitter floor via random=0)', async () => {
    const delays: number[] = [];
    await expect(
      fetchWithRetry('https://example.invalid/x', undefined, {
        retries: 2,
        baseDelayMs: 400,
        fetchImpl: (async () => {
          throw new Error('offline');
        }) as typeof fetch,
        sleep: async (ms) => {
          delays.push(ms);
        },
        random: () => 0,
      }),
    ).rejects.toThrow('offline');
    expect(delays).toEqual([200, 400]);
  });
});

describe('fetchWithTimeout', () => {
  it('a fetch that ignores the abort signal still times out', async () => {
    await expect(
      fetchWithTimeout('https://example.invalid/slow', undefined, {
        timeoutMs: 20,
        fetchImpl: (() => new Promise(() => undefined)) as typeof fetch,
      }),
    ).rejects.toBeInstanceOf(FetchTimeoutError);
  });

  it('passes init through and resolves a fast response', async () => {
    let seenMethod: string | undefined;
    const res = await fetchWithTimeout(
      'https://example.invalid/x',
      { method: 'POST', body: '{}' },
      {
        fetchImpl: (async (_url: string, init?: RequestInit) => {
          seenMethod = init?.method;
          return fakeResponse(200);
        }) as typeof fetch,
      },
    );
    expect(res.status).toBe(200);
    expect(seenMethod).toBe('POST');
  });
});
