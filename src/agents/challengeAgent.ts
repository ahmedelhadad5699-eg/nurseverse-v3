// NurseVerse V3 — Challenge agent.
//
// Pure functions only: no React, no network. The agent picks the
// deterministic daily challenge from the date, measures the real
// streak from activityDays (ProgressContext), and derives badges
// ONLY from real completions and real activity — never invented.
// Challenge completions persist in AsyncStorage under
// '@nurseverse/challenges/v1' via the small load/save helpers below;
// the Challenges screen also auto-records a daily completion when
// the learner actually finishes that day's quiz set.
// AsyncStorage is loaded lazily inside load/save only: a top-level
// import breaks Jest (native module) for the pure functions in this
// file, and the storage helpers are the only part that needs it.
type AsyncStorageLike = {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
};

function getStorage(): AsyncStorageLike {
  const mod = require('@react-native-async-storage/async-storage');
  return (mod.default ?? mod) as AsyncStorageLike;
}
import { DECK_INDEX, QUIZ_INDEX } from '../data/lessonIndex';
import { dayString } from './studyCoach';
import { computeStreak } from './progressAgent';

export const CHALLENGES_STORAGE_KEY = '@nurseverse/challenges/v1';

export type ChallengeKind = 'daily' | 'streak' | 'weekly';

export interface ChallengeCompletion {
  /** e.g. 'daily-2026-12-03' or 'streak-7'. */
  id: string;
  kind: ChallengeKind;
  /** 'YYYY-MM-DD' the challenge was completed. */
  day: string;
  title: string;
  titleAr: string;
  /** Percentage scored, when the challenge was a quiz run. */
  scorePct?: number;
}

export interface ChallengeStore {
  completions: ChallengeCompletion[];
}

export const EMPTY_CHALLENGE_STORE: ChallengeStore = { completions: [] };

export interface DailyChallenge {
  day: string;
  /** Deterministic pick for this day. */
  quizSetId: string;
  quizTitle: string;
  deckId: string;
  deckTitle: string;
  /** 'daily-YYYY-MM-DD' — the completion id when it is finished. */
  completionId: string;
}

/** Small deterministic hash of a 'YYYY-MM-DD' string. */
export function hashDay(day: string): number {
  let hash = 0;
  for (let i = 0; i < day.length; i += 1) {
    hash = (hash * 31 + day.charCodeAt(i)) >>> 0;
  }
  return hash;
}

/**
 * The daily challenge for a day: the quiz set and flashcard deck are
 * picked deterministically from the date, so the same day always
 * gives the same challenge and tomorrow gives a different one.
 */
export function dailyChallengeFor(date: Date): DailyChallenge {
  const day = dayString(date);
  const hash = hashDay(day);
  const quizSet = QUIZ_INDEX[hash % QUIZ_INDEX.length];
  const deck = DECK_INDEX[(hash >> 4) % DECK_INDEX.length];
  return {
    day,
    quizSetId: quizSet?.id ?? '',
    quizTitle: quizSet?.title ?? '',
    deckId: deck?.id ?? '',
    deckTitle: deck?.title ?? '',
    completionId: `daily-${day}`,
  };
}

/** Longest run of consecutive active days in the whole history. */
export function longestStreak(activityDays: string[]): number {
  if (activityDays.length === 0) return 0;
  const days = new Set(activityDays);
  let best = 0;
  for (const day of days) {
    // Only start counting at the first day of a run.
    const prev = new Date(`${day}T00:00:00.000Z`).getTime() - 24 * 60 * 60 * 1000;
    const prevDay = new Date(prev).toISOString().slice(0, 10);
    if (days.has(prevDay)) continue;
    let run = 0;
    let cursor = day;
    while (days.has(cursor)) {
      run += 1;
      cursor = new Date(new Date(`${cursor}T00:00:00.000Z`).getTime() + 24 * 60 * 60 * 1000)
        .toISOString()
        .slice(0, 10);
    }
    if (run > best) best = run;
  }
  return best;
}

export interface StreakChallenge {
  /** Consecutive active days ending today (or yesterday if today is not active yet). */
  currentStreak: number;
  bestStreak: number;
  /** The streak target the screen shows progress towards. */
  targetDays: number;
  /** 0–100 progress towards the target, from the current streak. */
  progressPct: number;
  /** Days still needed to reach the target (0 when reached). */
  daysToGo: number;
}

export function streakChallengeFor(
  activityDays: string[],
  today: string,
  targetDays = 7,
): StreakChallenge {
  const currentStreak = computeStreak(activityDays, today);
  const bestStreak = Math.max(longestStreak(activityDays), currentStreak);
  const progressPct = Math.min(100, Math.round((currentStreak / targetDays) * 100));
  return {
    currentStreak,
    bestStreak,
    targetDays,
    progressPct,
    daysToGo: Math.max(0, targetDays - currentStreak),
  };
}

