/**
 * FRONT C: saved posts + followed topics, pure logic + safe storage.
 * Pins the honesty rules — topics/counts only from real post tags,
 * specialty-group tags are not topics, stale saved ids never count,
 * corrupt storage reads as following nothing.
 */
import type { ForumPost } from '../data/types';
import {
  FOLLOWED_TOPICS_STORAGE_KEY,
  MAX_FOLLOWED_TOPICS,
  countSavedPosts,
  deriveTopicTags,
  filterFollowedTopicPosts,
  filterSavedPosts,
  isFollowingTopic,
  loadFollowedTopics,
  normalizeTopicTag,
  parseFollowedTopics,
  postTopicKeys,
  saveFollowedTopics,
  serializeFollowedTopics,
  toggleFollowedTopic,
  toggleSavedPostId,
} from './bookmarks';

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

describe('normalizeTopicTag', () => {
  it('lowercases, strips # and collapses whitespace', () => {
    expect(normalizeTopicTag('  #NCLEX  Prep ')).toBe('nclex prep');
    expect(normalizeTopicTag('DKA')).toBe('dka');
  });

  it('rejects empty, non-string, specialty-group and over-long tags', () => {
    expect(normalizeTopicTag('')).toBeNull();
    expect(normalizeTopicTag('  # ')).toBeNull();
    expect(normalizeTopicTag(undefined)).toBeNull();
    expect(normalizeTopicTag(42)).toBeNull();
    expect(normalizeTopicTag('specialty:icu')).toBeNull();
    expect(normalizeTopicTag('Specialty:ICU')).toBeNull();
    expect(normalizeTopicTag('x'.repeat(61))).toBeNull();
  });
});

describe('deriveTopicTags (real posts only)', () => {
  it('is empty when no post carries a topic tag — nothing invented', () => {
    expect(deriveTopicTags([])).toEqual([]);
    expect(deriveTopicTags([post(), post({ id: 'p2', tags: ['specialty:icu'] })])).toEqual([]);
  });

  it('counts real posts per tag, case-insensitively, once per post', () => {
    const topics = deriveTopicTags([
      post({ id: 'p1', tags: ['NCLEX', 'specialty:icu', 'nclex'] }),
      post({ id: 'p2', tags: ['#nclex', 'DKA'] }),
      post({ id: 'p3', tags: ['DKA'] }),
    ]);
    expect(topics).toEqual([
      { key: 'dka', label: 'DKA', postCount: 2 },
      { key: 'nclex', label: 'NCLEX', postCount: 2 },
    ]);
  });

  it('sorts by count desc, then label', () => {
    const topics = deriveTopicTags([
      post({ id: 'p1', tags: ['Sepsis'] }),
      post({ id: 'p2', tags: ['Sepsis', 'IV Therapy'] }),
      post({ id: 'p3', tags: ['Sepsis'] }),
    ]);
    expect(topics.map((t) => [t.key, t.postCount])).toEqual([
      ['sepsis', 3],
      ['iv therapy', 1],
    ]);
  });
});

describe('followed topics', () => {
  it('toggles on/off by normalized key', () => {
    const followed = toggleFollowedTopic([], '#NCLEX');
    expect(followed).toEqual(['nclex']);
    expect(isFollowingTopic(followed, 'nclex')).toBe(true);
    expect(toggleFollowedTopic(followed, 'Nclex')).toEqual([]);
  });

  it('ignores invalid tags and additions past the cap, removal still works', () => {
    expect(toggleFollowedTopic([], 'specialty:icu')).toEqual([]);
    const full = Array.from({ length: MAX_FOLLOWED_TOPICS }, (_, i) => `topic-${i}`);
    expect(toggleFollowedTopic(full, 'one-more')).toEqual(full);
    expect(toggleFollowedTopic(full, 'topic-0')).toHaveLength(MAX_FOLLOWED_TOPICS - 1);
  });

  it('filters posts by followed topics; following nothing = empty feed', () => {
    const posts = [
      post({ id: 'p1', tags: ['NCLEX'] }),
      post({ id: 'p2', tags: ['specialty:icu', 'DKA'] }),
      post({ id: 'p3', tags: [] }),
    ];
    expect(filterFollowedTopicPosts(posts, []).map((p) => p.id)).toEqual([]);
    expect(filterFollowedTopicPosts(posts, ['dka']).map((p) => p.id)).toEqual(['p2']);
    expect(filterFollowedTopicPosts(posts, ['nclex', 'dka']).map((p) => p.id)).toEqual([
      'p1',
      'p2',
    ]);
    expect(postTopicKeys(posts[1])).toEqual(['dka']);
  });
});

describe('saved posts logic', () => {
  it('toggles ids without duplicates', () => {
    expect(toggleSavedPostId([], 'p1')).toEqual(['p1']);
    expect(toggleSavedPostId(['p1'], 'p1')).toEqual([]);
    expect(toggleSavedPostId(['p1'], '')).toEqual(['p1']);
  });

  it('only existing posts are shown/counted — stale ids are not fake counts', () => {
    const posts = [post({ id: 'p1' }), post({ id: 'p2' })];
    expect(filterSavedPosts(posts, ['p2', 'deleted-post']).map((p) => p.id)).toEqual(['p2']);
    expect(countSavedPosts(posts, ['p1', 'p2', 'deleted-post'])).toBe(2);
    expect(countSavedPosts(posts, [])).toBe(0);
    expect(countSavedPosts([], ['p1'])).toBe(0);
  });
});

describe('followed-topics persistence (safe storage)', () => {
  it('round-trips through serialize/parse, normalizing and de-duplicating', () => {
    const raw = serializeFollowedTopics(['#NCLEX', 'nclex', 'DKA', 'specialty:icu', '']);
    expect(parseFollowedTopics(raw)).toEqual(['nclex', 'dka']);
  });

  it('accepts a legacy plain array and rejects garbage honestly', () => {
    expect(parseFollowedTopics('["NCLEX","DKA"]')).toEqual(['nclex', 'dka']);
    expect(parseFollowedTopics(null)).toEqual([]);
    expect(parseFollowedTopics('')).toEqual([]);
    expect(parseFollowedTopics('not json')).toEqual([]);
    expect(parseFollowedTopics('{"topics":"nclex"}')).toEqual([]);
    expect(parseFollowedTopics('[1,null,{}]')).toEqual([]);
  });

  it('loads/saves via injected storage under its own key', async () => {
    const store = new Map<string, string>();
    const storage = {
      getItem: async (key: string) => store.get(key) ?? null,
      setItem: async (key: string, value: string) => {
        store.set(key, value);
      },
    };
    expect(await loadFollowedTopics(storage)).toEqual([]);
    expect(await saveFollowedTopics(['NCLEX'], storage)).toBe(true);
    expect(store.has(FOLLOWED_TOPICS_STORAGE_KEY)).toBe(true);
    expect(await loadFollowedTopics(storage)).toEqual(['nclex']);
  });

  it('storage failures fail soft: load = [], save = false, never throws', async () => {
    const broken = {
      getItem: async (): Promise<string | null> => {
        throw new Error('storage unavailable');
      },
      setItem: async (): Promise<void> => {
        throw new Error('storage unavailable');
      },
    };
    await expect(loadFollowedTopics(broken)).resolves.toEqual([]);
    await expect(saveFollowedTopics(['nclex'], broken)).resolves.toBe(false);
  });
});
