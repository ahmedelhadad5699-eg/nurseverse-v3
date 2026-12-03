import { computeTopContributors, tagGroups, trendingTags } from './community';
import { FORUM_POSTS } from '../data/forum';
import type { ForumReply } from '../data/types';

describe('computeTopContributors', () => {
  it('ranks seed authors by posts and demo likes, labelled Demo', () => {
    const top = computeTopContributors(FORUM_POSTS, [], {}, [], 5);
    expect(top).toHaveLength(5);
    // Sara Nabil's seed post has the most likes (312) → rank 1.
    expect(top[0].author).toBe('Sara Nabil');
    expect(top[0].isDemo).toBe(true);
    expect(top[0].isYou).toBe(false);
    expect(top[0].likesReceived).toBe(312);
    expect(top.every((c) => c.isDemo)).toBe(true);
  });

  it('counts the local user from real ForumContext activity only', () => {
    const replies: Record<string, ForumReply[]> = {
      'forum-01': [
        { id: 'r1', author: 'You', body: 'Thanks!', timeAgo: 'Just now', likes: 0 },
        { id: 'r2', author: 'You', body: 'Agreed', timeAgo: 'Just now', likes: 0 },
      ],
    };
    const top = computeTopContributors(
      FORUM_POSTS,
      [
        {
          id: 'user-1',
          author: 'You',
          role: 'Member',
          timeAgo: 'Just now',
          title: 'My question',
          body: 'Body',
          likes: 0,
          comments: 0,
          tags: [],
        },
      ],
      replies,
      ['forum-01', 'forum-02'],
      10,
    );
    const you = top.find((c) => c.isYou);
    expect(you).toBeDefined();
    expect(you!.posts).toBe(1);
    expect(you!.replies).toBe(2);
    expect(you!.likesGiven).toBe(2);
    // Nobody else uses this device, so the local user receives no likes.
    expect(you!.likesReceived).toBe(0);
    expect(you!.isDemo).toBe(false);
    // Score = 1×3 + 2×2 + 0 = 7.
    expect(you!.score).toBe(7);
  });

  it('returns an empty list when there is no activity at all', () => {
    expect(computeTopContributors([], [], {}, [])).toEqual([]);
  });
});

describe('tagGroups / trendingTags', () => {
  it('groups are the tags actually used, with real post counts', () => {
    const groups = tagGroups(FORUM_POSTS);
    const studyHelp = groups.find((g) => g.tag === 'Study Help');
    expect(studyHelp?.postCount).toBe(4);
    expect(groups[0].postCount).toBeGreaterThanOrEqual(groups[groups.length - 1].postCount);
  });
  it('trending tags are the most-used tags', () => {
    expect(trendingTags(FORUM_POSTS, 4)).toHaveLength(4);
    // 'Discussions' and 'Study Help' tie at 4 posts; alphabetical order wins.
    expect(trendingTags(FORUM_POSTS, 4)[0].tag).toBe('Discussions');
  });
});
