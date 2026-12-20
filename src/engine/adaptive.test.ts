import {
  LEAGUE_TIERS,
  adaptiveSummary,
  daysToNextFreeze,
  weeklyActivity,
  bestStreakDays,
  difficultyBandFor,
  freezesEarned,
  leagueForProgress,
  leagueForXp,
  nextQuestionDifficulty,
  recentAccuracy,
  streakWithFreeze,
} from './adaptive';
import type { AttemptRef } from './adaptive';

const TODAY = '2026-12-07';

function attempt(score: number, total: number, dateISO: string): AttemptRef {
  return { score, total, pct: total > 0 ? Math.round((score / total) * 100) : 0, dateISO };
}

describe('recentAccuracy', () => {
  it('weights by questions answered and uses only the recent window', () => {
    const attempts = [
      attempt(0, 10, '2026-11-01T10:00:00.000Z'), // outside window of 2
      attempt(9, 10, '2026-12-06T10:00:00.000Z'),
      attempt(1, 2, '2026-12-07T10:00:00.000Z'),
    ];
    const recent = recentAccuracy(attempts, 2);
    expect(recent.attemptsUsed).toBe(2);
    expect(recent.questionsAnswered).toBe(12);
    expect(recent.accuracyPct).toBe(83); // 10/12, not mean of 90 and 50
    expect(recent.lastAttemptPct).toBe(50);
  });

  it('ignores malformed attempts and reports no data honestly', () => {
    expect(recentAccuracy([])).toEqual({
      accuracyPct: null,
      questionsAnswered: 0,
      attemptsUsed: 0,
      lastAttemptPct: null,
    });
    const recent = recentAccuracy([
      attempt(5, 0, '2026-12-07T10:00:00.000Z'),
      attempt(11, 10, '2026-12-07T11:00:00.000Z'),
      attempt(Number.NaN, 10, '2026-12-07T12:00:00.000Z'),
    ]);
    expect(recent.accuracyPct).toBeNull();
  });
});

describe('difficultyBandFor', () => {
  it('calibrates until enough questions are answered', () => {
    expect(difficultyBandFor(null, 0)).toBe('calibrating');
    expect(difficultyBandFor(100, 9)).toBe('calibrating');
    expect(difficultyBandFor(100, 10)).toBe('advanced');
  });

  it('maps accuracy thresholds to bands', () => {
    expect(difficultyBandFor(49, 20)).toBe('foundation');
    expect(difficultyBandFor(50, 20)).toBe('building');
    expect(difficultyBandFor(69, 20)).toBe('building');
    expect(difficultyBandFor(70, 20)).toBe('proficient');
    expect(difficultyBandFor(84, 20)).toBe('proficient');
    expect(difficultyBandFor(85, 20)).toBe('advanced');
  });
});

describe('nextQuestionDifficulty', () => {
  it('eases off for a struggling learner', () => {
    const rec = nextQuestionDifficulty([attempt(3, 10, '2026-12-07T10:00:00.000Z')]);
    expect(rec.band).toBe('foundation');
    expect(rec.direction).toBe('ease');
    expect(rec.targetDifficulty).toBe(1);
    expect(rec.rationale).toContain('30%');
    expect(rec.rationaleAr.length).toBeGreaterThan(0);
  });

  it('holds in the productive middle', () => {
    const rec = nextQuestionDifficulty([attempt(6, 10, '2026-12-07T10:00:00.000Z')]);
    expect(rec).toMatchObject({ band: 'building', direction: 'hold', targetDifficulty: 3 });
  });

  it('stretches a proficient learner, harder after a near-perfect attempt', () => {
    const steady = nextQuestionDifficulty([
      attempt(8, 10, '2026-12-06T10:00:00.000Z'),
      attempt(7, 10, '2026-12-07T10:00:00.000Z'),
    ]);
    expect(steady).toMatchObject({ band: 'proficient', direction: 'stretch', targetDifficulty: 4 });
    const hot = nextQuestionDifficulty([
      attempt(7, 10, '2026-12-06T10:00:00.000Z'),
      attempt(10, 10, '2026-12-07T10:00:00.000Z'),
    ]);
    expect(hot.targetDifficulty).toBe(5);
  });

  it('asks for calibration data instead of guessing', () => {
    const rec = nextQuestionDifficulty([attempt(2, 2, '2026-12-07T10:00:00.000Z')]);
    expect(rec).toMatchObject({ band: 'calibrating', direction: 'calibrate', targetDifficulty: 2 });
    expect(rec.questionsAnswered).toBe(2);
  });
});