export interface ChallengeBadge {
  id: string;
  title: string;
  titleAr: string;
  earned: boolean;
  /** The real fact the badge is based on. */
  detail: string;
  detailAr: string;
}

/**
 * Badges earned ONLY from real evidence: a stored completion, or a
 * streak actually present in activityDays. Nothing is awarded for
 * opening the screen.
 */
export interface BadgeEvidence {
  quizBestScores?: Record<string, number>;
  completedLessonCount?: number;
}

export function badgesFor(
  store: ChallengeStore,
  activityDays: string[],
  today: string,
  evidence: BadgeEvidence = {},
): ChallengeBadge[] {
  const best = Math.max(longestStreak(activityDays), computeStreak(activityDays, today));
  const dailyDoneToday = store.completions.some((c) => c.kind === 'daily' && c.day === today);
  const anyCompletion = store.completions.length > 0;
  const dailyCount = store.completions.filter((c) => c.kind === 'daily').length;
  const bestScores = Object.values(evidence.quizBestScores ?? {});
  const perfectSets = bestScores.filter((v) => v >= 100).length;
  const strongSets = bestScores.filter((v) => v >= 80).length;
  const lessons = evidence.completedLessonCount ?? 0;
  return [
    {
      id: 'first-challenge',
      title: 'First Challenge',
      titleAr: 'أول تحدٍّ',
      earned: anyCompletion,
      detail: anyCompletion
        ? `${store.completions.length} challenge${store.completions.length === 1 ? '' : 's'} completed`
        : 'Complete any challenge to earn this badge',
      detailAr: anyCompletion
        ? `أكملت ${store.completions.length} تحدٍّ`
        : 'أكمل أي تحدٍّ لكسب هذه الشارة',
    },
    {
      id: 'daily-challenger',
      title: 'Daily Challenger',
      titleAr: 'متحدّي اليوم',
      earned: dailyDoneToday,
      detail: dailyDoneToday
        ? `Daily challenge completed on ${today}`
        : 'Finish today’s daily challenge to earn this badge',
      detailAr: dailyDoneToday ? `أكملت تحدي اليوم ${today}` : 'أنهِ تحدي اليوم لكسب هذه الشارة',
    },
    {
      id: 'streak-3',
      title: '3-Day Streak',
      titleAr: 'سلسلة 3 أيام',
      earned: best >= 3,
      detail: `Best streak: ${best} day${best === 1 ? '' : 's'}`,
      detailAr: `أفضل سلسلة: ${best} ${best === 1 ? 'يوم' : 'أيام'}`,
    },
    {
      id: 'daily-5',
      title: 'Daily ×5',
      titleAr: 'اليومي ×5',
      earned: dailyCount >= 5,
      detail: `${dailyCount} daily challenges completed`,
      detailAr: `أكملت ${dailyCount} من التحديات اليومية`,
    },
    {
      id: 'daily-10',
      title: 'Daily ×10',
      titleAr: 'اليومي ×10',
      earned: dailyCount >= 10,
      detail: `${dailyCount} daily challenges completed`,
      detailAr: `أكملت ${dailyCount} من التحديات اليومية`,
    },
    {
      id: 'perfect-quiz',
      title: 'Perfect Score',
      titleAr: 'علامة كاملة',
      earned: perfectSets >= 1,
      detail: `${perfectSets} quiz set${perfectSets === 1 ? '' : 's'} at 100%`,
      detailAr: `${perfectSets} مجموعة اختبار بعلامة 100%`,
    },
    {
      id: 'quiz-master',
      title: 'Quiz Master',
      titleAr: 'بطل الاختبارات',
      earned: strongSets >= 10,
      detail: `${strongSets} quiz sets at 80% or more`,
      detailAr: `${strongSets} مجموعة اختبار عند 80% أو أكثر`,
    },
    {
      id: 'lessons-25',
      title: '25 Lessons',
      titleAr: '25 درساً',
      earned: lessons >= 25,
      detail: `${lessons} lessons completed`,
      detailAr: `أكملت ${lessons} درساً`,
    },
    {
      id: 'lessons-100',
      title: '100 Lessons',
      titleAr: '100 درس',
      earned: lessons >= 100,
      detail: `${lessons} lessons completed`,
      detailAr: `أكملت ${lessons} درساً`,
    },
    {
      id: 'streak-14',
      title: '14-Day Streak',
      titleAr: 'سلسلة 14 يوماً',
      earned: best >= 14,
      detail: `Best streak: ${best} day${best === 1 ? '' : 's'}`,
      detailAr: `أفضل سلسلة: ${best} ${best === 1 ? 'يوم' : 'أيام'}`,
    },
    {
      id: 'streak-30',
      title: '30-Day Streak',
      titleAr: 'سلسلة 30 يوماً',
      earned: best >= 30,
      detail: `Best streak: ${best} day${best === 1 ? '' : 's'}`,
      detailAr: `أفضل سلسلة: ${best} ${best === 1 ? 'يوم' : 'أيام'}`,
    },
    {
      id: 'streak-7',
      title: '7-Day Streak',
      titleAr: 'سلسلة 7 أيام',
      earned: best >= 7,
      detail: `Best streak: ${best} day${best === 1 ? '' : 's'}`,
      detailAr: `أفضل سلسلة: ${best} ${best === 1 ? 'يوم' : 'أيام'}`,
    },
  ];
}

