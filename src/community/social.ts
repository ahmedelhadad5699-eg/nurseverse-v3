/**
 * NurseVerse V3 — Facebook-like forum social layer (pure logic).
 *
 * Everything here is derived from real local/remote forum data only:
 * no invented users, posts, counts or trends. Counts shown in the UI
 * come from posts/replies/reactions that actually exist on this
 * device or were pulled from the community backend.
 *
 * Honest limits baked in:
 * - The v5.4 backend stores no display names, so another learner's
 *   post arrives labelled "NurseVerse member". That label may be many
 *   different people, so it is NOT followable and NOT a member
 *   profile — following/profiles work for identifiable authors (the
 *   learner, and named authors once display names sync).
 * - Reactions beyond "like", follows, shares, threaded-reply parents
 *   and attached images have no server tables yet (v5.4 has
 *   forum_likes only). They persist locally and are recorded in a
 *   typed sync queue (see SyncQueueItem) ready for the next schema;
 *   the UI says so instead of claiming they synced.
 */

import type { ForumPost, ForumReply } from '../data/types';
import type { SpecialtyGroup } from './groups';
import { isGroupTag } from './groups';
import type { PostReport } from './moderation';
import type { PostType } from './postTypes';
import { isSafePublicHttpsUrl } from '../security/urlSafety';

/* ------------------------------------------------------------------ */
/* Reactions                                                           */
/* ------------------------------------------------------------------ */

export const REACTION_KINDS = ['like', 'love', 'insightful', 'support', 'celebrate'] as const;
export type ReactionKind = (typeof REACTION_KINDS)[number];

export interface ReactionMeta {
  kind: ReactionKind;
  label: string;
  labelAr: string;
  glyph: string;
}

export const REACTIONS: ReactionMeta[] = [
  { kind: 'like', label: 'Like', labelAr: 'إعجاب', glyph: '♥' },
  { kind: 'love', label: 'Love', labelAr: 'حب', glyph: '❤' },
  { kind: 'insightful', label: 'Insightful', labelAr: 'مفيد', glyph: '★' },
  { kind: 'support', label: 'Support', labelAr: 'دعم', glyph: '✚' },
  { kind: 'celebrate', label: 'Celebrate', labelAr: 'احتفال', glyph: '✦' },
];

export function isReactionKind(value: unknown): value is ReactionKind {
  return typeof value === 'string' && (REACTION_KINDS as readonly string[]).includes(value);
}

export function reactionMeta(kind: ReactionKind): ReactionMeta {
  return REACTIONS.find((r) => r.kind === kind) ?? REACTIONS[0];
}

/**
 * Total reactions on a post. `post.likes` is the stored base (server
 * count excluding mine for remote posts, 0 for on-device posts); my
 * single reaction — of any kind — adds exactly one. Never invented.
 */
export function reactionTotal(post: ForumPost, myReaction: ReactionKind | undefined): number {
  return Math.max(0, post.likes) + (myReaction ? 1 : 0);
}

/** Toggle semantics: tapping the same reaction clears it. */
export function nextReaction(
  current: ReactionKind | undefined,
  tapped: ReactionKind,
): ReactionKind | undefined {
  return current === tapped ? undefined : tapped;
}

/* ------------------------------------------------------------------ */
/* Authors, following, member profiles                                 */
/* ------------------------------------------------------------------ */

/** Label the backend mapping uses when no display name is stored. */
export const GENERIC_MEMBER_LABEL = 'NurseVerse member';

export function normalizeAuthorName(name: string): string {
  return (name ?? '').trim().replace(/\s+/g, ' ').toLowerCase();
}

/**
 * Stable key for an identifiable author, or null when the author
 * cannot be identified (generic backend label / empty). 'me' is the
 * learner. Following and profiles key off this — never off a label
 * that could be many different people.
 */
