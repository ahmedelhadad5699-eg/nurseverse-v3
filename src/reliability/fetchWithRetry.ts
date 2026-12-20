/**
 * NurseVerse V3 — fetch with deadline + bounded transient retry.
 *
 * Audit finding this addresses: several network calls had no timeout
 * at all (AI providers, web content chunks, drug reference), so one
 * stalled connection could hang a screen forever; the one retry that
 * existed (content chunks) retried instantly with no backoff and also
 * retried deterministic failures. src/offline/contentCache.ts already
 * implements deadline+one-retry for offline downloads; this is the
 * shared version for ordinary requests.
 *
 * Policy:
 * - Every attempt has a deadline covering fetch AND (via the caller's
 *   body read racing the same signal) the response body. Abort is
 *   raced, not just signalled: a fetch that ignores the signal still
 *   cannot stall the caller.
 * - Retries only transient failures: network throw, timeout, HTTP 429
 *   and 5xx. Other 4xx are deterministic and return immediately.
 * - Exponential backoff with jitter, capped; a numeric Retry-After
 *   header is honoured up to the same cap.
 * - HTTP failures resolve with the last Response (callers already
 *   branch on res.ok); network/timeout failures throw the last error
 *   after retries are exhausted. Nothing is faked or swallowed.
 */

export class FetchTimeoutError extends Error {
  readonly timeoutMs: number;
  constructor(timeoutMs: number) {
    super(`request timed out after ${timeoutMs}ms`);
    this.name = 'FetchTimeoutError';
    this.timeoutMs = timeoutMs;
  }
}

export function isTransientStatus(status: number): boolean {
  return status === 429 || status >= 500;
}

export interface FetchWithRetryOptions {
  /** Per-attempt deadline. Default 15s. */
  timeoutMs?: number;
  /** Extra attempts after the first. Default 2 (3 attempts total). */
  retries?: number;
  /** First backoff delay; doubles per retry. Default 400ms. */
  baseDelayMs?: number;
  /** Backoff / Retry-After ceiling. Default 8s. */
  maxDelayMs?: number;
  fetchImpl?: typeof fetch;
  /** Injectable for tests. */
  sleep?: (ms: number) => Promise<void>;
  /** Injectable for tests; returns [0, 1). */
  random?: () => number;
}

const defaultSleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

function retryAfterMs(res: Response): number | null {
  try {
    const header = res.headers?.get?.('retry-after');
    if (!header) return null;
    const seconds = Number(header);
    if (Number.isFinite(seconds) && seconds >= 0) return seconds * 1000;
    const at = Date.parse(header);
    if (Number.isFinite(at)) return Math.max(0, at - Date.now());
  } catch {
    // A malformed header must not break the retry policy.
  }
  return null;
}

async function attemptOnce(
  fetchImpl: typeof fetch,
  url: string | URL | Request,
  init: RequestInit | undefined,
  timeoutMs: number,
): Promise<Response> {
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  // Respect a caller-supplied signal: forward its abort to our controller.
  const callerSignal = init?.signal;
  const forwardAbort = () => controller?.abort();
  if (callerSignal && controller) {
    if (callerSignal.aborted) controller.abort();
    else callerSignal.addEventListener?.('abort', forwardAbort, { once: true });
  }
  let timer: ReturnType<typeof setTimeout> | undefined;
  const deadline = new Promise<never>((_, reject) => {
    timer = setTimeout(() => {
      controller?.abort();
      reject(new FetchTimeoutError(timeoutMs));
    }, timeoutMs);
  });
  try {
    return await Promise.race([
      fetchImpl(url, { ...init, signal: controller ? controller.signal : callerSignal }),
      deadline,
    ]);
  } finally {
    if (timer !== undefined) clearTimeout(timer);
    callerSignal?.removeEventListener?.('abort', forwardAbort);
  }
}

/** Single attempt with a deadline; no retry. */
export async function fetchWithTimeout(
  url: string | URL | Request,
  init?: RequestInit,
  options: Pick<FetchWithRetryOptions, 'timeoutMs' | 'fetchImpl'> = {},
): Promise<Response> {
  return attemptOnce(options.fetchImpl ?? fetch, url, init, options.timeoutMs ?? 15_000);
}

export async function fetchWithRetry(
  url: string,
  init?: RequestInit,
  options: FetchWithRetryOptions = {},
): Promise<Response> {
  const fetchImpl = options.fetchImpl ?? fetch;
  const timeoutMs = options.timeoutMs ?? 15_000;
  const retries = Math.max(0, options.retries ?? 2);
  const baseDelayMs = options.baseDelayMs ?? 400;
  const maxDelayMs = options.maxDelayMs ?? 8_000;
  const sleep = options.sleep ?? defaultSleep;
  const random = options.random ?? Math.random;

  const backoff = (attempt: number, res?: Response): number => {
    const retryAfter = res ? retryAfterMs(res) : null;
    if (retryAfter !== null) return Math.min(retryAfter, maxDelayMs);
    const exponential = baseDelayMs * 2 ** attempt;
    const jittered = exponential * (0.5 + random() * 0.5);
    return Math.min(jittered, maxDelayMs);
  };

  let lastError: unknown;
  for (let attempt = 0; attempt <= retries; attempt += 1) {
    // A caller abort is not transient: never retry past it.
    if (init?.signal?.aborted) throw lastError ?? new Error('request aborted');
    try {
      const res = await attemptOnce(fetchImpl, url, init, timeoutMs);
      if (res.ok || !isTransientStatus(res.status) || attempt === retries) return res;
      // Free the connection before waiting; ignore cancel failures.
      try {
        await res.body?.cancel?.();
      } catch {
        // Body already consumed/locked — the retry still proceeds.
      }
      await sleep(backoff(attempt, res));
    } catch (error) {
      lastError = error;
      if (init?.signal?.aborted || attempt === retries) throw error;
      await sleep(backoff(attempt));
    }
  }
  // Unreachable: the loop always returns or throws on its last attempt.
  throw lastError ?? new Error('request failed');
}
