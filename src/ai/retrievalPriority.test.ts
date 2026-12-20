/**
 * Retrieval priority — Phase 7A.
 *
 * The tutor may only answer from NurseVerse content, so the order the retriever
 * returns that content in decides what an answer is built on. Approved material
 * must outrank drafts that are only marginally more relevant, and a draft must
 * still arrive with its review flag so the answer can say what it is.
 */
jest.mock('../content/repository', () => ({
  loadAllContent: jest.fn(async () => ({
    lessons: [
      {
        id: 'lesson-approved',
        level: 1,
        levelName: 'Fundamentals',
        unit: 'Safety',
        title: 'Hand hygiene',
        subtitle: 'The five moments',
        durationMin: 10,
        status: 'approved',
        sections: [
          {
            title: 'The five moments',
            bodyEn: 'Hand hygiene at the five moments is the single most effective measure.',
            bodyAr: '',
            keyPoints: ['before patient contact'],
          },
        ],
      },
      {
        id: 'lesson-draft',
        level: 1,
        levelName: 'Fundamentals',
        unit: 'Safety',
        title: 'Hand hygiene products',
        subtitle: 'Hand hygiene products in detail',
        durationMin: 8,
        status: 'draft',
        sections: [
          {
            title: 'Hand hygiene products',
            bodyEn:
              'Hand hygiene products, hand hygiene technique, hand hygiene timing and hand hygiene auditing in detail for every ward.',
            bodyAr: '',
            keyPoints: ['hand hygiene products', 'hand hygiene technique'],
          },
        ],
      },
    ],
    quizzes: [],
  })),
}));

import { resetIndex, searchContent } from './retrieval';
import { reviewNotice, askTutor } from './tutor';

beforeEach(() => resetIndex());

describe('retrieval priority', () => {
  it('ranks approved content above a more relevant draft', async () => {
    const results = await searchContent('hand hygiene', 5);
    expect(results.length).toBeGreaterThan(1);
    expect(results[0].id).toBe('lesson-approved');
    expect(results[0].stage).toBe('approved');
    expect(results[0].reviewRequired).toBe(false);
    // The draft is still retrievable, and it says what it is.
    const draft = results.find((item) => item.id === 'lesson-draft');
    expect(draft).toBeDefined();
    expect(draft?.reviewRequired).toBe(true);
    expect(draft?.stage).toBe('draft');
  });

  it('marks every unapproved passage as review required', async () => {
    const results = await searchContent('hand hygiene', 5);
    for (const item of results) {
      expect(item.reviewRequired).toBe(item.stage !== 'approved' && item.stage !== 'published');
    }
  });
});

describe('tutor review notice', () => {
  it('says plainly when the answer rests on content under review', async () => {
    const answer = await askTutor('hand hygiene');
    expect(answer.underReview).toBeGreaterThan(0);
    expect(answer.reviewNotice).toContain('REVIEW REQUIRED');
    // The extractive answer carries the same warning, so it is visible even
    // when no model is configured.
    expect(answer.text).toContain('under clinical review');
  });

  it('stays quiet when everything behind the answer is approved', () => {
    expect(
      reviewNotice([
        {
          id: 'x',
          kind: 'lesson',
          title: 'x',
          text: 'x',
          score: 1,
          stage: 'approved',
          reviewRequired: false,
        },
      ]),
    ).toBeUndefined();
  });
});