export function authorKeyFor(author: string, mine?: boolean): string | null {
  if (mine === true) return 'me';
  const normalized = normalizeAuthorName(author);
  if (!normalized) return null;
  if (normalized === 'you') return 'me';
  if (author.trim() === GENERIC_MEMBER_LABEL) return null;
  return `name:${normalized}`;
}

export function postAuthorKey(post: ForumPost): string | null {
  return authorKeyFor(post.author, post.mine);
}

export function isFollowableAuthor(post: ForumPost): boolean {
  const key = postAuthorKey(post);
  return key !== null && key !== 'me';
}

export function toggleInList(list: string[], item: string): string[] {
  return list.includes(item) ? list.filter((x) => x !== item) : [...list, item];
}

export interface MemberProfile {
  key: string;
  name: string;
  role: string;
  isMe: boolean;
  postCount: number;
  replyCount: number;
  /** Sum of stored reaction bases on their posts (real counts only). */
  reactionsReceived: number;
  groupIds: string[];
}

/**
 * Member profiles derived from posts/replies that actually exist.
 * Generic-labelled remote authors are excluded (they may be many
 * people under one label); everyone else appears with real counts.
 */
export function deriveMembers(
  posts: ForumPost[],
  replies: Record<string, ForumReply[]>,
): MemberProfile[] {
  const byKey = new Map<string, MemberProfile>();
  const ensure = (key: string, name: string, role: string): MemberProfile => {
    const existing = byKey.get(key);
    if (existing) {
      if (existing.role === 'Member' && role && role !== 'Member') existing.role = role;
      return existing;
    }
    const member: MemberProfile = {
      key,
      name: key === 'me' && normalizeAuthorName(name) === 'you' ? 'You' : name.trim(),
      role: role || 'Member',
      isMe: key === 'me',
      postCount: 0,
      replyCount: 0,
      reactionsReceived: 0,
      groupIds: [],
    };
    byKey.set(key, member);
    return member;
  };
  for (const post of posts) {
    const key = postAuthorKey(post);
    if (!key) continue;
    const member = ensure(key, post.author, post.role);
    member.postCount += 1;
    member.reactionsReceived += Math.max(0, post.likes);
    for (const tag of post.tags) {
      if (isGroupTag(tag) && !member.groupIds.includes(tag)) member.groupIds.push(tag);
    }
  }
  for (const list of Object.values(replies)) {
    for (const reply of list) {
      const key = authorKeyFor(reply.author, reply.mine);
      if (!key) continue;
      ensure(key, reply.author, 'Member').replyCount += 1;
    }
  }
  return Array.from(byKey.values()).sort(
    (a, b) =>
      Number(b.isMe) - Number(a.isMe) ||
      b.postCount + b.replyCount - (a.postCount + a.replyCount) ||
      a.name.localeCompare(b.name),
  );
}

/* ------------------------------------------------------------------ */
/* Post extras: image attachment + share provenance                    */
/* ------------------------------------------------------------------ */

export interface PostExtras {
  /** https image URL or a capped data: URL picked on web. Local-only until storage sync exists. */
  imageUri?: string;
  videoUri?: string;
  feeling?: string;
  imageAlt?: string;
  /** Set when this post is an in-app repost/share of another post. */
  sharedFromId?: string;
  sharedFromTitle?: string;
  sharedFromAuthor?: string;
  createdAtISO?: string;
  /**
   * v97 post type as chosen in the composer. The type also travels as
   * a `type:<type>` tag so other clients derive it pre-migration
   * (see postTypes.derivePostType); extras win for on-device posts.
   */
  postType?: PostType;
  /** Poll option labels (2–6), kept locally so the author's poll
   *  renders even before db/schema-v5.9 is applied server-side. */
  pollOptions?: string[];
  /** Server option row ids aligned with pollOptions, once synced. */
  pollOptionIds?: string[];
  /** True only after the option rows really landed on the server. */
  pollSynced?: boolean;
  /** Index of my poll vote on this device; undefined = not voted. */
  myPollVote?: number;
  /**
   * Local vote counts by option index — this device's own recorded
   * vote only, never other people's. The UI labels these on-device;
   * shared results come from forum_poll_votes via remote.fetchPoll.
   */
  pollVotes?: Record<number, number>;
}

