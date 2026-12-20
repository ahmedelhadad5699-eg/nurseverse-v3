import {
  ANALYTICS_LABELS,
  calibrationReport,
  learningAnalytics,
  misconceptionReport,
  readinessEstimate,
  wilsonInterval,
  type AttemptObservation,
} from './learningAnalytics';

const day = (d: number) => `2026-12-${String(d).padStart(2, '0')}T09:00:00.000Z`;
const bulk = (
  n: number,
  correctCount: number,
  extra: Partial<AttemptObservation> = {},
  startDay = 1,
): AttemptObservation[] =>
  Array.from({ length: n }, (_, i) => ({
    questionId: `q-${startDay}-${i}`,
    correct: i < correctCount,
    atISO: day(((startDay + i - 1) % 28) + 1),
    ...extra,
  }));

describe('wilsonInterval', () => {
  it('returns null with no sample instead of inventing certainty', () => {
    expect(wilsonInterval(0, 0)).toBeNull();
    expect(wilsonInterval(5, -1)).toBeNull();
  });

  it('keeps 10/10 honest: wide interval, low bound well under 100', () => {
    const iv = wilsonInterval(10, 10)!;
    expect(iv.high).toBeLessThanOrEqual(1);
    expect(iv.lowPct).toBeGreaterThanOrEqual(70);
    expect(iv.lowPct).toBeLessThan(75); // ≈72% — not "100% ready"
    expect(iv.widthPp).toBeGreaterThan(25);
  });

  it('narrows as the same accuracy gains sample size', () => {
    const small = wilsonInterval(8, 10)!;
    const large = wilsonInterval(80, 100)!;
    const huge = wilsonInterval(800, 1000)!;
    expect(large.widthPp).toBeLessThan(small.widthPp);
    expect(huge.widthPp).toBeLessThan(large.widthPp);
    expect(huge.low).toBeLessThan(0.8);
    expect(huge.high).toBeGreaterThan(0.8);
  });

  it('clamps impossible counts and stays inside [0,1]', () => {
    const iv = wilsonInterval(50, 10)!;
    expect(iv.low).toBeGreaterThanOrEqual(0);
    expect(iv.high).toBeLessThanOrEqual(1);
    expect(wilsonInterval(0, 20)!.low).toBe(0);
  });
});

describe('readinessEstimate minimum-evidence guard', () => {
  it('shows no number at all with zero attempts', () => {
    const r = readinessEstimate([]);
    expect(r.status).toBe('no-evidence');
    expect(r.readinessPct).toBeNull();
    expect(r.interval).toBeNull();
    expect(r.attemptsNeeded).toBe(r.minRequired);
    expect(r.topicsCovered).toBeNull();
  });

  it('withholds the percentage below the floor but shows counts + wide range', () => {
    const r = readinessEstimate(bulk(10, 10)); // perfect but tiny sample
    expect(r.status).toBe('insufficient-evidence');
    expect(r.readinessPct).toBeNull(); // never "100% ready" on 10 answers
    expect(r.correct).toBe(10);
    expect(r.sampleSize).toBe(10);
    expect(r.attemptsNeeded).toBe(20);
    expect(r.interval!.widthPp).toBeGreaterThan(25);
    expect(r.labelEn).toBe(ANALYTICS_LABELS.insufficient.en);
    expect(r.explanationAr.length).toBeGreaterThan(10);
  });

  it('publishes a floored estimate with interval once evidence suffices', () => {
    const r = readinessEstimate(bulk(30, 20)); // 66.6…% → 66, never rounded up
    expect(r.status).toBe('estimable');
    expect(r.readinessPct).toBe(66);
    expect(r.attemptsNeeded).toBe(0);
    expect(r.interval!.lowPct).toBeLessThan(66);
    expect(r.interval!.highPct).toBeGreaterThan(66);
  });

  it('de-duplicates repeat answers so re-answering cannot inflate n', () => {
    const first = bulk(10, 5);
    const repeats = first.map((a) => ({ ...a, correct: true, atISO: day(20) }));
    const r = readinessEstimate([...first, ...repeats]);
    expect(r.sampleSize).toBe(10);
    expect(r.excludedRepeats).toBe(10);
    expect(r.correct).toBe(5); // first attempts stand
    expect(r.status).toBe('insufficient-evidence');
  });

  it('reports topic coverage only when topics were actually attributed', () => {
    const withTopics = bulk(30, 15).map((a, i) => ({ ...a, topicId: i % 2 ? 'cardio' : 'renal' }));
    expect(readinessEstimate(withTopics).topicsCovered).toBe(2);
    expect(readinessEstimate(bulk(30, 15)).topicsCovered).toBeNull();
  });

  it('guardrail floors cannot be configured away to zero', () => {
    const r = readinessEstimate(bulk(3, 3), { minReadinessAttempts: 0 });
    expect(r.minRequired).toBe(1);
  });
});

