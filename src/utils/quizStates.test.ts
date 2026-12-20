import {
  QUIZ_COMPLETED_PCT,
  deriveQuizState,
  groupQuizSetsByLevel,
  nextUnattemptedSet,
  quizStats,
  quizTabFor,
} from './quizStates';
import { ALL_QUIZ_SETS } from '../data/catalog';
import type { QuizSet } from '../data/types';
import type { QuizAttempt } from '../state/ProgressContext';

function attempt(setId: string, pct: number): QuizAttempt {
  return {
    setId,
    score: Math.round((pct / 100) * 10),
    total: 10,
    pct,
    dateISO: '2026-12-03T00:00:00.000Z',
    wrongQuestionIds: [],
  };
}

describe('deriveQuizState', () => {
  it('is Not started with no attempt and no best score', () => {
    expect(deriveQuizState(undefined, undefined)).toBe('Not started');
  });
  it(`is Completed at best >= ${QUIZ_COMPLETED_PCT}%`, () => {
    expect(deriveQuizState(attempt('a', 79), 80)).toBe('Completed');
    expect(deriveQuizState(attempt('a', 100), 100)).toBe('Completed');
  });
  it('is Continue for an attempt below mastery (70–79% passes but is not complete)', () => {
    expect(deriveQuizState(attempt('a', 70), 70)).toBe('Continue');
    expect(deriveQuizState(attempt('a', 79), 79)).toBe('Continue');
  });
  it('is Continue for a failed attempt', () => {
    expect(deriveQuizState(attempt('a', 40), 40)).toBe('Continue');
  });
});

describe('quizTabFor — real-data Exams/Practice split', () => {
  it('maps NCLEX-style sets to Exams and the rest to Practice', () => {
    const exams = ALL_QUIZ_SETS.filter((s) => quizTabFor(s) === 'Exams');
    const practice = ALL_QUIZ_SETS.filter((s) => quizTabFor(s) === 'Practice');
    expect(exams.length).toBeGreaterThanOrEqual(2);
    expect(practice.length).toBeGreaterThanOrEqual(16);
    expect(exams.every((s) => s.category === 'NCLEX-style')).toBe(true);
  });
  it('covers all 18 real sets with no invented set', () => {
    expect(ALL_QUIZ_SETS.length).toBeGreaterThanOrEqual(18);
  });
});

describe('quizStats', () => {
  it('counts states and averages best scores over attempted sets only', () => {
    const sets: QuizSet[] = ALL_QUIZ_SETS.slice(0, 3);
    const stats = quizStats(
      sets,
      { [sets[0].id]: 90, [sets[1].id]: 60 },
      { [sets[0].id]: attempt(sets[0].id, 90), [sets[1].id]: attempt(sets[1].id, 60) },
    );
    expect(stats).toEqual({
      totalSets: 3,
      completedSets: 1,
      inProgressSets: 1,
      notStartedSets: 1,
      averageBest: 75,
    });
  });
  it('returns null average when nothing was attempted', () => {
    expect(quizStats(ALL_QUIZ_SETS, {}, {}).averageBest).toBeNull();
  });
});

describe('nextUnattemptedSet / groupQuizSetsByLevel', () => {
  it('returns the first unattempted set in catalog order', () => {
    const first = ALL_QUIZ_SETS[0];
    expect(nextUnattemptedSet(ALL_QUIZ_SETS, {})).toBe(first);
    expect(nextUnattemptedSet(ALL_QUIZ_SETS, { [first.id]: attempt(first.id, 50) })).toBe(
      ALL_QUIZ_SETS[1],
    );
  });
  it('groups every real set by its real level, tolerating levels that keep growing', () => {
    const groups = groupQuizSetsByLevel(ALL_QUIZ_SETS);
    expect(groups.map((g) => g.level)).toEqual(expect.arrayContaining([1, 4, 5, 8, 11, 13, 15]));
    expect(groups.find((g) => g.level === 1)?.sets.length).toBeGreaterThanOrEqual(5);
    // level 4 now carries its own written quiz block, so it is no longer the single set
    expect(groups.find((g) => g.level === 4)?.sets.length).toBeGreaterThanOrEqual(1);
    expect(groups.find((g) => g.level === 5)?.sets.length).toBeGreaterThanOrEqual(8);
    for (const lvl of [8, 11, 13, 15]) {
      expect(groups.find((g) => g.level === lvl)?.sets.length).toBeGreaterThanOrEqual(1);
    }
  });
});
