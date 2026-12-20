/**
 * NurseVerse V3 — tests for the Challenge agent
 * (src/agents/challengeAgent.ts). Pure logic only: deterministic
 * dates, no React, no storage (load/save are exercised only through
 * the safe parser).
 */
import {
  badgesFor,
  challengeStateFor,
  weeklyChallengeFor,
  weekStartFor,
  xpLevelFor,
  lastSevenDays,
  completeChallenge,
  dailyChallengeFor,
  hashDay,
  longestStreak,
  parseChallengeStore,
  streakChallengeFor,
} from './challengeAgent';
import type { ChallengeStore } from './challengeAgent';
import { ALL_DECKS, ALL_QUIZ_SETS } from '../data/catalog';

const TODAY = '2026-12-03';

describe('dailyChallengeFor — deterministic from the date', () => {
  it('returns the same challenge for the same day', () => {
    const a = dailyChallengeFor(new Date('2026-12-03T08:00:00.000Z'));
    const b = dailyChallengeFor(new Date('2026-12-03T20:00:00.000Z'));
    expect(a).toEqual(b);
    expect(a.day).toBe(TODAY);
    expect(a.completionId).toBe('daily-2026-12-03');
  });

  it('picks a real quiz set and a real deck', () => {
    const daily = dailyChallengeFor(new Date('2026-12-03T08:00:00.000Z'));
    expect(ALL_QUIZ_SETS.some((s) => s.id === daily.quizSetId)).toBe(true);
    expect(ALL_DECKS.some((d) => d.id === daily.deckId)).toBe(true);
    expect(daily.quizTitle.trim()).not.toBe('');
    expect(daily.deckTitle.trim()).not.toBe('');
  });

  it('gives a different challenge on a different day (spot check)', () => {
    const days = ['2026-12-01', '2026-12-02', '2026-12-03', '2026-12-04', '2026-12-05'];
    const picks = days.map((d) => dailyChallengeFor(new Date(`${d}T08:00:00.000Z`)).quizSetId);
    expect(new Set(picks).size).toBeGreaterThan(1);
  });

  it('hashDay is stable', () => {
    expect(hashDay('2026-12-03')).toBe(hashDay('2026-12-03'));
  });
});

describe('longestStreak', () => {
  it('returns 0 for no activity', () => {
    expect(longestStreak([])).toBe(0);
  });

  it('finds the longest run, ignoring gaps', () => {
    expect(
      longestStreak(['2026-11-28', '2026-11-29', '2026-11-30', '2026-12-02', '2026-12-03']),
    ).toBe(3);
  });

  it('counts a single day as 1', () => {
    expect(longestStreak(['2026-12-03'])).toBe(1);
  });
});

describe('streakChallengeFor', () => {
  it('measures the current streak ending today', () => {
    const streak = streakChallengeFor(['2026-12-01', '2026-12-02', '2026-12-03'], TODAY);
    expect(streak.currentStreak).toBe(3);
    expect(streak.bestStreak).toBe(3);
    expect(streak.targetDays).toBe(7);
    expect(streak.progressPct).toBe(Math.round((3 / 7) * 100));
    expect(streak.daysToGo).toBe(4);
  });

  it('keeps the streak alive when today is not active yet', () => {
    const streak = streakChallengeFor(['2026-12-01', '2026-12-02'], TODAY);
    expect(streak.currentStreak).toBe(2);
  });

  it('is 0 with no activity and caps progress at 100', () => {
    const empty = streakChallengeFor([], TODAY);
    expect(empty.currentStreak).toBe(0);
    expect(empty.progressPct).toBe(0);
    expect(empty.daysToGo).toBe(7);
    const long = streakChallengeFor(
      [
        '2026-11-24',
        '2026-11-25',
        '2026-11-26',
        '2026-11-27',
        '2026-11-28',
        '2026-11-29',
        '2026-11-30',
        '2026-12-01',
        '2026-12-02',
        '2026-12-03',
      ],
      TODAY,
    );
    expect(long.currentStreak).toBe(10);
    expect(long.progressPct).toBe(100);
    expect(long.daysToGo).toBe(0);
  });
});

describe('badgesFor — earned only from real evidence', () => {
  const empty: ChallengeStore = { completions: [] };

  it('earns nothing with no completions and no activity', () => {
    const badges = badgesFor(empty, [], TODAY);
    expect(badges.every((b) => !b.earned)).toBe(true);
  });

  it('earns First Challenge from a stored completion', () => {
    const store: ChallengeStore = {
      completions: [
        {
          id: 'daily-2026-12-03',
          kind: 'daily',
          day: TODAY,
          title: 'Daily Challenge',
          titleAr: 'تحدي اليوم',
        },
      ],
    };
    const badges = badgesFor(store, [TODAY], TODAY);
    expect(badges.find((b) => b.id === 'first-challenge')?.earned).toBe(true);
    expect(badges.find((b) => b.id === 'daily-challenger')?.earned).toBe(true);
  });

  it('earns the 3-day badge from activityDays alone, not the 7-day badge', () => {
    const badges = badgesFor(empty, ['2026-12-01', '2026-12-02', '2026-12-03'], TODAY);
    expect(badges.find((b) => b.id === 'streak-3')?.earned).toBe(true);
    expect(badges.find((b) => b.id === 'streak-7')?.earned).toBe(false);
  });

  it('earns the 7-day badge only at 7 consecutive days', () => {
    const days = [
      '2026-11-27',
      '2026-11-28',
      '2026-11-29',
      '2026-11-30',
      '2026-12-01',
      '2026-12-02',
      '2026-12-03',
    ];
    const badges = badgesFor(empty, days, TODAY);
    expect(badges.find((b) => b.id === 'streak-7')?.earned).toBe(true);
  });
});