export const IMAGE_DATA_URL_MAX = 1_400_000; // ~1 MB image as base64

export function validateImageUri(uri: string): { ok: boolean; error?: string } {
  const value = (uri ?? '').trim();
  if (!value) return { ok: false, error: 'No image was given.' };
  // Safe PUBLIC https only (no embedded credentials / host spoofing,
  // no loopback/LAN/metadata hosts): a learner-supplied image URL must
  // never point another learner's device at an internal service.
  // https://trusted.example@evil.example/x.png must not load.
  if (isSafePublicHttpsUrl(value)) return { ok: true };
  if (/^data:image\/(png|jpe?g|webp|gif);base64,[a-z0-9+/=]+$/i.test(value)) {
    if (value.length > IMAGE_DATA_URL_MAX) {
      return {
        ok: false,
        error: 'That image is too large to save on this device (max about 1 MB).',
      };
    }
    return { ok: true };
  }
  return { ok: false, error: 'Use an https image link, or pick an image file on the web version.' };
}

/** Body for an in-app repost: the sharer's comment, or an honest excerpt. */
export function buildShareBody(original: ForumPost, comment?: string): string {
  const note = (comment ?? '').trim();
  if (note) return note.slice(0, 2000);
  const excerpt = original.body.trim().slice(0, 600);
  return `Shared from ${original.author} — “${original.title}”\n\n${excerpt}`.slice(0, 2000);
}

/** Deep link to a post. Web origin when known, app scheme otherwise. */
export function buildPostLink(postId: string, origin?: string | null): string {
  const id = encodeURIComponent(postId);
  const base = (origin ?? '').trim().replace(/\/+$/, '');
  return base ? `${base}/#/forum?post=${id}` : `nurseverse://forum?post=${id}`;
}

/* ------------------------------------------------------------------ */
/* Threaded replies                                                    */
/* ------------------------------------------------------------------ */

export interface ReplyNode {
  reply: ForumReply;
  children: ReplyNode[];
}

/**
 * Nest replies by their recorded parent. Replies whose parent is
 * missing (deleted / never synced) surface as roots — nothing is
 * dropped, and cycles are broken by visiting each reply once.
 */
export function buildReplyTree(
  replies: ForumReply[],
  parentByReplyId: Record<string, string>,
): ReplyNode[] {
  const byId = new Map(replies.map((r) => [r.id, r]));
  const childrenOf = new Map<string, ForumReply[]>();
  const rootCandidates: ForumReply[] = [];
  for (const reply of replies) {
    const parentId = parentByReplyId[reply.id];
    if (parentId && parentId !== reply.id && byId.has(parentId)) {
      childrenOf.set(parentId, [...(childrenOf.get(parentId) ?? []), reply]);
    } else {
      rootCandidates.push(reply);
    }
  }
  const visited = new Set<string>();
  const build = (reply: ForumReply): ReplyNode => {
    visited.add(reply.id);
    const children = (childrenOf.get(reply.id) ?? [])
      .filter((child) => !visited.has(child.id))
      .map(build);
    return { reply, children };
  };
  const roots = rootCandidates.filter((r) => !visited.has(r.id)).map(build);
  // Parent cycles have no root candidate: promote leftovers in order
  // so every reply stays visible exactly once.
  for (const reply of replies) {
    if (!visited.has(reply.id)) roots.push(build(reply));
  }
  return roots;
}

export function countReplyTree(nodes: ReplyNode[]): number {
  return nodes.reduce((sum, n) => sum + 1 + countReplyTree(n.children), 0);
}

/* ------------------------------------------------------------------ */
/* Trending (real engagement only)                                     */
/* ------------------------------------------------------------------ */

export interface TrendingPost {
  post: ForumPost;
  score: number;
  reactions: number;
  replies: number;
  sharesByMe: number;
}

