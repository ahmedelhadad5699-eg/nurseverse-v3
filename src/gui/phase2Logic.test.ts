/**
 * Phase 2 GUI logic — galaxy mastery/gating, daily missions,
 * micro-challenges and body-system matching, all against the real
 * catalog so invented counts cannot sneak in.
 */

import { LESSON_INDEX, QUIZ_INDEX, TOTAL_LESSONS } from '../data/catalog-index';
import { CURRICULUM_LEVELS } from '../data/curriculum/levels';
import { DISEASES, SYSTEMS } from '../data/diseases';
import { DIAGNOSTIC_QUESTIONS } from '../diagnostic/questions';
import {
  buildBodySystems,
  buildDailyMissions,
  buildGalaxyNodes,
  buildMicroChallenges,
  matchesKeywords,
} from './phase2Logic';

function galaxy(
  completed: Set<string>,
  attempts: Record<string, { setId: string; score: number; total: number }> = {},
) {
  return buildGalaxyNodes({
    levels: CURRICULUM_LEVELS,
    lessons: LESSON_INDEX,
    quizzes: QUIZ_INDEX,
    completedLessonIds: completed,
    quizAttempts: attempts,
  });
}

describe('Skill Galaxy nodes', () => {
  it('builds 18 nodes whose lesson totals are the real openable catalog', () => {
    const nodes = galaxy(new Set());
    expect(nodes).toHaveLength(18);
    expect(nodes.reduce((sum, node) => sum + node.lessonsTotal, 0)).toBe(TOTAL_LESSONS);
    expect(nodes[0].status).toBe('current');
    expect(nodes[0].lessonsDone).toBe(0);
    expect(nodes[0].masteryPct).toBe(0);
    expect(nodes[0].unproven).toBe(true);
    expect(nodes[0].nextLessonId).toBe(LESSON_INDEX.find((l) => l.level === 1)?.id);
  });

  it('recommends later levels without removing access (next lesson still resolves)', () => {
    const nodes = galaxy(new Set());
    expect(nodes[1].status).toBe('recommended-later');
    expect(nodes[1].recommendedAfterLevel).toBe(1);
    // Guidance only: the node still points at a real openable lesson/quiz.
    expect(nodes[1].nextLessonId).toBeDefined();
    expect(LESSON_INDEX.some((l) => l.id === nodes[1].nextLessonId)).toBe(true);
    expect(nodes[1].nextQuizSetId).toBeDefined();
  });

  it('lights a node from real completion and caps unproven mastery at half coverage', () => {
    const level1 = LESSON_INDEX.filter((l) => l.level === 1);
    const half = new Set(level1.slice(0, Math.floor(level1.length / 2)).map((l) => l.id));
    const nodes = galaxy(half);
    expect(nodes[0].lessonsDone).toBe(half.size);
    expect(nodes[0].completionPct).toBe(Math.round((half.size / level1.length) * 100));
    expect(nodes[0].masteryPct).toBe(Math.round((half.size / level1.length) * 50));
    expect(nodes[0].unproven).toBe(true);
  });

  it('proves mastery with quiz evidence and moves current/recommended forward', () => {
    const level1 = LESSON_INDEX.filter((l) => l.level === 1);
    const completed = new Set(level1.map((l) => l.id));
    const firstQuiz = QUIZ_INDEX.find((q) => q.level === 1)!;
    const nodes = galaxy(completed, {
      [firstQuiz.id]: {
        setId: firstQuiz.id,
        score: firstQuiz.questionCount,
        total: firstQuiz.questionCount,
      },
    });
    expect(nodes[0].completionPct).toBe(100);
    expect(nodes[0].masteryPct).toBe(100);
    expect(nodes[0].unproven).toBe(false);
    expect(nodes[0].status).toBe('mastered');
    expect(nodes[0].questionsCorrect).toBe(firstQuiz.questionCount);
    expect(nodes[1].status).toBe('current');
    expect(nodes[2].status).toBe('recommended-later');
    expect(nodes[2].recommendedAfterLevel).toBe(2);
  });

  it('does not recommend-lock a level the learner has already started', () => {
    const level3First = LESSON_INDEX.find((l) => l.level === 3)!;
    const nodes = galaxy(new Set([level3First.id]));
    expect(nodes[2].status).not.toBe('recommended-later');
    expect(nodes[2].lessonsDone).toBe(1);
  });
});

