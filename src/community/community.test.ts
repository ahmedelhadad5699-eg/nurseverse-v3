/**
 * Phase 3 (goal 5): moderation validation + specialty group derivation.
 * Pure logic only — no React, no storage.
 */
import {
  POST_BODY_MAX,
  POST_TITLE_MAX,
  REPLY_BODY_MAX,
  containsProfanity,
  upsertReport,
  validatePost,
  validateReply,
} from './moderation';
import {
  deriveSpecialtyGroups,
  groupIdForTrack,
  postsInGroup,
  trendingTopics,
  type SpecialtyTrackLike,
} from './groups';
import type { ForumPost } from '../data/types';

const post = (overrides: Partial<ForumPost> = {}): ForumPost => ({
  id: 'user-1',
  author: 'You',
  role: 'Member',
  timeAgo: 'Just now',
  title: 'IV question',
  body: 'How do you assess infiltration?',
  likes: 0,
  comments: 0,
  tags: [],
  ...overrides,
});

describe('validatePost / validateReply', () => {
  it('accepts a normal clinical post', () => {
    expect(validatePost('IV infiltration steps?', 'Swollen cool site, slow infusion.').ok).toBe(
      true,
    );
    expect(validateReply('Stop the infusion and assess.').ok).toBe(true);
  });

  it('rejects empty and whitespace-only text', () => {
    expect(validatePost('', 'body').ok).toBe(false);
    expect(validatePost('   ', 'body').ok).toBe(false);
    expect(validatePost('title', '  ').ok).toBe(false);
    expect(validateReply('').ok).toBe(false);
    expect(validateReply('   ').ok).toBe(false);
  });

  it('enforces character limits', () => {
    expect(validatePost('x'.repeat(POST_TITLE_MAX), 'body').ok).toBe(true);
    expect(validatePost('x'.repeat(POST_TITLE_MAX + 1), 'body').ok).toBe(false);
    expect(validatePost('title', 'x'.repeat(POST_BODY_MAX + 1)).ok).toBe(false);
    expect(validateReply('x'.repeat(REPLY_BODY_MAX + 1)).ok).toBe(false);
  });

  it('rejects profanity, including separator/leet tricks, in title, body and reply', () => {
    expect(validatePost('fuck this exam', 'body').ok).toBe(false);
    expect(validatePost('title', 'what a sh1t shift').ok).toBe(false);
    expect(validateReply('f.u.c.k off').ok).toBe(false);
    expect(containsProfanity('شرموطة')).toBe(true);
  });

  it('does not block clinical vocabulary', () => {
    // Words containing listed substrings, and ordinary nursing terms, pass.
    expect(
      validatePost('Assess the patient', 'Check anal tone, breast exam, Dickson sign.').ok,
    ).toBe(true);
    expect(containsProfanity('class assessment, Scunthorpe protocol')).toBe(false);
  });

  it('rejects link spam', () => {
    const spam = 'a https://x.example b https://y.example c https://z.example d https://w.example';
    expect(validatePost('title', spam).ok).toBe(false);
    expect(validatePost('title', 'see https://example.org/guideline').ok).toBe(true);
  });
});

describe('upsertReport', () => {
  it('keeps one report per post, latest wins', () => {
    const first = upsertReport([], {
      postId: 'p1',
      reason: 'Other',
      reportedAtISO: '2026-12-06T00:00:00Z',
    });
    const second = upsertReport(first, {
      postId: 'p1',
      reason: 'Spam or advertising',
      reportedAtISO: '2026-12-06T01:00:00Z',
    });
    expect(second).toHaveLength(1);
    expect(second[0].reason).toBe('Spam or advertising');
  });
});

const TRACKS: SpecialtyTrackLike[] = [
  {
    id: 'icu',
    name: 'Critical Care (ICU)',
    nameAr: 'العناية المركزة',
    tagline: 'Sickest patients',
    taglineAr: 'أشد المرضى',
    lessons: [{}, {}],
    quizSets: [{}],
  },
  {
    id: 'peds',
    name: 'Paediatric Nursing',
    nameAr: 'تمريض الأطفال',
    tagline: 'Kids',
    taglineAr: 'الأطفال',
    lessons: [{}],
    quizSets: [{}, {}],
  },
];

describe('deriveSpecialtyGroups', () => {
  it('derives groups from real tracks with real content counts', () => {
    const groups = deriveSpecialtyGroups(TRACKS, [], []);
    expect(groups).toHaveLength(2);
    expect(groups[0]).toMatchObject({
      id: 'specialty:icu',
      name: 'Critical Care (ICU)',
      lessonCount: 51, // full ICU pathway, not the 2 intro lessons
      quizCount: 1,
      myPostCount: 0,
      joined: false,
    });
  });

  it('counts only the learner posts in each group and marks joined groups', () => {
    const posts = [
      post({ id: 'a', tags: [groupIdForTrack('icu')] }),
      post({ id: 'b', tags: [groupIdForTrack('icu')] }),
      post({ id: 'c', tags: [] }),
    ];
    const groups = deriveSpecialtyGroups(TRACKS, posts, [groupIdForTrack('peds')]);
    expect(groups[0].myPostCount).toBe(2);
    expect(groups[0].joined).toBe(false);
    expect(groups[1].myPostCount).toBe(0);
    expect(groups[1].joined).toBe(true);
    expect(postsInGroup(posts, groupIdForTrack('icu')).map((p) => p.id)).toEqual(['a', 'b']);
  });
});

describe('trendingTopics', () => {
  it('is empty when the learner has not posted (no invented trends)', () => {
    expect(trendingTopics([])).toEqual([]);
    expect(trendingTopics([post({ tags: [groupIdForTrack('icu')] })])).toEqual([]);
  });

  it('ranks real tags by real post count, excluding group tags', () => {
    const posts = [
      post({ id: 'a', tags: ['NCLEX', groupIdForTrack('icu')] }),
      post({ id: 'b', tags: ['NCLEX'] }),
      post({ id: 'c', tags: ['DKA'] }),
    ];
    expect(trendingTopics(posts)).toEqual([
      { tag: 'NCLEX', postCount: 2 },
      { tag: 'DKA', postCount: 1 },
    ]);
  });
});
