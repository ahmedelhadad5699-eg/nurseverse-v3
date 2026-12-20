import { QUIZ_INDEX, TOTAL_QUESTIONS } from '../data/lessonIndex';
import { quizGroup, quizGroupCounts, quizKindLabel, sortQuizSets } from './quizOrdering';

describe('quiz ordering + taxonomy (owner screenshots 2026-12-12)', () => {
  const sorted = sortQuizSets(QUIZ_INDEX);

  it('opens at Level 1 lesson 1, not Level 14 DKA', () => {
    expect(sorted[0].level).toBe(1);
    expect(sorted[0].id).toMatch(/NV-L01-001|found-01/);
    const dka = sorted.findIndex((s) => s.id === 'dka-deep-dive');
    const firstL14 = sorted.findIndex((s) => s.level === 14);
    expect(dka).toBeGreaterThan(firstL14);
    expect(sorted.slice(0, 62).every((s) => s.level === 1)).toBe(true);
  });

  it('levels never go backwards and authored precedes its expansion twin', () => {
    for (let i = 1; i < sorted.length; i++) {
      expect(sorted[i].level ?? 99).toBeGreaterThanOrEqual(sorted[i - 1].level ?? 99);
    }
    const authored = sorted.findIndex((s) => s.id === 'quiz-NV-L01-001');
    const twin = sorted.findIndex((s) => s.id === 'quiz-exp-NV-L01-001');
    expect(authored).toBeGreaterThanOrEqual(0);
    expect(twin).toBe(authored + 1);
  });

  it('filter counts match the real bank composition', () => {
    const counts = quizGroupCounts(QUIZ_INDEX);
    expect(counts).toEqual([
      { group: 'All', sets: 1482, questions: 26770 },
      { group: 'Lesson Practice', sets: 718, questions: 8616 },
      { group: 'Mastery Expansion', sets: 751, questions: 18024 },
      { group: 'Exams & Specialty', sets: 13, questions: 130 },
    ]);
    expect(TOTAL_QUESTIONS).toBe(26770);
    expect(counts.slice(1).reduce((s, c) => s + c.sets, 0)).toBe(1482);
    expect(counts.slice(1).reduce((s, c) => s + c.questions, 0)).toBe(26770);
  });

  it('labels every set by its real purpose', () => {
    const byId = new Map(QUIZ_INDEX.map((s) => [s.id, s]));
    expect(quizKindLabel(byId.get('quiz-NV-L01-001')!)).toBe('Lesson Practice');
    expect(quizKindLabel(byId.get('quiz-exp-NV-L01-001')!)).toBe('Mastery Expansion');
    expect(quizKindLabel(byId.get('dka-deep-dive')!)).toBe('Exam');
    expect(quizKindLabel(byId.get('icu-quiz-01')!)).toBe('Specialty Quiz');
    expect(quizGroup(byId.get('dka-distinctive-presentations')!)).toBe('Exams & Specialty');
  });
});
