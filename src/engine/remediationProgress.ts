/**
 * NurseVerse V3 — persisted remediation progress.
 *
 * The remediation engine (remediation.ts) is pure: it prescribes a loop
 * from evidence but keeps nothing. This module is the learner's saved
 * place in that loop, stored inside the existing progress payload
 * (src/state/ProgressContext) under an optional `remediationProgress`
 * field, keyed by competency.
 *
 * Honesty rules:
 *   1. A step mark is the learner's own word (`source: 'learner-marked'`),
 *      never verified completion and never evidence of mastery. Exit is
 *      still judged only by evaluateRemediationExit on measured inputs.
 *   2. An exit snapshot stores only inputs the caller actually measured
 *      (retest result, due-review count, mastery, …). Unmeasured inputs
 *      stay absent, so they keep blocking exit instead of defaulting to
 *      a passing value.
 *   3. Legacy payloads without the field load as empty; unknown
 *      competencies/steps and malformed entries are dropped
 *      entry-by-entry instead of breaking the rest of progress.
 *
 * Pure functions only: no React, no storage, no network, no clock reads
 * beyond the caller-supplied timestamps.
 */

import { COMPETENCY_IDS, type CompetencyId } from './competency';
import type { RemediationOutcome, RemediationStepKind } from './remediation';

export const REMEDIATION_STEP_KINDS: readonly RemediationStepKind[] = [
  'relearn',
  'guided-questions',
  'retest',
  'spaced-recheck',
] as const;

export interface RemediationStepMark {
  /** ISO timestamp when the learner marked the step done. */
  completedAtISO: string;
  /** Always the learner's own mark — never system-verified completion. */
  source: 'learner-marked';
}

/** Exit-evaluation inputs as measured at one point in time. */
export interface RemediationExitSnapshot extends RemediationOutcome {
  /** ISO timestamp when these inputs were recorded. */
  recordedAtISO: string;
}

export interface RemediationTopicProgress {
  competencyId: CompetencyId;
  /** Learner-marked steps, by step kind. Absent = not marked. */
  steps: Partial<Record<RemediationStepKind, RemediationStepMark>>;
  /** ISO timestamp of the first mark/snapshot for this topic. */
  startedAtISO: string;
  /** ISO timestamp of the latest mark/unmark/snapshot for this topic. */
  updatedAtISO: string;
  /** Latest measured exit inputs, when the learner saved an exit check. */
  exitSnapshot?: RemediationExitSnapshot;
}

/** Saved remediation place per competency. Absent = nothing saved. */
export type RemediationProgress = Partial<Record<CompetencyId, RemediationTopicProgress>>;

function isRecord(raw: unknown): raw is Record<string, unknown> {
  return typeof raw === 'object' && raw !== null && !Array.isArray(raw);
}

function validISO(raw: unknown): string | null {
  return typeof raw === 'string' && !Number.isNaN(Date.parse(raw)) ? raw : null;
}

function pct(raw: unknown): number | undefined {
  return typeof raw === 'number' && Number.isFinite(raw) && raw >= 0 && raw <= 100
    ? raw
    : undefined;
}

function nonNegInt(raw: unknown): number | undefined {
  return typeof raw === 'number' && Number.isFinite(raw) && raw >= 0 ? Math.floor(raw) : undefined;
}

/**
 * Keep only measured, in-range exit inputs. A retest needs all three of
 * pct/total/confidentErrors to mean anything; a partial retest is dropped
 * whole rather than completed with invented zeros.
 */
export function sanitizeRemediationOutcome(raw: unknown): RemediationOutcome {
  if (!isRecord(raw)) return {};
  const out: RemediationOutcome = {};
  if (isRecord(raw.retest)) {
    const retestPct = pct(raw.retest.pct);
    const totalQuestions = nonNegInt(raw.retest.totalQuestions);
    const confidentErrors = nonNegInt(raw.retest.confidentErrors);
    if (
      retestPct !== undefined &&
      totalQuestions !== undefined &&
      totalQuestions > 0 &&
      confidentErrors !== undefined &&
      confidentErrors <= totalQuestions
    ) {
      out.retest = { pct: retestPct, totalQuestions, confidentErrors };
    }
  }
  const spaced = nonNegInt(raw.spacedRechecksPassed);
  if (spaced !== undefined) out.spacedRechecksPassed = spaced;
  const due = nonNegInt(raw.dueReviewRemaining);
  if (due !== undefined) out.dueReviewRemaining = due;
  const mastery = pct(raw.masteryAfterPct);
  if (mastery !== undefined) out.masteryAfterPct = mastery;
  const failed = nonNegInt(raw.failedRetests);
  if (failed !== undefined) out.failedRetests = failed;
  return out;
}

