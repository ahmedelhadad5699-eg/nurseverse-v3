/**
 * Community discovery (FRONT C): saved posts + followed topics.
 *
 * Honesty rules:
 * - Topics are derived ONLY from tags on real, visible posts. No
 *   invented topic list, no fake counts: a topic chip exists because
 *   at least one real post carries that tag, and its count is the
 *   number of those posts.
 * - Specialty-group tags (`specialty:<track>`) are group membership,
 *   not topics, and are never offered as followable topics (groups
 *   already have their own filter row in ForumScreen).
 * - Saved-post ids already persist in ForumContext's store (the
 *   Save control on PostCard writes there). This module deliberately
 *   does NOT create a second, competing saved-ids store; it provides
 *   the pure filter/count/toggle logic over that single source.
 * - Followed topics are new state, so they get their own key here,
 *   persisted on this device only (no backend table claims them).
 *   Storage is safe: corrupt/unavailable storage reads as "following
 *   nothing" and writes fail soft, never crash the feed.
 */
import type { ForumPost } from '../data/types';

/** AsyncStorage key for followed topic keys (device-only). */
export const FOLLOWED_TOPICS_STORAGE_KEY = 'nurseverse.forum.followedTopics.v1';

/** Caps keep a hand-edited/corrupt store from growing unbounded. */
export const MAX_FOLLOWED_TOPICS = 50;
export const MAX_TOPIC_TAG_LENGTH = 60;

export interface TopicTag {
  /** Normalized match key (lowercase, no leading #). */
  key: string;
  /** First-seen original casing from a real post, for display. */
  label: string;
  /** Number of real posts carrying this tag. */
  postCount: number;
}

type AsyncStorageLike = {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
};

function getStorage(): AsyncStorageLike {
  // Lazy require, same pattern as diagnostic/logic.ts: keeps this
  // module importable in plain jest/node without the native module.

  const mod = require('@react-native-async-storage/async-storage');
  return (mod.default ?? mod) as AsyncStorageLike;
}

/**
 * Normalize a raw tag to its topic key, or null when it is not a
 * followable topic (empty, a specialty-group tag, or absurdly long).
 */
