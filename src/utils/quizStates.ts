/**
 * NurseVerse V3 — per-quiz state derivation (QuizzesScreen / Home).
 *
 * REAL-DATA DEFINITIONS (documented, no invented sets or dates):
 *
 * - "Completed" means mastered: best score >= QUIZ_COMPLETED_PCT (80%).
 *   This is deliberately stricter than the 70% pass mark shown on quiz
 *   cards: 70–79% passes the quiz but the set still offers "Continue"
 *   so the learner can reach mastery. A set with no attempt is
 *   "Not started"; a set with an attempt below 80% is "Continue".
 * - Tabs: the reference shows Exams / Practice / By Level, but no quiz
 *   set in the real data is labelled "Exam" (categories are
 *   "Review Quiz", "NCLEX-style" and "Specialty Quiz"). The honest
 *   mapping is: Exams = the "NCLEX-style" sets (exam simulations),
 *   Practice = everything else (Review Quiz + Specialty Quiz).
 * - "By Level" groups the 9 real sets by their real `level`
 *   (Level 4 and Level 5 only — no other levels exist in the data).
 */

import type { QuizSet } from '../data/types';

/**
 * Structural view of a quiz set: state math needs the identity and the
 * category, never the questions themselves (the index ships without them).
 */
export type QuizSetLike = {
  id: string;
  title: string;
  category: string;
  level?: number;
  /** Question count from the generated index; full sets carry `questions`. */
  questionCount?: number;
};
import type { QuizAttempt } from '../state/ProgressContext';

/** Best percentage that counts as mastering (completing) a quiz set. */
export const QUIZ_COMPLETED_PCT = 80;

/** Pass mark used on quiz cards and by HomeScreen ("Quizzes Passed"). */
export const QUIZ_PASS_PCT = 70;

export type QuizState = 'Not started' | 'Continue' | 'Completed';

export function deriveQuizState(
  attempt: QuizAttempt | undefined,
  bestPct: number | undefined,
): QuizState {
  const best = bestPct ?? attempt?.pct;
  if (best !== undefined && Number.isFinite(best) && best >= QUIZ_COMPLETED_PCT) {
    return 'Completed';
  }
  if (attempt !== undefined) return 'Continue';
  return 'Not started';
}

export type QuizTab = 'Exams' | 'Practice';

/** Exams = NCLEX-style sets (exam simulations); Practice = the rest. */
export function quizTabFor(set: QuizSetLike): QuizTab {
  return set.category === 'NCLEX-style' ? 'Exams' : 'Practice';
}

export interface QuizStats {
  totalSets: number;
  completedSets: number;
  inProgressSets: number;
  notStartedSets: number;
  /** Mean of best percentages over attempted sets; null when none attempted. */
  averageBest: number | null;
}

export function quizStats(
  sets: QuizSetLike[],
  bestScores: Record<string, number>,
  attempts: Record<string, QuizAttempt>,
): QuizStats {
  let completed = 0;
  let inProgress = 0;
  let notStarted = 0;
  let sum = 0;
  let attempted = 0;
  for (const set of sets) {
    const state = deriveQuizState(attempts[set.id], bestScores[set.id]);
    if (state === 'Completed') completed += 1;
    else if (state === 'Continue') inProgress += 1;
    else notStarted += 1;
    const best = bestScores[set.id] ?? attempts[set.id]?.pct;
    if (best !== undefined && Number.isFinite(best)) {
      sum += best;
      attempted += 1;
    }
  }
  return {
    totalSets: sets.length,
    completedSets: completed,
    inProgressSets: inProgress,
    notStartedSets: notStarted,
    averageBest: attempted === 0 ? null : Math.round(sum / attempted),
  };
}

/** First set with no attempt (in catalog order), or undefined when all attempted. */
export function nextUnattemptedSet(
  sets: QuizSetLike[],
  attempts: Record<string, QuizAttempt>,
): QuizSetLike | undefined {
  return sets.find((set) => attempts[set.id] === undefined);
}

/** Group sets by their real level, lowest level first. */
export function groupQuizSetsByLevel<T extends QuizSetLike>(
  sets: T[],
): { level: number; sets: T[] }[] {
  const map = new Map<number, T[]>();
  for (const set of sets) {
    const level = set.level ?? 0;
    const list = map.get(level) ?? [];
    list.push(set);
    map.set(level, list);
  }
  return Array.from(map.entries())
    .sort((a, b) => a[0] - b[0])
    .map(([level, list]) => ({ level, sets: list }));
}
