/**
 * NurseVerse V3 — simulation debrief reflection (saved learner writing).
 *
 * The three simulation screens already score a run and explain every
 * decision (the debrief). What was missing is the learner's own
 * reflection — the part of debriefing that turns a score into a plan.
 * After a run the learner answers three short prompts; the answers
 * are stored inside the existing progress payload
 * (src/state/ProgressContext) under an optional
 * `simulationReflections` field, newest first, capped per scenario.
 *
 * Pure functions only: no React, no storage, no network. Legacy
 * payloads without the field load as empty; malformed entries are
 * dropped entry-by-entry instead of breaking the rest of progress.
 * Reflections are private study notes on this device — never scored,
 * never presented as clinical competence evidence.
 */

import { SIMULATION_SCENARIO_IDS } from './progress';
import type { SimulationScenarioId } from './progress';

export interface ReflectionPrompt {
  id: 'went-well' | 'hardest' | 'next-time';
  en: string;
  ar: string;
}

/** Debrief prompts, English first with Arabic underneath. */
export const REFLECTION_PROMPTS: readonly ReflectionPrompt[] = [
  {
    id: 'went-well',
    en: 'What went well in this run?',
    ar: 'ما الذي سار بشكل جيد في هذه المحاولة؟',
  },
  {
    id: 'hardest',
    en: 'What was the hardest moment or decision?',
    ar: 'ما أصعب لحظة أو قرار واجهك؟',
  },
  {
    id: 'next-time',
    en: 'What will you do first next time?',
    ar: 'ما أول ما ستفعله في المرة القادمة؟',
  },
] as const;

export type ReflectionAnswers = Partial<Record<ReflectionPrompt['id'], string>>;

export interface SimulationReflection {
  scenarioId: SimulationScenarioId;
  answers: ReflectionAnswers;
  /** Score of the run this reflection belongs to (educational score). */
  score: number;
  maxScore: number;
  outcome: string;
  /** ISO timestamp when the reflection was saved. */
  savedAtISO: string;
}

/** Newest first per scenario. */
export type SimulationReflections = Partial<Record<SimulationScenarioId, SimulationReflection[]>>;

/** Reflections kept per scenario; older ones are dropped. */
export const MAX_REFLECTIONS_PER_SCENARIO = 5;

/** Per-answer length cap, so the progress payload stays small. */
export const MAX_ANSWER_CHARS = 500;

/** Trim, cap and drop empty/unknown answers. Returns null when nothing usable remains. */
export function cleanReflectionAnswers(raw: unknown): ReflectionAnswers | null {
  if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) return null;
  const record = raw as Record<string, unknown>;
  const out: ReflectionAnswers = {};
  for (const prompt of REFLECTION_PROMPTS) {
    const value = record[prompt.id];
    if (typeof value !== 'string') continue;
    const cleaned = value.trim().slice(0, MAX_ANSWER_CHARS);
    if (cleaned) out[prompt.id] = cleaned;
  }
  // Unknown prompt ids are ignored, never stored.
  return Object.keys(out).length > 0 ? out : null;
}

function sanitizeReflection(
  raw: unknown,
  scenarioId: SimulationScenarioId,
): SimulationReflection | null {
  if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) return null;
  const r = raw as Record<string, unknown>;
  const answers = cleanReflectionAnswers(r.answers);
  if (!answers) return null;
  if (
    typeof r.score !== 'number' ||
    !Number.isFinite(r.score) ||
    r.score < 0 ||
    typeof r.maxScore !== 'number' ||
    !Number.isFinite(r.maxScore) ||
    r.maxScore <= 0 ||
    typeof r.outcome !== 'string' ||
    r.outcome.length === 0 ||
    typeof r.savedAtISO !== 'string' ||
    Number.isNaN(Date.parse(r.savedAtISO))
  ) {
    return null;
  }
  return {
    scenarioId,
    answers,
    score: Math.min(r.score, r.maxScore),
    maxScore: r.maxScore,
    outcome: r.outcome,
    savedAtISO: r.savedAtISO,
  };
}

/**
 * Validate an unknown persisted value into SimulationReflections.
 * Unknown scenario ids and malformed entries are dropped; a
 * missing/legacy field becomes {}.
 */
export function sanitizeSimulationReflections(raw: unknown): SimulationReflections {
  if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) return {};
  const record = raw as Record<string, unknown>;
  const out: SimulationReflections = {};
  for (const id of SIMULATION_SCENARIO_IDS) {
    const list = record[id];
    if (!Array.isArray(list)) continue;
    const cleaned = list
      .map((entry) => sanitizeReflection(entry, id))
      .filter((entry): entry is SimulationReflection => entry !== null)
      .sort((a, b) => (a.savedAtISO < b.savedAtISO ? 1 : -1))
      .slice(0, MAX_REFLECTIONS_PER_SCENARIO);
    if (cleaned.length > 0) out[id] = cleaned;
  }
  return out;
}

/**
 * Fold one saved reflection into the store. Empty answers, unknown
 * scenarios and invalid timestamps are ignored (same reference back,
 * so callers can skip a re-render). Newest first, capped.
 */
export function applySimulationReflection(
  prev: SimulationReflections,
  reflection: SimulationReflection,
): SimulationReflections {
  if (!SIMULATION_SCENARIO_IDS.includes(reflection.scenarioId)) return prev;
  const cleaned = sanitizeReflection(reflection, reflection.scenarioId);
  if (!cleaned) return prev;
  const existing = prev[reflection.scenarioId] ?? [];
  const next = [cleaned, ...existing]
    .sort((a, b) => (a.savedAtISO < b.savedAtISO ? 1 : -1))
    .slice(0, MAX_REFLECTIONS_PER_SCENARIO);
  return { ...prev, [reflection.scenarioId]: next };
}

/** The learner's most recent reflection for a scenario, if any. */
export function latestReflection(
  reflections: SimulationReflections,
  scenarioId: SimulationScenarioId,
): SimulationReflection | null {
  return reflections[scenarioId]?.[0] ?? null;
}
