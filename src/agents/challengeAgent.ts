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
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const mod = require('@react-native-async-storage/async-storage');
  return (mod.default ?? mod) as AsyncStorageLike;
}
import { ALL_DECKS, ALL_QUIZ_SETS } from '../data/catalog';
import { dayString } from './studyCoach';
import { computeStreak } from './progressAgent';

export const CHALLENGES_STORAGE_KEY = '@nurseverse/challenges/v1';

export type ChallengeKind = 'daily' | 'streak';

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
  const quizSet = ALL_QUIZ_SETS[hash % ALL_QUIZ_SETS.length];
  const deck = ALL_DECKS[(hash >> 4) % ALL_DECKS.length];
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
      cursor = new Date(
        new Date(`${cursor}T00:00:00.000Z`).getTime() + 24 * 60 * 60 * 1000,
      )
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
export function badgesFor(
  store: ChallengeStore,
  activityDays: string[],
  today: string,
): ChallengeBadge[] {
  const best = Math.max(longestStreak(activityDays), computeStreak(activityDays, today));
  const dailyDoneToday = store.completions.some(
    (c) => c.kind === 'daily' && c.day === today,
  );
  const anyCompletion = store.completions.length > 0;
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
      detailAr: dailyDoneToday
        ? `أكملت تحدي اليوم ${today}`
        : 'أنهِ تحدي اليوم لكسب هذه الشارة',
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
): ChallengeState {
  const today = dayString(date);
  const daily = dailyChallengeFor(date);
  return {
    daily,
    dailyCompletedToday: store.completions.some((c) => c.id === daily.completionId),
    streak: streakChallengeFor(activityDays, today),
    badges: badgesFor(store, activityDays, today),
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