describe('completeChallenge + parseChallengeStore', () => {
  it('adds a completion and dedupes by id', () => {
    const completion = {
      id: 'daily-2026-12-03',
      kind: 'daily' as const,
      day: TODAY,
      title: 'Daily Challenge',
      titleAr: 'تحدي اليوم',
    };
    const once = completeChallenge({ completions: [] }, completion);
    expect(once.completions).toHaveLength(1);
    const twice = completeChallenge(once, completion);
    expect(twice.completions).toHaveLength(1);
    expect(twice).toBe(once);
  });

  it('parseChallengeStore returns an empty store for null, garbage or wrong shapes', () => {
    expect(parseChallengeStore(null)).toEqual({ completions: [] });
    expect(parseChallengeStore('not json')).toEqual({ completions: [] });
    expect(parseChallengeStore('{"completions": "nope"}')).toEqual({ completions: [] });
    expect(parseChallengeStore('{"completions": [{"id": 1}]}')).toEqual({ completions: [] });
  });

  it('parseChallengeStore keeps valid completions', () => {
    const raw = JSON.stringify({
      completions: [
        {
          id: 'daily-2026-12-03',
          kind: 'daily',
          day: TODAY,
          title: 'Daily Challenge',
          titleAr: 'تحدي اليوم',
          scorePct: 80,
        },
      ],
    });
    expect(parseChallengeStore(raw).completions).toHaveLength(1);
  });
});

describe('challengeStateFor', () => {
  it('combines daily, streak, badges and totals', () => {
    const state = challengeStateFor(
      { completions: [] },
      ['2026-12-02', '2026-12-03'],
      new Date('2026-12-03T08:00:00.000Z'),
    );
    expect(state.daily.day).toBe(TODAY);
    expect(state.dailyCompletedToday).toBe(false);
    expect(state.streak.currentStreak).toBe(2);
    expect(state.badges).toHaveLength(12);
    expect(state.totalCompletions).toBe(0);
  });
});

describe('weekly challenge + XP + last 7 days (2026-12-11 upgrade)', () => {
  it('week starts Monday', () => {
    expect(weekStartFor('2026-12-11')).toBe('2026-12-07'); // Friday -> Monday
    expect(weekStartFor('2026-12-07')).toBe('2026-12-07');
    expect(weekStartFor('2026-12-13')).toBe('2026-12-07'); // Sunday
  });
  it('counts only real in-week evidence', () => {
    const w = weeklyChallengeFor(
      {
        completions: [
          { id: 'daily-2026-12-08', kind: 'daily', day: '2026-12-08', title: 'D', titleAr: 'د' },
        ],
      },
      ['2026-12-07', '2026-12-08', '2026-11-30'],
      { a: { dateISO: '2026-12-09T10:00:00Z' }, b: { dateISO: '2026-11-01T10:00:00Z' } },
      new Date('2026-12-11T08:00:00.000Z'),
    );
    expect(w.activeDays).toBe(2);
    expect(w.dailyCompletions).toBe(1);
    expect(w.quizAttemptsThisWeek).toBe(1);
    expect(w.completed).toBe(false);
  });
  it('XP is zero with no evidence and tiers rise with real work', () => {
    expect(
      xpLevelFor({
        store: { completions: [] },
        activityDays: [],
        quizBestScores: {},
        completedLessonCount: 0,
      }).xp,
    ).toBe(0);
    const xp = xpLevelFor({
      store: { completions: [] },
      activityDays: ['2026-12-11'],
      quizBestScores: { a: 100 },
      completedLessonCount: 30,
    });
    expect(xp.xp).toBe(355);
    expect(xp.tier).toBe('Bronze');
    expect(xp.xpToNext).toBe(445);
  });
  it('lastSevenDays flags real activity only', () => {
    const days = lastSevenDays(['2026-12-11'], new Date('2026-12-11T08:00:00.000Z'));
    expect(days).toHaveLength(7);
    expect(days[6]).toEqual({ day: '2026-12-11', active: true });
    expect(days.filter((d) => d.active)).toHaveLength(1);
  });
  it('new badges need real evidence', () => {
    const badges = badgesFor({ completions: [] }, [], TODAY, {
      quizBestScores: { a: 100 },
      completedLessonCount: 25,
    });
    expect(badges.find((b) => b.id === 'perfect-quiz')?.earned).toBe(true);
    expect(badges.find((b) => b.id === 'lessons-25')?.earned).toBe(true);
    expect(badges.find((b) => b.id === 'quiz-master')?.earned).toBe(false);
  });
});