export interface ChallengeState {
  daily: DailyChallenge;
  dailyCompletedToday: boolean;
  streak: StreakChallenge;
  badges: ChallengeBadge[];
  totalCompletions: number;
}

export function challengeStateFor(
  store: ChallengeStore,
  activityDays: string[],
  date: Date,
  evidence: BadgeEvidence = {},
): ChallengeState {
  const today = dayString(date);
  const daily = dailyChallengeFor(date);
  return {
    daily,
    dailyCompletedToday: store.completions.some((c) => c.id === daily.completionId),
    streak: streakChallengeFor(activityDays, today),
    badges: badgesFor(store, activityDays, today, evidence),
    totalCompletions: store.completions.length,
  };
}

/** Add a completion (deduplicated by id); pure — returns the new store. */
export function completeChallenge(
  store: ChallengeStore,
  completion: ChallengeCompletion,
): ChallengeStore {
  if (store.completions.some((c) => c.id === completion.id)) return store;
  return { completions: [...store.completions, completion] };
}

/** Parse stored JSON safely; anything malformed becomes an empty store. */
export function parseChallengeStore(raw: string | null): ChallengeStore {
  if (!raw) return { completions: [] };
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) return { completions: [] };
    const completions = (parsed as Partial<ChallengeStore>).completions;
    if (!Array.isArray(completions)) return { completions: [] };
    return {
      completions: completions.filter(
        (c): c is ChallengeCompletion =>
          typeof c === 'object' &&
          c !== null &&
          typeof (c as ChallengeCompletion).id === 'string' &&
          typeof (c as ChallengeCompletion).day === 'string' &&
          typeof (c as ChallengeCompletion).title === 'string',
      ),
    };
  } catch {
    return { completions: [] };
  }
}

export async function loadChallengeStore(): Promise<ChallengeStore> {
  try {
    const raw = await getStorage().getItem(CHALLENGES_STORAGE_KEY);
    return parseChallengeStore(raw);
  } catch {
    return { completions: [] };
  }
}

