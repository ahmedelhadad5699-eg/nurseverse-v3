/**
 * Facebook-like forum social layer: pure logic only.
 * Pins the honesty rules — real counts only, generic backend authors
 * are not followable/profiled, nothing trending without engagement.
 */
import type { ForumPost, ForumReply } from '../data/types';
import { deriveSpecialtyGroups, groupIdForTrack } from './groups';
import {
  authorKeyFor,
  buildPostLink,
  buildReplyTree,
  buildShareBody,
  countReplyTree,
  deriveMembers,
  deriveModerationQueue,
  dequeueSync,
  enqueueSync,
  isFollowableAuthor,
  makeNotification,
  mergeNotifications,
  nextReaction,
  reactionTotal,
  searchCommunity,
  trendingPosts,
  unansweredPosts,
  unreadNotificationCount,
  validateImageUri,
} from './social';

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

const reply = (overrides: Partial<ForumReply> = {}): ForumReply => ({
  id: 'reply-1',
  author: 'You',
  body: 'Assess first.',
  timeAgo: 'Just now',
  likes: 0,
  ...overrides,
});

describe('reactions', () => {
  it('counts the stored base plus exactly one of my reactions', () => {
    expect(reactionTotal(post({ likes: 3 }), undefined)).toBe(3);
    expect(reactionTotal(post({ likes: 3 }), 'love')).toBe(4);
    expect(reactionTotal(post({ likes: 0 }), 'insightful')).toBe(1);
  });

  it('tapping the same reaction clears it, another replaces it', () => {
    expect(nextReaction(undefined, 'like')).toBe('like');
    expect(nextReaction('like', 'like')).toBeUndefined();
    expect(nextReaction('like', 'love')).toBe('love');
  });
});

describe('authors / following / members', () => {
  it('identifies me and named authors, never the generic backend label', () => {
    expect(authorKeyFor('You')).toBe('me');
    expect(authorKeyFor('Anyone', true)).toBe('me');
    expect(authorKeyFor('Sara Nabil')).toBe('name:sara nabil');
    expect(authorKeyFor('NurseVerse member')).toBeNull();
    expect(authorKeyFor('  ')).toBeNull();
    expect(isFollowableAuthor(post({ author: 'Sara Nabil' }))).toBe(true);
    expect(isFollowableAuthor(post({ author: 'NurseVerse member', mine: false }))).toBe(false);
    expect(isFollowableAuthor(post({ author: 'You' }))).toBe(false);
  });

  it('derives member profiles from real posts/replies only', () => {
    const members = deriveMembers(
      [
        post({ id: 'a', author: 'Ahmed', mine: true, likes: 2, tags: [groupIdForTrack('icu')] }),
        post({ id: 'b', author: 'NurseVerse member', mine: false, likes: 9 }),
        post({ id: 'c', author: 'Sara Nabil', role: 'Nurse', likes: 1 }),
      ],
      { a: [reply({ id: 'r1', author: 'Sara Nabil' })] },
    );
    expect(members.map((m) => m.name)).toEqual(['Ahmed', 'Sara Nabil']);
    expect(members[0]).toMatchObject({ isMe: true, postCount: 1, reactionsReceived: 2 });
    expect(members[0].groupIds).toEqual([groupIdForTrack('icu')]);
    expect(members[1]).toMatchObject({ postCount: 1, replyCount: 1, role: 'Nurse' });
    expect(deriveMembers([], {})).toEqual([]);
  });
});

describe('shares, links, images', () => {
  it('builds an honest share body from comment or excerpt', () => {
    const original = post({ author: 'Sara', title: 'PEEP', body: 'Wean slowly.' });
    expect(buildShareBody(original, 'Great thread')).toBe('Great thread');
    expect(buildShareBody(original)).toContain('Shared from Sara');
    expect(buildShareBody(original)).toContain('Wean slowly.');
  });

  it('builds web and app post links', () => {
    expect(buildPostLink('a b', 'https://example.org/')).toBe(
      'https://example.org/#/forum?post=a%20b',
    );
    expect(buildPostLink('x')).toBe('nurseverse://forum?post=x');
  });

  it('accepts https and capped data images, rejects the rest', () => {
    expect(validateImageUri('https://example.org/a.png').ok).toBe(true);
    expect(validateImageUri('data:image/png;base64,iVBORw0KGgo=').ok).toBe(true);
    expect(validateImageUri('http://example.org/a.png').ok).toBe(false);
    expect(validateImageUri('javascript:alert(1)').ok).toBe(false);
    expect(validateImageUri('').ok).toBe(false);
  });
});