describe('streakWithFreeze', () => {
  it('counts consecutive active days ending today', () => {
    const s = streakWithFreeze(['2026-12-05', '2026-12-06', '2026-12-07'], TODAY);
    expect(s).toMatchObject({
      currentStreak: 3,
      streakSpanDays: 3,
      bestStreak: 3,
      activeToday: true,
      atRisk: false,
      freezesUsed: 0,
      lastActiveDay: '2026-12-07',
    });
  });

  it('keeps yesterday-anchored streak alive and flags it at risk', () => {
    const s = streakWithFreeze(['2026-12-05', '2026-12-06'], TODAY);
    expect(s.currentStreak).toBe(2);
    expect(s.activeToday).toBe(false);
    expect(s.atRisk).toBe(true);
  });

  it('a freeze bridges one missed day inside a live streak', () => {
    const days = ['2026-12-03', '2026-12-04', '2026-12-06', '2026-12-07'];
    const without = streakWithFreeze(days, TODAY, 0);
    expect(without.currentStreak).toBe(2);
    const withFreeze = streakWithFreeze(days, TODAY, 1);
    expect(withFreeze.currentStreak).toBe(4);
    expect(withFreeze.streakSpanDays).toBe(5);
    expect(withFreeze.frozenDays).toEqual(['2026-12-05']);
    expect(withFreeze.freezesUsed).toBe(1);
    expect(withFreeze.freezesRemaining).toBe(0);
  });

  it('freezes run out and never create a streak from nothing', () => {
    const gap = ['2026-12-01', '2026-12-04', '2026-12-05', '2026-12-06', '2026-12-07'];
    const s = streakWithFreeze(gap, TODAY, 1);
    expect(s.currentStreak).toBe(4); // 12-02/12-03 gap needs 2 freezes
    expect(s.freezesUsed).toBe(0);
    const dead = streakWithFreeze(['2026-12-01'], TODAY, 3);
    expect(dead.currentStreak).toBe(0);
    expect(dead.freezesUsed).toBe(0);
    expect(dead.freezesRemaining).toBe(3);
  });

  it('ignores invalid, duplicate and future days', () => {
    const s = streakWithFreeze(
      ['2026-12-07', '2026-12-07', '2026-12-08', 'not-a-day', '2026-02-30', '2026-12-06'],
      TODAY,
    );
    expect(s.currentStreak).toBe(2);
    expect(s.lastActiveDay).toBe('2026-12-07');
  });

  it('reports an empty history honestly', () => {
    const s = streakWithFreeze([], TODAY, 1);
    expect(s).toMatchObject({
      currentStreak: 0,
      bestStreak: 0,
      activeToday: false,
      atRisk: false,
      lastActiveDay: null,
    });
  });
});

describe('freezesEarned / bestStreakDays', () => {
  it('earns one freeze per full 7-day run, capped at 3', () => {
    const week = [
      '2026-11-24',
      '2026-11-25',
      '2026-11-26',
      '2026-11-27',
      '2026-11-28',
      '2026-11-29',
      '2026-11-30',
    ];
    expect(bestStreakDays(week, TODAY)).toBe(7);
    expect(freezesEarned(week, TODAY)).toBe(1);
    expect(freezesEarned(week.slice(0, 6), TODAY)).toBe(0);
    const month = Array.from({ length: 30 }, (_, i) => {
      const d = new Date(Date.UTC(2026, 10, 1 + i));
      return d.toISOString().slice(0, 10);
    });
    expect(freezesEarned(month, TODAY)).toBe(3);
  });
});

