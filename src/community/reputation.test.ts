/**
 * Mentions + reputation/badges: derived only from real local
 * posts/replies/activity. Fixtures are local test data, never shipped.
 */
import type { ForumPost, ForumReply } from '../data/types';
import {
  MENTION_READ_STORAGE_KEY,
  activityFromForum,
  computeReputation,
  deriveMentions,
  parseMentionReadIds,
  serializeMentionReadIds,
  textMentionsName,
  unreadMentionCount,
} from './reputation';
import { LOCAL_DATA_INVENTORY } from '../state/localData';

const post = (overrides: Partial<ForumPost> = {}): ForumPost => ({
  id: 'p1',
  author: 'Mona Adel',
  role: 'Nurse',
  timeAgo: 'Just now',
  title: 'IV question',
  body: 'Body',
  likes: 0,
  comments: 0,
  tags: [],
  ...overrides,
});

const reply = (overrides: Partial<ForumReply> = {}): ForumReply => ({
  id: 'r1',
  author: 'Omar Samy',
  body: 'Reply',
  timeAgo: 'Just now',
  likes: 0,
  ...overrides,
});

describe('textMentionsName', () => {
  it('matches the full name, case-insensitively, with punctuation after it', () => {
    expect(textMentionsName('Thanks @ahmed hassan, that helped', 'Ahmed Hassan')).toBe(true);
    expect(textMentionsName('@Ahmed   Hassan: check this', 'Ahmed Hassan')).toBe(true);
    expect(textMentionsName('شكراً @أحمد حسن على المساعدة', 'أحمد حسن')).toBe(true);
  });

  it('does not match a first name only, a longer handle, or an email-like string', () => {
    expect(textMentionsName('Thanks @Ahmed', 'Ahmed Hassan')).toBe(false);
    expect(textMentionsName('Thanks @AhmedHassan', 'Ahmed Hassan')).toBe(false);
    expect(textMentionsName('mail ahmed@hassan.example', 'Ahmed Hassan')).toBe(false);
    expect(textMentionsName('No mention here', 'Ahmed Hassan')).toBe(false);
    expect(textMentionsName('@Ahmed Hassan', '')).toBe(false);
  });
});

describe('deriveMentions', () => {
  it("collects mentions from other people's posts and replies only", () => {
    const posts = [
      post({ id: 'p1', body: '@Ahmed Hassan what do you think?' }),
      post({ id: 'p2', author: 'Ahmed Hassan', mine: true, body: '@Ahmed Hassan note to self' }),
      post({ id: 'p3', author: 'You', body: '@Ahmed Hassan my own post' }),
      post({ id: 'p4', body: 'No mention' }),
    ];
    const replies = {
      p4: [
        reply({ id: 'r1', body: 'Ask @Ahmed Hassan about this' }),
        reply({ id: 'r2', author: 'Ahmed Hassan', body: '@Ahmed Hassan self reply' }),
      ],
    };
    const mentions = deriveMentions('Ahmed Hassan', posts, replies);
    expect(mentions.map((m) => m.id)).toEqual(['mention:post:p1', 'mention:reply:p4:r1']);
    expect(mentions[0].author).toBe('Mona Adel');
    expect(mentions[0].snippet).toContain('@Ahmed Hassan');
    expect(unreadMentionCount(mentions)).toBe(2);
  });

  it('honours read ids, dedupes, and returns [] without a profile name', () => {
    const posts = [post({ body: '@Ahmed Hassan hi' }), post({ body: '@Ahmed Hassan again' })];
    const mentions = deriveMentions('Ahmed Hassan', posts, {}, new Set(['mention:post:p1']));
    expect(mentions).toHaveLength(1);
    expect(mentions[0].read).toBe(true);
    expect(deriveMentions('', posts, {})).toEqual([]);
    expect(deriveMentions('Ahmed Hassan', [], {})).toEqual([]);
  });

  it('read-state parse/serialize round-trips and drops junk', () => {
    const ids = new Set(['mention:post:p1', 'mention:reply:p2:r1']);
    expect(parseMentionReadIds(serializeMentionReadIds(ids))).toEqual(ids);
    expect(parseMentionReadIds(null)).toEqual(new Set());
    expect(parseMentionReadIds('{broken')).toEqual(new Set());
    expect(parseMentionReadIds('["mention:post:p1","other",42]')).toEqual(
      new Set(['mention:post:p1']),
    );
  });

  it('mention read key is registered for export/erasure', () => {
    expect(LOCAL_DATA_INVENTORY.some((e) => e.key === MENTION_READ_STORAGE_KEY)).toBe(true);
    expect(LOCAL_DATA_INVENTORY.some((e) => e.key === '@nurseverse/forum-stories-qa/v1')).toBe(
      true,
    );
  });
});

