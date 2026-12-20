/**
 * Local Web Vitals: metric math, privacy shape, capped store, and the
 * PerformanceObserver capture wiring against a fake browser target.
 */
import {
  __resetPerfVitalsForTests,
  buildPerfVitalsExport,
  clearPerfVitals,
  computeInp,
  createClsTracker,
  loadPerfVitals,
  parsePerfVitals,
  percentile,
  rateMetric,
  recordPerfVitalsSession,
  startPerfVitals,
  summarizePerfVitals,
  PERF_VITALS_MAX_SESSIONS,
  PERF_VITALS_STORAGE_KEY,
  type PerfVitalsSession,
  type PerfVitalsTarget,
} from './perfVitals';
import type { StorageLike } from './safeStorage';

function fakeStorage(): StorageLike & { data: Map<string, string> } {
  const data = new Map<string, string>();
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

const session = (over: Partial<PerfVitalsSession> = {}): PerfVitalsSession => ({
  at: '2026-12-11T08:00:00.000Z',
  release: '1.0.0+web.abc123',
  navigationType: 'navigate',
  lcpMs: 1800,
  cls: 0.05,
  inpMs: 120,
  fcpMs: 900,
  ttfbMs: 300,
  domContentLoadedMs: 1200,
  loadMs: 2000,
  longTaskCount: 2,
  longTaskTotalMs: 180,
  longTaskMaxMs: 120,
  interactionCount: 5,
  ...over,
});

beforeEach(() => {
  __resetPerfVitalsForTests();
});

describe('metric math', () => {
  it('CLS uses session windows and ignores input-caused shifts', () => {
    const tracker = createClsTracker();
    tracker.add({ value: 0.1, startTime: 0 });
    tracker.add({ value: 0.1, startTime: 500 }); // same window
    tracker.add({ value: 0.5, startTime: 600, hadRecentInput: true }); // excluded
    expect(tracker.value()).toBeCloseTo(0.2);
    tracker.add({ value: 0.05, startTime: 3000 }); // gap > 1s: new window
    expect(tracker.value()).toBeCloseTo(0.2);
    tracker.add({ value: 0.3, startTime: 3500 }); // new window now largest
    expect(tracker.value()).toBeCloseTo(0.35);
  });

  it('CLS window caps at 5s even with small gaps', () => {
    const tracker = createClsTracker();
    for (let t = 0; t <= 4900; t += 700) tracker.add({ value: 0.1, startTime: t });
    const before = tracker.value();
    tracker.add({ value: 0.1, startTime: 5600 }); // >5s from window start
    expect(tracker.value()).toBeCloseTo(before); // did not keep growing
  });

  it('INP is the worst interaction, discounting one outlier per 50', () => {
    expect(computeInp([])).toBeNull();
    expect(computeInp([80, 240, 120])).toBe(240);
    const many = [900, 300, ...Array.from({ length: 48 }, () => 100)];
    expect(computeInp(many)).toBe(300); // 50 interactions: worst discounted
  });

  it('percentile + ratings use standard thresholds', () => {
    expect(percentile([], 75)).toBeNull();
    expect(percentile([100, 200, 300, 400], 75)).toBe(300);
    expect(percentile([100, 200, 300, 400], 50)).toBe(200);
    expect(rateMetric('lcp', 2500)).toBe('good');
    expect(rateMetric('lcp', 4001)).toBe('poor');
    expect(rateMetric('cls', 0.2)).toBe('needs-improvement');
    expect(rateMetric('inp', null)).toBeNull();
  });

  it('summary reports p75/median/count from real sessions only', () => {
    const summary = summarizePerfVitals([
      session({ lcpMs: 1000 }),
      session({ lcpMs: 2000 }),
      session({ lcpMs: null, inpMs: null }),
      session({ lcpMs: 5000 }),
    ]);
    expect(summary.sessionCount).toBe(4);
    expect(summary.lcp).toMatchObject({ count: 3, median: 2000, p75: 5000, rating: 'poor' });
    expect(summary.inp?.count).toBe(3);
    expect(summary.longTaskTotal).toBe(8);
    expect(summarizePerfVitals([]).lcp).toBeNull();
  });
});

describe('privacy shape + parsing', () => {
  it('drops planted url/ua/account fields and clamps corrupt numbers', () => {
    const raw = JSON.stringify([
      {
        ...session(),
        url: 'https://example.com/lesson?token=secret',
        userAgent: 'SomePhone',
        accountId: 'abc',
        lcpMs: 10 ** 12,
        cls: -3,
        navigationType: 'https://evil.example/?q=1',
        release: 'not a stamp!!',
      },
      { nope: true },
      'garbage',
    ]);
    const [parsed] = parsePerfVitals(raw);
    expect(parsed).not.toHaveProperty('url');
    expect(parsed).not.toHaveProperty('userAgent');
    expect(parsed).not.toHaveProperty('accountId');
    expect(parsed.lcpMs).toBe(600000);
    expect(parsed.cls).toBeNull();
    expect(parsed.navigationType).toBe('unknown');
    expect(parsed.release).toBe('unknown');
    expect(parsePerfVitals('not json')).toEqual([]);
    expect(parsePerfVitals(null)).toEqual([]);
  });

  it('export carries sessions + summary and no identifiers', () => {
    const doc = buildPerfVitalsExport([session()], new Date('2026-12-11T09:00:00Z'));
    expect(doc.kind).toBe('local-web-vitals');
    expect(doc.summary.sessionCount).toBe(1);
    expect(JSON.stringify(doc)).not.toMatch(/https?:\/\//);
  });
});

describe('store', () => {
  it('upserts the same page load, caps at 50, clears', async () => {
    const storage = fakeStorage();
    await recordPerfVitalsSession(session({ lcpMs: 1000 }), storage);
    await recordPerfVitalsSession(session({ lcpMs: 1500 }), storage); // same at+release
    let loaded = await loadPerfVitals(storage);
    expect(loaded).toHaveLength(1);
    expect(loaded[0].lcpMs).toBe(1500);

    for (let i = 0; i < PERF_VITALS_MAX_SESSIONS + 5; i += 1) {
      await recordPerfVitalsSession(
        session({ at: new Date(Date.UTC(2026, 11, 11, 9, i)).toISOString() }),
        storage,
      );
    }
    loaded = await loadPerfVitals(storage);
    expect(loaded).toHaveLength(PERF_VITALS_MAX_SESSIONS);

    await clearPerfVitals(storage);
    expect(await loadPerfVitals(storage)).toEqual([]);
    expect(storage.data.has(PERF_VITALS_STORAGE_KEY)).toBe(false);
  });

  it('corrupt stored payload degrades to empty, never throws', async () => {
    const storage = fakeStorage();
    storage.data.set(PERF_VITALS_STORAGE_KEY, '{broken');
    await expect(loadPerfVitals(storage)).resolves.toEqual([]);
  });
});

describe('capture (fake browser)', () => {
  function fakeTarget() {
    const observers: Array<{
      type: string;
      buffered?: boolean;
      durationThreshold?: number;
      emit: (entries: unknown[]) => void;
      disconnected: boolean;
    }> = [];
    const handlers = new Map<string, Array<() => void>>();
    class FakeObserver {
      private record: (typeof observers)[number];
      constructor(callback: (list: { getEntries(): unknown[] }) => void) {
        this.record = {
          type: '',
          disconnected: false,
          emit: (entries) => callback({ getEntries: () => entries }),
        };
        observers.push(this.record);
      }
      observe(options: { type: string; buffered?: boolean; durationThreshold?: number }) {
        if (options.type === 'longtask') throw new Error('unsupported');
        Object.assign(this.record, options);
      }
      disconnect() {
        this.record.disconnected = true;
      }
    }
    const target: PerfVitalsTarget = {
      document: { visibilityState: 'visible' },
      PerformanceObserver: FakeObserver as unknown as PerfVitalsTarget['PerformanceObserver'],
      performance: {
        getEntriesByType: (type) =>
          type === 'navigation'
            ? [
                {
                  type: 'reload',
                  responseStart: 250,
                  domContentLoadedEventEnd: 1100,
                  loadEventEnd: 1900,
                },
              ]
            : [],
      },
      addEventListener: (type, handler) => {
        handlers.set(type, [...(handlers.get(type) ?? []), handler]);
      },
      removeEventListener: () => undefined,
    };
    const emit = (type: string, entries: unknown[]) =>
      observers.find((o) => o.type === type)?.emit(entries);
    const fire = (type: string) => (handlers.get(type) ?? []).forEach((h) => h());
    return { target, observers, emit, fire };
  }

  it('is a no-op without a document/PerformanceObserver (native)', () => {
    expect(() => startPerfVitals({ target: {} })()).not.toThrow();
  });

  it('captures LCP/CLS/INP/FCP/TTFB, survives unsupported longtask, flushes on pagehide', async () => {
    const storage = fakeStorage();
    const { target, observers, emit, fire } = fakeTarget();
    const stop = startPerfVitals({
      target,
      storage,
      now: new Date('2026-12-11T08:00:00.000Z'),
      flushDelayMs: 60_000, // pagehide must be what persists
    });
    // Buffered everywhere; event timing uses the 40ms INP floor.
    expect(observers.every((o) => o.buffered === true || o.type === '')).toBe(true);
    expect(observers.find((o) => o.type === 'event')?.durationThreshold).toBe(40);

    emit('paint', [{ entryType: 'paint', name: 'first-contentful-paint', startTime: 800 }]);
    emit('largest-contentful-paint', [
      { entryType: 'largest-contentful-paint', startTime: 1400 },
      { entryType: 'largest-contentful-paint', startTime: 2100 },
    ]);
    fire('pointerdown'); // LCP freezes at first input
    emit('largest-contentful-paint', [{ entryType: 'largest-contentful-paint', startTime: 4000 }]);
    emit('layout-shift', [
      { entryType: 'layout-shift', value: 0.04, startTime: 1000 },
      { entryType: 'layout-shift', value: 0.03, startTime: 1500 },
      { entryType: 'layout-shift', value: 0.9, startTime: 1600, hadRecentInput: true },
    ]);
    emit('event', [
      { entryType: 'event', interactionId: 7, duration: 90 },
      { entryType: 'event', interactionId: 7, duration: 260 }, // same interaction: max wins
      { entryType: 'event', interactionId: 9, duration: 140 },
      { entryType: 'event', interactionId: 0, duration: 999 }, // not an interaction
    ]);
    fire('pagehide');
    // recordPerfVitalsSession is async behind the write chain.
    await new Promise((resolve) => setTimeout(resolve, 0));
    const [stored] = await loadPerfVitals(storage);
    expect(stored).toMatchObject({
      navigationType: 'reload',
      lcpMs: 2100,
      fcpMs: 800,
      ttfbMs: 250,
      domContentLoadedMs: 1100,
      loadMs: 1900,
      inpMs: 260,
      interactionCount: 2,
      longTaskCount: 0, // unsupported in this fake browser: honest zero/null path
    });
    expect(stored.cls).toBeCloseTo(0.07);
    stop();
    expect(observers.some((o) => o.disconnected)).toBe(true);
  });

  it('second start in the same page load is a no-op', () => {
    const { target, observers } = fakeTarget();
    const stop = startPerfVitals({ target, storage: fakeStorage(), flushDelayMs: 60_000 });
    const count = observers.length;
    startPerfVitals({ target, storage: fakeStorage() });
    expect(observers).toHaveLength(count);
    stop();
  });
});
