/**
 * Free error monitoring: local scrubbed log + opt-in endpoint hook.
 * Privacy is the feature — these tests pin that PII/credentials never
 * persist or leave the device, and nothing sends while opted out.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  __resetErrorLogForTests,
  APP_RELEASE,
  buildErrorLogExport,
  drainEarlyErrorBuffer,
  EARLY_ERROR_BUFFER_KEY,
  clearErrorLog,
  ERROR_LOG_MAX_ENTRIES,
  ERROR_LOG_STORAGE_KEY,
  installGlobalErrorHandlers,
  loadErrorLog,
  parseErrorLog,
  parseErrorReportingPrefs,
  recordError,
  resolveReleaseStamp,
  sanitizeReleaseStamp,
  saveErrorReportingPrefs,
  scrubText,
  sendEntryToEndpoint,
  toErrorLogEntry,
  validateErrorEndpoint,
  type ErrorLogStorage,
} from './errorLog';

function fakeStorage(): ErrorLogStorage & { map: Map<string, string> } {
  const map = new Map<string, string>();
  return {
    map,
    getItem: async (key) => map.get(key) ?? null,
    setItem: async (key, value) => {
      map.set(key, value);
    },
    removeItem: async (key) => {
      map.delete(key);
    },
  };
}

beforeEach(() => __resetErrorLogForTests());

describe('scrubText', () => {
  it('redacts emails, tokens, JWTs, URL queries, uuids and phones', () => {
    const dirty =
      'fail for nurse@example.com token=abc123 Bearer xyz.123 ' +
      'eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxIn0.signaturepart ' +
      'at https://app.example.com/cb?access_token=secret#frag ' +
      'user 550e8400-e29b-41d4-a716-446655440000 call +20 100 123 4567';
    const clean = scrubText(dirty);
    for (const leaked of [
      'nurse@example.com',
      'abc123',
      'xyz.123',
      'eyJhbGciOiJIUzI1NiJ9',
      'access_token=secret',
      '550e8400',
      '100 123 4567',
    ]) {
      expect(clean).not.toContain(leaked);
    }
    expect(clean).toContain('https://app.example.com/cb?[redacted]');
  });

  it('keeps ordinary diagnostic text readable', () => {
    expect(scrubText('Cannot read property quiz of undefined')).toBe(
      'Cannot read property quiz of undefined',
    );
  });
});

describe('recordError (local log)', () => {
  it('stores a scrubbed, truncated entry and caps the ring buffer', async () => {
    const storage = fakeStorage();
    await recordError(new Error(`boom ${'x'.repeat(500)} a@b.com`), { storage });
    const entries = await loadErrorLog(storage);
    expect(entries).toHaveLength(1);
    expect(entries[0].message.length).toBeLessThanOrEqual(301);
    expect(entries[0].message).not.toContain('a@b.com');
    expect(entries[0].count).toBe(1);

    for (let i = 0; i < ERROR_LOG_MAX_ENTRIES + 5; i += 1) {
      await recordError(new Error(`crash ${i}`), { storage });
    }
    const capped = await loadErrorLog(storage);
    expect(capped).toHaveLength(ERROR_LOG_MAX_ENTRIES);
    expect(capped[capped.length - 1].message).toBe(`crash ${ERROR_LOG_MAX_ENTRIES + 4}`);
  });

  it('collapses consecutive repeats into a count', async () => {
    const storage = fakeStorage();
    await recordError(new TypeError('same'), { storage, source: 'error-boundary' });
    await recordError(new TypeError('same'), { storage, source: 'error-boundary' });
    await recordError(new TypeError('same'), { storage, source: 'error-boundary' });
    const entries = await loadErrorLog(storage);
    expect(entries).toHaveLength(1);
    expect(entries[0].count).toBe(3);
  });

  it('never throws on hostile thrown values or broken storage', async () => {
    const hostile = {
      toString() {
        throw new Error('nope');
      },
    };
    const broken: ErrorLogStorage = {
      getItem: async () => {
        throw new Error('io');
      },
      setItem: async () => {
        throw new Error('io');
      },
    };
    await expect(recordError(hostile, { storage: broken })).resolves.toMatchObject({
      message: 'Unknown error',
    });
    await expect(recordError('plain string crash', { storage: broken })).resolves.toMatchObject({
      message: 'plain string crash',
    });
  });

  it('clear empties storage and memory', async () => {
    const storage = fakeStorage();
    await recordError(new Error('x'), { storage });
    await clearErrorLog(storage);
    expect(storage.map.has(ERROR_LOG_STORAGE_KEY)).toBe(false);
    expect(await loadErrorLog(storage)).toEqual([]);
  });

  it('re-scrubs entries parsed from storage (older build cannot leak)', () => {
    const raw = JSON.stringify([
      {
        at: '2026-12-11T00:00:00.000Z',
        source: 'manual',
        name: 'Error',
        message: 'mail me at nurse@example.com',
        count: 1,
        platform: 'web',
      },
      { bogus: true },
    ]);
    const entries = parseErrorLog(raw);
    expect(entries).toHaveLength(1);
    expect(entries[0].message).not.toContain('nurse@example.com');
    expect(parseErrorLog('not json')).toEqual([]);
    expect(parseErrorLog(null)).toEqual([]);
  });
});

describe('endpoint hook (opt-in, off by default)', () => {
  it('validates endpoints: https only, no credentials/query/fragment', () => {
    expect(validateErrorEndpoint('https://collector.example.com/errors').ok).toBe(true);
    expect(validateErrorEndpoint('http://collector.example.com/errors').ok).toBe(false);
    expect(validateErrorEndpoint('http://localhost:8787/errors').ok).toBe(true);
    expect(validateErrorEndpoint('https://user:pass@collector.example.com/').ok).toBe(false);
    expect(validateErrorEndpoint('https://collector.example.com/?key=abc').ok).toBe(false);
    expect(validateErrorEndpoint('not a url').ok).toBe(false);
    expect(validateErrorEndpoint('').ok).toBe(false);
  });

  it('defaults off; corrupt prefs cannot switch sending on', () => {
    expect(parseErrorReportingPrefs(null)).toEqual({ externalEnabled: false, endpoint: '' });
    expect(
      parseErrorReportingPrefs(JSON.stringify({ externalEnabled: true, endpoint: '' })),
    ).toEqual({ externalEnabled: false, endpoint: '' });
    expect(parseErrorReportingPrefs('{corrupt')).toEqual({
      externalEnabled: false,
      endpoint: '',
    });
  });

  it('sends nothing while opted out, sends scrubbed entry when opted in', async () => {
    const storage = fakeStorage();
    const fetchImpl = jest.fn(async () => ({}));
    await recordError(new Error('quiet crash nurse@example.com'), { storage, fetchImpl });
    expect(fetchImpl).not.toHaveBeenCalled();

    await saveErrorReportingPrefs(
      { externalEnabled: true, endpoint: 'https://collector.example.com/errors' },
      storage,
    );
    await recordError(new Error('loud crash nurse@example.com'), { storage, fetchImpl });
    expect(fetchImpl).toHaveBeenCalledTimes(1);
    const [url, init] = fetchImpl.mock.calls[0] as unknown as [
      string,
      { method: string; body: string },
    ];
    expect(url).toBe('https://collector.example.com/errors');
    expect(init.method).toBe('POST');
    expect(init.body).not.toContain('nurse@example.com');
    expect(JSON.parse(init.body).entry.message).toContain('[redacted]');

    // A repeat of the same crash does not re-send.
    await recordError(new Error('loud crash nurse@example.com'), { storage, fetchImpl });
    expect(fetchImpl).toHaveBeenCalledTimes(1);
  });

  it('sendEntryToEndpoint refuses opted-out prefs and swallows fetch failure', async () => {
    const entry = toErrorLogEntry(new Error('x'), 'manual');
    await expect(
      sendEntryToEndpoint(entry, { externalEnabled: false, endpoint: 'https://c.example.com/' }),
    ).resolves.toBe(false);
    await expect(
      sendEntryToEndpoint(
        entry,
        { externalEnabled: true, endpoint: 'https://c.example.com/' },
        async () => {
          throw new Error('offline');
        },
      ),
    ).resolves.toBe(false);
  });
});

describe('installGlobalErrorHandlers', () => {
  it('wires window error + rejection, idempotently, with uninstall', () => {
    const handlers = new Map<string, (event: never) => void>();
    const target = {
      addEventListener: (type: string, handler: (event: never) => void) => {
        handlers.set(type, handler);
      },
      removeEventListener: (type: string) => {
        handlers.delete(type);
      },
    };
    const record = jest.fn();
    const uninstall = installGlobalErrorHandlers(target, record);
    // Second install is a no-op (no double recording).
    installGlobalErrorHandlers(target, record);
    handlers.get('error')?.({ error: new Error('win') } as never);
    handlers.get('unhandledrejection')?.({ reason: new Error('rej') } as never);
    expect(record).toHaveBeenCalledWith(expect.any(Error), 'window-error');
    expect(record).toHaveBeenCalledWith(expect.any(Error), 'unhandled-rejection');
    uninstall();
    expect(handlers.size).toBe(0);
  });

  it('chains the native ErrorUtils handler instead of replacing it', () => {
    const previous = jest.fn();
    let current: ((error: unknown, isFatal?: boolean) => void) | undefined = previous;
    const target = {
      ErrorUtils: {
        getGlobalHandler: () => current,
        setGlobalHandler: (handler: (error: unknown, isFatal?: boolean) => void) => {
          current = handler;
        },
      },
    };
    const record = jest.fn();
    installGlobalErrorHandlers(target, record);
    const boom = new Error('native boom');
    current?.(boom, true);
    expect(record).toHaveBeenCalledWith(boom, 'native-global');
    expect(previous).toHaveBeenCalledWith(boom, true);
  });
});

describe('export', () => {
  it('builds an honest export document', async () => {
    const storage = fakeStorage();
    await recordError(new Error('export me'), { storage });
    const doc = buildErrorLogExport(await loadErrorLog(storage));
    expect(doc.kind).toBe('local-error-log');
    expect(doc.note).toContain('Nothing was sent anywhere');
    expect(doc.entries[0].message).toBe('export me');
  });
});

describe('hardening (security/observability pass)', () => {
  it('scrubs credential shapes the generic sweep misses', () => {
    const dirty =
      'sb_secret_abcdefgh12345678 sk-abcdefgh12345678 ghp_abcdefgh12345678 ' +
      'AKIAIOSFODNN7EXAMPLE AIzaSyA1234567890abcdefghijklmnopqrstu ' +
      'https://user:hunter2pass@collector.example.com/hook?x=1';
    const clean = scrubText(dirty);
    for (const leak of [
      'sb_secret_',
      'sk-abcdefgh',
      'ghp_abcdefgh',
      'AKIAIOSFODNN7EXAMPLE',
      'AIzaSy',
      'hunter2pass',
      'user:',
    ]) {
      expect(clean).not.toContain(leak);
    }
    expect(clean).toContain('collector.example.com/hook');
  });

  it('keeps both JS and component stacks', () => {
    const err = new Error('boom');
    const entry = toErrorLogEntry(err, 'error-boundary', new Date(), '\n    at QuizScreen');
    expect(entry.stack).toContain('Component stack:');
    expect(entry.stack).toContain('QuizScreen');
  });

  it('rejects metadata/link-local endpoints, allows LAN https', () => {
    expect(validateErrorEndpoint('https://169.254.169.254/latest').ok).toBe(false);
    expect(validateErrorEndpoint('https://metadata.google.internal/x').ok).toBe(false);
    expect(validateErrorEndpoint('https://0.0.0.0/x').ok).toBe(false);
    expect(validateErrorEndpoint('https://192.168.1.10:8443/errors').ok).toBe(true);
  });

  it('parse drops unparseable timestamps and caps repeat count', () => {
    const raw = JSON.stringify([
      { at: 'not-a-date', name: 'Error', message: 'x', source: 'manual', count: 1 },
      {
        at: '2026-12-11T00:00:00.000Z',
        lastAt: 'junk',
        name: 'Error',
        message: 'y',
        source: 'manual',
        count: 1e12,
      },
    ]);
    const parsed = parseErrorLog(raw);
    expect(parsed).toHaveLength(1);
    expect(parsed[0].lastAt).toBe(parsed[0].at);
    expect(parsed[0].count).toBe(100000);
  });

  it('a hanging endpoint times out instead of stalling recording', async () => {
    jest.useFakeTimers();
    try {
      const entry = toErrorLogEntry(new Error('hang'), 'manual');
      const hanging = () => new Promise<never>(() => undefined);
      const send = sendEntryToEndpoint(
        entry,
        { externalEnabled: true, endpoint: 'https://collector.example.com/errors' },
        hanging,
      );
      jest.advanceTimersByTime(5000);
      await expect(send).resolves.toBe(false);
    } finally {
      jest.useRealTimers();
    }
  });
});

describe('release/build stamp', () => {
  it('APP_RELEASE stays in sync with app.json and package.json', () => {
    const root = join(__dirname, '../..');
    const appJson = JSON.parse(readFileSync(join(root, 'app.json'), 'utf8'));
    const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
    expect(APP_RELEASE).toBe(appJson.expo.version);
    expect(APP_RELEASE).toBe(pkg.version);
  });

  it('stamps entries with the release, plus the web build hash when present', () => {
    expect(toErrorLogEntry(new Error('x'), 'manual').release).toBe(APP_RELEASE);
    (globalThis as Record<string, unknown>).__nvBuild = '39bf8138da8204da654923c7998d929d';
    expect(resolveReleaseStamp()).toBe(`${APP_RELEASE}+web.39bf8138da8204da654923c7998d929d`);
    expect(toErrorLogEntry(new Error('x'), 'manual').release).toBe(
      `${APP_RELEASE}+web.39bf8138da8204da654923c7998d929d`,
    );
  });

  it('a planted/corrupt build stamp never reaches the log verbatim', () => {
    (globalThis as Record<string, unknown>).__nvBuild = 'nurse@example.com token=abc';
    expect(resolveReleaseStamp()).toBe(APP_RELEASE);
    expect(sanitizeReleaseStamp('a b')).toBeNull();
    expect(sanitizeReleaseStamp('')).toBeNull();
    expect(sanitizeReleaseStamp(42)).toBeNull();
  });

  it('legacy entries parse as unknown; valid stamps survive, planted ones do not', () => {
    const base = {
      at: '2026-12-11T00:00:00.000Z',
      source: 'manual',
      name: 'Error',
      message: 'x',
      count: 1,
      platform: 'web',
    };
    const parsed = parseErrorLog(
      JSON.stringify([
        base,
        { ...base, release: '1.0.0+web.abc123' },
        { ...base, release: 'evil nurse@example.com' },
      ]),
    );
    expect(parsed.map((e) => e.release)).toEqual(['unknown', '1.0.0+web.abc123', 'unknown']);
  });

  it('the same crash on a new build does not collapse into the old entry', async () => {
    const storage = fakeStorage();
    await recordError(new Error('same crash'), { storage });
    (globalThis as Record<string, unknown>).__nvBuild = 'deadbeefcafe';
    await recordError(new Error('same crash'), { storage });
    const entries = await loadErrorLog(storage);
    expect(entries).toHaveLength(2);
    expect(entries[0].release).toBe(APP_RELEASE);
    expect(entries[1].release).toBe(`${APP_RELEASE}+web.deadbeefcafe`);
    expect(entries[1].count).toBe(1);
  });

  it('export carries the current release and per-entry stamps', async () => {
    const storage = fakeStorage();
    await recordError(new Error('export me'), { storage });
    const doc = buildErrorLogExport(await loadErrorLog(storage));
    expect(doc.release).toBe(APP_RELEASE);
    expect(doc.entries[0].release).toBe(APP_RELEASE);
    expect(doc.note).toContain('release/build');
  });
});

describe('early inline error buffer', () => {
  it('drains boot errors scrubbed, time-preserved, exactly once', async () => {
    const bootAt = Date.now() - 5000;
    const target: Record<string, unknown> = {
      [EARLY_ERROR_BUFFER_KEY]: [
        {
          at: bootAt,
          source: 'window-error',
          name: 'TypeError',
          message: 'boot died nurse@example.com',
          stack: 'at x',
        },
        { at: bootAt + 10, source: 'unhandled-rejection', message: 'rej token=abc123' },
      ],
    };
    expect(drainEarlyErrorBuffer(target as never)).toBe(2);
    expect(target[EARLY_ERROR_BUFFER_KEY]).toBeNull();
    expect(drainEarlyErrorBuffer(target as never)).toBe(0);
    // recordError writes are serialized async; let the chain settle.
    await new Promise((resolve) => setTimeout(resolve, 20));
    const entries = await loadErrorLog(fakeStorage());
    // loadErrorLog with fresh storage re-reads storage, not memory;
    // read the default-storage log the drain wrote to instead.
    const stored = await loadErrorLog();
    expect(entries).toEqual([]);
    expect(stored).toHaveLength(2);
    expect(stored[0].at).toBe(new Date(bootAt).toISOString());
    expect(stored[0].source).toBe('window-error');
    expect(stored[0].message).not.toContain('nurse@example.com');
    expect(stored[1].source).toBe('unhandled-rejection');
    expect(stored[1].message).not.toContain('abc123');
  });

  it('caps the drain, survives malformed records, clamps absurd times', () => {
    const record = jest.fn();
    const now = new Date('2026-12-11T12:00:00.000Z');
    const target: Record<string, unknown> = {
      [EARLY_ERROR_BUFFER_KEY]: [
        null,
        { at: Number.NaN, message: 'nan time' },
        { at: now.getTime() + 10 ** 12, message: 'future' },
        ...Array.from({ length: 20 }, (_, i) => ({ at: now.getTime(), message: `boot ${i}` })),
      ],
    };
    expect(drainEarlyErrorBuffer(target as never, record, now)).toBe(10);
    expect(record).toHaveBeenCalledTimes(10);
    expect(record.mock.calls[0][2]).toEqual(now);
    expect(record.mock.calls[2][2]).toEqual(now);
  });

  it('install drains the buffer before live handlers record', () => {
    const handlers = new Map<string, (event: never) => void>();
    const target = {
      [EARLY_ERROR_BUFFER_KEY]: [{ at: Date.now(), source: 'window-error', message: 'boot' }],
      addEventListener: (type: string, handler: (event: never) => void) =>
        handlers.set(type, handler),
      removeEventListener: (type: string) => handlers.delete(type),
    };
    const record = jest.fn();
    const uninstall = installGlobalErrorHandlers(target as never, record);
    expect(record).toHaveBeenCalledTimes(1);
    expect(record.mock.calls[0][0]).toBeInstanceOf(Error);
    expect(record.mock.calls[0][1]).toBe('window-error');
    expect(record.mock.calls[0][2]).toBeInstanceOf(Date);
    handlers.get('error')?.({ error: new Error('live') } as never);
    expect(record).toHaveBeenCalledTimes(2);
    uninstall();
  });
});
