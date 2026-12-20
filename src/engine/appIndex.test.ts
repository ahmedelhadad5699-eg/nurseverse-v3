import {
  appQuestionIndex,
  indexedByQuestionId,
  questionIndexFrom,
  resetQuestionIndex,
} from './appIndex';
import { registerLevel, resetContentCache } from '../content/repository';
import type { QuizSet } from '../data/types';

const set: QuizSet = {
  id: 'quiz-test-01',
  title: 'Test set',
  description: 'A set used by the index test.',
  category: 'Review Quiz',
  level: 1,
  questions: [
    {
      id: 'q-test-01',
      question: 'Which action comes first?',
      options: ['A', 'B', 'C', 'D'],
      correctIndex: 0,
      explanation: 'Hand hygiene comes first.',
      explanationAr: 'نظافة اليدين أولاً.',
    },
  ],
};

describe('app question index', () => {
  beforeEach(() => {
    resetQuestionIndex();
    resetContentCache();
    registerLevel(0, { lessons: [], quizzes: [set] });
    // Every curriculum chunk registered empty: the test never hits a dynamic import.
    for (let level = 1; level <= 18; level += 1) registerLevel(level, { lessons: [], quizzes: [] });
  });

  it('indexes a set synchronously without touching the library', () => {
    const map = questionIndexFrom([set]);
    expect(map.size).toBe(1);
    expect(map.get('q-test-01')?.setId).toBe('quiz-test-01');
  });

  it('builds the library index once and reuses it', async () => {
    const first = await appQuestionIndex();
    const second = await appQuestionIndex();
    expect(first.length).toBe(1);
    expect(second).toBe(first);
  });

  it('resolves a question id to its indexed entry', async () => {
    const hit = await indexedByQuestionId('q-test-01');
    expect(hit?.question.id).toBe('q-test-01');
    expect(hit?.sourceNeedsReview).toBe(true);
  });
});
