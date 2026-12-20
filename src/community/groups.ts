/**
 * NurseVerse V3 — specialty community groups (Phase 3, goal 5).
 *
 * Groups are DERIVED from the real specialty tracks in the catalog
 * (src/data/specialties.ts) — never invented. A group shows only counts
 * that exist: the track's real lesson/quiz counts, and the number of
 * posts the learner actually wrote in that group.
 * There are no member counts: membership rows are private to each
 * learner (RLS in db/schema-v5.4-community-competitions.sql), so a
 * count would be invented. "Joining" a group is persisted by
 * ForumContext on this device and synced to the account via
 * src/community/remote.ts when signed in and the backend is on; it
 * does not claim anyone else is in the group.
 */

import type { ForumPost } from '../data/types';
import { SPECIALTY_PATHWAY_COUNTS } from '../data/specialtyPathwayCounts';

/** Minimal track shape this module needs (structural, so tests stay light). */
export interface SpecialtyTrackLike {
  id: string;
  name: string;
  nameAr: string;
  tagline: string;
  taglineAr: string;
  lessons: unknown[];
  quizSets: unknown[];
}

export interface SpecialtyGroup {
  /** Stable group id, also stored as the post tag: `specialty:<trackId>`. */
  id: string;
  trackId: string;
  name: string;
  nameAr: string;
  tagline: string;
  taglineAr: string;
  lessonCount: number;
  quizCount: number;
  /** Posts written on this device in this group. Real count, may be 0. */
  myPostCount: number;
  /** All visible posts in this group (mine + synced). Real count, may be 0. */
  totalPostCount: number;
  joined: boolean;
}

export const GROUP_TAG_PREFIX = 'specialty:';

export function groupIdForTrack(trackId: string): string {
  return `${GROUP_TAG_PREFIX}${trackId}`;
}

export function isGroupTag(tag: string): boolean {
  return tag.startsWith(GROUP_TAG_PREFIX);
}

/** Human label for a post tag: group tags resolve to the track name when known. */
export function tagLabel(tag: string, groups: SpecialtyGroup[]): string {
  const group = groups.find((g) => g.id === tag);
  return group ? group.name : tag;
}

export function deriveSpecialtyGroups(
  tracks: SpecialtyTrackLike[],
  userPosts: ForumPost[],
  joinedGroupIds: string[],
  /** All visible posts, for the honest group-feed count. Defaults to userPosts. */
  allVisiblePosts?: ForumPost[],
): SpecialtyGroup[] {
  const joined = new Set(joinedGroupIds);
  const visible = allVisiblePosts ?? userPosts;
  return tracks.map((track) => {
    const id = groupIdForTrack(track.id);
    return {
      id,
      trackId: track.id,
      name: track.name,
      nameAr: track.nameAr,
      tagline: track.tagline,
      taglineAr: track.taglineAr,
      // Full pathway lessons (counts audit 2026-12-12), not the 2 intro lessons.
      lessonCount: SPECIALTY_PATHWAY_COUNTS[track.id] ?? track.lessons.length,
      quizCount: track.quizSets.length,
      myPostCount: userPosts.filter((p) => p.tags.includes(id)).length,
      totalPostCount: visible.filter((p) => p.tags.includes(id)).length,
      joined: joined.has(id),
    };
  });
}

/** Posts belonging to one group (by tag), newest first as stored. */
export function postsInGroup(posts: ForumPost[], groupId: string): ForumPost[] {
  return posts.filter((p) => p.tags.includes(groupId));
}

/**
 * Trending topics from the learner's own posts only: real tags ranked by
 * real post count. Group tags are excluded (they are groups, not topics).
 * Returns [] when the learner has not posted — the UI shows an honest
 * empty state instead of invented trends.
 */
export function trendingTopics(
  userPosts: ForumPost[],
  limit = 5,
): { tag: string; postCount: number }[] {
  const counts = new Map<string, number>();
  for (const post of userPosts) {
    for (const tag of post.tags) {
      if (isGroupTag(tag)) continue;
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return Array.from(counts.entries())
    .map(([tag, postCount]) => ({ tag, postCount }))
    .sort((a, b) => b.postCount - a.postCount || a.tag.localeCompare(b.tag))
    .slice(0, limit);
}