describe('calibrationReport', () => {
  const rated = (
    n: number,
    correctCount: number,
    confidence: AttemptObservation['confidence'],
    tag: string,
  ) => bulk(n, correctCount, { confidence }).map((a, i) => ({ ...a, questionId: `${tag}-${i}` }));

  it('withholds percentages and verdict below the per-level floor', () => {
    const c = calibrationReport([...rated(3, 3, 'sure', 's'), ...rated(3, 0, 'guessing', 'g')]);
    expect(c.verdict).toBe('insufficient-evidence');
    expect(c.sureMinusGuessingPp).toBeNull();
    expect(c.confidentErrorRatePct).toBeNull();
    expect(c.levels.find((l) => l.level === 'sure')!.accuracyPct).toBeNull();
    expect(c.levels.find((l) => l.level === 'sure')!.rated).toBe(3); // counts still real
  });

  it('calls well-ordered calibration when sure beats guessing', () => {
    const c = calibrationReport([...rated(20, 18, 'sure', 's'), ...rated(20, 8, 'guessing', 'g')]);
    expect(c.verdict).toBe('well-ordered');
    expect(c.sureMinusGuessingPp).toBe(50);
    expect(c.confidentErrorRatePct).toBe(10);
    expect(c.fragileCorrectRatePct).toBe(40);
  });

  it('flags inverted calibration: surer but wronger', () => {
    const c = calibrationReport([...rated(20, 8, 'sure', 's'), ...rated(20, 16, 'guessing', 'g')]);
    expect(c.verdict).toBe('inverted');
    expect(c.confidentErrorRatePct).toBe(60);
    expect(c.explanationEn).toContain('riskiest');
    expect(c.explanationAr.length).toBeGreaterThan(10);
  });

  it('unrated answers never enter calibration', () => {
    const c = calibrationReport(bulk(50, 50));
    expect(c.rated).toBe(0);
    expect(c.unrated).toBe(50);
    expect(c.verdict).toBe('insufficient-evidence');
  });
});

