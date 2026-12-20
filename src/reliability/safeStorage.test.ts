/**
 * Reliability: corrupt-state recovery. A bad payload must fall back
 * honestly, be quarantined before any later save can overwrite it, and
 * never throw into app boot.
 */
import {
  isPlainRecord,
  loadValidated,
  parseStoredJson,
  quarantineKey,
  sanitizeFiniteNumberRecord,
  sanitizeRecordEntries,
  sanitizeStringArray,
  saveJson,
  type StorageLike,
} from './safeStorage';

function fakeStorage(
  initial: Record<string, string> = {},
): StorageLike & { data: Map<string, string> } {
  const data = new Map(Object.entries(initial));
  return {
    data,
    getItem: async (key) => data.get(key) ?? null,
    setItem: async (key, value) => {
      data.set(key, value);
    },
    removeItem: async (key) => {
      data.delete(key);
    },
  };
}

const validateScores = (parsed: unknown) =>
  isPlainRecord(parsed)
    ? sanitizeFiniteNumberRecord(parsed.scores, { min: 0, max: 100 })
    : undefined;

describe('parseStoredJson', () => {
  it('distinguishes empty from corrupt', () => {
    expect(parseStoredJson(null)).toEqual({ ok: false, reason: 'empty' });
    expect(parseStoredJson('')).toEqual({ ok: false, reason: 'empty' });
    expect(parseStoredJson('{broken')).toEqual({ ok: false, reason: 'corrupt' });
    expect(parseStoredJson('{"a":1}')).toEqual({ ok: true, value: { a: 1 } });
  });
});

describe('sanitize helpers', () => {
  it('drops non-finite / non-number record entries and clamps', () => {
    expect(
      sanitizeFiniteNumberRecord(
        { a: 80, b: '90', c: NaN, d: Infinity, e: -5, f: 140, g: null, h: [1] },
        { min: 0, max: 100 },
      ),
    ).toEqual({ a: 80, e: 0, f: 100 });
    expect(sanitizeFiniteNumberRecord([1, 2])).toEqual({});
    expect(sanitizeFiniteNumberRecord('nope')).toEqual({});
  });

  it('keeps only strings and drops unsanitizable record entries', () => {
    expect(sanitizeStringArray(['a', 1, null, 'b'])).toEqual(['a', 'b']);
    expect(sanitizeStringArray({})).toEqual([]);
    expect(
      sanitizeRecordEntries({ x: { n: 1 }, y: 'bad', z: { n: '2' } }, (entry) =>
        isPlainRecord(entry) && typeof entry.n === 'number' ? entry.n : undefined,
      ),
    ).toEqual({ x: 1 });
  });
});

describe('loadValidated', () => {
  it('returns validated value for a good payload', async () => {
    const storage = fakeStorage({ k: JSON.stringify({ scores: { q1: 90, q2: 'x' } }) });
    const result = await loadValidated(storage, 'k', validateScores, () => ({}));
    expect(result).toEqual({ value: { q1: 90 }, status: 'ok', quarantined: false });
  });

  it('empty storage falls back without quarantine', async () => {
    const storage = fakeStorage();
    const result = await loadValidated(storage, 'k', validateScores, () => ({}));
    expect(result.status).toBe('empty');
    expect(storage.data.has(quarantineKey('k'))).toBe(false);
  });

  it('corrupt payload falls back AND is quarantined before overwrite', async () => {
    const storage = fakeStorage({ k: '{"scores":{"q1":90' }); // truncated write
    const result = await loadValidated(storage, 'k', validateScores, () => ({}));
    expect(result).toEqual({ value: {}, status: 'corrupt', quarantined: true });
    expect(storage.data.get(quarantineKey('k'))).toBe('{"scores":{"q1":90');
    // Original untouched until a real save happens.
    expect(storage.data.get('k')).toBe('{"scores":{"q1":90');
  });

  it('wrong-shape payload is invalid + quarantined; first quarantine wins', async () => {
    const storage = fakeStorage({ k: '[1,2,3]', [quarantineKey('k')]: 'ORIGINAL' });
    const result = await loadValidated(storage, 'k', validateScores, () => ({}));
    expect(result.status).toBe('invalid');
    expect(result.quarantined).toBe(true);
    expect(storage.data.get(quarantineKey('k'))).toBe('ORIGINAL');
  });

  it('quarantine:false never copies secret-bearing payloads', async () => {
    const storage = fakeStorage({ k: 'not-json' });
    const result = await loadValidated(storage, 'k', validateScores, () => ({}), {
      quarantine: false,
    });
    expect(result).toEqual({ value: {}, status: 'corrupt', quarantined: false });
    expect(storage.data.has(quarantineKey('k'))).toBe(false);
  });

  it('storage throw and hung storage both fall back, never throw', async () => {
    const throwing: StorageLike = {
      getItem: async () => {
        throw new Error('quota');
      },
      setItem: async () => undefined,
    };
    expect((await loadValidated(throwing, 'k', validateScores, () => ({}))).status).toBe(
      'storage-error',
    );

    const hung: StorageLike = {
      getItem: () => new Promise(() => undefined),
      setItem: async () => undefined,
    };
    const result = await loadValidated(hung, 'k', validateScores, () => ({}), { timeoutMs: 20 });
    expect(result.status).toBe('timeout');
  });

  it('a throwing validator is invalid shape, not a crash', async () => {
    const storage = fakeStorage({ k: '{"x":1}' });
    const result = await loadValidated(
      storage,
      'k',
      () => {
        throw new Error('boom');
      },
      () => ({}),
    );
    expect(result.status).toBe('invalid');
  });
});

describe('saveJson', () => {
  it('writes and reports bytes', async () => {
    const storage = fakeStorage();
    const result = await saveJson(storage, 'k', { a: 'تمريض' });
    expect(result.ok).toBe(true);
    expect(JSON.parse(storage.data.get('k') as string)).toEqual({ a: 'تمريض' });
  });

  it('refuses oversized and circular values without writing', async () => {
    const storage = fakeStorage();
    expect(await saveJson(storage, 'k', { big: 'x'.repeat(100) }, { maxBytes: 10 })).toMatchObject({
      ok: false,
      reason: 'too-large',
    });
    const circular: Record<string, unknown> = {};
    circular.self = circular;
    expect(await saveJson(storage, 'k', circular)).toEqual({ ok: false, reason: 'unserializable' });
    expect(storage.data.has('k')).toBe(false);
  });

  it('quota failure is a typed result, not a silent catch', async () => {
    const storage: StorageLike = {
      getItem: async () => null,
      setItem: async () => {
        throw new Error('QuotaExceededError');
      },
    };
    expect(await saveJson(storage, 'k', { a: 1 })).toMatchObject({
      ok: false,
      reason: 'storage-error',
    });
  });
});
