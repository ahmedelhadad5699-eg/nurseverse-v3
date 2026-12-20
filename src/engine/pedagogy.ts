/**
 * NurseVerse V3 — pedagogy engine (evidence-based study methods).
 *
 * Pure functions only: no React, no storage, no network. This module
 * holds the teaching-method logic that was missing from phases 1–9
 * (audit 2026-12-07):
 *
 * - Interleaving: review sessions mix topics instead of blocking all
 *   questions from one quiz set together. `interleaveByTopic` keeps
 *   each topic's internal priority order (most overdue / most missed
 *   first, as built by src/agents/reviewQueue.ts) while avoiding two
 *   same-topic items in a row whenever the counts allow it.
 * - Graded retrieval practice: flashcards are graded Again / Hard /
 *   Good / Easy, not just knew-it / still-learning, so the schedule
 *   reacts to how hard recall actually was. Scheduling is FSRS
 *   (src/engine/fsrsScheduler.ts, ts-fsrs, retention 0.9, no fuzz).
 *   The binary path in src/agents/studyCoach.ts stays untouched for
 *   compatibility; `nextReviewForGrade` writes the same CardReview
 *   shape, so persisted progress needs no migration.
 * - Mastery gates per level: a level counts as "ready to move on"
 *   only from real learner evidence — lessons completed, quiz sets
 *   attempted, and the mean of the learner's last attempt per set.
 *   Gates are advisory (every lesson stays open, per the Study Plan
 *   design decision); they tell the learner honestly what is missing
 *   instead of locking content.
 *
 * Already live before this module (do not duplicate): SM-2 card
 * scheduling + due queue (agents/studyCoach), missed-question spaced
 * repetition ladder 1→3→7→21→45 (agents/reviewQueue), immediate
 * explanatory feedback (QuizRunner + Review screens), case-based
 * learning (ClinicalCases / GeneratedCase / lesson scenarios),
 * adaptive diagnostic pathway (diagnostic/pathway), simulation
 * debrief scoring (simulation/*Engine score functions).
 */

import type { CardReview } from '../agents/studyCoach';
import { nextReviewWithFsrs } from './fsrsScheduler';
import type { FsrsGrade } from './fsrsScheduler';

// ---------------------------------------------------------------------------
// Interleaving
// ---------------------------------------------------------------------------

/**
 * Reorder `items` so topics alternate. Within a topic the original
 * order is preserved (callers pass priority order). Round-robin over
 * topics in first-appearance order — the highest-priority topic leads
 * each cycle, every topic appears early, and the result is
 * deterministic. When one topic dominates, same-topic neighbours are
 * unavoidable and appear only after the other topics run out.
 */
export function interleaveByTopic<T>(items: readonly T[], topicOf: (item: T) => string): T[] {
  const queues = new Map<string, T[]>();
  const firstSeen: string[] = [];
  for (const item of items) {
    const topic = topicOf(item);
    const queue = queues.get(topic);
    if (queue) queue.push(item);
    else {
      queues.set(topic, [item]);
      firstSeen.push(topic);
    }
  }
  // Index cursors, not Array.shift(): shift() is O(queue length), which
  // made interleaving a large due queue quadratic on a phone.
  const cursors = new Map<string, number>(firstSeen.map((topic) => [topic, 0]));
  const out: T[] = [];
  while (out.length < items.length) {
    for (const topic of firstSeen) {
      const queue = queues.get(topic)!;
      const cursor = cursors.get(topic)!;
      if (cursor < queue.length) {
        out.push(queue[cursor]);
        cursors.set(topic, cursor + 1);
      }
    }
  }
  return out;
}

/** Distinct topics in a set of items (for honest "mixed across N sets" labels). */
export function topicCount<T>(items: readonly T[], topicOf: (item: T) => string): number {
  return new Set(items.map(topicOf)).size;
}

// ---------------------------------------------------------------------------
// Graded retrieval practice (FSRS grades for flashcards)
// ---------------------------------------------------------------------------

/**
 * How recall felt, graded by the learner after flipping the card:
 * again = could not recall, hard = recalled with real effort,
 * good = recalled normally, easy = instant recall.
 */
