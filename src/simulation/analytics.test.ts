/**
 * Simulation analytics aggregation: honest empty state, attempts /
 * best / latest per scenario from real persisted progress only,
 * unattempted scenarios carry null scores (never invented
 * numbers), and the third scenario (anaphylaxis) round-trips
 * through progress persistence sanitisation.
 */
import { buildSimulationAnalytics, simulationOutcomeLabel } from './analytics';
import {
  applySimulationResult,
  sanitizeSimulationProgress,
  type SimulationProgress,
  type SimulationResult,
} from './progress';

const result = (over: Partial<SimulationResult> = {}): SimulationResult => ({
  scenarioId: 'code-blue',
  score: 80,
  maxScore: 100,
  outcome: 'rosc',
  completedAtISO: '2026-12-06T10:00:00.000Z',
  durationSeconds: 300,
  ...over,
});

function seededProgress(): SimulationProgress {
  let progress: SimulationProgress = {};
  progress = applySimulationResult(progress, result({ score: 90 }));
  progress = applySimulationResult(
    progress,
    result({
      score: 60,
      outcome: 'no-rosc',
      completedAtISO: '2026-12-06T12:00:00.000Z',
      durationSeconds: 420,
    }),
  );
  progress = applySimulationResult(
    progress,
    result({
      scenarioId: 'anaphylaxis',
      score: 100,
      outcome: 'stabilising',
      completedAtISO: '2026-12-06T13:00:00.000Z',
      durationSeconds: 360,
    }),
  );
  return progress;
}

describe('buildSimulationAnalytics', () => {
  it('empty progress is an honest empty state with null best/latest', () => {
    const analytics = buildSimulationAnalytics({});
    expect(analytics.hasAttempts).toBe(false);
    expect(analytics.totalAttempts).toBe(0);
    expect(analytics.scenariosAttempted).toBe(0);
    expect(analytics.totalScenarios).toBe(11);
    expect(analytics.bestPct).toBeNull();
    expect(analytics.latest).toBeNull();
    expect(analytics.rows).toHaveLength(11);
    for (const row of analytics.rows) {
      expect(row.attempted).toBe(false);
      expect(row.attempts).toBe(0);
      expect(row.bestScore).toBeNull();
      expect(row.bestPct).toBeNull();
      expect(row.lastScore).toBeNull();
      expect(row.lastOutcome).toBeNull();
    }
  });

  it('aggregates attempts, best and latest per scenario from real runs', () => {
    const analytics = buildSimulationAnalytics(seededProgress());
    expect(analytics.hasAttempts).toBe(true);
    expect(analytics.totalAttempts).toBe(3);
    expect(analytics.scenariosAttempted).toBe(2);
    expect(analytics.bestPct).toBe(100);

    const codeBlue = analytics.rows.find((row) => row.scenarioId === 'code-blue');
    expect(codeBlue?.attempted).toBe(true);
    expect(codeBlue?.attempts).toBe(2);
    expect(codeBlue?.bestScore).toBe(90);
    expect(codeBlue?.bestPct).toBe(90);
    expect(codeBlue?.lastScore).toBe(60);
    expect(codeBlue?.lastPct).toBe(60);
    expect(codeBlue?.lastOutcome).toBe('no-rosc');
    expect(codeBlue?.lastDurationSeconds).toBe(420);

    const sepsis = analytics.rows.find((row) => row.scenarioId === 'sepsis');
    expect(sepsis?.attempted).toBe(false);
    expect(sepsis?.bestPct).toBeNull();

    // Latest run overall is the anaphylaxis run (newest timestamp).
    expect(analytics.latest?.scenarioId).toBe('anaphylaxis');
    expect(analytics.latest?.score).toBe(100);
    expect(analytics.latest?.pct).toBe(100);
    expect(analytics.latest?.outcomeLabel.en).toMatch(/stabilising/);
    expect(analytics.latest?.completedAtISO).toBe('2026-12-06T13:00:00.000Z');
  });

  it('percentages use each run max score, not an assumed 100', () => {
    const progress = applySimulationResult(
      {},
      result({ scenarioId: 'sepsis', score: 40, maxScore: 50, outcome: 'stabilising' }),
    );
    const analytics = buildSimulationAnalytics(progress);
    expect(analytics.bestPct).toBe(80);
    expect(analytics.latest?.pct).toBe(80);
  });

  it('outcome labels are bilingual and unknown outcomes pass through', () => {
    expect(simulationOutcomeLabel('rosc').en).toMatch(/ROSC/);
    expect(simulationOutcomeLabel('not-stabilised').ar).toMatch(/[؀-ۿ]/);
    expect(simulationOutcomeLabel('custom-outcome').en).toBe('custom-outcome');
  });

  it('anaphylaxis results persist and survive sanitisation; unknown ids drop', () => {
    const progress = seededProgress();
    const loaded = sanitizeSimulationProgress(
      JSON.parse(JSON.stringify({ ...progress, 'made-up': progress.anaphylaxis })),
    );
    expect(loaded.anaphylaxis?.attempts).toBe(1);
    expect(loaded.anaphylaxis?.bestScore).toBe(100);
    expect(Object.keys(loaded).sort()).toEqual(['anaphylaxis', 'code-blue']);
  });
});