describe('threaded replies', () => {
  it('nests children, promotes orphans, drops nothing', () => {
    const replies = [
      reply({ id: 'r1' }),
      reply({ id: 'r2' }),
      reply({ id: 'r3' }),
      reply({ id: 'r4' }),
    ];
    const tree = buildReplyTree(replies, { r2: 'r1', r3: 'r2', r4: 'missing' });
    expect(tree.map((n) => n.reply.id)).toEqual(['r1', 'r4']);
    expect(tree[0].children[0].children[0].reply.id).toBe('r3');
    expect(countReplyTree(tree)).toBe(4);
  });

  it('breaks parent cycles without losing replies', () => {
    const tree = buildReplyTree([reply({ id: 'a' }), reply({ id: 'b' })], { a: 'b', b: 'a' });
    expect(countReplyTree(tree)).toBe(2);
  });
});

describe('trending + search', () => {
  it('ranks only real engagement', () => {
    const quiet = post({ id: 'quiet', title: 'Quiet' });
    const hot = post({ id: 'hot', title: 'Hot', likes: 2 });
    const result = trendingPosts([quiet, hot], { hot: [reply()] }, {}, { hot: 1 });
    expect(result).toHaveLength(1);
    expect(result[0].post.id).toBe('hot');
    expect(result[0].score).toBe(2 + 2 + 3);
    expect(trendingPosts([quiet], {}, {}, {})).toEqual([]);
  });

  it('searches posts, groups and people together', () => {
    const groups = deriveSpecialtyGroups(
      [
        {
          id: 'icu',
          name: 'Critical Care',
          nameAr: 'عناية',
          tagline: 'ICU',
          taglineAr: '',
          lessons: [{}],
          quizSets: [],
        },
      ],
      [],
      [],
      [post({ id: 'a', tags: [groupIdForTrack('icu')] })],
    );
    expect(groups[0].totalPostCount).toBe(1);
    const posts = [post({ id: 'a', title: 'Critical care basics', author: 'Sara' })];
    const people = deriveMembers(posts, {});
    const result = searchCommunity('critical', posts, groups, people);
    expect(result.posts).toHaveLength(1);
    expect(result.groups).toHaveLength(1);
    expect(searchCommunity('sara', posts, groups, people).people).toHaveLength(1);
    expect(searchCommunity('', posts, groups, people)).toEqual({
      posts: [],
      groups: [],
      people: [],
    });
  });
});

describe('notifications, moderation queue, sync queue', () => {
  it('merges, dedupes, caps and counts unread', () => {
    const a = makeNotification('published', 'Live', 'Post', 'p1', '2026-12-07T00:00:00Z');
    const merged = mergeNotifications([a], [a, { ...a, id: 'n2', read: true }]);
    expect(merged).toHaveLength(2);
    expect(unreadNotificationCount(merged)).toBe(1);
  });

  it('joins reports with their posts for the local queue', () => {
    const queue = deriveModerationQueue(
      [{ postId: 'a', reason: 'Other', reportedAtISO: '2026-12-07T00:00:00Z' }],
      [post({ id: 'a', title: 'Reported post', author: 'Sara' })],
      ['a'],
      {},
      () => false,
    );
    expect(queue[0]).toMatchObject({
      postTitle: 'Reported post',
      status: 'open',
      hidden: true,
      isMine: false,
    });
  });

  it('keeps one queued item per action target, latest wins', () => {
    let queue = enqueueSync([], 'reaction', 'p1', 'love', '2026-12-07T00:00:00Z');
    queue = enqueueSync(queue, 'reaction', 'p1', 'support', '2026-12-07T01:00:00Z');
    queue = enqueueSync(queue, 'follow', 'name:sara', 'Sara', '2026-12-07T01:00:00Z');
    expect(queue).toHaveLength(2);
    expect(queue[0].detail).toBe('support');
    expect(dequeueSync(queue, 'reaction', 'p1')).toHaveLength(1);
  });
});

describe('unanswered posts queue (Phase 15)', () => {
  it('keeps only posts with zero stored + present replies, order preserved', () => {
    const a = post({ id: 'a', comments: 0 });
    const b = post({ id: 'b', comments: 2 });
    const c = post({ id: 'c', comments: 0 });
    const d = post({ id: 'd', comments: 0 });
    const result = unansweredPosts([a, b, c, d], { c: [reply()] });
    expect(result.map((p) => p.id)).toEqual(['a', 'd']);
  });

  it('empty feed stays honestly empty', () => {
    expect(unansweredPosts([], {})).toEqual([]);
  });
});