function sanitizeTopic(raw: unknown, competencyId: CompetencyId): RemediationTopicProgress | null {
  if (!isRecord(raw)) return null;
  const steps: RemediationTopicProgress['steps'] = {};
  if (isRecord(raw.steps)) {
    for (const kind of REMEDIATION_STEP_KINDS) {
      const mark = raw.steps[kind];
      if (!isRecord(mark)) continue;
      const completedAtISO = validISO(mark.completedAtISO);
      // Only learner marks exist; anything claiming another source is dropped.
      if (completedAtISO && mark.source === 'learner-marked') {
        steps[kind] = { completedAtISO, source: 'learner-marked' };
      }
    }
  }
  let exitSnapshot: RemediationExitSnapshot | undefined;
  if (isRecord(raw.exitSnapshot)) {
    const recordedAtISO = validISO(raw.exitSnapshot.recordedAtISO);
    const outcome = sanitizeRemediationOutcome(raw.exitSnapshot);
    if (recordedAtISO && Object.keys(outcome).length > 0) {
      exitSnapshot = { ...outcome, recordedAtISO };
    }
  }
  if (Object.keys(steps).length === 0 && !exitSnapshot) return null;
  const stamps = [
    ...Object.values(steps).map((mark) => mark.completedAtISO),
    ...(exitSnapshot ? [exitSnapshot.recordedAtISO] : []),
  ].sort();
  const startedAtISO = validISO(raw.startedAtISO) ?? stamps[0];
  const updatedAtISO = validISO(raw.updatedAtISO) ?? stamps[stamps.length - 1];
  return {
    competencyId,
    steps,
    startedAtISO: startedAtISO <= updatedAtISO ? startedAtISO : updatedAtISO,
    updatedAtISO,
    ...(exitSnapshot ? { exitSnapshot } : {}),
  };
}

/**
 * Validate an unknown persisted value into RemediationProgress.
 * Unknown competency ids and malformed entries are dropped; a
 * missing/legacy field becomes {}.
 */
export function sanitizeRemediationProgress(raw: unknown): RemediationProgress {
  if (!isRecord(raw)) return {};
  const out: RemediationProgress = {};
  for (const id of COMPETENCY_IDS) {
    const topic = sanitizeTopic(raw[id], id);
    if (topic) out[id] = topic;
  }
  return out;
}

/**
 * Mark (or unmark) one step for a topic. Invalid competency/step/timestamp
 * returns the same reference, so callers can skip a re-render. Unmarking
 * the last saved item removes the topic entirely.
 */
export function applyRemediationStepMark(
  prev: RemediationProgress,
  competencyId: CompetencyId,
  stepKind: RemediationStepKind,
  atISO: string,
  completed = true,
): RemediationProgress {
  if (!COMPETENCY_IDS.includes(competencyId)) return prev;
  if (!REMEDIATION_STEP_KINDS.includes(stepKind)) return prev;
  if (!validISO(atISO)) return prev;
  const existing = prev[competencyId];
  if (!completed && !existing?.steps[stepKind]) return prev;
  const steps = { ...(existing?.steps ?? {}) };
  if (completed) steps[stepKind] = { completedAtISO: atISO, source: 'learner-marked' };
  else delete steps[stepKind];
  const next = { ...prev };
  if (Object.keys(steps).length === 0 && !existing?.exitSnapshot) {
    delete next[competencyId];
    return next;
  }
  next[competencyId] = {
    competencyId,
    steps,
    startedAtISO: existing?.startedAtISO ?? atISO,
    updatedAtISO: atISO,
    ...(existing?.exitSnapshot ? { exitSnapshot: existing.exitSnapshot } : {}),
  };
  return next;
}

/**
 * Save measured exit inputs for a topic. An outcome with nothing measured
 * in it is ignored (same reference back): a timestamp alone must never
 * look like an exit check happened.
 */
export function applyRemediationExitSnapshot(
  prev: RemediationProgress,
  competencyId: CompetencyId,
  outcome: RemediationOutcome,
  atISO: string,
): RemediationProgress {
  if (!COMPETENCY_IDS.includes(competencyId)) return prev;
  if (!validISO(atISO)) return prev;
  const measured = sanitizeRemediationOutcome(outcome);
  if (Object.keys(measured).length === 0) return prev;
  const existing = prev[competencyId];
  return {
    ...prev,
    [competencyId]: {
      competencyId,
      steps: existing?.steps ?? {},
      startedAtISO: existing?.startedAtISO ?? atISO,
      updatedAtISO: atISO,
      exitSnapshot: { ...measured, recordedAtISO: atISO },
    },
  };
}

/** How many of the loop's steps the learner has marked for a topic. */
export function markedStepCount(topic: RemediationTopicProgress | undefined): number {
  return topic ? Object.keys(topic.steps).length : 0;
}
