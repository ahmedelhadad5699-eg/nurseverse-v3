import {
  buildExam,
  defaultConfig,
  examBankFromSets,
  formatClock,
  gradeAnswer,
  isAnswered,
  scoreExam,
  secondsLeft,
} from './examEngine';
import type { ExamQuestion } from './examEngine';
import type { QuizSet } from '../data/types';
import { QUIZ_INDEX } from '../data/catalog-index';

function question(overrides: Partial<ExamQuestion>): ExamQuestion {
  return {
    id: 'q-1',
    type: 'mcq',
    prompt: 'Which action comes first?',
    options: ['A', 'B', 'C', 'D'],
    correctIndex: 1,
    explanation: 'Because the content says so.',
    setId: 'quiz-1',
    setTitle: 'Set 1',
    competencyIds: ['assessment'],
    draft: false,
    ...overrides,
  };
}

describe('exam engine — grading', () => {
  it('grades single-best-answer questions', () => {
    const q = question({});
    expect(gradeAnswer(q, 1)).toBe(true);
    expect(gradeAnswer(q, 2)).toBe(false);
    expect(gradeAnswer(q, null)).toBe(false);
  });

  it('grades multiple-response only when the exact set matches', () => {
    const q = question({ type: 'multi', correctIndexes: [0, 2] });
    expect(gradeAnswer(q, [2, 0])).toBe(true);
    expect(gradeAnswer(q, [0])).toBe(false);
    expect(gradeAnswer(q, [0, 1, 2])).toBe(false);
  });

  it('grades ordering by sequence', () => {
    const q = question({ type: 'ordering', correctOrder: [2, 0, 1] });
    expect(gradeAnswer(q, [2, 0, 1])).toBe(true);
    expect(gradeAnswer(q, [0, 1, 2])).toBe(false);
  });

  it('grades matching only when every pair is right', () => {
    const q = question({ type: 'matching', options: ['left-1', 'left-2'], matches: ['x', 'y'] });
    expect(gradeAnswer(q, { 0: 0, 1: 1 })).toBe(true);
    expect(gradeAnswer(q, { 0: 0, 1: 0 })).toBe(false);
  });

  it('knows when an answer is complete', () => {
    const q = question({});
    expect(isAnswered(q, 0)).toBe(true);
    expect(isAnswered(q, -1)).toBe(false);
    expect(isAnswered(q, [])).toBe(false);
    expect(
      isAnswered(question({ type: 'matching', options: ['left-1'], matches: ['x'] }), { 0: 0 }),
    ).toBe(true);
  });
});

describe('exam engine — bank', () => {
  it('carries competency mapping and draft state from the content', () => {
    const set: QuizSet = {
      id: QUIZ_INDEX[0].id,
      title: 'Oxygen therapy',
      description: 'Basics',
      category: 'Review Quiz',
      level: 4,
      questions: [
        {
          id: 'q-a',
          question: 'Target SpO2?',
          options: ['88-92%', '94-98%', '100%', 'Any'],
          correctIndex: 1,
          explanation: 'Per the lesson.',
          explanationAr: 'حسب الدرس.',
          draft: true,
        },
      ],
    };
    const bank = examBankFromSets([set]);
    expect(bank).toHaveLength(1);
    expect(bank[0].type).toBe('mcq');
    expect(bank[0].draft).toBe(true);
    expect(bank[0].competencyIds.length).toBeGreaterThan(0);
    expect(bank[0].setTitle).toBe('Oxygen therapy');
    expect(bank[0].setId).toBe(QUIZ_INDEX[0].id);
  });
});

describe('exam engine — adaptive selection', () => {
  it('never asks for more questions than the bank holds', () => {
    const bank = [question({ id: 'q-1' }), question({ id: 'q-2' })];
    const picked = buildExam(bank, { mode: 'learning', length: 10 }, { random: () => 0.5 });
    expect(picked).toHaveLength(2);
    expect(new Set(picked.map((q) => q.id)).size).toBe(2);
  });

  it('prefers questions from a weaker competency', () => {
    const bank = [
      question({ id: 'weak-1', competencyIds: ['medication-safety'] }),
      question({ id: 'strong-1', competencyIds: ['communication'] }),
    ];
    let seed = 42;
    const random = () => {
      seed = (seed * 1103515245 + 12345) % 2147483648;
      return seed / 2147483648;
    };
    let weakFirst = 0;
    for (let run = 0; run < 400; run += 1) {
      const [first] = buildExam(
        bank,
        { mode: 'learning', length: 1 },
        {
          mastery: { 'medication-safety': 0, communication: 100 },
          random,
        },
      );
      if (first.id === 'weak-1') weakFirst += 1;
    }
    expect(weakFirst).toBeGreaterThan(230);
  });

  it('gives every mode a sensible default config', () => {
    expect(defaultConfig('timed').timeLimitSec).toBe(25 * 60);
    expect(defaultConfig('practice').timeLimitSec).toBeUndefined();
    expect(defaultConfig('comprehensive', { length: 5 }).length).toBe(5);
  });
});

describe('exam engine — scoring', () => {
  const questions = [
    question({ id: 'q-1', competencyIds: ['assessment'] }),
    question({ id: 'q-2', competencyIds: ['assessment'] }),
    question({ id: 'q-3', competencyIds: ['medication-safety'], setId: 'quiz-2' }),
    question({ id: 'q-4', competencyIds: ['medication-safety'], setId: 'quiz-2' }),
  ];

  it('reports accuracy overall and per competency', () => {
    const result = scoreExam(questions, { 'q-1': 1, 'q-2': 0, 'q-3': 1, 'q-4': 1 });
    expect(result.total).toBe(4);
    expect(result.correct).toBe(3);
    expect(result.pct).toBe(75);
    expect(result.passed).toBe(true);
    expect(result.missedQuestionIds).toEqual(['q-2']);
    expect(result.setIds.sort()).toEqual(['quiz-1', 'quiz-2']);
    const assessment = result.perCompetency.find((row) => row.id === 'assessment')!;
    const medication = result.perCompetency.find((row) => row.id === 'medication-safety')!;
    expect(assessment.pct).toBe(50);
    expect(medication.pct).toBe(100);
  });

  it('fails below the pass mark and counts unanswered questions', () => {
    const result = scoreExam(questions, { 'q-1': 1 });
    expect(result.answered).toBe(1);
    expect(result.correct).toBe(1);
    expect(result.pct).toBe(25);
    expect(result.passed).toBe(false);
  });
});

describe('exam engine — clock', () => {
  it('counts down and formats', () => {
    expect(secondsLeft(600, 0, 60_000)).toBe(540);
    expect(secondsLeft(600, 0, 900_000)).toBe(0);
    expect(secondsLeft(undefined, 0, 1000)).toBeNull();
    expect(formatClock(65)).toBe('1:05');
    expect(formatClock(0)).toBe('0:00');
  });
});
