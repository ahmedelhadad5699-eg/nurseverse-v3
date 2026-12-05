import { findLesson, findQuizSet, getLoadedLevel, isLevelLoaded, LEVEL_NUMBERS, registerLevel, resetContentCache } from './repository';

const fakeLesson = { id: 'NV-L08-001', title: 'Fake lesson' } as never;
const fakeQuiz = { id: 'quiz-NV-L08-001', questions: [] } as never;

describe('content repository', () => {
  beforeEach(() => resetContentCache());

  it('knows all 18 levels', () => {
    expect(LEVEL_NUMBERS).toHaveLength(18);
    expect(LEVEL_NUMBERS[0]).toBe(1);
    expect(LEVEL_NUMBERS[17]).toBe(18);
  });

  it('serves a lesson and quiz from a registered level', () => {
    expect(isLevelLoaded(8)).toBe(false);
    registerLevel(8, { lessons: [fakeLesson], quizzes: [fakeQuiz] });
    expect(isLevelLoaded(8)).toBe(true);
    expect(getLoadedLevel(8)?.lessons).toHaveLength(1);
    expect(findLesson('NV-L08-001')).toBe(fakeLesson);
    expect(findQuizSet('quiz-NV-L08-001')).toBe(fakeQuiz);
  });

  it('falls back to the static catalog for content outside loaded levels', () => {
    expect(findLesson('crit-01')?.id).toBe('crit-01');
    expect(findQuizSet('dka-distinctive-presentations')?.id).toBe('dka-distinctive-presentations');
  });
});