describe('leagueForXp', () => {
  it('starts every learner in Bronze with an honest solo note', () => {
    const league = leagueForXp(0);
    expect(league.tier.id).toBe('bronze');
    expect(league.nextTier?.id).toBe('silver');
    expect(league.xpToNextTier).toBe(500);
    expect(league.progressPct).toBe(0);
    expect(league.solo).toBe(true);
    expect(league.soloNote).toContain('no other learners');
    expect(league.soloNoteAr.length).toBeGreaterThan(0);
  });

  it('promotes exactly at tier floors and measures progress inside a tier', () => {
    expect(leagueForXp(499).tier.id).toBe('bronze');
    expect(leagueForXp(500).tier.id).toBe('silver');
    const mid = leagueForXp(1000); // halfway Silver(500) -> Gold(1500)
    expect(mid.tier.id).toBe('silver');
    expect(mid.progressPct).toBe(50);
    expect(mid.xpToNextTier).toBe(500);
  });

  it('caps at Master and sanitizes bad XP', () => {
    const top = leagueForXp(999999);
    expect(top.tier.id).toBe('master');
    expect(top.nextTier).toBeNull();
    expect(top.xpToNextTier).toBeNull();
    expect(top.progressPct).toBe(100);
    expect(leagueForXp(-50).xp).toBe(0);
    expect(leagueForXp(Number.NaN).xp).toBe(0);
  });

  it('tiers are strictly increasing XP floors', () => {
    for (let i = 1; i < LEAGUE_TIERS.length; i += 1) {
      expect(LEAGUE_TIERS[i].minXp).toBeGreaterThan(LEAGUE_TIERS[i - 1].minXp);
    }
  });
});

describe('leagueForProgress / adaptiveSummary', () => {
  it('derives XP from real attempts and completed lessons only', () => {
    // 10 XP/correct (src/data/xp.ts): (8+7)*10 + 3 lessons*20 = 210
    const league = leagueForProgress({ a: { score: 8 }, b: { score: 7 } }, 3);
    expect(league.xp).toBe(210);
    expect(league.tier.id).toBe('bronze');
    expect(leagueForProgress(undefined, 0).xp).toBe(0);
  });

  it('combines recommendation, streak and league from ProgressContext fields', () => {
    const summary = adaptiveSummary({
      activityDays: ['2026-12-06', '2026-12-07'],
      quizAttempts: { set1: attempt(9, 10, '2026-12-07T09:00:00.000Z') },
      completedLessonCount: 2,
      today: TODAY,
      freezesAvailable: 1,
    });
    expect(summary.recommendation.band).toBe('advanced');
    expect(summary.streak.currentStreak).toBe(2);
    expect(summary.league.xp).toBe(130); // 9*10 + 2*20
  });
});

describe('weeklyActivity / daysToNextFreeze (Phase 15)', () => {
  const today = '2026-12-08';

  it('counts real active days in the last 7, oldest first, goal labelled', () => {
    const w = weeklyActivity(
      [
        '2026-12-02',
        '2026-12-04',
        '2026-12-05',
        '2026-12-07',
        '2026-12-08',
        '2026-11-20',
        '2026-12-09',
      ],
      today,
    );
    expect(w.days.map((d) => d.day)).toEqual([
      '2026-12-02',
      '2026-12-03',
      '2026-12-04',
      '2026-12-05',
      '2026-12-06',
      '2026-12-07',
      '2026-12-08',
    ]);
    expect(w.activeDays).toBe(5);
    expect(w.goalDays).toBe(5);
    expect(w.goalMet).toBe(true);
  });

  it('no activity is an honest zero, goal not met', () => {
    const w = weeklyActivity([], today);
    expect(w.activeDays).toBe(0);
    expect(w.goalMet).toBe(false);
    expect(w.days.every((d) => !d.active)).toBe(true);
  });

  it('next freeze needs a full 7-day best streak, capped at 3 earned', () => {
    expect(daysToNextFreeze([], today)).toBe(7);
    const five = ['2026-12-04', '2026-12-05', '2026-12-06', '2026-12-07', '2026-12-08'];
    expect(daysToNextFreeze(five, today)).toBe(2);
    const twentyOne = Array.from({ length: 21 }, (_, i) =>
      new Date(Date.UTC(2026, 10, 18 + i)).toISOString().slice(0, 10),
    );
    expect(daysToNextFreeze(twentyOne, today)).toBeNull();
  });

  it('adaptiveSummary carries weekly + freeze progress', () => {
    const summary = adaptiveSummary({
      activityDays: ['2026-12-07', '2026-12-08'],
      quizAttempts: {},
      completedLessonCount: 0,
      today,
    });
    expect(summary.weekly.activeDays).toBe(2);
    expect(summary.daysToNextFreeze).toBe(5);
  });
});
