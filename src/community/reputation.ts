/**
 * NurseVerse V3 — community mentions + reputation/badges (goal 5).
 *
 * Real-activity rules, no exceptions:
 * - A mention exists only when a real post/reply on this device
 *   (written by someone else) contains `@<your profile name>`.
 *   Your own posts/replies never notify you, and nothing is seeded.
 *   Until other learners' posts sync to this device, this list can
 *   honestly be empty — the UI says so instead of inventing people.
 * - Reputation points and badges are computed only from activity
 *   that exists: your posts, your replies, reactions and replies
 *   your posts actually received, and groups you actually joined.
 *   There is no rank or leaderboard: this device cannot see other
 *   learners' totals, so none is claimed.
 * - Mention read-state is the only new persisted data, under its
 *   own key (registered in src/state/localData.ts for export and
 *   erasure). Reputation itself is derived, never stored, so it can
 *   never drift from the activity it claims to measure.
 */

import type { ForumPost, ForumReply } from '../data/types';
import { authorKeyFor, normalizeAuthorName } from './social';

/** AsyncStorage key for read mention ids (device-only). */
export const MENTION_READ_STORAGE_KEY = '@nurseverse/community/mention-read-ids/v1';

/** Hard cap so a corrupt/hostile payload cannot grow storage without bound. */
export const MENTION_READ_MAX = 500;
export const MENTIONS_MAX = 100;

/* ------------------------------------------------------------------ */
/* Mentions from real local posts/replies                              */
/* ------------------------------------------------------------------ */

export interface MentionNotification {
  /** Deterministic: `mention:post:<id>` / `mention:reply:<postId>:<replyId>`. */
  id: string;
  kind: 'post' | 'reply';
  postId: string;
  replyId?: string;
  /** Author as shown on the post/reply (may be the generic backend label). */
  author: string;
  postTitle: string;
  /** Short excerpt around the mention, from the real text. */
  snippet: string;
  read: boolean;
}

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Does `text` mention `@<name>`? Full profile name only — a bare
 * first name could be many people. The character after the name must
 * not be a letter/digit/underscore, so `@AhmedHassan` does not count
 * as mentioning "Ahmed Hassan" partially or "Ahmed" at all.
 */
export function textMentionsName(text: string, name: string): boolean {
  const cleanName = (name ?? '').trim().replace(/\s+/g, ' ');
  if (!text || cleanName.length < 2) return false;
  const pattern = new RegExp(
    `@${escapeRegExp(cleanName).replace(/ /g, '\\s+')}(?![\\p{L}\\p{N}_])`,
    'iu',
  );
  return pattern.test(text);
}

function snippetAround(text: string, name: string): string {
  const clean = (text ?? '').replace(/\s+/g, ' ').trim();
  const at = clean.toLowerCase().indexOf(`@${name.trim().toLowerCase()}`);
  if (at < 0) return clean.slice(0, 140);
  const start = Math.max(0, at - 50);
  const end = Math.min(clean.length, at + name.trim().length + 90);
  return `${start > 0 ? '…' : ''}${clean.slice(start, end)}${end < clean.length ? '…' : ''}`;
}

function isMine(author: string, mine: boolean | undefined, myName: string): boolean {
  if (authorKeyFor(author, mine) === 'me') return true;
  const normalized = normalizeAuthorName(author);
  return normalized.length > 0 && normalized === normalizeAuthorName(myName);
}

/**
 * Mentions of the learner in other people's real posts/replies.
 * Newest sources first as supplied (feed order); deduped by source
 * id; capped. Returns [] when the profile has no usable name —
 * without a name there is nothing honest to match against.
 */
export function deriveMentions(
  myName: string,
  posts: ForumPost[],
  replies: Record<string, ForumReply[]>,
  readIds: ReadonlySet<string> = new Set(),
): MentionNotification[] {
  const name = (myName ?? '').trim().replace(/\s+/g, ' ');
  if (name.length < 2) return [];
  const seen = new Set<string>();
  const mentions: MentionNotification[] = [];
  const push = (mention: MentionNotification) => {
    if (seen.has(mention.id) || mentions.length >= MENTIONS_MAX) return;
    seen.add(mention.id);
    mentions.push(mention);
  };

  for (const post of posts ?? []) {
    if (!post || isMine(post.author, post.mine, name)) continue;
    const text = `${post.title ?? ''} ${post.body ?? ''}`;
    if (!textMentionsName(text, name)) continue;
    const id = `mention:post:${post.id}`;
    push({
      id,
      kind: 'post',
      postId: post.id,
      author: post.author,
      postTitle: post.title,
      snippet: snippetAround(post.body || post.title, name),
      read: readIds.has(id),
    });
  }

  const titleByPostId = new Map((posts ?? []).map((p) => [p.id, p.title]));
  for (const [postId, list] of Object.entries(replies ?? {})) {
    for (const reply of list ?? []) {
      if (!reply || isMine(reply.author, reply.mine, name)) continue;
      if (!textMentionsName(reply.body ?? '', name)) continue;
      const id = `mention:reply:${postId}:${reply.id}`;
      push({
        id,
        kind: 'reply',
        postId,
        replyId: reply.id,
        author: reply.author,
        postTitle: titleByPostId.get(postId) ?? '(post no longer on this device)',
        snippet: snippetAround(reply.body, name),
        read: readIds.has(id),
      });
    }
  }
  return mentions;
}