describe('misconceptionReport', () => {
  const sequence = (
    specs: Array<{ confidence: AttemptObservation['confidence']; correct: boolean }>,
  ) =>
    specs.map((s, i) => ({
      questionId: `m-${i}`,
      correct: s.correct,
      confidence: s.confidence,
      atISO: new Date(Date.UTC(2026, 10, 1) + i * 86_400_000).toISOString(),
    }));

  it('claims no trend until each window meets its floor', () => {
    const m = misconceptionReport(
      sequence(Array.from({ length: 8 }, () => ({ confidence: 'sure' as const, correct: false }))),
    );
    expect(m.trend).toBe('insufficient-evidence');
    expect(m.deltaPp).toBeNull();
    expect(m.totalMisconceptions).toBe(8); // count is real even without a trend
    expect(m.earlier.ratePct).toBeNull();
  });

  it('detects improving: confident errors vanish in the later half', () => {
    const earlier = Array.from({ length: 20 }, (_, i) => ({
      confidence: 'sure' as const,
      correct: i >= 10, // 10 misconceptions / 20 rated = 50%
    }));
    const later = Array.from({ length: 20 }, () => ({
      confidence: 'sure' as const,
      correct: true,
    }));
    const m = misconceptionReport(sequence([...earlier, ...later]));
    expect(m.trend).toBe('improving');
    expect(m.earlier.ratePct).toBe(50);
    expect(m.later.ratePct).toBe(0);
    expect(m.deltaPp).toBe(-50);
  });

  it('detects worsening and stable', () => {
    const clean = Array.from({ length: 20 }, () => ({
      confidence: 'sure' as const,
      correct: true,
    }));
    const dirty = Array.from({ length: 20 }, (_, i) => ({
      confidence: 'sure' as const,
      correct: i >= 10,
    }));
    expect(misconceptionReport(sequence([...clean, ...dirty])).trend).toBe('worsening');
    expect(misconceptionReport(sequence([...dirty, ...dirty])).trend).toBe('stable');
  });

  it('only sure+wrong is a misconception; undated rated answers skip the trend', () => {
    const m = misconceptionReport([
      { correct: false, confidence: 'guessing', atISO: day(1) },
      { correct: false, confidence: 'unsure', atISO: day(2) },
      { correct: false }, // unrated: never a misconception
      { correct: false, confidence: 'sure' }, // misconception, but undated
      { correct: false, confidence: 'sure', atISO: 'not-a-date' },
    ]);
    expect(m.totalMisconceptions).toBe(2);
    expect(m.undatedRated).toBe(2);
    expect(m.trend).toBe('insufficient-evidence');
  });

  it('attributes topics only when known, withholding small-sample rates', () => {
    const attempts: AttemptObservation[] = [
      ...bulk(6, 3, { confidence: 'sure', topicId: 'cardio' }).map((a, i) => ({
        ...a,
        questionId: `c-${i}`,
      })),
      { correct: false, confidence: 'sure', topicId: 'renal', atISO: day(3) },
      { correct: false, confidence: 'sure', atISO: day(4) }, // unattributed
    ];
    const m = misconceptionReport(attempts);
    const cardio = m.byTopic.find((t) => t.topicId === 'cardio')!;
    expect(cardio.misconceptions).toBe(3);
    expect(cardio.sureAttempts).toBe(6);
    expect(cardio.ratePct).toBe(50); // ≥5 sure → rate shown
    const renal = m.byTopic.find((t) => t.topicId === 'renal')!;
    expect(renal.misconceptions).toBe(1);
    expect(renal.ratePct).toBeNull(); // 1 sure attempt → count only
    expect(m.unattributedMisconceptions).toBe(1);
    expect(m.byTopic[0].topicId).toBe('cardio'); // most misconceptions first
  });
});

describe('learningAnalytics aggregate + honesty contract', () => {
  it('bundles all reports with bilingual labels and the no-guarantee disclaimer', () => {
    const a = learningAnalytics(bulk(40, 30, { confidence: 'sure' }));
    expect(a.readiness.status).toBe('estimable');
    expect(a.calibration.rated).toBe(40);
    expect(a.misconceptions.totalMisconceptions).toBe(10);
    for (const label of Object.values(ANALYTICS_LABELS)) {
      expect(label.en.length).toBeGreaterThan(3);
      expect(label.ar.length).toBeGreaterThan(3);
    }
    expect(a.disclaimerEn).toContain('not a pass prediction');
    expect(a.disclaimerAr.length).toBeGreaterThan(10);
  });

  it('never emits benchmark/guarantee language in explanations', () => {
    const a = learningAnalytics([]);
    const text = [
      a.readiness.explanationEn,
      a.calibration.explanationEn,
      a.misconceptions.explanationEn,
      a.disclaimerEn,
    ].join(' ');
    expect(text).not.toMatch(/guarantee|will pass|percentile|average learner|benchmark/i);
  });
});
