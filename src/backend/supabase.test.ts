import type { SupabaseClient } from '@supabase/supabase-js';
import {
  SUPABASE_API_TIMEOUT_MS,
  SUPABASE_STORAGE_TIMEOUT_MS,
  getSupabase,
  resetSupabaseClient,
  setSupabaseLoaderForTests,
  supabaseDeadlineFetch,
} from './supabase';
import { FetchTimeoutError } from '../reliability/fetchWithRetry';

const mockConfigured = jest.fn(() => true);

jest.mock('./config', () => ({
  SUPABASE_URL: 'https://example.supabase.co',
  SUPABASE_ANON_KEY: 'anon-key',
  isBackendConfigured: () => mockConfigured(),
}));

const fakeClient = { auth: {} } as unknown as SupabaseClient;

beforeEach(() => {
  resetSupabaseClient();
  setSupabaseLoaderForTests(null);
  mockConfigured.mockReturnValue(true);
});

afterAll(() => {
  setSupabaseLoaderForTests(null);
});

test('loads the client once and caches it across callers', async () => {
  const loader = jest.fn(async () => fakeClient);
  setSupabaseLoaderForTests(loader);

  await expect(getSupabase()).resolves.toBe(fakeClient);
  await expect(getSupabase()).resolves.toBe(fakeClient);
  expect(loader).toHaveBeenCalledTimes(1);
});

test('resolves null without loading anything while unconfigured', async () => {
  const loader = jest.fn(async () => fakeClient);
  setSupabaseLoaderForTests(loader);
  mockConfigured.mockReturnValue(false);

  await expect(getSupabase()).resolves.toBeNull();
  expect(loader).not.toHaveBeenCalled();
});

test('a failed load resolves null after retries and the next call retries', async () => {
  jest.useFakeTimers();
  try {
    const loader = jest.fn(async (): Promise<SupabaseClient> => {
      throw new Error('chunk failed');
    });
    setSupabaseLoaderForTests(loader);

    const first = getSupabase();
    await jest.advanceTimersByTimeAsync(2000);
    await expect(first).resolves.toBeNull();
    expect(loader).toHaveBeenCalledTimes(3);

    loader.mockReset().mockResolvedValue(fakeClient);
    await expect(getSupabase()).resolves.toBe(fakeClient);
  } finally {
    jest.useRealTimers();
  }
});

describe('supabaseDeadlineFetch (v95)', () => {
  const neverResolves = (() => new Promise<Response>(() => {})) as unknown as typeof fetch;

  test('an API request that stalls rejects at the API deadline instead of hanging', async () => {
    jest.useFakeTimers();
    try {
      const pendingFetch = supabaseDeadlineFetch(
        'https://example.supabase.co/rest/v1/posts?select=id',
        undefined,
        neverResolves,
      );
      const assertion = expect(pendingFetch).rejects.toBeInstanceOf(FetchTimeoutError);
      await jest.advanceTimersByTimeAsync(SUPABASE_API_TIMEOUT_MS);
      await assertion;
    } finally {
      jest.useRealTimers();
    }
  });

  test('a storage transfer is not killed at the API deadline, only at the storage deadline', async () => {
    jest.useFakeTimers();
    try {
      let settled = false;
      const pendingFetch = supabaseDeadlineFetch(
        'https://example.supabase.co/storage/v1/object/community-media/u/x.jpg',
        { method: 'POST' },
        neverResolves,
      );
      void pendingFetch.catch(() => {
        settled = true;
      });
      await jest.advanceTimersByTimeAsync(SUPABASE_API_TIMEOUT_MS + 1);
      expect(settled).toBe(false);
      const assertion = expect(pendingFetch).rejects.toBeInstanceOf(FetchTimeoutError);
      await jest.advanceTimersByTimeAsync(SUPABASE_STORAGE_TIMEOUT_MS);
      await assertion;
      expect(settled).toBe(true);
    } finally {
      jest.useRealTimers();
    }
  });

  test('a fast response passes through untouched, single attempt', async () => {
    const ok = { ok: true, status: 200 } as unknown as Response;
    const fetchImpl = jest.fn(async () => ok) as unknown as typeof fetch;
    await expect(
      supabaseDeadlineFetch(
        'https://example.supabase.co/auth/v1/token',
        { method: 'POST' },
        fetchImpl,
      ),
    ).resolves.toBe(ok);
    expect(fetchImpl).toHaveBeenCalledTimes(1);
  });
});