export function normalizeTopicTag(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const cleaned = raw.trim().replace(/^#+/, '').replace(/\s+/g, ' ').trim();
  if (!cleaned) return null;
  if (cleaned.toLowerCase().startsWith('specialty:')) return null;
  // v97: `type:<postType>` is internal type encoding, not a topic.
  if (cleaned.toLowerCase().startsWith('type:')) return null;
  if (cleaned.length > MAX_TOPIC_TAG_LENGTH) return null;
  return cleaned.toLowerCase();
}

/** Topic tags on one post, normalized and de-duplicated. */
export function postTopicKeys(post: Pick<ForumPost, 'tags'>): string[] {
  const keys = new Set<string>();
  for (const tag of post.tags ?? []) {
    const key = normalizeTopicTag(tag);
    if (key) keys.add(key);
  }
  return [...keys];
}

/**
 * Every topic present on the given real posts, with real counts.
 * A tag repeated on one post counts once for that post. Sorted by
 * post count (desc), then label, so the row is stable.
 */
export function deriveTopicTags(posts: Pick<ForumPost, 'tags'>[]): TopicTag[] {
  const byKey = new Map<string, TopicTag>();
  for (const post of posts) {
    const seenOnPost = new Set<string>();
    for (const tag of post.tags ?? []) {
      const key = normalizeTopicTag(tag);
      if (!key || seenOnPost.has(key)) continue;
      seenOnPost.add(key);
      const existing = byKey.get(key);
      if (existing) {
        existing.postCount += 1;
      } else {
        byKey.set(key, {
          key,
          label: tag.trim().replace(/^#+/, '').replace(/\s+/g, ' ').trim(),
          postCount: 1,
        });
      }
    }
  }
  return [...byKey.values()].sort(
    (a, b) => b.postCount - a.postCount || a.label.localeCompare(b.label),
  );
}

export function isFollowingTopic(followed: string[], rawTag: string): boolean {
  const key = normalizeTopicTag(rawTag);
  return key !== null && followed.includes(key);
}

/**
 * Toggle one topic. Invalid tags and additions past the cap return
 * the list unchanged (removing is always allowed).
 */
export function toggleFollowedTopic(followed: string[], rawTag: string): string[] {
  const key = normalizeTopicTag(rawTag);
  if (!key) return followed;
  if (followed.includes(key)) return followed.filter((k) => k !== key);
  if (followed.length >= MAX_FOLLOWED_TOPICS) return followed;
  return [...followed, key];
}

/** Posts carrying at least one followed topic. Empty follow list = empty feed. */
export function filterFollowedTopicPosts<T extends Pick<ForumPost, 'tags'>>(
  posts: T[],
  followed: string[],
): T[] {
  if (followed.length === 0) return [];
  const wanted = new Set(followed);
  return posts.filter((post) => postTopicKeys(post).some((key) => wanted.has(key)));
}

/* ------------------------------------------------------------------ */
/* Saved posts (pure logic over ForumContext's persisted saved ids)    */
/* ------------------------------------------------------------------ */

export function toggleSavedPostId(savedPostIds: string[], postId: string): string[] {
  if (!postId) return savedPostIds;
  return savedPostIds.includes(postId)
    ? savedPostIds.filter((id) => id !== postId)
    : [...savedPostIds, postId];
}

/** Saved posts that actually exist in `posts` (stale ids never shown/counted). */
export function filterSavedPosts<T extends Pick<ForumPost, 'id'>>(
  posts: T[],
  savedPostIds: string[],
): T[] {
  const saved = new Set(savedPostIds);
  return posts.filter((post) => saved.has(post.id));
}

export function countSavedPosts(posts: Pick<ForumPost, 'id'>[], savedPostIds: string[]): number {
  return filterSavedPosts(posts, savedPostIds).length;
}

/* ------------------------------------------------------------------ */
/* Followed-topics persistence (safe storage)                          */
/* ------------------------------------------------------------------ */

/** Parse a stored value; anything malformed reads as following nothing. */
export function parseFollowedTopics(raw: string | null | undefined): string[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    const list = Array.isArray(parsed)
      ? parsed
      : parsed &&
          typeof parsed === 'object' &&
          Array.isArray((parsed as { topics?: unknown }).topics)
        ? (parsed as { topics: unknown[] }).topics
        : null;
    if (!list) return [];
    const keys: string[] = [];
    for (const entry of list) {
      const key = normalizeTopicTag(entry);
      if (key && !keys.includes(key)) keys.push(key);
      if (keys.length >= MAX_FOLLOWED_TOPICS) break;
    }
    return keys;
  } catch {
    return [];
  }
}

export function serializeFollowedTopics(followed: string[]): string {
  const keys: string[] = [];
  for (const entry of followed) {
    const key = normalizeTopicTag(entry);
    if (key && !keys.includes(key)) keys.push(key);
    if (keys.length >= MAX_FOLLOWED_TOPICS) break;
  }
  return JSON.stringify({ version: 1, topics: keys });
}

/** Load followed topics; unavailable/corrupt storage = honest empty list. */
export async function loadFollowedTopics(storage?: AsyncStorageLike): Promise<string[]> {
  try {
    const store = storage ?? getStorage();
    return parseFollowedTopics(await store.getItem(FOLLOWED_TOPICS_STORAGE_KEY));
  } catch {
    return [];
  }
}

/** Persist followed topics; returns false instead of throwing on failure. */
export async function saveFollowedTopics(
  followed: string[],
  storage?: AsyncStorageLike,
): Promise<boolean> {
  try {
    const store = storage ?? getStorage();
    await store.setItem(FOLLOWED_TOPICS_STORAGE_KEY, serializeFollowedTopics(followed));
    return true;
  } catch {
    return false;
  }
}
