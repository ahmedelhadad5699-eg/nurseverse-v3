/**
 * NurseVerse V3 — community computation (ForumScreen / CommunityScreen).
 *
 * REAL-DATA RULES:
 * - Contributors are computed from local activity only: the user's own
 *   posts/replies/likes (ForumContext, stored on this device) plus the
 *   8 seed posts from src/data/forum.ts, which are DEMO content from
 *   the reference design and are always labelled "Demo" in the UI.
 * - Score = posts × 3 + replies × 2 + likes received. Seed authors'
 *   "likes received" are their seed like counts (demo numbers); the
 *   local user receives 0 likes because nobody else uses this device —
 *   that is honest, not a bug, and the UI says so.
 * - Groups = the tags actually used by the posts, with the real count
 *   of posts carrying each tag. No invented members or groups.
 * - Trending tags = tags ranked by real post count.
 */

import type { ForumPost, ForumReply } from '../data/types';

export interface Contributor {
  author: string;
  role: string;
  posts: number;
  replies: number;
  likesReceived: number;
  likesGiven: number;
  score: number;
  /** True for seed/demo authors; false for the local user. */
  isDemo: boolean;
  isYou: boolean;
}

export function computeTopContributors(
  seedPosts: ForumPost[],
  userPosts: ForumPost[],
  replies: Record<string, ForumReply[]>,
  likedPostIds: string[],
  limit = 5,
): Contributor[] {
  const byAuthor = new Map<string, Contributor>();

  const ensure = (author: string, role: string, isDemo: boolean, isYou: boolean): Contributor => {
    const existing = byAuthor.get(author);
    if (existing) return existing;
    const created: Contributor = {
      author,
      role,
      posts: 0,
      replies: 0,
      likesReceived: 0,
      likesGiven: 0,
      score: 0,
      isDemo,
      isYou,
    };
    byAuthor.set(author, created);
    return created;
  };

  for (const post of seedPosts) {
    const c = ensure(post.author, post.role, true, false);
    c.posts += 1;
    c.likesReceived += post.likes;
  }

  for (const post of userPosts) {
    const c = ensure(post.author, post.role, false, true);
    c.posts += 1;
    c.likesReceived += post.likes;
  }

  // Every reply stored in ForumContext was written by the local user
  // (author "You" unless a custom author was passed).
  for (const list of Object.values(replies)) {
    for (const reply of list) {
      const c = ensure(reply.author, 'Member', false, reply.author === 'You');
      c.replies += 1;
    }
  }

  const you = byAuthor.get('You');
  if (you) you.likesGiven = likedPostIds.length;

  for (const c of byAuthor.values()) {
    c.score = c.posts * 3 + c.replies * 2 + c.likesReceived;
  }
  return Array.from(byAuthor.values())
    .sort((a, b) => b.score - a.score || b.posts - a.posts || a.author.localeCompare(b.author))
    .slice(0, limit);
}

export interface TagGroup {
  tag: string;
  postCount: number;
}

/** Groups = tags actually used by the posts, with real post counts. */
export function tagGroups(allPosts: ForumPost[]): TagGroup[] {
  const counts = new Map<string, number>();
  for (const post of allPosts) {
    for (const tag of post.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return Array.from(counts.entries())
    .map(([tag, postCount]) => ({ tag, postCount }))
    .sort((a, b) => b.postCount - a.postCount || a.tag.localeCompare(b.tag));
}

/** Trending tags = the most-used tags, by real post count. */
export function trendingTags(allPosts: ForumPost[], limit = 4): TagGroup[] {
  return tagGroups(allPosts).slice(0, limit);
}