describe('reputation and badges', () => {
  it('empty activity earns nothing and claims nothing', () => {
    const summary = computeReputation({
      myPostCount: 0,
      myReplyCount: 0,
      reactionsReceived: 0,
      repliesReceived: 0,
      joinedGroupCount: 0,
    });
    expect(summary.points).toBe(0);
    expect(summary.empty).toBe(true);
    expect(summary.earnedBadgeCount).toBe(0);
    expect(summary.badges.every((b) => !b.earned && b.current === 0)).toBe(true);
  });

  it('points follow the published formula; badges flip exactly at thresholds', () => {
    const summary = computeReputation({
      myPostCount: 3,
      myReplyCount: 5,
      reactionsReceived: 10,
      repliesReceived: 4,
      joinedGroupCount: 1,
    });
    // 3*10 + 5*5 + 10*2 + 4*3 + 1*5
    expect(summary.points).toBe(92);
    const byId = new Map(summary.badges.map((b) => [b.id, b]));
    expect(byId.get('first-post')?.earned).toBe(true);
    expect(byId.get('conversation-starter')?.earned).toBe(true);
    expect(byId.get('helpful-voice')?.earned).toBe(true);
    expect(byId.get('appreciated')?.earned).toBe(true);
    expect(byId.get('discussion-host')).toMatchObject({ earned: false, current: 4, target: 5 });
    expect(byId.get('community-regular')).toMatchObject({ earned: false, current: 8, target: 15 });
    expect(byId.get('group-explorer')?.earned).toBe(false);
  });

  it('negative or non-finite counts are clamped, never invented', () => {
    const summary = computeReputation({
      myPostCount: -2,
      myReplyCount: Number.NaN,
      reactionsReceived: 2.9,
      repliesReceived: -1,
      joinedGroupCount: 0,
    });
    expect(summary.activity).toEqual({
      myPostCount: 0,
      myReplyCount: 0,
      reactionsReceived: 2,
      repliesReceived: 0,
      joinedGroupCount: 0,
    });
    expect(summary.points).toBe(4);
  });

  it('activityFromForum counts only real, visible, other-people signals', () => {
    const activity = activityFromForum({
      myName: 'Ahmed Hassan',
      userPosts: [
        post({ id: 'mine-1', author: 'Ahmed Hassan', mine: true, likes: 4 }),
        post({ id: 'mine-hidden', author: 'Ahmed Hassan', mine: true, likes: 100 }),
      ],
      hiddenPostIds: ['mine-hidden'],
      replies: {
        'mine-1': [
          reply({ id: 'a', author: 'Mona Adel' }),
          reply({ id: 'b', author: 'Ahmed Hassan', mine: true }),
          reply({ id: 'c', author: 'You' }),
        ],
        'someone-elses': [reply({ id: 'd', author: 'Mona Adel' })],
      },
      ownReplyCount: 2,
      joinedGroupCount: 3,
    });
    expect(activity).toEqual({
      myPostCount: 1,
      myReplyCount: 2,
      reactionsReceived: 4,
      repliesReceived: 1,
      joinedGroupCount: 3,
    });
  });
});