/**
 * Rank posts by engagement that actually exists: stored reactions +
 * my reaction, replies present, and shares I recorded. Posts with no
 * engagement are not "trending" and are excluded.
 */
export function trendingPosts(
  posts: ForumPost[],
  replies: Record<string, ForumReply[]>,
  myReactions: Record<string, ReactionKind>,
  shareCounts: Record<string, number>,
  limit = 5,
): TrendingPost[] {
  return posts
    .map((post) => {
      const reactions = reactionTotal(post, myReactions[post.id]);
      const replyTotal = (replies[post.id] ?? []).length;
      const sharesByMe = shareCounts[post.id] ?? 0;
      return {
        post,
        reactions,
        replies: replyTotal,
        sharesByMe,
        score: reactions + replyTotal * 2 + sharesByMe * 3,
      };
    })
    .filter((t) => t.score > 0)
    .sort((a, b) => b.score - a.score || a.post.title.localeCompare(b.post.title))
    .slice(0, limit);
}

/* ------------------------------------------------------------------ */
/* Unanswered questions (real reply counts only)                       */
/* ------------------------------------------------------------------ */

/**
 * Posts with no replies at all — stored comment base plus replies
 * present on this device / pulled from the backend. This is the
 * "help a colleague" queue: real unanswered posts, never invented
 * questions. Input order (newest first from the feed) is preserved.
 */
export function unansweredPosts(
  posts: ForumPost[],
  replies: Record<string, ForumReply[]>,
): ForumPost[] {
  return posts.filter((post) => post.comments + (replies[post.id] ?? []).length === 0);
}

/* ------------------------------------------------------------------ */
/* Unified search: posts / groups / people                             */
/* ------------------------------------------------------------------ */

export interface CommunitySearchResults {
  posts: ForumPost[];
  groups: SpecialtyGroup[];
  people: MemberProfile[];
}

/**
 * Search normalization for English + Arabic: case/diacritic-insensitive,
 * and Arabic letter variants fold together (إ/أ/آ→ا, ة→ه, ى→ي, ؤ→و,
 * ئ→ي, tatweel and harakat dropped) so "العنايه" finds "العناية".
 */
