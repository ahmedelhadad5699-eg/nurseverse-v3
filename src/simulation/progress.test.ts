/**
 * Simulation progress aggregation + sanitisation: save/load shape,
 * best/last aggregation, and corrupted/legacy data handling.
 */
import {
  applySimulationResult,
  sanitizeSimulationProgress,
  summarizeSimulationProgress,
  type SimulationResult,
} from './progress';

const codeBlue = (over: Partial<SimulationResult> = {}): SimulationResult => ({
  scenarioId: 'code-blue',
  score: 80,
  maxScore: 100,
  outcome: 'rosc',
  completedAtISO: '2026-12-06T10:00:00.000Z',
  durationSeconds: 300,
  ...over,
});
const sepsis = (over: Partial<SimulationResult> = {}): SimulationResult => ({
  scenarioId: 'sepsis',
  score: 95,
  maxScore: 100,
  outcome: 'stabilising',
  completedAtISO: '2026-12-06T11:00:00.000Z',
  durationSeconds: 1200,
  ...over,
});

describe('applySimulationResult aggregation', () => {
  it('records a first attempt for each scenario independently', () => {
    const progress = applySimulationResult(
      applySimulationResult({}, codeBlue()),
      sepsis(),
    );
    expect(progress['code-blue']?.attempts).toBe(1);
    expect(progress['code-blue']?.bestScore).toBe(80);
    expect(progress.sepsis?.attempts).toBe(1);
    expect(progress.sepsis?.lastOutcome).toBe('stabilising');
    expect(summarizeSimulationProgress(progress)).toEqual({
      scenariosAttempted: 2,
      totalAttempts: 2,
      bestPct: 95,
    });
  });

  it('keeps the best score while last follows the newest run', () => {
    let progress = applySimulationResult({}, codeBlue({ score: 90 }));
    progress = applySimulationResult(
      progress,
      codeBlue({
        score: 60,
        outcome: 'no-rosc',
        completedAtISO: '2026-12-06T12:00:00.000Z',
      }),
    );
    const entry = progress['code-blue'];
    expect(entry?.attempts).toBe(2);
    expect(entry?.bestScore).toBe(90);
    expect(entry?.lastScore).toBe(60);
    expect(entry?.lastOutcome).toBe('no-rosc');
  });

  it('an out-of-order older result increments attempts but cannot overwrite last', () => {
    let progress = applySimulationResult(
      {},
      codeBlue({ score: 70, completedAtISO: '2026-12-06T12:00:00.000Z' }),
    );
    progress = applySimulationResult(
      progress,
      codeBlue({ score: 99, completedAtISO: '2026-12-06T09:00:00.000Z' }),
    );
    const entry = progress['code-blue'];
    expect(entry?.attempts).toBe(2);
    expect(entry?.bestScore).toBe(99);
    expect(entry?.lastScore).toBe(70);
    expect(entry?.lastCompletedAtISO).toBe('2026-12-06T12:00:00.000Z');
  });

  it('clamps score to max and ignores invalid results', () => {
    const clamped = applySimulationResult({}, codeBlue({ score: 140 }));
    expect(clamped['code-blue']?.bestScore).toBe(100);
    expect(applySimulationResult({}, codeBlue({ maxScore: 0 }))).toEqual({});
    expect(
      applySimulationResult({}, codeBlue({ completedAtISO: 'not-a-date' })),
    ).toEqual({});
    expect(
      applySimulationResult(
        {},
        codeBlue({ scenarioId: 'unknown' as SimulationResult['scenarioId'] }),
      ),
    ).toEqual({});
  });

  it('round-trips through JSON (the persisted shape)', () => {
    const progress = applySimulationResult({}, sepsis());
    const loaded = sanitizeSimulationProgress(
      JSON.parse(JSON.stringify(progress)),
    );
    expect(loaded).toEqual(progress);
  });
});

describe('sanitizeSimulationProgress — legacy and corrupted data', () => {
  it('legacy payloads without the field load as empty', () => {
    expect(sanitizeSimulationProgress(undefined)).toEqual({});
    expect(sanitizeSimulationProgress(null)).toEqual({});
    expect(sanitizeSimulationProgress('legacy')).toEqual({});
    expect(sanitizeSimulationProgress([])).toEqual({});
  });

  it('drops corrupted entries and unknown scenarios, keeps valid ones', () => {
    const valid = applySimulationResult({}, sepsis());
    const loaded = sanitizeSimulationProgress({
      sepsis: valid.sepsis,
      'code-blue': { attempts: 'many', bestScore: 80 },
      'made-up-scenario': valid.sepsis,
    });
    expect(loaded.sepsis).toEqual(valid.sepsis);
    expect(loaded['code-blue']).toBeUndefined();
    expect(Object.keys(loaded)).toEqual(['sepsis']);
  });

  it('rejects entries with bad dates, negative or zero attempts', () => {
    const base = applySimulationResult({}, codeBlue())['code-blue'];
    expect(
      sanitizeSimulationProgress({
        'code-blue': { ...base, lastCompletedAtISO: 'yesterday-ish' },
      }),
    ).toEqual({});
    expect(
      sanitizeSimulationProgress({ 'code-blue': { ...base, attempts: 0 } }),
    ).toEqual({});
    expect(
      sanitizeSimulationProgress({ 'code-blue': { ...base, bestScore: -5 } }),
    ).toEqual({});
  });

  it('summary of empty progress is all zeros', () => {
    expect(summarizeSimulationProgress({})).toEqual({
      scenariosAttempted: 0,
      totalAttempts: 0,
      bestPct: 0,
    });
  });
});