describe('daily missions', () => {
  const nextLesson = LESSON_INDEX[0];

  it('derives fresh-learner missions from real state', () => {
    const missions = buildDailyMissions({
      dueCardCount: 0,
      dueReviewQuestionCount: 0,
      nextLesson: { id: nextLesson.id, title: nextLesson.title, level: nextLesson.level },
      streak: 0,
      activeToday: false,
      diagnostic: null,
      diagnosticQuestionCount: DIAGNOSTIC_QUESTIONS.length,
    });
    expect(missions.map((m) => m.id)).toEqual(['reviews', 'lesson', 'diagnostic', 'streak']);
    expect(missions[0].state).toBe('done');
    expect(missions[0].progressLabel).toBe('0 due');
    expect(missions[1].route).toEqual({
      name: 'LessonDetail',
      params: { lessonId: nextLesson.id },
    });
    expect(missions[2].route.name).toBe('NclexDiagnostic');
    expect(missions[2].detail).toContain(String(DIAGNOSTIC_QUESTIONS.length));
    expect(missions[3].state).toBe('todo');
  });

  it('prioritises due reviews and the weakest diagnostic category', () => {
    const missions = buildDailyMissions({
      dueCardCount: 4,
      dueReviewQuestionCount: 3,
      firstDueDeckId: 'deck-dka',
      nextLesson: { id: nextLesson.id, title: nextLesson.title, level: nextLesson.level },
      streak: 6,
      activeToday: true,
      diagnostic: {
        pct: 53,
        total: DIAGNOSTIC_QUESTIONS.length,
        weakestTitle: 'Pharmacological & Parenteral Therapies',
        weakestPct: 20,
        weakestLessonId: nextLesson.id,
        weakestLessonTitle: nextLesson.title,
      },
      diagnosticQuestionCount: DIAGNOSTIC_QUESTIONS.length,
    });
    expect(missions[0].progressLabel).toBe('7 due');
    expect(missions[0].route.name).toBe('Review');
    expect(missions[0].detail).toContain('3 missed questions');
    expect(missions[0].detail).toContain('4 flashcards');
    expect(missions[2].title).toContain('Pharmacological');
    expect(missions[2].route).toEqual({
      name: 'LessonDetail',
      params: { lessonId: nextLesson.id },
    });
    expect(missions[3].state).toBe('done');
    expect(missions[3].title).toContain('6-day streak');
  });

  it('omits the diagnostic mission while the stored result loads', () => {
    const missions = buildDailyMissions({
      dueCardCount: 0,
      dueReviewQuestionCount: 0,
      streak: 0,
      activeToday: false,
      diagnostic: undefined,
      diagnosticQuestionCount: DIAGNOSTIC_QUESTIONS.length,
    });
    expect(missions.some((m) => m.id === 'diagnostic')).toBe(false);
    expect(missions.find((m) => m.id === 'lesson')?.route.name).toBe('SkillGalaxy');
  });
});

describe('micro-challenges', () => {
  it('is deterministic for a day, mixes right/wrong proposals, and uses real options', () => {
    const a = buildMicroChallenges({
      questions: DIAGNOSTIC_QUESTIONS,
      day: '2026-12-06',
      count: 5,
    });
    const b = buildMicroChallenges({
      questions: DIAGNOSTIC_QUESTIONS,
      day: '2026-12-06',
      count: 5,
    });
    expect(a).toEqual(b);
    expect(a).toHaveLength(5);
    expect(new Set(a.map((c) => c.question.id)).size).toBe(5);
    expect(a.some((c) => c.proposedIsCorrect)).toBe(true);
    expect(a.some((c) => !c.proposedIsCorrect)).toBe(true);
    for (const challenge of a) {
      expect(challenge.proposedText).toBe(challenge.question.options[challenge.proposedIndex]);
      expect(challenge.proposedIsCorrect).toBe(
        challenge.proposedIndex === challenge.question.correctIndex,
      );
      expect(LESSON_INDEX.some((l) => l.id === challenge.question.lessonId)).toBe(true);
    }
  });

  it('puts missed diagnostic questions first', () => {
    const missed = new Set([DIAGNOSTIC_QUESTIONS[10].id, DIAGNOSTIC_QUESTIONS[3].id]);
    const challenges = buildMicroChallenges({
      questions: DIAGNOSTIC_QUESTIONS,
      day: '2026-12-06',
      count: 5,
      missedQuestionIds: missed,
    });
    expect(challenges[0].fromMissedDiagnostic).toBe(true);
    expect(challenges[1].fromMissedDiagnostic).toBe(true);
    expect(new Set(challenges.slice(0, 2).map((c) => c.question.id))).toEqual(missed);
  });
});

describe('body-map systems', () => {
  const systems = buildBodySystems({
    lessons: LESSON_INDEX,
    quizzes: QUIZ_INDEX,
    diseases: DISEASES,
    completedLessonIds: new Set([LESSON_INDEX[0].id]),
  });

  it('covers exactly the 12 catalog systems with derived, non-empty content', () => {
    expect(systems.map((s) => s.definition.title)).toEqual(SYSTEMS);
    for (const system of systems) {
      expect(system.lessons.length).toBeGreaterThan(0);
      expect(system.quizSets.length).toBeGreaterThan(0);
      expect(system.questionCount).toBe(
        system.quizSets.reduce((sum, quiz) => sum + quiz.questionCount, 0),
      );
      expect(system.questionCount).toBeGreaterThan(0);
      expect(system.diseases.length).toBeGreaterThan(0);
      expect(system.diseases.every((d) => d.system === system.definition.title)).toBe(true);
    }
    // Diseases partition exactly across systems (no double counting there).
    expect(systems.reduce((sum, s) => sum + s.diseases.length, 0)).toBe(DISEASES.length);
  });

  it('matches lessons by catalog text and counts linked quiz sets', () => {
    const cardiovascular = systems.find((s) => s.definition.id === 'cardiovascular')!;
    expect(
      cardiovascular.lessons.some((lesson) => /heart|cardiac|coronary/i.test(lesson.title)),
    ).toBe(true);
    const linkedIds = new Set(cardiovascular.lessons.map((l) => l.quizSetId).filter(Boolean));
    for (const id of linkedIds) {
      expect(cardiovascular.quizSets.some((quiz) => quiz.id === id)).toBe(true);
    }
    expect(matchesKeywords('Neurological assessment', ['neurolog'])).toBe(true);
    expect(matchesKeywords('Hygiene care', ['neurolog'])).toBe(false);
  });
});
