import {
  COMPETENCIES,
  COMPETENCY_IDS,
  competencyProfile,
  competenciesForLesson,
  competenciesForSet,
  competencyTitle,
  nextActionFor,
  overallMastery,
  weakestCompetency,
} from './competency';
import { LESSON_INDEX, QUIZ_INDEX } from '../data/catalog-index';

const emptyInput = {
  completedLessonIds: new Set<string>(),
  quizAttempts: {},
};

describe('competency engine — mapping', () => {
  it('ships the eight core competencies that the DB seed defines', () => {
    expect(COMPETENCIES).toHaveLength(8);
    expect(COMPETENCY_IDS).toContain('medication-safety');
    expect(competencyTitle('infection-control')).toBe('Infection prevention');
  });

  it('maps every core competency to real lessons and quiz sets', () => {
    for (const id of COMPETENCY_IDS) {
      const lessons = LESSON_INDEX.filter((lesson) =>
        competenciesForLesson(lesson).includes(id),
      );
      const sets = QUIZ_INDEX.filter((quiz) => competenciesForSet(quiz.id).includes(id));
      expect({ id, lessons: lessons.length > 0, sets: sets.length > 0 }).toEqual({
        id,
        lessons: true,
        sets: true,
      });
    }
  });

  it('prefers authored tags over the keyword heuristic', () => {
    expect(
      competenciesForLesson({ title: 'Anything', competencyTags: ['Medication Safety'] }),
    ).toEqual(['medication-safety']);
  });

  it('reads a handover lesson as communication', () => {
    expect(competenciesForLesson({ title: 'Clinical handover with SBAR' })).toContain(
      'communication',
    );
  });
});

describe('competency engine — profile', () => {
  it('reports no mastery and no confidence without evidence', () => {
    const profile = competencyProfile(emptyInput);
    expect(profile).toHaveLength(8);
    for (const entry of profile) {
      expect(entry.mastery).toBe(0);
      expect(entry.confidence).toBe('none');
      expect(entry.unproven).toBe(true);
    }
    expect(overallMastery(profile)).toBe(0);
    expect(weakestCompetency(profile)).toBeUndefined();
  });

  it('counts finished lessons as coverage and keeps mastery unproven without questions', () => {
    const assessmentLessons = LESSON_INDEX.filter((lesson) =>
      competenciesForLesson(lesson).includes('assessment'),
    );
    expect(assessmentLessons.length).toBeGreaterThan(0);
    const profile = competencyProfile({
      completedLessonIds: new Set(assessmentLessons.map((lesson) => lesson.id)),
      quizAttempts: {},
    });
    const assessment = profile.find((entry) => entry.id === 'assessment')!;
    expect(assessment.lessonsDone).toBe(assessmentLessons.length);
    expect(assessment.unproven).toBe(true);
    // Lessons alone cap mastery at 50: only questions can prove a competency.
    expect(assessment.mastery).toBe(50);
    expect(nextActionFor(assessment)).toMatch(/prove/i);
  });

  it('scores accuracy from the attempts of sets mapped to the competency', () => {
    const set = QUIZ_INDEX.find((quiz) => competenciesForSet(quiz.id).includes('medication-safety'))!;
    const profile = competencyProfile({
      completedLessonIds: new Set(),
      quizAttempts: { [set.id]: { setId: set.id, score: 18, total: 20 } },
    });
    const entry = profile.find((row) => row.id === 'medication-safety')!;
    expect(entry.questionsAnswered).toBe(20);
    expect(entry.questionsCorrect).toBe(18);
    expect(entry.unproven).toBe(false);
    expect(entry.mastery).toBeGreaterThanOrEqual(50);
    expect(entry.confidence).not.toBe('none');
  });

  it('picks the weakest proven competency, not an unmeasured one', () => {
    const strong = QUIZ_INDEX.find((quiz) =>
      competenciesForSet(quiz.id).includes('medication-safety'),
    )!;
    const weak = QUIZ_INDEX.find(
      (quiz) =>
        competenciesForSet(quiz.id).includes('communication') &&
        !competenciesForSet(quiz.id).includes('medication-safety'),
    )!;
    const profile = competencyProfile({
      completedLessonIds: new Set(),
      quizAttempts: {
        [strong.id]: { setId: strong.id, score: 19, total: 20 },
        [weak.id]: { setId: weak.id, score: 4, total: 20 },
      },
    });
    const worst = weakestCompetency(profile);
    expect(worst?.questionsAnswered).toBeGreaterThan(0);
    expect(worst?.mastery).toBeLessThan(50);
  });
});
