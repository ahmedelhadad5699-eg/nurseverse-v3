/**
 * NurseVerse V3 — adaptive difficulty, streaks and leagues (Phase 14).
 *
 * Pure functions only: no React, no storage, no network. Everything is
 * derived from the learner's own recorded progress (ProgressContext):
 *
 * - Adaptive difficulty reads the last attempt per quiz set
 *   (`quizAttempts` values: score / total / pct / dateISO) and turns
 *   recent weighted accuracy into a difficulty band plus a concrete
 *   next-question difficulty recommendation. With too little evidence
 *   it says so ('calibrating') instead of pretending to know.
 * - Streaks read real `activityDays` ('YYYY-MM-DD'). A freeze can cover
 *   a missed day inside an otherwise live streak; freezes are an
 *   explicit input (earned entitlement minus persisted use is the
 *   caller's bookkeeping), never silently invented or resurrected here.
 * - Leagues read real XP only (src/data/xp.ts: 10 XP per correct answer
 *   in the latest attempt of each set + 20 XP per completed lesson).
 *   This is a solo league: tiers describe the learner's own XP, there
 *   are no other learners, ranks or leaderboard entries on this device,
 *   and the labels say exactly that.
 */

import { addDays } from '../agents/studyCoach';
import { totalXp } from '../data/xp';

// ---------------------------------------------------------------------------
// Adaptive difficulty
// ---------------------------------------------------------------------------

/** Subset of ProgressContext QuizAttempt this module consumes. */
export interface AttemptRef {
  score: number;
  total: number;
  pct: number;
  /** ISO timestamp of the attempt. */
  dateISO: string;
}

export type DifficultyBand =
  | 'calibrating'
  | 'foundation'
  | 'building'
  | 'proficient'
  | 'advanced';

/** Questions needed before accuracy is treated as a real signal. */
export const MIN_QUESTIONS_FOR_BAND = 10;
/** How many of the most recent attempts count as "recent". */
export const RECENT_ATTEMPT_WINDOW = 5;

export interface RecentAccuracy {
  /** Weighted accuracy 0–100 across the window; null = no usable attempts. */
  accuracyPct: number | null;
  questionsAnswered: number;
  attemptsUsed: number;
  /** pct of the single most recent attempt; null = none. */
  lastAttemptPct: number | null;
}

function isUsableAttempt(a: AttemptRef): boolean {
  return (
    Number.isFinite(a.score) &&
    Number.isFinite(a.total) &&
    a.total > 0 &&
    a.score >= 0 &&
    a.score <= a.total &&
    typeof a.dateISO === 'string' &&
    a.dateISO.length > 0
  );
}

/**
 * Weighted accuracy over the most recent attempts (by dateISO).
 * Weighting by questions answered keeps a 2-question set from
 * outweighing a 30-question set.
 */
export function recentAccuracy(
  attempts: readonly AttemptRef[],
  windowSize: number = RECENT_ATTEMPT_WINDOW,
): RecentAccuracy {
  const usable = attempts
    .filter(isUsableAttempt)
    .sort((a, b) => (a.dateISO < b.dateISO ? 1 : a.dateISO > b.dateISO ? -1 : 0))
    .slice(0, Math.max(1, Math.floor(windowSize) || RECENT_ATTEMPT_WINDOW));
  if (usable.length === 0) {
    return { accuracyPct: null, questionsAnswered: 0, attemptsUsed: 0, lastAttemptPct: null };
  }
  const correct = usable.reduce((sum, a) => sum + a.score, 0);
  const questions = usable.reduce((sum, a) => sum + a.total, 0);
  return {
    accuracyPct: Math.round((correct / questions) * 100),
    questionsAnswered: questions,
    attemptsUsed: usable.length,
    lastAttemptPct: Math.round(usable[0].pct),
  };
}

/**
 * Difficulty band from recent accuracy. Below MIN_QUESTIONS_FOR_BAND
 * answered questions the honest answer is 'calibrating', whatever the
 * percentage happens to be.
 */
export function difficultyBandFor(
  accuracyPct: number | null,
  questionsAnswered: number,
): DifficultyBand {
  if (accuracyPct === null || !Number.isFinite(accuracyPct) || questionsAnswered < MIN_QUESTIONS_FOR_BAND) {
    return 'calibrating';
  }
  if (accuracyPct < 50) return 'foundation';
  if (accuracyPct < 70) return 'building';
  if (accuracyPct < 85) return 'proficient';
  return 'advanced';
}