export function unreadMentionCount(mentions: MentionNotification[]): number {
  return mentions.filter((m) => !m.read).length;
}

/* Mention read-state persistence (parse/serialize pure; panel owns IO) */

export function parseMentionReadIds(raw: string | null | undefined): Set<string> {
  if (!raw) return new Set();
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return new Set();
    return new Set(
      parsed
        .filter((x): x is string => typeof x === 'string' && x.startsWith('mention:'))
        .slice(-MENTION_READ_MAX),
    );
  } catch {
    return new Set();
  }
}

export function serializeMentionReadIds(readIds: ReadonlySet<string>): string {
  return JSON.stringify(Array.from(readIds).slice(-MENTION_READ_MAX));
}

/* ------------------------------------------------------------------ */
/* Reputation + badges from real activity only                         */
/* ------------------------------------------------------------------ */

export interface ReputationActivity {
  /** Real posts the learner wrote (visible). */
  myPostCount: number;
  /** Real replies the learner wrote. */
  myReplyCount: number;
  /** Reactions actually recorded on the learner's posts. */
  reactionsReceived: number;
  /** Replies from other people on the learner's posts. */
  repliesReceived: number;
  /** Specialty groups actually joined. */
  joinedGroupCount: number;
}

export const REPUTATION_POINTS = {
  perPost: 10,
  perReply: 5,
  perReactionReceived: 2,
  perReplyReceived: 3,
  perGroupJoined: 5,
} as const;

export interface ReputationBreakdownRow {
  id: keyof ReputationActivity;
  labelEn: string;
  labelAr: string;
  count: number;
  pointsEach: number;
  points: number;
}

export interface CommunityBadge {
  id: string;
  titleEn: string;
  titleAr: string;
  descriptionEn: string;
  descriptionAr: string;
  /** Real current count toward the threshold. */
  current: number;
  target: number;
  earned: boolean;
}

export interface ReputationSummary {
  activity: ReputationActivity;
  points: number;
  breakdown: ReputationBreakdownRow[];
  badges: CommunityBadge[];
  earnedBadgeCount: number;
  /** True when there is no recorded community activity at all yet. */
  empty: boolean;
}

const nonNegativeInt = (value: number): number =>
  Number.isFinite(value) ? Math.max(0, Math.floor(value)) : 0;

export function sanitizeActivity(activity: ReputationActivity): ReputationActivity {
  return {
    myPostCount: nonNegativeInt(activity?.myPostCount),
    myReplyCount: nonNegativeInt(activity?.myReplyCount),
    reactionsReceived: nonNegativeInt(activity?.reactionsReceived),
    repliesReceived: nonNegativeInt(activity?.repliesReceived),
    joinedGroupCount: nonNegativeInt(activity?.joinedGroupCount),
  };
}

/**
 * Count the learner's real activity from forum state. Reactions
 * received use each post's stored reaction base (`post.likes` — the
 * server count excluding mine for remote posts, 0 for on-device
 * posts); replies received exclude the learner's own replies.
 */
export function activityFromForum(input: {
  myName: string;
  userPosts: ForumPost[];
  hiddenPostIds: string[];
  replies: Record<string, ForumReply[]>;
  ownReplyCount: number;
  joinedGroupCount: number;
}): ReputationActivity {
  const hidden = new Set(input.hiddenPostIds ?? []);
  const myPosts = (input.userPosts ?? []).filter((p) => p && !hidden.has(p.id));
  const myPostIds = new Set(myPosts.map((p) => p.id));
  let repliesReceived = 0;
  for (const [postId, list] of Object.entries(input.replies ?? {})) {
    if (!myPostIds.has(postId)) continue;
    for (const reply of list ?? []) {
      if (reply && !isMine(reply.author, reply.mine, input.myName)) repliesReceived += 1;
    }
  }
  return sanitizeActivity({
    myPostCount: myPosts.length,
    myReplyCount: input.ownReplyCount,
    reactionsReceived: myPosts.reduce((sum, p) => sum + Math.max(0, p.likes || 0), 0),
    repliesReceived,
    joinedGroupCount: input.joinedGroupCount,
  });
}