export type RecallGrade = FsrsGrade;

export const RECALL_GRADES: readonly RecallGrade[] = ['again', 'hard', 'good', 'easy'];

/**
 * Next card schedule after a graded recall, computed by FSRS
 * (src/engine/fsrsScheduler.ts) and returned in the same CardReview
 * shape as the binary scheduler, so persisted progress needs no
 * migration:
 * - again: lapse — repetitions reset, due again today, ease drops
 *   (re-derived from the raised FSRS difficulty).
 * - hard / good / easy: FSRS interval for that rating at 0.9 target
 *   retention — hard shortest, easy longest — capped at 180 days.
 */
export function nextReviewForGrade(
  prev: CardReview | undefined,
  cardId: string,
  grade: RecallGrade,
  today: string,
): CardReview {
  return nextReviewWithFsrs(prev, cardId, grade, today);
}

// ---------------------------------------------------------------------------
// Mastery gates per level (advisory, evidence-based)
// ---------------------------------------------------------------------------

/**
 * Gate thresholds. A level is "ready" when the learner has completed
 * at least 80% of its lessons, attempted at least half of its quiz
 * sets, and averages at least 80% on the last attempt of each
 * attempted set. These are study-guidance thresholds, not a
 * certification or pass guarantee, and the UI labels them as such.
 */
export const MASTERY_GATE = {
  lessonCompletionPct: 80,
  quizCoveragePct: 50,
  quizMeanPct: 80,
} as const;

export interface GateLessonRef {
  id: string;
  level: number;
  levelName: string;
}

export interface GateQuizRef {
  id: string;
  level?: number;
}

export interface GateAttemptRef {
  setId: string;
  pct: number;
}

export interface GateReviewRef {
  setId: string;
  dueDay: string;
}

export type MasteryGateStatus = 'not-started' | 'building' | 'ready';

export interface LevelMasteryGate {
  level: number;
  levelName: string;
  lessonsTotal: number;
  lessonsCompleted: number;
  lessonCompletionPct: number;
  quizSetsTotal: number;
  quizSetsAttempted: number;
  quizCoveragePct: number;
  /** Mean last-attempt pct across attempted sets in the level; null = no attempts. */
  quizMeanPct: number | null;
  /** Missed questions from this level's sets that are due for review now. */
  dueReviewCount: number;
  status: MasteryGateStatus;
  /** Human-readable missing pieces, empty when ready. English first. */
  missing: string[];
  missingAr: string[];
}

export interface MasteryGateInput {
  lessons: readonly GateLessonRef[];
  quizSets: readonly GateQuizRef[];
  completedLessonIds: ReadonlySet<string> | readonly string[];
  /** Last attempt per set (ProgressContext quizAttempts values). */
  quizAttempts: readonly GateAttemptRef[];
  /** Tracked missed questions (ProgressContext reviewItems values). */
  reviewItems: readonly GateReviewRef[];
  /** 'YYYY-MM-DD' — review items due on or before this day count as due. */
  today: string;
}

function pctOf(part: number, total: number): number {
  // Floor, never round: 79.6% of lessons must not read as 80% and pass
  // the 80% mastery gate. Displayed percentages never overstate.
  return total <= 0 ? 0 : Math.floor((part / total) * 100);
}

/**
 * One gate per level present in `lessons`, in level order. Quiz sets
 * without a level (legacy/specialty sets) belong to no gate. All
 * numbers come from the learner's own recorded progress.
 */