export const BAND_LABELS: Record<DifficultyBand, { en: string; ar: string }> = {
  calibrating: { en: 'Calibrating', ar: 'جارٍ المعايرة' },
  foundation: { en: 'Foundation', ar: 'الأساسيات' },
  building: { en: 'Building', ar: 'قيد البناء' },
  proficient: { en: 'Proficient', ar: 'متمكن' },
  advanced: { en: 'Advanced', ar: 'متقدم' },
};

export type DifficultyDirection = 'calibrate' | 'ease' | 'hold' | 'stretch';

export interface DifficultyRecommendation {
  band: DifficultyBand;
  /** Recommended difficulty of the next question, 1 (easiest) – 5 (hardest). */
  targetDifficulty: 1 | 2 | 3 | 4 | 5;
  direction: DifficultyDirection;
  accuracyPct: number | null;
  questionsAnswered: number;
  rationale: string;
  rationaleAr: string;
}

/**
 * Next-question difficulty from recent accuracy: ease off when the
 * learner is struggling, hold in the productive middle, stretch when
 * recent answers show headroom. A near-perfect last attempt inside a
 * proficient/advanced band stretches one step further (capped at 5).
 */
export function nextQuestionDifficulty(attempts: readonly AttemptRef[]): DifficultyRecommendation {
  const recent = recentAccuracy(attempts);
  const band = difficultyBandFor(recent.accuracyPct, recent.questionsAnswered);
  const base = {
    band,
    accuracyPct: recent.accuracyPct,
    questionsAnswered: recent.questionsAnswered,
  };
  switch (band) {
    case 'calibrating':
      return {
        ...base,
        targetDifficulty: 2,
        direction: 'calibrate',
        rationale: `Answer ${MIN_QUESTIONS_FOR_BAND} questions so difficulty can adapt to you (so far ${recent.questionsAnswered}).`,
        rationaleAr: `أجب عن ${MIN_QUESTIONS_FOR_BAND} أسئلة حتى تتكيّف الصعوبة معك (حتى الآن ${recent.questionsAnswered}).`,
      };
    case 'foundation':
      return {
        ...base,
        targetDifficulty: 1,
        direction: 'ease',
        rationale: `Recent accuracy is ${recent.accuracyPct}% — next questions step down to rebuild the basics.`,
        rationaleAr: `دقتك الأخيرة ${recent.accuracyPct}٪ — الأسئلة التالية أخف لإعادة بناء الأساسيات.`,
      };
    case 'building':
      return {
        ...base,
        targetDifficulty: 3,
        direction: 'hold',
        rationale: `Recent accuracy is ${recent.accuracyPct}% — stay at this level until it feels steady.`,
        rationaleAr: `دقتك الأخيرة ${recent.accuracyPct}٪ — ابقَ عند هذا المستوى حتى يثبت.`,
      };
    case 'proficient':
    case 'advanced': {
      const hotStreak = (recent.lastAttemptPct ?? 0) >= 90;
      const target = (band === 'advanced' || hotStreak ? 5 : 4) as 4 | 5;
      return {
        ...base,
        targetDifficulty: target,
        direction: 'stretch',
        rationale: `Recent accuracy is ${recent.accuracyPct}% — next questions step up to stretch you.`,
        rationaleAr: `دقتك الأخيرة ${recent.accuracyPct}٪ — الأسئلة التالية أصعب لتحدّيك.`,
      };
    }
  }
}

// ---------------------------------------------------------------------------
// Streaks with freezes
// ---------------------------------------------------------------------------

const DAY_RE = /^\d{4}-\d{2}-\d{2}$/;

