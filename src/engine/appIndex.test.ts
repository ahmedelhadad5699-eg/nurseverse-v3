import { appQuestionIndex, indexedByQuestionId } from './appIndex';
import { ALL_QUIZ_SETS } from '../data/catalog';

describe('app question index', () => {
  it('is cached and covers every question', () => {
    const total = ALL_QUIZ_SETS.reduce((n, s) => n + s.questions.length, 0);
    expect(appQuestionIndex().length).toBe(total);
    expect(appQuestionIndex()).toBe(appQuestionIndex());
  });
  it('resolves a question to its lesson and topic', () => {
    const q = ALL_QUIZ_SETS[0].questions[0];
    const hit = indexedByQuestionId(q.id);
    expect(hit?.question.id).toBe(q.id);
    expect(hit?.sourceNeedsReview).toBe(true);
  });
});
