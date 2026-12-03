/**
 * NurseVerse V3 — Progress agent.
 *
 * Pure functions only: no React, no storage, no network. The agent
 * turns stored progress into streaks, milestones, an overall score
 * and exactly one concrete next action for the Home screen.
 */

import { daysBetween } from './studyCoach';

export interface ProgressSnapshot {
  completedLessonIds: string[];
  totalLessons: number;
  /** setId → best percentage (0–100). */
  quizBestScores: Record<string, number>;
  /** deckId → { known, total }. */
  flashcardMastery: Record<string, { known: number; total: number }>;
  /** 'YYYY-MM-DD' days with any learning activity, any order. */
  activityDays: string[];
}

/**
 * Consecutive active days ending today (or yesterday, if today has
 * no activity yet — the streak is still alive until the day ends).
 */
export function computeStreak(activityDays: string[], today: string): number {
  if (activityDays.length === 0) return 0;
  const days = new Set(activityDays);
  let streak = 0;
  // Start from today, or yesterday when today is not active yet.
  let cursor = days.has(today) ? today : addDays(today, -1);
  if (!days.has(cursor)) return 0;
  while (days.has(cursor)) {
    streak += 1;
    cursor = addDays(cursor, -1);
  }
  return streak;
}

function addDays(day: string, n: number): string {
  const d = new Date(`${day}T00:00:00.000Z`);
  return new Date(d.getTime() + n * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

/**
 * Overall progress, weighted so no single area can fake completion:
 * lessons 50%, quiz best scores 25%, flashcard mastery 25%.
 */
export function overallProgress(snapshot: ProgressSnapshot): number {
  const lessonPart =
    snapshot.totalLessons > 0
      ? snapshot.completedLessonIds.length / snapshot.totalLessons
      : 0;
  const quizScores = Object.values(snapshot.quizBestScores);
  const quizPart =
    quizScores.length > 0
      ? quizScores.reduce((sum, s) => sum + s, 0) / quizScores.length / 100
      : 0;
  const decks = Object.values(snapshot.flashcardMastery);
  const flashPart =
    decks.length > 0
      ? decks.reduce((sum, m) => sum + (m.total > 0 ? m.known / m.total : 0), 0) /
        decks.length
      : 0;
  return Math.round((lessonPart * 0.5 + quizPart * 0.25 + flashPart * 0.25) * 100);
}

export interface Milestone {
  /** Next milestone percentage (25, 50, 75 or 100). */
  next: number;
  /** Lessons still needed to reach it. */
  lessonsRemaining: number;
}

/** The next 25/50/75/100% lesson milestone, or null at 100%. */
export function nextMilestone(completed: number, total: number): Milestone | null {
  if (total <= 0) return null;
  const pct = (completed / total) * 100;
  for (const target of [25, 50, 75, 100]) {
    if (pct < target) {
      return {
        next: target,
        lessonsRemaining: Math.max(0, Math.ceil((target / 100) * total) - completed),
      };
    }
  }
  return null;
}

export type NextActionKind = 'review' | 'lesson' | 'quiz' | 'streak';

export interface NextAction {
  kind: NextActionKind;
  title: string;
  titleAr: string;
  detail: string;
  route: string;
  params?: Record<string, string | boolean>;
}

export interface NextActionInput {
  dueCount: number;
  firstDueDeckId?: string;
  nextLesson?: { id: string; title: string };
  weakestQuizSet?: { id: string; title: string };
  streak: number;
}

/**
 * Exactly one next action, in priority order:
 * overdue reviews first, then the next lesson, then retrying the
 * weakest quiz, then keeping the streak alive.
 */
export function nextAction(input: NextActionInput): NextAction {
  if (input.dueCount > 0 && input.firstDueDeckId) {
    return {
      kind: 'review',
      title: `Review ${input.dueCount} due card${input.dueCount === 1 ? '' : 's'}`,
      titleAr: `راجع ${input.dueCount} بطاقة مستحقة`,
      detail: 'Spaced repetition is due — a few minutes now locks it in.',
      route: 'FlashcardDeck',
      params: { deckId: input.firstDueDeckId, reviewOnly: true },
    };
  }
  if (input.nextLesson) {
    return {
      kind: 'lesson',
      title: `Continue: ${input.nextLesson.title}`,
      titleAr: 'واصل الدرس التالي',
      detail: 'Your next lesson is ready.',
      route: 'LessonDetail',
      params: { lessonId: input.nextLesson.id },
    };
  }
  if (input.weakestQuizSet) {
    return {
      kind: 'quiz',
      title: `Retry: ${input.weakestQuizSet.title}`,
      titleAr: 'أعد الاختبار الأضعف',
      detail: 'Your lowest score — the missed questions come first this time.',
      route: 'QuizRunner',
      params: { setId: input.weakestQuizSet.id },
    };
  }
  return {
    kind: 'streak',
    title:
      input.streak > 0
        ? `Keep your ${input.streak}-day streak alive`
        : 'Start your first study streak',
    titleAr: 'حافظ على سلسلة أيام المذاكرة',
    detail: 'Open any lesson or deck — today counts.',
    route: 'Learn',
  };
}

/** Re-exported for tests that reason about gaps between active days. */
export { daysBetween };