export function normalizeSearchText(text: string): string {
  return (text ?? '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[\u064b-\u0652\u0640]/g, '')
    .replace(/[إأآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .replace(/\s+/g, ' ')
    .trim();
}

export interface SearchTerm {
  /** Normalized term text (no leading #). */
  text: string;
  /** True for #tag terms, which match topic tags only. */
  tagOnly: boolean;
}

/** Split a query into AND terms; `#nclex` is a tag-only term. */
export function parseSearchTerms(query: string): SearchTerm[] {
  return (query ?? '')
    .split(/\s+/)
    .filter(Boolean)
    .map((raw) => ({
      text: normalizeSearchText(raw.replace(/^#+/, '')),
      tagOnly: raw.startsWith('#'),
    }))
    .filter((term) => term.text.length > 0);
}

/**
 * Every term must match somewhere real on the post: title, body,
 * Arabic body, author, role or topic tags (#terms: tags only).
 * An empty query matches everything (it is a filter, not a search).
 */
export function matchesPostSearch(post: ForumPost, query: string): boolean {
  const terms = parseSearchTerms(query);
  if (terms.length === 0) return true;
  const fields = [post.title, post.body, post.bodyAr ?? '', post.author, post.role].map(
    normalizeSearchText,
  );
  const tags = post.tags.filter((t) => !isGroupTag(t)).map(normalizeSearchText);
  return terms.every((term) =>
    term.tagOnly
      ? tags.some((tag) => tag.includes(term.text))
      : fields.some((field) => field.includes(term.text)) ||
        tags.some((tag) => tag.includes(term.text)),
  );
}

export interface PostFilterCriteria {
  query?: string;
  /** Specialty group tag (specialty:<track>); 'All'/undefined = every group. */
  groupId?: string;
  /** Only posts the learner wrote (post.mine, or author key 'me'). */
  mineOnly?: boolean;
  /** Only posts with an attached image (ids from post extras). */
  withImageOnly?: boolean;
  imagePostIds?: ReadonlySet<string> | string[];
}

/** Pure feed filter behind Forum search + filter chips. Order preserved. */
export function filterPosts(posts: ForumPost[], criteria: PostFilterCriteria): ForumPost[] {
  const imageIds =
    criteria.imagePostIds instanceof Set
      ? criteria.imagePostIds
      : new Set(criteria.imagePostIds ?? []);
  return posts.filter((post) => {
    if (criteria.groupId && criteria.groupId !== 'All' && !post.tags.includes(criteria.groupId)) {
      return false;
    }
    if (criteria.mineOnly && postAuthorKey(post) !== 'me') return false;
    if (criteria.withImageOnly && !imageIds.has(post.id)) return false;
    return matchesPostSearch(post, criteria.query ?? '');
  });
}

export interface HighlightSegment {
  text: string;
  highlighted: boolean;
}

/**
 * Split text into highlighted/plain segments for the literal query
 * terms (case-insensitive). Arabic-variant matches still filter the
 * feed; they just may not paint, which is honest rather than wrong.
 */
export function splitHighlight(text: string, query: string): HighlightSegment[] {
  const terms = parseSearchTerms(query)
    .map((t) => t.text)
    .filter((t) => t.length >= 2)
    .sort((a, b) => b.length - a.length);
  if (!text || terms.length === 0) return [{ text, highlighted: false }];
  const escaped = terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const pattern = new RegExp(`(${escaped.join('|')})`, 'gi');
  return text
    .split(pattern)
    .filter((part) => part.length > 0)
    .map((part) => ({
      text: part,
      highlighted: terms.includes(normalizeSearchText(part)),
    }));
}

export function searchCommunity(
  query: string,
  posts: ForumPost[],
  groups: SpecialtyGroup[],
  people: MemberProfile[],
): CommunitySearchResults {
  const terms = parseSearchTerms(query);
  if (terms.length === 0) return { posts: [], groups: [], people: [] };
  const matches = (...fields: string[]) => {
    const normalized = fields.map(normalizeSearchText);
    return terms.every((term) => !term.tagOnly && normalized.some((f) => f.includes(term.text)));
  };
  return {
    posts: posts.filter((p) => matchesPostSearch(p, query)),
    groups: groups.filter((g) => matches(g.name, g.nameAr, g.tagline, g.taglineAr)),
    people: people.filter((m) => matches(m.name, m.role)),
  };
}

/* ------------------------------------------------------------------ */
/* Forum notifications (activity that really happened)                */
/* ------------------------------------------------------------------ */

export type ForumNotificationKind =
  'reply-to-my-post' | 'group-post' | 'published' | 'report-recorded' | 'follow' | 'shared';

export interface ForumNotification {
  id: string;
  kind: ForumNotificationKind;
  title: string;
  body: string;
  postId?: string;
  createdAtISO: string;
  read: boolean;
}

export const NOTIFICATIONS_MAX = 100;

export function makeNotification(
  kind: ForumNotificationKind,
  title: string,
  body: string,
  postId?: string,
  nowISO = new Date().toISOString(),
): ForumNotification {
  return {
    id: `notif-${Date.parse(nowISO) || Date.now()}-${Math.floor(Math.random() * 100000)}`,
    kind,
    title,
    body,
    postId,
    createdAtISO: nowISO,
    read: false,
  };
}

/** Prepend new notifications, dedupe by id, cap the log. */
export function mergeNotifications(
  existing: ForumNotification[],
  incoming: ForumNotification[],
): ForumNotification[] {
  const seen = new Set<string>();
  const merged: ForumNotification[] = [];
  for (const n of [...incoming, ...existing]) {
    if (seen.has(n.id)) continue;
    seen.add(n.id);
    merged.push(n);
  }
  return merged.slice(0, NOTIFICATIONS_MAX);
}

export function unreadNotificationCount(notifications: ForumNotification[]): number {
  return notifications.filter((n) => !n.read).length;
}

export function isForumNotification(value: unknown): value is ForumNotification {
  if (typeof value !== 'object' || value === null) return false;
  const n = value as Partial<ForumNotification>;
  return (
    typeof n.id === 'string' &&
    typeof n.title === 'string' &&
    typeof n.body === 'string' &&
    typeof n.createdAtISO === 'string' &&
    typeof n.read === 'boolean'
  );
}

/* ------------------------------------------------------------------ */
/* Moderation queue (local)                                            */
/* ------------------------------------------------------------------ */

export type ModerationStatus = 'open' | 'dismissed' | 'kept-hidden';

export interface ModerationQueueItem {
  postId: string;
  postTitle: string;
  author: string;
  reason: PostReport['reason'];
  reportedAtISO: string;
  status: ModerationStatus;
  isMine: boolean;
  hidden: boolean;
}

/**
 * The on-device moderation queue: reports recorded here, joined with
 * the posts they concern. Server-side moderation (other learners'
 * reports, moderator roles) is gated on the backend — this queue
 * never claims to be that.
 */
export function deriveModerationQueue(
  reports: PostReport[],
  posts: ForumPost[],
  hiddenPostIds: string[],
  statusByPostId: Record<string, ModerationStatus>,
  isMine: (postId: string) => boolean,
): ModerationQueueItem[] {
  const byId = new Map(posts.map((p) => [p.id, p]));
  return [...reports]
    .sort((a, b) => b.reportedAtISO.localeCompare(a.reportedAtISO))
    .map((report) => {
      const post = byId.get(report.postId);
      return {
        postId: report.postId,
        postTitle: post?.title ?? '(post no longer on this device)',
        author: post?.author ?? 'Unknown',
        reason: report.reason,
        reportedAtISO: report.reportedAtISO,
        status: statusByPostId[report.postId] ?? 'open',
        isMine: isMine(report.postId),
        hidden: hiddenPostIds.includes(report.postId),
      };
    });
}

/* ------------------------------------------------------------------ */
/* Sync queue (readiness for the next schema)                          */
/* ------------------------------------------------------------------ */

export type SyncQueueKind =
  'reaction' | 'follow' | 'unfollow' | 'share' | 'image' | 'reply-parent' | 'save';

export interface SyncQueueItem {
  id: string;
  kind: SyncQueueKind;
  /** Post id / author key the action concerns. */
  targetId: string;
  /** Small typed payload summary, e.g. the reaction kind. */
  detail?: string;
  createdAtISO: string;
  attempts: number;
  status: 'queued-local';
}

/**
 * Record an action the current backend cannot store yet. One queued
 * item per (kind, target) — the latest detail wins — so the queue is
 * a faithful pending-state list, not an ever-growing log.
 */
export function enqueueSync(
  queue: SyncQueueItem[],
  kind: SyncQueueKind,
  targetId: string,
  detail?: string,
  nowISO = new Date().toISOString(),
): SyncQueueItem[] {
  const rest = queue.filter((item) => !(item.kind === kind && item.targetId === targetId));
  return [
    ...rest,
    {
      id: `sync-${kind}-${targetId}`,
      kind,
      targetId,
      detail,
      createdAtISO: nowISO,
      attempts: 0,
      status: 'queued-local' as const,
    },
  ].slice(-200);
}

export function dequeueSync(
  queue: SyncQueueItem[],
  kind: SyncQueueKind,
  targetId: string,
): SyncQueueItem[] {
  return queue.filter((item) => !(item.kind === kind && item.targetId === targetId));
}

export function isSyncQueueItem(value: unknown): value is SyncQueueItem {
  if (typeof value !== 'object' || value === null) return false;
  const item = value as Partial<SyncQueueItem>;
  return (
    typeof item.id === 'string' &&
    typeof item.kind === 'string' &&
    typeof item.targetId === 'string' &&
    typeof item.createdAtISO === 'string'
  );
}