export function levelMasteryGates(input: MasteryGateInput): LevelMasteryGate[] {
  const completed =
    input.completedLessonIds instanceof Set
      ? input.completedLessonIds
      : new Set(input.completedLessonIds);
  // Clamp corrupt/out-of-range stored percentages: a pct of 150 must not
  // inflate the mastery mean past the gate.
  const attemptBySet = new Map(
    input.quizAttempts.map((a) => [a.setId, Math.min(100, Math.max(0, a.pct))]),
  );
  const setLevel = new Map<string, number>();
  for (const set of input.quizSets) {
    if (typeof set.level === 'number') setLevel.set(set.id, set.level);
  }

  const levels = new Map<number, { levelName: string; lessons: GateLessonRef[] }>();
  for (const lesson of input.lessons) {
    const entry = levels.get(lesson.level);
    if (entry) entry.lessons.push(lesson);
    else levels.set(lesson.level, { levelName: lesson.levelName, lessons: [lesson] });
  }

  return Array.from(levels.entries())
    .sort((a, b) => a[0] - b[0])
    .map(([level, { levelName, lessons }]) => {
      const uniqueLessons = Array.from(new Map(lessons.map((l) => [l.id, l])).values());
      const lessonsCompleted = uniqueLessons.filter((l) => completed.has(l.id)).length;
      const lessonCompletionPct = pctOf(lessonsCompleted, uniqueLessons.length);

      const levelSets = Array.from(
        new Map(input.quizSets.filter((s) => s.level === level).map((s) => [s.id, s])).values(),
      );
      const attemptedPcts = levelSets
        .map((s) => attemptBySet.get(s.id))
        .filter((pct): pct is number => typeof pct === 'number' && Number.isFinite(pct));
      const quizCoveragePct = pctOf(attemptedPcts.length, levelSets.length);
      const quizMeanPct =
        attemptedPcts.length === 0
          ? null
          : Math.floor(attemptedPcts.reduce((sum, pct) => sum + pct, 0) / attemptedPcts.length);

      const dueReviewCount = input.reviewItems.filter(
        (item) => setLevel.get(item.setId) === level && item.dueDay <= input.today,
      ).length;

      const missing: string[] = [];
      const missingAr: string[] = [];
      if (lessonCompletionPct < MASTERY_GATE.lessonCompletionPct) {
        missing.push(
          `Complete ${MASTERY_GATE.lessonCompletionPct}% of lessons (now ${lessonCompletionPct}%)`,
        );
        missingAr.push(
          `أكمل ${MASTERY_GATE.lessonCompletionPct}٪ من الدروس (حالياً ${lessonCompletionPct}٪)`,
        );
      }
      if (levelSets.length > 0 && quizCoveragePct < MASTERY_GATE.quizCoveragePct) {
        missing.push(
          `Attempt ${MASTERY_GATE.quizCoveragePct}% of quiz sets (now ${quizCoveragePct}%)`,
        );
        missingAr.push(
          `حاول ${MASTERY_GATE.quizCoveragePct}٪ من مجموعات الاختبار (حالياً ${quizCoveragePct}٪)`,
        );
      }
      if (quizMeanPct === null) {
        if (levelSets.length > 0) {
          missing.push('Take a quiz in this level to measure mastery');
          missingAr.push('حل اختباراً في هذا المستوى لقياس الإتقان');
        }
      } else if (quizMeanPct < MASTERY_GATE.quizMeanPct) {
        missing.push(`Raise quiz average to ${MASTERY_GATE.quizMeanPct}% (now ${quizMeanPct}%)`);
        missingAr.push(
          `ارفع متوسط الاختبارات إلى ${MASTERY_GATE.quizMeanPct}٪ (حالياً ${quizMeanPct}٪)`,
        );
      }

      const started = lessonsCompleted > 0 || attemptedPcts.length > 0 || dueReviewCount > 0;
      const status: MasteryGateStatus =
        missing.length === 0 ? 'ready' : started ? 'building' : 'not-started';

      return {
        level,
        levelName,
        lessonsTotal: uniqueLessons.length,
        lessonsCompleted,
        lessonCompletionPct,
        quizSetsTotal: levelSets.length,
        quizSetsAttempted: attemptedPcts.length,
        quizCoveragePct,
        quizMeanPct,
        dueReviewCount,
        status,
        missing,
        missingAr,
      };
    });
}

/**
 * The gate to focus on next: the first level that is not ready yet
 * (levels are sequential teaching order), or null when every level
 * with lessons is ready.
 */
export function currentMasteryGate(gates: readonly LevelMasteryGate[]): LevelMasteryGate | null {
  return gates.find((gate) => gate.status !== 'ready') ?? null;
}