function isValidDay(day: string): boolean {
  if (!DAY_RE.test(day)) return false;
  const d = new Date(`${day}T00:00:00.000Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === day;
}

/** Valid, de-duplicated activity days on or before today, sorted. */
function cleanDays(activityDays: readonly string[], today: string): string[] {
  return Array.from(new Set(activityDays.filter((d) => isValidDay(d) && d <= today))).sort();
}

/** Longest run of consecutive active days in the whole history. */
export function bestStreakDays(activityDays: readonly string[], today: string): number {
  const days = new Set(cleanDays(activityDays, today));
  let best = 0;
  for (const day of days) {
    if (days.has(addDays(day, -1))) continue;
    let run = 0;
    let cursor = day;
    while (days.has(cursor)) {
      run += 1;
      cursor = addDays(cursor, 1);
    }
    if (run > best) best = run;
  }
  return best;
}

/**
 * Freeze entitlement earned from real history: one freeze per full
 * 7-day run ever completed, capped at 3. This is the earned total —
 * the caller subtracts freezes already spent (persisted use) and
 * passes the remainder as `freezesAvailable` to streakWithFreeze.
 */
export function freezesEarned(activityDays: readonly string[], today: string): number {
  return Math.min(3, Math.floor(bestStreakDays(activityDays, today) / 7));
}

export interface StreakState {
  /** Consecutive active days ending today/yesterday, freezes excluded. */
  currentStreak: number;
  /** Span of the live streak including freeze-covered missed days. */
  streakSpanDays: number;
  bestStreak: number;
  activeToday: boolean;
  /** A live streak exists but today is not active yet. */
  atRisk: boolean;
  freezesUsed: number;
  freezesRemaining: number;
  /** Missed days this computation covered with a freeze, newest first. */
  frozenDays: string[];
  lastActiveDay: string | null;
}

/**
 * Current streak from real activity days. Anchored at today, or at
 * yesterday when today is not active yet (same convention as
 * agents/progressAgent.computeStreak). Walking backwards, a missed
 * day inside the streak is covered by a freeze while freezes remain;
 * the first uncovered miss ends the streak. A freeze never creates a
 * streak from nothing and never covers today itself — today can still
 * be earned by studying.
 */
export function streakWithFreeze(
  activityDays: readonly string[],
  today: string,
  freezesAvailable: number = 0,
): StreakState {
  const days = new Set(cleanDays(activityDays, today));
  const sorted = Array.from(days).sort();
  const lastActiveDay = sorted.length > 0 ? sorted[sorted.length - 1] : null;
  const activeToday = days.has(today);
  const best = bestStreakDays(activityDays, today);
  let freezesRemaining = Math.max(0, Math.floor(freezesAvailable) || 0);

  let cursor = activeToday ? today : addDays(today, -1);
  let currentStreak = 0;
  let streakSpanDays = 0;
  const frozenDays: string[] = [];

  // The anchor day itself must be active; freezes only bridge gaps
  // inside a streak that is already alive.
  if (days.has(cursor)) {
    while (true) {
      if (days.has(cursor)) {
        currentStreak += 1;
        streakSpanDays += 1;
        cursor = addDays(cursor, -1);
      } else if (freezesRemaining > 0 && days.has(addDays(cursor, -1))) {
        // Missed day with real activity on the far side: freeze it.
        freezesRemaining -= 1;
        frozenDays.push(cursor);
        streakSpanDays += 1;
        cursor = addDays(cursor, -1);
      } else {
        break;
      }
    }
  }

  return {
    currentStreak,
    streakSpanDays,
    bestStreak: Math.max(best, currentStreak),
    activeToday,
    atRisk: currentStreak > 0 && !activeToday,
    freezesUsed: frozenDays.length,
    freezesRemaining,
    frozenDays,
    lastActiveDay,
  };
}

// ---------------------------------------------------------------------------
// Solo leagues from real XP
// ---------------------------------------------------------------------------

export type LeagueTierId = 'bronze' | 'silver' | 'gold' | 'platinum' | 'diamond' | 'master';

export interface LeagueTier {
  id: LeagueTierId;
  name: string;
  nameAr: string;
  /** Real XP required to enter this tier. */
  minXp: number;
}

export const LEAGUE_TIERS: readonly LeagueTier[] = [
  { id: 'bronze', name: 'Bronze League', nameAr: 'الدوري البرونزي', minXp: 0 },
  { id: 'silver', name: 'Silver League', nameAr: 'الدوري الفضي', minXp: 500 },
  { id: 'gold', name: 'Gold League', nameAr: 'الدوري الذهبي', minXp: 1500 },
  { id: 'platinum', name: 'Platinum League', nameAr: 'الدوري البلاتيني', minXp: 3500 },
  { id: 'diamond', name: 'Diamond League', nameAr: 'الدوري الماسي', minXp: 7500 },
  { id: 'master', name: 'Master League', nameAr: 'دوري الأساتذة', minXp: 15000 },
];

export interface LeagueState {
  tier: LeagueTier;
  nextTier: LeagueTier | null;
  /** The learner's real XP (clamped at 0). */
  xp: number;
  /** XP still needed for the next tier; null at the top tier. */
  xpToNextTier: number | null;
  /** 0–100 progress from this tier's floor to the next tier (100 at top). */
  progressPct: number;
  /** Always true on-device: tiers rank the learner against XP floors only. */
  solo: true;
  soloNote: string;
  soloNoteAr: string;
}

const SOLO_NOTE =
  'Solo league: your tier comes from your own XP only — no other learners are ranked on this device.';
const SOLO_NOTE_AR =
  'دوري فردي: مستواك من نقاطك أنت فقط — لا يوجد متعلمون آخرون مصنّفون على هذا الجهاز.';

/** League tier for a real XP total. Negative/NaN XP counts as 0. */
export function leagueForXp(xp: number): LeagueState {
  const safeXp = Number.isFinite(xp) ? Math.max(0, Math.floor(xp)) : 0;
  let index = 0;
  for (let i = 0; i < LEAGUE_TIERS.length; i += 1) {
    if (safeXp >= LEAGUE_TIERS[i].minXp) index = i;
  }
  const tier = LEAGUE_TIERS[index];
  const nextTier = index + 1 < LEAGUE_TIERS.length ? LEAGUE_TIERS[index + 1] : null;
  const progressPct = nextTier
    ? Math.min(100, Math.round(((safeXp - tier.minXp) / (nextTier.minXp - tier.minXp)) * 100))
    : 100;
  return {
    tier,
    nextTier,
    xp: safeXp,
    xpToNextTier: nextTier ? nextTier.minXp - safeXp : null,
    progressPct,
    solo: true,
    soloNote: SOLO_NOTE,
    soloNoteAr: SOLO_NOTE_AR,
  };
}

/**
 * League straight from ProgressContext fields, using the existing XP
 * derivation (src/data/xp.ts) so the number always matches Profile.
 */
export function leagueForProgress(
  quizAttempts: Record<string, { score: number }> | undefined,
  completedLessonCount: number,
): LeagueState {
  return leagueForXp(totalXp(quizAttempts, completedLessonCount));
}

// ---------------------------------------------------------------------------
// Combined summary for UI
// ---------------------------------------------------------------------------

export interface AdaptiveSummaryInput {
  /** ProgressContext activityDays. */
  activityDays: readonly string[];
  /** ProgressContext quizAttempts (last attempt per set). */
  quizAttempts: Record<string, AttemptRef>;
  /** ProgressContext completedLessonIds.size. */
  completedLessonCount: number;
  /** 'YYYY-MM-DD'. */
  today: string;
  /** Earned freezes minus persisted spent freezes; default 0. */
  freezesAvailable?: number;
}

/* ------------------------------------------------------------------ */
/* Weekly rhythm + next-freeze progress (Phase 15)                     */
/* ------------------------------------------------------------------ */

/** Suggested study rhythm: active on 5 of the last 7 days. A target
 *  the UI labels as suggested — never presented as learner data. */
export const WEEKLY_GOAL_DAYS = 5;

export interface WeeklyActivity {
  /** Oldest → today, one entry per day of the last 7 days. */
  days: { day: string; active: boolean }[];
  activeDays: number;
  goalDays: number;
  goalMet: boolean;
}

/** Real activity over the last 7 days including today. */
export function weeklyActivity(
  activityDays: readonly string[],
  today: string,
): WeeklyActivity {
  const active = new Set(cleanDays(activityDays, today));
  const days = Array.from({ length: 7 }, (_, i) => {
    const day = addDays(today, i - 6);
    return { day, active: active.has(day) };
  });
  const activeDays = days.filter((d) => d.active).length;
  return {
    days,
    activeDays,
    goalDays: WEEKLY_GOAL_DAYS,
    goalMet: activeDays >= WEEKLY_GOAL_DAYS,
  };
}

/**
 * Streak days still needed to earn the next freeze (one freeze per
 * full 7-day best streak, capped at 3 earned — see freezesEarned).
 * Null when the cap is already reached.
 */
export function daysToNextFreeze(
  activityDays: readonly string[],
  today: string,
): number | null {
  const earned = freezesEarned(activityDays, today);
  if (earned >= 3) return null;
  return (earned + 1) * 7 - bestStreakDays(activityDays, today);
}

export interface AdaptiveSummary {
  recommendation: DifficultyRecommendation;
  streak: StreakState;
  league: LeagueState;
  weekly: WeeklyActivity;
  daysToNextFreeze: number | null;
}

export function adaptiveSummary(input: AdaptiveSummaryInput): AdaptiveSummary {
  return {
    recommendation: nextQuestionDifficulty(Object.values(input.quizAttempts)),
    streak: streakWithFreeze(input.activityDays, input.today, input.freezesAvailable ?? 0),
    league: leagueForProgress(input.quizAttempts, input.completedLessonCount),
    weekly: weeklyActivity(input.activityDays, input.today),
    daysToNextFreeze: daysToNextFreeze(input.activityDays, input.today),
  };
}
