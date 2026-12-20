import 'react-native-url-polyfill/auto';
import type { SupabaseClient } from '@supabase/supabase-js';
import { SUPABASE_ANON_KEY, SUPABASE_URL, isBackendConfigured } from './config';
import { authSessionStorage } from '../security/sessionStorage';
import { fetchWithTimeout } from '../reliability/fetchWithRetry';

// Bundle split: supabase-js (auth + postgrest + realtime + storage +
// functions, ~238 KB minified / ~60 KB gzip measured standalone) used to
// ride in the entry bundle because this module statically imported
// createClient, yet nothing at first paint needs the client
// synchronously: every caller (social sign-in, OAuth return, session
// bridge, progress/community/competition sync) is already an async
// network path. This module is the SINGLE dynamic-import site for
// '@supabase/supabase-js', so Metro emits it as one async chunk fetched
// on first backend use instead of hoisting it into the entry (the
// lessonSummaries pattern). The type-only import above is erased, and
// the URL polyfill stays static so native URL behaviour at startup is
// unchanged.

/**
 * Deadline for every Supabase-client request (v95): community,
 * competitions, progress sync and social sign-in all ride this one
 * client, and it used the platform fetch with no timeout, so one
 * stalled connection hung those screens forever (the raw-fetch paths
 * got deadlines in v92-v94; this was the remaining hole). Single
 * attempt, no retry, so writes never double-apply; a timeout throws
 * into the callers' existing honest error paths. Storage transfers
 * (community media upload) get a longer deadline so a slow-but-alive
 * upload is not killed at the API deadline. Realtime uses a
 * websocket, not fetch, and is unaffected.
 */
export const SUPABASE_API_TIMEOUT_MS = 20_000;
export const SUPABASE_STORAGE_TIMEOUT_MS = 120_000;

export function supabaseDeadlineFetch(
  input: string | URL | Request,
  init?: RequestInit,
  fetchImpl: typeof fetch = fetch,
): Promise<Response> {
  const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
  const timeoutMs = url.includes('/storage/v1/')
    ? SUPABASE_STORAGE_TIMEOUT_MS
    : SUPABASE_API_TIMEOUT_MS;
  return fetchWithTimeout(input, init, { fetchImpl, timeoutMs });
}

let pending: Promise<SupabaseClient | null> | null = null;
let loaderOverride: (() => Promise<SupabaseClient>) | null = null;

async function loadClient(): Promise<SupabaseClient> {
  // Transient chunk failures on slow connections retry with backoff
  // before degrading, mirroring the lazy-screen loader; a persistent
  // failure resolves null below (every caller already treats null as
  // "backend unavailable" and stays on-device) and the next call
  // retries from scratch instead of caching the failure.
  let lastError: unknown = null;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      if (loaderOverride) return await loaderOverride();
      const { createClient } = await import('@supabase/supabase-js');
      return createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
        global: { fetch: supabaseDeadlineFetch },
        auth: {
          // Web: persistent localStorage (owner decision 2026-12-12:
          // login survives tab/app close). Native: AsyncStorage.
          // See src/security/sessionStorage.ts for the honest limits.
          storage: authSessionStorage as never,
          autoRefreshToken: true,
          persistSession: true,
          detectSessionInUrl: false,
          flowType: 'pkce',
        },
      });
    } catch (error) {
      lastError = error;
      if (attempt < 2) {
        await new Promise((resolve) => setTimeout(resolve, 400 * 3 ** attempt));
      }
    }
  }
  throw lastError;
}

/**
 * The one Supabase client, or null while the project is not configured
 * (or, transiently, while its async chunk cannot be fetched — a later
 * call retries). Never rejects.
 *
 * Session handling is on-device (persistent on web) and the client never reads a
 * session out of a URL by itself: the OAuth return trip is handled explicitly
 * in socialAuth.ts so the app decides what happens.
 */
export function getSupabase(): Promise<SupabaseClient | null> {
  if (!isBackendConfigured()) return Promise.resolve(null);
  if (!pending) {
    pending = loadClient().catch(() => {
      pending = null;
      return null;
    });
  }
  return pending;
}

/** Test seam: drop the cached client. */
export function resetSupabaseClient(): void {
  pending = null;
}

/**
 * Test seam: replace the chunk loader (jest cannot run dynamic
 * import() without --experimental-vm-modules, so suites that need a
 * client inject one here instead of mocking the package).
 */
export function setSupabaseLoaderForTests(loader: (() => Promise<SupabaseClient>) | null): void {
  loaderOverride = loader;
  pending = null;
}