export async function saveChallengeStore(store: ChallengeStore): Promise<void> {
  try {
    await getStorage().setItem(CHALLENGES_STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Storage unavailable — completions stay in memory only.
  }
}

/* ------------------------------------------------------------------ */
/* Weekly challenge, XP levels, last-7-days — all from real evidence  */
/* ------------------------------------------------------------------ */

/** Monday (UTC) of the week containing a 'YYYY-MM-DD' day. */
export function weekStartFor(day: string): string {
  const d = new Date(`${day}T00:00:00.000Z`);
  const dow = d.getUTCDay(); // 0 Sun … 6 Sat
  const back = (dow + 6) % 7; // days since Monday
  return new Date(d.getTime() - back * 86400000).toISOString().slice(0, 10);
}

export interface WeeklyChallenge {
  weekStart: string;
  weekEnd: string;
  quizSetId: string;
  quizTitle: string;
  deckId: string;
  deckTitle: string;
  /** Real counts inside this Mon–Sun week. */
  activeDays: number;
  dailyCompletions: number;
  quizAttemptsThisWeek: number;
  goals: { id: string; title: string; titleAr: string; done: number; target: number }[];
  goalsDone: number;
  completionId: string;
  completed: boolean;
}

export function weeklyChallengeFor(
  store: ChallengeStore,
  activityDays: string[],
  quizAttempts: Record<string, { dateISO: string }>,
  date: Date,
): WeeklyChallenge {
  const today = dayString(date);
  const weekStart = weekStartFor(today);
  const weekEnd = new Date(new Date(`${weekStart}T00:00:00.000Z`).getTime() + 6 * 86400000)
    .toISOString()
    .slice(0, 10);
  const inWeek = (day: string) => day >= weekStart && day <= weekEnd;
  const hash = hashDay(`week-${weekStart}`);
  const quizSet = QUIZ_INDEX[hash % QUIZ_INDEX.length];
  const deck = DECK_INDEX[(hash >> 5) % DECK_INDEX.length];
  const activeDays = new Set(activityDays.filter(inWeek)).size;
  const dailyCompletions = store.completions.filter(
    (c) => c.kind === 'daily' && inWeek(c.day),
  ).length;
  const quizAttemptsThisWeek = Object.values(quizAttempts).filter((a) =>
    inWeek((a.dateISO ?? '').slice(0, 10)),
  ).length;
  const goals = [
    {
      id: 'active',
      title: 'Be active 5 days this week',
      titleAr: 'كن نشطاً 5 أيام هذا الأسبوع',
      done: activeDays,
      target: 5,
    },
    {
      id: 'daily',
      title: 'Finish 3 daily challenges',
      titleAr: 'أنهِ 3 تحديات يومية',
      done: dailyCompletions,
      target: 3,
    },
    {
      id: 'quizzes',
      title: 'Attempt 5 quiz sets',
      titleAr: 'حاول في 5 مجموعات اختبار',
      done: quizAttemptsThisWeek,
      target: 5,
    },
  ];
  const goalsDone = goals.filter((g) => g.done >= g.target).length;
  const completionId = `weekly-${weekStart}`;
  return {
    weekStart,
    weekEnd,
    quizSetId: quizSet?.id ?? '',
    quizTitle: quizSet?.title ?? '',
    deckId: deck?.id ?? '',
    deckTitle: deck?.title ?? '',
    activeDays,
    dailyCompletions,
    quizAttemptsThisWeek,
    goals,
    goalsDone,
    completionId,
    completed: store.completions.some((c) => c.id === completionId),
  };
}

export interface XpLevel {
  xp: number;
  level: number;
  tier: string;
  tierAr: string;
  nextTier: string | null;
  nextTierAr: string | null;
  xpToNext: number;
  progressPct: number;
}

const XP_TIERS: { min: number; tier: string; tierAr: string }[] = [
  { min: 0, tier: 'Starter', tierAr: 'البداية' },
  { min: 300, tier: 'Bronze', tierAr: 'برونزي' },
  { min: 800, tier: 'Silver', tierAr: 'فضي' },
  { min: 1600, tier: 'Gold', tierAr: 'ذهبي' },
  { min: 3000, tier: 'Platinum', tierAr: 'بلاتيني' },
  { min: 5500, tier: 'Diamond', tierAr: 'ماسي' },
  { min: 10000, tier: 'Legend', tierAr: 'أسطوري' },
];

/**
 * XP from real evidence only: lessons ×10, active days ×5, each quiz
 * set's best score ÷2, daily completion 50 + score, weekly 300,
 * streak milestone 150. Nothing is awarded for opening screens.
 */
export function xpLevelFor(input: {
  store: ChallengeStore;
  activityDays: string[];
  quizBestScores: Record<string, number>;
  completedLessonCount: number;
}): XpLevel {
  const completionXp = input.store.completions.reduce((sum, c) => {
    if (c.kind === 'weekly') return sum + 300;
    if (c.kind === 'streak') return sum + 150;
    return sum + 50 + Math.round(c.scorePct ?? 0);
  }, 0);
  const xp =
    input.completedLessonCount * 10 +
    new Set(input.activityDays).size * 5 +
    Object.values(input.quizBestScores).reduce((s, v) => s + Math.round(v / 2), 0) +
    completionXp;
  let idx = 0;
  XP_TIERS.forEach((t, i) => {
    if (xp >= t.min) idx = i;
  });
  const current = XP_TIERS[idx];
  const next = XP_TIERS[idx + 1] ?? null;
  const progressPct = next
    ? Math.min(100, Math.round(((xp - current.min) / (next.min - current.min)) * 100))
    : 100;
  return {
    xp,
    level: idx + 1,
    tier: current.tier,
    tierAr: current.tierAr,
    nextTier: next?.tier ?? null,
    nextTierAr: next?.tierAr ?? null,
    xpToNext: next ? next.min - xp : 0,
    progressPct,
  };
}

/** Last 7 calendar days ending today, with real activity flags. */
export function lastSevenDays(
  activityDays: string[],
  date: Date,
): { day: string; active: boolean }[] {
  const set = new Set(activityDays);
  const today = dayString(date);
  const base = new Date(`${today}T00:00:00.000Z`).getTime();
  return Array.from({ length: 7 }, (_, i) => {
    const day = new Date(base - (6 - i) * 86400000).toISOString().slice(0, 10);
    return { day, active: set.has(day) };
  });
}