export function computeReputation(rawActivity: ReputationActivity): ReputationSummary {
  const activity = sanitizeActivity(rawActivity);
  const breakdown: ReputationBreakdownRow[] = [
    {
      id: 'myPostCount',
      labelEn: 'Posts you wrote',
      labelAr: 'منشورات كتبتها',
      count: activity.myPostCount,
      pointsEach: REPUTATION_POINTS.perPost,
      points: activity.myPostCount * REPUTATION_POINTS.perPost,
    },
    {
      id: 'myReplyCount',
      labelEn: 'Replies you wrote',
      labelAr: 'ردود كتبتها',
      count: activity.myReplyCount,
      pointsEach: REPUTATION_POINTS.perReply,
      points: activity.myReplyCount * REPUTATION_POINTS.perReply,
    },
    {
      id: 'reactionsReceived',
      labelEn: 'Reactions your posts received',
      labelAr: 'تفاعلات حصلت عليها منشوراتك',
      count: activity.reactionsReceived,
      pointsEach: REPUTATION_POINTS.perReactionReceived,
      points: activity.reactionsReceived * REPUTATION_POINTS.perReactionReceived,
    },
    {
      id: 'repliesReceived',
      labelEn: 'Replies your posts received',
      labelAr: 'ردود حصلت عليها منشوراتك',
      count: activity.repliesReceived,
      pointsEach: REPUTATION_POINTS.perReplyReceived,
      points: activity.repliesReceived * REPUTATION_POINTS.perReplyReceived,
    },
    {
      id: 'joinedGroupCount',
      labelEn: 'Groups you joined',
      labelAr: 'مجموعات انضممت إليها',
      count: activity.joinedGroupCount,
      pointsEach: REPUTATION_POINTS.perGroupJoined,
      points: activity.joinedGroupCount * REPUTATION_POINTS.perGroupJoined,
    },
  ];

  const badge = (
    id: string,
    titleEn: string,
    titleAr: string,
    descriptionEn: string,
    descriptionAr: string,
    current: number,
    target: number,
  ): CommunityBadge => ({
    id,
    titleEn,
    titleAr,
    descriptionEn,
    descriptionAr,
    current: Math.min(current, target),
    target,
    earned: current >= target,
  });

  const contributions = activity.myPostCount + activity.myReplyCount;
  const badges: CommunityBadge[] = [
    badge(
      'first-post',
      'First Post',
      'أول منشور',
      'Write your first real post in the Forum.',
      'اكتب أول منشور حقيقي لك في المنتدى.',
      activity.myPostCount,
      1,
    ),
    badge(
      'conversation-starter',
      'Conversation Starter',
      'بادئ الحوار',
      'Write 3 posts.',
      'اكتب 3 منشورات.',
      activity.myPostCount,
      3,
    ),
    badge(
      'helpful-voice',
      'Helpful Voice',
      'صوت مساعد',
      'Write 5 replies to other posts.',
      'اكتب 5 ردود على منشورات أخرى.',
      activity.myReplyCount,
      5,
    ),
    badge(
      'community-regular',
      'Community Regular',
      'عضو نشط',
      'Reach 15 posts and replies combined.',
      'صل إلى 15 منشوراً ورداً معاً.',
      contributions,
      15,
    ),
    badge(
      'appreciated',
      'Appreciated',
      'محل تقدير',
      'Receive 10 reactions on your posts.',
      'احصل على 10 تفاعلات على منشوراتك.',
      activity.reactionsReceived,
      10,
    ),
    badge(
      'discussion-host',
      'Discussion Host',
      'مضيف نقاش',
      'Receive 5 replies on your posts.',
      'احصل على 5 ردود على منشوراتك.',
      activity.repliesReceived,
      5,
    ),
    badge(
      'group-member',
      'Group Member',
      'عضو مجموعة',
      'Join a specialty study group.',
      'انضم إلى مجموعة مذاكرة تخصصية.',
      activity.joinedGroupCount,
      1,
    ),
    badge(
      'group-explorer',
      'Group Explorer',
      'مستكشف المجموعات',
      'Join 3 specialty study groups.',
      'انضم إلى 3 مجموعات مذاكرة تخصصية.',
      activity.joinedGroupCount,
      3,
    ),
  ];

  return {
    activity,
    points: breakdown.reduce((sum, row) => sum + row.points, 0),
    breakdown,
    badges,
    earnedBadgeCount: badges.filter((b) => b.earned).length,
    empty: breakdown.every((row) => row.count === 0),
  };
}
