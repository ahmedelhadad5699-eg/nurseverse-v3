/**
 * NurseVerse V3 — simulation results in learner progress.
 *
 * Pure aggregation + sanitisation for simulation attempts, stored
 * inside the existing progress payload (src/state/ProgressContext)
 * under an optional `simulationProgress` field. Backward compatible:
 * payloads saved before this field existed load as empty, and a
 * corrupted or legacy-shaped field is dropped entry-by-entry
 * instead of breaking the rest of the learner's progress.
 *
 * Only real completed runs are recorded (the screens call
 * recordSimulationResult once when a debrief is reached). Scores
 * are educational simulation scores — not certification, not
 * clinical competence evidence.
 */

export type SimulationScenarioId =
  | 'code-blue'
  | 'sepsis'
  | 'anaphylaxis'
  | 'stroke'
  | 'mi'
  | 'dka'
  | 'asthma'
  | 'hypoglycemia'
  | 'opioid'
  | 'gi-bleed'
  | 'status-epilepticus';

export const SIMULATION_SCENARIO_IDS: SimulationScenarioId[] = [
  'code-blue',
  'sepsis',
  'anaphylaxis',
  'stroke',
  'mi',
  'dka',
  'asthma',
  'hypoglycemia',
  'opioid',
  'gi-bleed',
  'status-epilepticus',
];

export interface SimulationResult {
  scenarioId: SimulationScenarioId;
  score: number;
  maxScore: number;
  /** Engine outcome string, e.g. 'rosc' | 'no-rosc' | 'stabilising'. */
  outcome: string;
  /** ISO timestamp when the run ended. */
  completedAtISO: string;
  /** Simulation-seconds the run lasted. */
  durationSeconds: number;
}

export interface SimulationProgressEntry {
  attempts: number;
  bestScore: number;
  bestMaxScore: number;
  lastScore: number;
  lastMaxScore: number;
  lastOutcome: string;
  lastCompletedAtISO: string;
  lastDurationSeconds: number;
}

export type SimulationProgress = Partial<Record<SimulationScenarioId, SimulationProgressEntry>>;

function isFiniteNonNegative(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0;
}

function sanitizeEntry(raw: unknown): SimulationProgressEntry | null {
  if (typeof raw !== 'object' || raw === null) return null;
  const e = raw as Record<string, unknown>;
  if (
    !isFiniteNonNegative(e.attempts) ||
    !isFiniteNonNegative(e.bestScore) ||
    !isFiniteNonNegative(e.bestMaxScore) ||
    !isFiniteNonNegative(e.lastScore) ||
    !isFiniteNonNegative(e.lastMaxScore) ||
    typeof e.lastOutcome !== 'string' ||
    typeof e.lastCompletedAtISO !== 'string' ||
    Number.isNaN(Date.parse(e.lastCompletedAtISO)) ||
    !isFiniteNonNegative(e.lastDurationSeconds)
  ) {
    return null;
  }
  const attempts = Math.floor(e.attempts);
  if (attempts < 1) return null;
  return {
    attempts,
    bestScore: Math.min(e.bestScore, e.bestMaxScore),
    bestMaxScore: e.bestMaxScore,
    lastScore: Math.min(e.lastScore, e.lastMaxScore),
    lastMaxScore: e.lastMaxScore,
    lastOutcome: e.lastOutcome,
    lastCompletedAtISO: e.lastCompletedAtISO,
    lastDurationSeconds: e.lastDurationSeconds,
  };
}

/**
 * Validate an unknown persisted value into SimulationProgress.
 * Unknown scenario ids and malformed entries are dropped; a
 * missing/legacy field becomes {}.
 */
export function sanitizeSimulationProgress(raw: unknown): SimulationProgress {
  if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) return {};
  const record = raw as Record<string, unknown>;
  const out: SimulationProgress = {};
  for (const id of SIMULATION_SCENARIO_IDS) {
    const entry = sanitizeEntry(record[id]);
    if (entry) out[id] = entry;
  }
  return out;
}

function isValidResult(result: SimulationResult): boolean {
  return (
    SIMULATION_SCENARIO_IDS.includes(result.scenarioId) &&
    isFiniteNonNegative(result.score) &&
    isFiniteNonNegative(result.maxScore) &&
    result.maxScore > 0 &&
    typeof result.outcome === 'string' &&
    result.outcome.length > 0 &&
    typeof result.completedAtISO === 'string' &&
    !Number.isNaN(Date.parse(result.completedAtISO)) &&
    isFiniteNonNegative(result.durationSeconds)
  );
}

/**
 * Fold one completed run into the stored progress. Attempts always
 * increment; best is kept by percentage (so a future scenario with
 * a different max score still compares fairly); "last" fields only
 * move forward in time, so an out-of-order older result cannot
 * overwrite a newer one. Invalid results are ignored.
 */
export function applySimulationResult(
  prev: SimulationProgress,
  result: SimulationResult,
): SimulationProgress {
  if (!isValidResult(result)) return prev;
  const score = Math.min(result.score, result.maxScore);
  const existing = prev[result.scenarioId];
  if (!existing) {
    return {
      ...prev,
      [result.scenarioId]: {
        attempts: 1,
        bestScore: score,
        bestMaxScore: result.maxScore,
        lastScore: score,
        lastMaxScore: result.maxScore,
        lastOutcome: result.outcome,
        lastCompletedAtISO: result.completedAtISO,
        lastDurationSeconds: result.durationSeconds,
      },
    };
  }
  const pct = score / result.maxScore;
  const bestPct = existing.bestMaxScore > 0 ? existing.bestScore / existing.bestMaxScore : 0;
  const isNewer = result.completedAtISO >= existing.lastCompletedAtISO;
  return {
    ...prev,
    [result.scenarioId]: {
      attempts: existing.attempts + 1,
      bestScore: pct > bestPct ? score : existing.bestScore,
      bestMaxScore: pct > bestPct ? result.maxScore : existing.bestMaxScore,
      lastScore: isNewer ? score : existing.lastScore,
      lastMaxScore: isNewer ? result.maxScore : existing.lastMaxScore,
      lastOutcome: isNewer ? result.outcome : existing.lastOutcome,
      lastCompletedAtISO: isNewer ? result.completedAtISO : existing.lastCompletedAtISO,
      lastDurationSeconds: isNewer ? result.durationSeconds : existing.lastDurationSeconds,
    },
  };
}

export interface SimulationProgressSummary {
  /** Scenarios with at least one recorded attempt. */
  scenariosAttempted: number;
  totalAttempts: number;
  /** Best percentage across scenarios, 0 when nothing recorded. */
  bestPct: number;
}

export function summarizeSimulationProgress(
  progress: SimulationProgress,
): SimulationProgressSummary {
  const entries = SIMULATION_SCENARIO_IDS.map((id) => progress[id]).filter(
    (entry): entry is SimulationProgressEntry => entry !== undefined,
  );
  return {
    scenariosAttempted: entries.length,
    totalAttempts: entries.reduce((sum, e) => sum + e.attempts, 0),
    bestPct:
      entries.length === 0
        ? 0
        : Math.round(
            Math.max(
              ...entries.map((e) =>
                e.bestMaxScore > 0 ? (e.bestScore / e.bestMaxScore) * 100 : 0,
              ),
            ),
          ),
  };
}
