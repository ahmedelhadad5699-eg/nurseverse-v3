/**
 * NurseVerse V3 — Forum state (local-first, syncs when backend is on).
 *
 * Phase 3 (goal 5): only real posts are shown — the old seed/demo
 * posts (invented authors, like and comment counts) are no longer
 * rendered anywhere in Community/Forum. Posts, replies, likes,
 * joined specialty groups, hidden posts and reports are stored in
 * AsyncStorage on this device first, always.
 *
 * Phase 4: sync is wired through src/community/remote.ts. When the
 * learner is signed in AND Ahmed has applied
 * db/schema-v5.4-community-competitions.sql, mutations push to the
 * server, other learners' posts pull into `remotePosts`, and
 * on-device posts from before the backend existed are backfilled.
 * Until the SQL is applied (or while signed out) every sync attempt
 * fails honestly, `syncStatus` says so, and nothing local is lost —
 * the copy on screen reflects that conditional state, it does not
 * claim live multi-user sync today.
 * Moderation validation (empty / over-limit / profanity / link spam)
 * runs here before anything is stored, via
 * src/community/moderation.ts.
 *
 * Facebook-like social layer (owner directive): reactions beyond
 * like, threaded replies, in-app shares, saved posts, following
 * identifiable authors, attached images, forum notifications, a
 * local moderation queue and a typed sync queue live here too, all
 * local-first and persisted. Pure logic is in
 * src/community/social.ts; actions the v5.4 schema cannot store yet
 * (non-like reactions, follows, shares, images, reply parents) are
 * queued honestly instead of claimed as synced.
 * Follows the ProgressContext pattern (try/catch, load-then-save
 * with a hasLoadedRef guard).
 */

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { isPlainRecord, loadValidated, saveJson } from '../reliability/safeStorage';
import type { ForumPost, ForumReply } from '../data/types';
import {
  isReportReason,
  upsertReport,
  validatePost,
  validateReply,
  type PostReport,
  type ReportReason,
} from '../community/moderation';
import {
  createRemotePost,
  createRemoteReply,
  deleteRemotePost,
  deleteRemoteReply,
  fetchForumFeed,
  groupIdFromSlug,
  groupSlugFromGroupId,
  isRemoteId,
  joinRemoteGroup,
  leaveRemoteGroup,
  likeRemotePost,
  mergeRemoteFeed,
  remoteReplyToForumReply,
  reportRemotePost,
  setRemoteFollow,
  setRemotePostHidden,
  setRemoteReaction,
  shareRemotePost,
  unlikeRemotePost,
  votePoll,
  type CommunityResult,
} from '../community/remote';
import {
  derivePostType,
  isPostType,
  postTypeTag,
  validatePollOptions,
  type PostType,
} from '../community/postTypes';
import {
  setSaved,
  mySaved,
  notifyUser,
  myNotifications,
  markNotificationsRead,
} from '../community/remoteComplete';
import {
  buildShareBody,
  dequeueSync,
  enqueueSync,
  isForumNotification,
  isReactionKind,
  isSyncQueueItem,
  makeNotification,
  mergeNotifications,
  nextReaction,
  reactionTotal,
  toggleInList,
  unreadNotificationCount,
  validateImageUri,
  type ForumNotification,
  type ModerationStatus,
  type PostExtras,
  type ReactionKind,
  type SyncQueueItem,
} from '../community/social';

/**
 * Honest sync state for copy: 'synced' only after a real server
 * round-trip succeeded; 'unavailable' when signed out or the v5.4
 * tables do not exist yet; 'local-only' before the first attempt.
 */
export type ForumSyncStatus = 'local-only' | 'synced' | 'unavailable';

export const FORUM_STORAGE_KEY = '@nurseverse/forum/v1';

/**
 * Pure helper: build a new user post. Throws when the title or body
 * is empty (whitespace only counts as empty).
 */
export function createPostData(
  title: string,
  body: string,
  author = 'You',
  groupId?: string,
  topicTags: string[] = [],
): ForumPost {
  const validation = validatePost(title ?? '', body ?? '');
  if (!validation.ok) {
    throw new Error(validation.errors.join(' '));
  }
  return {
    id: `user-${Date.now()}-${Math.floor(Math.random() * 100000)}`,
    author: author?.trim() ? author.trim() : 'You',
    role: 'Member',
    timeAgo: 'Just now',
    title: title.trim(),
    body: body.trim(),
    likes: 0,
    comments: 0,
    // A specialty group id (specialty:<trackId>) is the post's group;
    // topic tags (hashtags the author typed) follow it.
    tags: [
      ...(groupId ? [groupId] : []),
      ...topicTags
        .map((t) => t.trim().replace(/^#/, ''))
        .filter(Boolean)
        .slice(0, 5),
    ],
  };
}

/** Pure helper: toggle an id in a list (add if absent, remove if present). */
export function toggleLikeInList(list: string[], id: string): string[] {
  return list.includes(id) ? list.filter((item) => item !== id) : [...list, id];
}

/** Pure helper: displayed likes = the post's stored base (0 for learner posts) + 1 while liked. */
export function effectiveLikes(post: ForumPost, likedPostIds: string[]): number {
  return post.likes + (likedPostIds.includes(post.id) ? 1 : 0);
}

/** Pure helper: displayed reply count = stored base (0 for learner posts) + stored replies. */
export function replyCount(post: ForumPost, userReplies: ForumReply[]): number {
  return post.comments + userReplies.length;
}

/** Pure helper: build a reply. Throws when the body is empty. */
export function createReplyData(body: string, author = 'You'): ForumReply {
  const validation = validateReply(body ?? '');
  if (!validation.ok) {
    throw new Error(validation.errors.join(' '));
  }
  return {
    id: `reply-${Date.now()}-${Math.floor(Math.random() * 100000)}`,
    author: author?.trim() ? author.trim() : 'You',
    body: body.trim(),
    timeAgo: 'Just now',
    likes: 0,
  };
}

export interface CreatePostOptions {
  imageUri?: string;
  videoUri?: string;
  feeling?: string;
  imageAlt?: string;
  topicTags?: string[];
  notify?: boolean;
  /** v97 post type; defaults to 'discussion'. */
  postType?: PostType;
  /** v97 poll options — required (2–6) when postType is 'poll'. */
  pollOptions?: string[];
}

export interface ForumContextValue {
  loaded: boolean;
  /** Posts the learner wrote (on this device and/or pulled back as theirs). */
  userPosts: ForumPost[];
  /** Other signed-in learners' posts, pulled from the server. Empty until sync succeeds. */
  remotePosts: ForumPost[];
  /** userPosts + remotePosts, deduped — what feeds render. */
  allPosts: ForumPost[];
  /** Merged reply view: own on-device replies + pulled server replies. */
  replies: Record<string, ForumReply[]>;
  /** Replies the learner wrote (for "Your replies" counts). */
  ownReplyCount: number;
  /** Only the learner's own replies (contributor ranking stays honest). */
  ownReplies: Record<string, ForumReply[]>;
  syncStatus: ForumSyncStatus;
  /** Plain-language reason when sync is unavailable; null when synced/not attempted. */
  syncMessage: string | null;
  likedPostIds: string[];
  /** Specialty group ids (specialty:<trackId>) the learner joined on this device. */
  joinedGroupIds: string[];
  /** Posts hidden by the learner (moderation); hidden posts are not rendered in feeds. */
  hiddenPostIds: string[];
  /** Reports recorded on this device; also sent to moderators when signed in and the backend is on. */
  reports: PostReport[];
  createPost: (
    title: string,
    body: string,
    author?: string,
    groupId?: string,
    options?: CreatePostOptions,
  ) => ForumPost;
  /**
   * Vote in a poll. A number is a local option index (recorded in
   * postExtras, labelled on-device); a string is a server option id
   * from remote.fetchPoll (upserted via remote.votePoll). Resolves
   * true only when the vote was recorded as asked — a remote vote
   * that fails resolves false and the local record stays labelled
   * on-device, never claimed as shared.
   */
  voteOnPoll: (postId: string, optionIndexOrId: number | string) => Promise<boolean>;
  addReply: (
    postId: string,
    body: string,
    author?: string,
    parentReplyId?: string,
  ) => ForumReply | null;
  /** Parent reply id per reply id (threaded comments). */
  replyParents: Record<string, string>;
  /** My reaction per post id (one reaction per post, Facebook-style). */
  myReactions: Record<string, ReactionKind>;
  toggleReaction: (postId: string, kind: ReactionKind) => void;
  myReactionFor: (postId: string) => ReactionKind | undefined;
  reactionTotalFor: (post: ForumPost) => number;
  /** Image/share provenance per post id. */
  postExtras: Record<string, PostExtras>;
  extrasFor: (postId: string) => PostExtras | undefined;
  /** In-app repost/share of a post, with an optional comment. */
  sharePost: (original: ForumPost, author?: string, comment?: string) => ForumPost | null;
  /** Shares I recorded per original post id (real local count). */
  shareCounts: Record<string, number>;
  shareCountFor: (postId: string) => number;
  savedPostIds: string[];
  toggleSavePost: (postId: string) => void;
  isSaved: (postId: string) => boolean;
  /** Author keys (see social.authorKeyFor) the learner follows. */
  followedAuthorKeys: string[];
  toggleFollowAuthor: (authorKey: string, authorName?: string) => void;
  isFollowingAuthor: (authorKey: string | null) => boolean;
  /** Forum activity notifications recorded on this device. */
  notifications: ForumNotification[];
  unreadNotifications: number;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  clearNotifications: () => void;
  /** Local moderation-queue status per reported post id. */
  moderationStatus: Record<string, ModerationStatus>;
  setModerationStatus: (postId: string, status: ModerationStatus) => void;
  /** Dismiss a report: removes it and unhides the post. */
  dismissReport: (postId: string) => void;
  /** Actions the current backend cannot store yet, queued honestly. */
  syncQueue: SyncQueueItem[];
  /** Deletes one of the learner's own replies. */
  deleteReply: (postId: string, replyId: string) => void;
  toggleJoinGroup: (groupId: string) => void;
  isJoinedGroup: (groupId: string) => boolean;
  hidePost: (postId: string) => void;
  unhidePost: (postId: string) => void;
  isHidden: (postId: string) => boolean;
  /** Records a report on this device and hides the post from feeds. */
  reportPost: (postId: string, reason: ReportReason) => void;
  isReported: (postId: string) => boolean;
  toggleLike: (postId: string) => void;
  isLiked: (postId: string) => boolean;
  effectiveLikesFor: (post: ForumPost) => number;
  replyCountFor: (post: ForumPost) => number;
  /** Deletes a post the learner created on this device. */
  deleteUserPost: (postId: string) => void;
  isUserPost: (postId: string) => boolean;
  /** Wipes every local post, reply, like, group join, hide and report. */
  clearMyActivity: () => void;
}

const ForumContext = createContext<ForumContextValue | null>(null);

interface PersistedForum {
  userPosts: ForumPost[];
  replies: Record<string, ForumReply[]>;
  likedPostIds: string[];
  joinedGroupIds: string[];
  hiddenPostIds: string[];
  reports: PostReport[];
  myReactions: Record<string, ReactionKind>;
  postExtras: Record<string, PostExtras>;
  replyParents: Record<string, string>;
  shareCounts: Record<string, number>;
  savedPostIds: string[];
  followedAuthorKeys: string[];
  notifications: ForumNotification[];
  moderationStatus: Record<string, ModerationStatus>;
  syncQueue: SyncQueueItem[];
}

const recordOf = <T,>(value: unknown, keep: (v: unknown) => v is T): Record<string, T> => {
  if (!isPlainRecord(value)) return {};
  const out: Record<string, T> = {};
  for (const [key, v] of Object.entries(value)) if (keep(v)) out[key] = v;
  return out;
};

const stringList = (value: unknown): string[] =>
  Array.isArray(value) ? value.filter((id): id is string => typeof id === 'string') : [];

function isForumPost(value: unknown): value is ForumPost {
  if (typeof value !== 'object' || value === null) return false;
  const p = value as Partial<ForumPost>;
  return (
    typeof p.id === 'string' &&
    typeof p.author === 'string' &&
    typeof p.title === 'string' &&
    typeof p.body === 'string' &&
    typeof p.likes === 'number' &&
    typeof p.comments === 'number' &&
    Array.isArray(p.tags)
  );
}

/**
 * Keep persisted extras, but drop malformed v97 poll fields instead of
 * trusting storage blindly: a hand-edited/corrupt pollOptions must not
 * crash PostCard or render invented options/counts.
 */
function sanitizePostExtras(value: unknown): Record<string, PostExtras> {
  const raw = recordOf(value, (v): v is PostExtras => typeof v === 'object' && v !== null);
  const out: Record<string, PostExtras> = {};
  for (const [postId, extras] of Object.entries(raw)) {
    const clean: PostExtras = { ...extras };
    if (!isPostType(clean.postType)) delete clean.postType;
    if (clean.pollOptions !== undefined) {
      const validation = validatePollOptions(
        Array.isArray(clean.pollOptions)
          ? clean.pollOptions.filter((o): o is string => typeof o === 'string')
          : [],
      );
      if (validation.ok) clean.pollOptions = validation.options;
      else {
        delete clean.pollOptions;
        delete clean.pollOptionIds;
        delete clean.myPollVote;
        delete clean.pollVotes;
        delete clean.pollSynced;
      }
    }
    if (
      clean.pollOptionIds !== undefined &&
      (!Array.isArray(clean.pollOptionIds) ||
        clean.pollOptionIds.some((id) => typeof id !== 'string'))
    ) {
      delete clean.pollOptionIds;
    }
    if (
      clean.myPollVote !== undefined &&
      (!Number.isInteger(clean.myPollVote) ||
        clean.myPollVote < 0 ||
        (clean.pollOptions !== undefined && clean.myPollVote >= clean.pollOptions.length))
    ) {
      delete clean.myPollVote;
    }
    if (clean.pollVotes !== undefined) {
      if (!isPlainRecord(clean.pollVotes)) delete clean.pollVotes;
      else {
        const votes: Record<number, number> = {};
        for (const [index, count] of Object.entries(clean.pollVotes)) {
          const i = Number(index);
          if (Number.isInteger(i) && i >= 0 && typeof count === 'number' && count > 0) {
            votes[i] = Math.floor(count);
          }
        }
        clean.pollVotes = votes;
      }
    }
    out[postId] = clean;
  }
  return out;
}

/**
 * Validate a parsed payload for loadValidated. Undefined means the
 * shape is unusable: the raw payload is quarantined (see
 * reliability/safeStorage) instead of being silently overwritten by
 * the next save.
 */
function validatePersisted(parsed: unknown): PersistedForum | undefined {
  if (!isPlainRecord(parsed)) return undefined;
  const p = parsed as Partial<PersistedForum>;
  const replies: Record<string, ForumReply[]> = {};
  if (isPlainRecord(p.replies)) {
    for (const [postId, list] of Object.entries(p.replies)) {
      if (Array.isArray(list)) {
        replies[postId] = list.filter(
          (r): r is ForumReply =>
            typeof r === 'object' &&
            r !== null &&
            typeof (r as ForumReply).id === 'string' &&
            typeof (r as ForumReply).body === 'string',
        );
      }
    }
  }
  const likedPostIds = stringList(p.likedPostIds);
  // Older saves have no reactions map: a stored like IS a like reaction.
  const myReactions = recordOf(p.myReactions, isReactionKind);
  for (const id of likedPostIds) if (!myReactions[id]) myReactions[id] = 'like';
  return {
    userPosts: Array.isArray(p.userPosts) ? p.userPosts.filter(isForumPost) : [],
    replies,
    likedPostIds,
    myReactions,
    postExtras: sanitizePostExtras(p.postExtras),
    replyParents: recordOf(p.replyParents, (v): v is string => typeof v === 'string'),
    shareCounts: recordOf(p.shareCounts, (v): v is number => typeof v === 'number' && v > 0),
    savedPostIds: stringList(p.savedPostIds),
    followedAuthorKeys: stringList(p.followedAuthorKeys),
    notifications: Array.isArray(p.notifications)
      ? p.notifications.filter(isForumNotification)
      : [],
    moderationStatus: recordOf(
      p.moderationStatus,
      (v): v is ModerationStatus => v === 'open' || v === 'dismissed' || v === 'kept-hidden',
    ),
    syncQueue: Array.isArray(p.syncQueue) ? p.syncQueue.filter(isSyncQueueItem) : [],
    // Older saves have none of these fields — default to empty.
    joinedGroupIds: stringList(p.joinedGroupIds),
    hiddenPostIds: stringList(p.hiddenPostIds),
    reports: Array.isArray(p.reports)
      ? p.reports.filter(
          (r): r is PostReport =>
            typeof r === 'object' &&
            r !== null &&
            typeof (r as PostReport).postId === 'string' &&
            isReportReason((r as PostReport).reason) &&
            typeof (r as PostReport).reportedAtISO === 'string',
        )
      : [],
  };
}

export function ForumProvider({ children }: { children: React.ReactNode }) {
  const [userPosts, setUserPosts] = useState<ForumPost[]>([]);
  const [replies, setReplies] = useState<Record<string, ForumReply[]>>({});
  const [remotePosts, setRemotePosts] = useState<ForumPost[]>([]);
  const [remoteReplies, setRemoteReplies] = useState<Record<string, ForumReply[]>>({});
  const [likedPostIds, setLikedPostIds] = useState<string[]>([]);
  const [joinedGroupIds, setJoinedGroupIds] = useState<string[]>([]);
  const [hiddenPostIds, setHiddenPostIds] = useState<string[]>([]);
  const [reports, setReports] = useState<PostReport[]>([]);
  const [myReactions, setMyReactions] = useState<Record<string, ReactionKind>>({});
  const [postExtras, setPostExtras] = useState<Record<string, PostExtras>>({});
  const [replyParents, setReplyParents] = useState<Record<string, string>>({});
  const [shareCounts, setShareCounts] = useState<Record<string, number>>({});
  const [savedPostIds, setSavedPostIds] = useState<string[]>([]);
  const [followedAuthorKeys, setFollowedAuthorKeys] = useState<string[]>([]);
  const [notifications, setNotifications] = useState<ForumNotification[]>([]);
  const [moderationStatus, setModerationStatusState] = useState<Record<string, ModerationStatus>>(
    {},
  );
  const [syncQueue, setSyncQueue] = useState<SyncQueueItem[]>([]);
  const [syncStatus, setSyncStatus] = useState<ForumSyncStatus>('local-only');
  const [syncMessage, setSyncMessage] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);
  const hasLoadedRef = useRef(false);
  const stateRef = useRef({
    userPosts,
    replies,
    likedPostIds,
    joinedGroupIds,
    hiddenPostIds,
    reports,
    myReactions,
    postExtras,
    replyParents,
    shareCounts,
    savedPostIds,
    followedAuthorKeys,
    notifications,
    moderationStatus,
    syncQueue,
    remotePosts,
    remoteReplies,
  });
  stateRef.current = {
    userPosts,
    replies,
    likedPostIds,
    joinedGroupIds,
    hiddenPostIds,
    reports,
    myReactions,
    postExtras,
    replyParents,
    shareCounts,
    savedPostIds,
    followedAuthorKeys,
    notifications,
    moderationStatus,
    syncQueue,
    remotePosts,
    remoteReplies,
  };

  const pushNotification = useCallback(
    (kind: ForumNotification['kind'], title: string, body: string, postId?: string) => {
      setNotifications((prev) =>
        mergeNotifications(prev, [makeNotification(kind, title, body, postId)]),
      );
    },
    [],
  );

  /** Record a sync outcome for honest copy; never touches local data. */
  const noteSync = useCallback(<T,>(result: CommunityResult<T>): boolean => {
    if (result.ok) {
      setSyncStatus('synced');
      setSyncMessage(null);
      return true;
    }
    setSyncStatus('unavailable');
    setSyncMessage(result.message);
    return false;
  }, []);

  /** Record whether a poll's option rows really landed server-side. */
  const notePollSync = useCallback(
    (remoteId: string, data: { pollSynced?: boolean; pollOptionIds?: string[] }) => {
      if (data.pollSynced === undefined) return;
      setPostExtras((prev) => ({
        ...prev,
        [remoteId]: {
          ...prev[remoteId],
          pollSynced: data.pollSynced,
          ...(data.pollOptionIds ? { pollOptionIds: data.pollOptionIds } : {}),
        },
      }));
    },
    [],
  );

  /** After a local post lands on the server, adopt its server id everywhere. */
  const remapPostId = useCallback((localId: string, remoteId: string) => {
    if (localId === remoteId) return;
    setUserPosts((prev) =>
      prev.map((p) => (p.id === localId ? { ...p, id: remoteId, mine: true, remote: true } : p)),
    );
    setReplies((prev) => {
      if (!(localId in prev)) return prev;
      const next = { ...prev };
      next[remoteId] = [...(next[remoteId] ?? []), ...next[localId]];
      delete next[localId];
      return next;
    });
    const remapList = (list: string[]) => list.map((id) => (id === localId ? remoteId : id));
    setLikedPostIds(remapList);
    setHiddenPostIds(remapList);
    setReports((prev) => prev.map((r) => (r.postId === localId ? { ...r, postId: remoteId } : r)));
    const remapRecord = <T,>(record: Record<string, T>): Record<string, T> => {
      if (!(localId in record)) return record;
      const next = { ...record };
      next[remoteId] = next[localId];
      delete next[localId];
      return next;
    };
    setMyReactions(remapRecord);
    setPostExtras((prev) => {
      const remapped = remapRecord(prev);
      // A share pointing at the remapped post follows it too.
      let changed = remapped !== prev;
      const next = { ...remapped };
      for (const [id, extras] of Object.entries(next)) {
        if (extras.sharedFromId === localId) {
          next[id] = { ...extras, sharedFromId: remoteId };
          changed = true;
        }
      }
      return changed ? next : prev;
    });
    setShareCounts(remapRecord);
    setModerationStatusState(remapRecord);
    setSavedPostIds(remapList);
    setNotifications((prev) =>
      prev.map((n) => (n.postId === localId ? { ...n, postId: remoteId } : n)),
    );
    setSyncQueue((prev) =>
      prev.map((item) => {
        const targetId = item.targetId === localId ? remoteId : item.targetId;
        const detail = item.detail === localId ? remoteId : item.detail;
        return targetId === item.targetId && detail === item.detail
          ? item
          : { ...item, targetId, detail, id: `sync-${item.kind}-${targetId}` };
      }),
    );
  }, []);

  const remapReplyId = useCallback((postId: string, localId: string, remoteId: string) => {
    if (localId === remoteId) return;
    setReplyParents((prev) => {
      let changed = false;
      const next: Record<string, string> = {};
      for (const [replyId, parentId] of Object.entries(prev)) {
        const nextReplyId = replyId === localId ? remoteId : replyId;
        const nextParentId = parentId === localId ? remoteId : parentId;
        if (nextReplyId !== replyId || nextParentId !== parentId) changed = true;
        next[nextReplyId] = nextParentId;
      }
      return changed ? next : prev;
    });
    setReplies((prev) => {
      const list = prev[postId];
      if (!list) return prev;
      return {
        ...prev,
        [postId]: list.map((r) =>
          r.id === localId ? { ...r, id: remoteId, mine: true, remote: true } : r,
        ),
      };
    });
  }, []);

  /** Push own on-device replies of a now-synced post; failures stay local. */
  const pushLocalReplies = useCallback(
    async (remotePostId: string, localReplies: ForumReply[]): Promise<boolean> => {
      let allOk = true;
      for (const reply of localReplies) {
        if (isRemoteId(reply.id) || reply.mine === false) continue;
        const result = await createRemoteReply(remotePostId, reply.body);
        if (result.ok) remapReplyId(remotePostId, reply.id, result.data.id);
        else allOk = false;
      }
      return allOk;
    },
    [remapReplyId],
  );

  /**
   * Pull the server feed and backfill on-device activity. Any failure
   * leaves local state exactly as it was (local-first); success is
   * the only path that sets syncStatus 'synced'.
   */
  const syncOnLoad = useCallback(async () => {
    const feed = await fetchForumFeed();
    if (!feed.ok) {
      noteSync(feed);
      return;
    }
    const local = stateRef.current;
    // Real activity notifications: only rows this device has never
    // seen — a new reply on my post, or a new post in a group I
    // joined. Nothing is notified twice and nothing is invented.
    const knownPostIds = new Set([
      ...local.userPosts.map((p) => p.id),
      ...local.remotePosts.map((p) => p.id),
    ]);
    const knownReplyIds = new Set([
      ...Object.values(local.replies).flatMap((list) => list.map((r) => r.id)),
      ...Object.values(local.remoteReplies).flatMap((list) => list.map((r) => r.id)),
    ]);
    const myPostIds = new Set(feed.data.posts.filter((p) => p.mine).map((p) => p.id));
    for (const p of local.userPosts) myPostIds.add(p.id);
    const fresh: ForumNotification[] = [];
    for (const remote of feed.data.posts) {
      if (remote.mine || remote.hidden || knownPostIds.has(remote.id)) continue;
      const groupId = remote.groupSlug ? groupIdFromSlug(remote.groupSlug) : null;
      if (groupId && local.joinedGroupIds.includes(groupId)) {
        fresh.push(
          makeNotification('group-post', 'New post in a group you joined', remote.title, remote.id),
        );
      }
    }
    for (const [postId, list] of Object.entries(feed.data.repliesByPost)) {
      if (!myPostIds.has(postId)) continue;
      for (const reply of list) {
        if (reply.mine || knownReplyIds.has(reply.id)) continue;
        fresh.push(
          makeNotification(
            'reply-to-my-post',
            'New reply to your post',
            reply.body.slice(0, 140),
            postId,
          ),
        );
      }
    }
    if (fresh.length > 0) {
      setNotifications((prev) => mergeNotifications(prev, fresh.slice(0, 20)));
    }
    const merged = mergeRemoteFeed(local.userPosts, feed.data);
    setUserPosts(merged.userPosts);
    setRemotePosts(merged.remotePosts);
    const localReplyIds = new Set(
      Object.values(local.replies).flatMap((list) => list.map((r) => r.id)),
    );
    const pulledReplies: Record<string, ForumReply[]> = {};
    for (const [postId, list] of Object.entries(feed.data.repliesByPost)) {
      pulledReplies[postId] = list
        .filter((r) => !localReplyIds.has(r.id))
        .map((r) => remoteReplyToForumReply(r));
    }
    setRemoteReplies(pulledReplies);
    setLikedPostIds((prev) => [...new Set([...prev, ...feed.data.myLikedPostIds])]);
    setPostExtras((prev) => {
      const n = { ...prev };
      for (const rp of feed.data.posts) {
        if (rp.imageUrl || rp.videoUrl || rp.feeling || rp.postType !== 'discussion')
          n[rp.id] = {
            ...n[rp.id],
            imageUri: rp.imageUrl || n[rp.id]?.imageUri,
            videoUri: rp.videoUrl || n[rp.id]?.videoUri,
            feeling: rp.feeling || n[rp.id]?.feeling,
            postType: rp.postType,
          };
      }
      return n;
    });
    void myNotifications().then((r) => {
      if (r.ok)
        setNotifications((prev) =>
          mergeNotifications(
            prev,
            r.data.map((n: any) =>
              makeNotification('reply-to-my-post', n.kind, n.body, n.post_id || undefined),
            ),
          ),
        );
    });
    void mySaved().then((r) => {
      if (r.ok) setSavedPostIds((prev) => [...new Set([...prev, ...r.data])]);
    });
    setJoinedGroupIds((prev) => [
      ...new Set([...prev, ...feed.data.myGroupSlugs.map(groupIdFromSlug)]),
    ]);

    // Backfill: activity recorded before the backend existed.
    let allOk = true;
    for (const groupId of local.joinedGroupIds) {
      const slug = groupSlugFromGroupId(groupId);
      if (slug && !(await joinRemoteGroup(slug)).ok) allOk = false;
    }
    const localOnlyPosts = local.userPosts.filter((p) => !isRemoteId(p.id)).slice(0, 50);
    for (const post of localOnlyPosts) {
      const extras = local.postExtras[post.id];
      const created = await createRemotePost({
        title: post.title,
        body: post.body,
        groupSlug: post.tags[0] ? groupSlugFromGroupId(post.tags[0]) : null,
        tags: post.tags.filter((t) => !t.startsWith('specialty:') && !t.startsWith('type:')),
        postType: derivePostType(post, extras?.postType),
        pollOptions: extras?.pollOptions,
      });
      if (!created.ok) {
        allOk = false;
        continue;
      }
      remapPostId(post.id, created.data.id);
      notePollSync(created.data.id, created.data);
      if (local.hiddenPostIds.includes(post.id)) {
        if (!(await setRemotePostHidden(created.data.id, true)).ok) allOk = false;
      }
      if (!(await pushLocalReplies(created.data.id, local.replies[post.id] ?? []))) {
        allOk = false;
      }
    }
    for (const postId of local.likedPostIds) {
      if (isRemoteId(postId) && !(await likeRemotePost(postId)).ok) allOk = false;
    }
    for (const report of local.reports) {
      if (isRemoteId(report.postId) && !(await reportRemotePost(report.postId, report.reason)).ok) {
        allOk = false;
      }
    }
    // Flush queued social actions whose tables may now exist. A
    // still-missing table leaves the queue entry (honest pending
    // state) without downgrading the post sync status.
    for (const item of local.syncQueue) {
      if (item.kind === 'reaction' && isRemoteId(item.targetId) && isReactionKind(item.detail)) {
        const result = await setRemoteReaction(item.targetId, item.detail);
        if (result.ok) {
          setSyncQueue((prev) => dequeueSync(prev, 'reaction', item.targetId));
        }
      }
      if (
        item.kind === 'share' &&
        isRemoteId(item.targetId) &&
        item.detail &&
        isRemoteId(item.detail)
      ) {
        const result = await shareRemotePost(item.targetId, item.detail);
        if (result.ok) {
          setSyncQueue((prev) => dequeueSync(prev, 'share', item.targetId));
        }
      }
    }
    if (allOk) {
      setSyncStatus('synced');
      setSyncMessage(null);
    } else {
      setSyncStatus('unavailable');
      setSyncMessage(
        'Some community activity could not sync yet. It stays saved on this device and will retry.',
      );
    }
  }, [notePollSync, noteSync, pushLocalReplies, remapPostId]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const { value: persisted } = await loadValidated(
          AsyncStorage,
          FORUM_STORAGE_KEY,
          validatePersisted,
          () => null,
        );
        if (!cancelled && persisted) {
          setUserPosts(persisted.userPosts);
          setReplies(persisted.replies);
          setLikedPostIds(persisted.likedPostIds);
          setJoinedGroupIds(persisted.joinedGroupIds);
          setHiddenPostIds(persisted.hiddenPostIds);
          setReports(persisted.reports);
          setMyReactions(persisted.myReactions);
          setPostExtras(persisted.postExtras);
          setReplyParents(persisted.replyParents);
          setShareCounts(persisted.shareCounts);
          setSavedPostIds(persisted.savedPostIds);
          setFollowedAuthorKeys(persisted.followedAuthorKeys);
          setNotifications(persisted.notifications);
          setModerationStatusState(persisted.moderationStatus);
          setSyncQueue(persisted.syncQueue);
        }
      } catch {
        // Storage unavailable — start empty.
      } finally {
        if (!cancelled) {
          hasLoadedRef.current = true;
          setLoaded(true);
          // Local state is on screen first; sync attempts after and
          // can only add server data, never remove local data.
          void syncOnLoad();
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [syncOnLoad]);

  useEffect(() => {
    if (!hasLoadedRef.current) return;
    void saveJson(AsyncStorage, FORUM_STORAGE_KEY, {
      userPosts,
      replies,
      likedPostIds,
      joinedGroupIds,
      hiddenPostIds,
      reports,
      myReactions,
      postExtras,
      replyParents,
      shareCounts,
      savedPostIds,
      followedAuthorKeys,
      notifications,
      moderationStatus,
      syncQueue,
    });
  }, [
    userPosts,
    replies,
    likedPostIds,
    joinedGroupIds,
    hiddenPostIds,
    reports,
    myReactions,
    postExtras,
    replyParents,
    shareCounts,
    savedPostIds,
    followedAuthorKeys,
    notifications,
    moderationStatus,
    syncQueue,
  ]);

  const createPost = useCallback(
    (
      title: string,
      body: string,
      author = 'You',
      groupId?: string,
      options?: CreatePostOptions,
    ): ForumPost => {
      const postType: PostType = options?.postType ?? 'discussion';
      if (!isPostType(postType)) throw new Error('Unknown post type.');
      let pollOptions: string[] | undefined;
      if (postType === 'poll') {
        const pollValidation = validatePollOptions(options?.pollOptions);
        if (!pollValidation.ok) throw new Error(pollValidation.errors.join(' '));
        pollOptions = pollValidation.options;
      }
      // Type tag first so createPostData's topic-tag cap cannot cut it:
      // it is how other clients derive the type pre-migration.
      const post = createPostData(title, body, author, groupId, [
        ...(postType !== 'discussion' ? [postTypeTag(postType)] : []),
        ...(options?.topicTags ?? []),
      ]);
      const imageUri = options?.imageUri?.trim();
      const videoUri = options?.videoUri?.trim();
      const feeling = options?.feeling?.trim();
      if (imageUri && !validateImageUri(imageUri).ok) {
        throw new Error(validateImageUri(imageUri).error ?? 'That image cannot be attached.');
      }
      setUserPosts((prev) => [post, ...prev]);
      setPostExtras((prev) => ({
        ...prev,
        [post.id]: {
          createdAtISO: new Date().toISOString(),
          postType,
          // Author has not voted: empty counts, no invented result.
          ...(pollOptions ? { pollOptions, pollVotes: {} } : {}),
          ...(imageUri ? { imageUri, imageAlt: options?.imageAlt?.trim() || post.title } : {}),
          ...(videoUri ? { videoUri } : {}),
          ...(feeling ? { feeling } : {}),
        },
      }));

      if (options?.notify !== false) {
        pushNotification('published', 'Your post is live in the forum', post.title, post.id);
      }
      // Local first; push after. On success the post adopts its
      // server id, on failure it simply stays on this device.
      void (async () => {
        const result = await createRemotePost({
          title: post.title,
          body: post.body,
          groupSlug: groupId ? groupSlugFromGroupId(groupId) : null,
          imageUrl: imageUri && imageUri.startsWith('http') ? imageUri : null,
          videoUrl: videoUri && videoUri.startsWith('http') ? videoUri : null,
          feeling: feeling || null,
          tags: options?.topicTags || [],
          postType,
          pollOptions,
        });
        if (noteSync(result) && result.ok) {
          remapPostId(post.id, result.data.id);
          notePollSync(result.data.id, result.data);
          await pushLocalReplies(result.data.id, stateRef.current.replies[post.id] ?? []);
        }
      })();
      return post;
    },
    [notePollSync, noteSync, pushLocalReplies, pushNotification, remapPostId],
  );

  const voteOnPoll = useCallback(
    async (postId: string, optionIndexOrId: number | string): Promise<boolean> => {
      if (!postId) return false;
      const extras = stateRef.current.postExtras[postId];
      const localOptions = extras?.pollOptions;
      // Resolve the local index when we know the options (by index
      // directly, or by matching a server option id we recorded).
      let index: number | null = null;
      if (typeof optionIndexOrId === 'number') {
        if (!localOptions || !Number.isInteger(optionIndexOrId)) return false;
        if (optionIndexOrId < 0 || optionIndexOrId >= localOptions.length) return false;
        index = optionIndexOrId;
      } else if (extras?.pollOptionIds) {
        const found = extras.pollOptionIds.indexOf(optionIndexOrId);
        if (found >= 0) index = found;
      }
      // Record my vote locally first (own-device counts only): moving
      // a vote decrements the old option, never double-counts.
      if (index !== null) {
        const chosen = index;
        setPostExtras((prev) => {
          const current = prev[postId] ?? {};
          const votes: Record<number, number> = { ...(current.pollVotes ?? {}) };
          if (current.myPollVote !== undefined && current.myPollVote !== chosen) {
            votes[current.myPollVote] = Math.max(0, (votes[current.myPollVote] ?? 0) - 1);
            if (votes[current.myPollVote] === 0) delete votes[current.myPollVote];
          }
          if (current.myPollVote !== chosen) votes[chosen] = (votes[chosen] ?? 0) + 1;
          return {
            ...prev,
            [postId]: {
              ...current,
              postType: current.postType ?? 'poll',
              myPollVote: chosen,
              pollVotes: votes,
            },
          };
        });
      }
      // Shared vote: only with a real server option id. An index vote
      // on a synced poll whose option ids we hold syncs too; otherwise
      // it stays honestly on this device until the poll tables exist.
      const optionId =
        typeof optionIndexOrId === 'string'
          ? optionIndexOrId
          : index !== null
            ? extras?.pollOptionIds?.[index]
            : undefined;
      if (optionId && isRemoteId(postId)) {
        const result = await votePoll(postId, optionId);
        return result.ok;
      }
      return index !== null;
    },
    [],
  );

  const addReply = useCallback(
    (postId: string, body: string, author = 'You', parentReplyId?: string): ForumReply | null => {
      if (!postId) return null;
      let reply: ForumReply;
      try {
        reply = createReplyData(body, author);
      } catch {
        return null;
      }
      setReplies((prev) => ({ ...prev, [postId]: [...(prev[postId] ?? []), reply] }));
      if (parentReplyId) {
        setReplyParents((prev) => ({ ...prev, [reply.id]: parentReplyId }));
        // Thread parents have no column in v5.4 yet: queued honestly.
        setSyncQueue((prev) => enqueueSync(prev, 'reply-parent', reply.id, parentReplyId));
      }
      if (isRemoteId(postId)) {
        void (async () => {
          const result = await createRemoteReply(postId, reply.body, parentReplyId || null);
          if (noteSync(result) && result.ok) remapReplyId(postId, reply.id, result.data.id);
        })();
      }
      // A reply on an on-device post syncs when that post does
      // (create push or next load's backfill).
      return reply;
    },
    [noteSync, remapReplyId],
  );

  const deleteReply = useCallback(
    (postId: string, replyId: string) => {
      const own = [
        ...(stateRef.current.replies[postId] ?? []),
        ...(stateRef.current.remoteReplies[postId] ?? []),
      ].some((r) => r.id === replyId && r.mine !== false);
      if (!own) return;
      setReplies((prev) => {
        const list = prev[postId];
        if (!list || !list.some((r) => r.id === replyId)) return prev;
        return { ...prev, [postId]: list.filter((r) => r.id !== replyId) };
      });
      setRemoteReplies((prev) => {
        const list = prev[postId];
        if (!list || !list.some((r) => r.id === replyId)) return prev;
        return { ...prev, [postId]: list.filter((r) => r.id !== replyId) };
      });
      setReplyParents((prev) => {
        if (!(replyId in prev)) return prev;
        const next = { ...prev };
        delete next[replyId];
        return next;
      });
      if (isRemoteId(replyId)) {
        void deleteRemoteReply(replyId).then(noteSync);
      }
    },
    [noteSync],
  );

  const toggleJoinGroup = useCallback(
    (groupId: string) => {
      if (!groupId) return;
      const joining = !stateRef.current.joinedGroupIds.includes(groupId);
      setJoinedGroupIds((prev) => toggleLikeInList(prev, groupId));
      const slug = groupSlugFromGroupId(groupId);
      if (slug) {
        void (joining ? joinRemoteGroup(slug) : leaveRemoteGroup(slug)).then(noteSync);
      }
    },
    [noteSync],
  );

  const isJoinedGroup = useCallback(
    (groupId: string) => joinedGroupIds.includes(groupId),
    [joinedGroupIds],
  );

  const hidePost = useCallback(
    (postId: string) => {
      if (!postId) return;
      setHiddenPostIds((prev) => (prev.includes(postId) ? prev : [...prev, postId]));
      // Hiding my OWN synced post hides it server-side too; hiding
      // someone else's is a local feed preference only.
      const own = stateRef.current.userPosts.some((p) => p.id === postId);
      if (own && isRemoteId(postId)) {
        void setRemotePostHidden(postId, true).then(noteSync);
      }
    },
    [noteSync],
  );

  const unhidePost = useCallback(
    (postId: string) => {
      setHiddenPostIds((prev) => prev.filter((id) => id !== postId));
      const own = stateRef.current.userPosts.some((p) => p.id === postId);
      if (own && isRemoteId(postId)) {
        void setRemotePostHidden(postId, false).then(noteSync);
      }
    },
    [noteSync],
  );

  const isHidden = useCallback((postId: string) => hiddenPostIds.includes(postId), [hiddenPostIds]);

  const reportPost = useCallback(
    (postId: string, reason: ReportReason) => {
      if (!postId || !isReportReason(reason)) return;
      setReports((prev) =>
        upsertReport(prev, { postId, reason, reportedAtISO: new Date().toISOString() }),
      );
      hidePost(postId);
      setModerationStatusState((prev) => ({ ...prev, [postId]: 'open' }));
      pushNotification(
        'report-recorded',
        'Report recorded',
        `Reason: ${reason}. The post is hidden from your feed and listed in the moderation queue.`,
        postId,
      );
      // Sent to moderators only when the post exists server-side and
      // sync succeeds; otherwise the report stays recorded here.
      if (isRemoteId(postId)) {
        void reportRemotePost(postId, reason).then(noteSync);
      }
    },
    [hidePost, noteSync, pushNotification],
  );

  const isReported = useCallback(
    (postId: string) => reports.some((r) => r.postId === postId),
    [reports],
  );

  const toggleLike = useCallback(
    (postId: string) => {
      if (!postId) return;
      const liking = !stateRef.current.likedPostIds.includes(postId);
      setLikedPostIds((prev) => toggleLikeInList(prev, postId));
      setMyReactions((prev) => {
        const next = { ...prev };
        if (liking) next[postId] = 'like';
        else if (next[postId] === 'like') delete next[postId];
        return next;
      });
      if (isRemoteId(postId)) {
        void (liking ? likeRemotePost(postId) : unlikeRemotePost(postId)).then(noteSync);
      }
    },
    [noteSync],
  );

  /**
   * One reaction per post. 'like' mirrors the synced forum_likes row;
   * other kinds persist locally, are queued, and attempt the typed
   * forum_reactions call — which fails honestly until that table
   * exists, leaving the queue entry as the truthful pending state.
   */
  const toggleReaction = useCallback(
    (postId: string, kind: ReactionKind) => {
      if (!postId || !isReactionKind(kind)) return;
      const current =
        stateRef.current.myReactions[postId] ??
        (stateRef.current.likedPostIds.includes(postId) ? 'like' : undefined);
      const next = nextReaction(current, kind);
      setMyReactions((prev) => {
        const updated = { ...prev };
        if (next) updated[postId] = next;
        else delete updated[postId];
        return updated;
      });
      const wasLiked = stateRef.current.likedPostIds.includes(postId);
      const shouldLike = next === 'like';
      if (shouldLike !== wasLiked) {
        setLikedPostIds((prev) => toggleLikeInList(prev, postId));
        if (isRemoteId(postId)) {
          void (shouldLike ? likeRemotePost(postId) : unlikeRemotePost(postId)).then(noteSync);
        }
      }
      if (next && next !== 'like') {
        setSyncQueue((prev) => enqueueSync(prev, 'reaction', postId, next));
        if (isRemoteId(postId)) {
          void setRemoteReaction(postId, next).then((result) => {
            if (result.ok) {
              setSyncQueue((prev) => dequeueSync(prev, 'reaction', postId));
            }
          });
        }
      } else {
        setSyncQueue((prev) => dequeueSync(prev, 'reaction', postId));
      }
    },
    [noteSync],
  );

  const myReactionFor = useCallback(
    (postId: string): ReactionKind | undefined =>
      myReactions[postId] ?? (likedPostIds.includes(postId) ? 'like' : undefined),
    [likedPostIds, myReactions],
  );

  const reactionTotalFor = useCallback(
    (post: ForumPost) => reactionTotal(post, myReactionFor(post.id)),
    [myReactionFor],
  );

  const extrasFor = useCallback((postId: string) => postExtras[postId], [postExtras]);

  const sharePost = useCallback(
    (original: ForumPost, author = 'You', comment?: string): ForumPost | null => {
      if (!original?.id) return null;
      const groupId = original.tags.find((t) => t.startsWith('specialty:'));
      let shared: ForumPost;
      try {
        shared = createPost(
          `Shared: ${original.title}`.slice(0, 120),
          buildShareBody(original, comment),
          author,
          groupId,
          { notify: false },
        );
      } catch {
        return null;
      }
      setPostExtras((prev) => ({
        ...prev,
        [shared.id]: {
          ...prev[shared.id],
          sharedFromId: original.id,
          sharedFromTitle: original.title,
          sharedFromAuthor: original.author,
        },
      }));
      setShareCounts((prev) => ({
        ...prev,
        [original.id]: (prev[original.id] ?? 0) + 1,
      }));
      setSyncQueue((prev) => enqueueSync(prev, 'share', original.id, shared.id));
      if (isRemoteId(original.id) && isRemoteId(shared.id)) {
        void shareRemotePost(original.id, shared.id).then((result) => {
          if (result.ok) setSyncQueue((prev) => dequeueSync(prev, 'share', original.id));
        });
      }
      pushNotification('shared', 'You shared a post to the forum', original.title, shared.id);
      return shared;
    },
    [createPost, pushNotification],
  );

  const shareCountFor = useCallback((postId: string) => shareCounts[postId] ?? 0, [shareCounts]);

  const toggleSavePost = useCallback((postId: string) => {
    if (!postId) return;
    const saved = !stateRef.current.savedPostIds.includes(postId);
    setSavedPostIds((prev) => toggleInList(prev, postId));
    if (isRemoteId(postId)) void setSaved(postId, saved);
  }, []);

  const isSaved = useCallback((postId: string) => savedPostIds.includes(postId), [savedPostIds]);

  const toggleFollowAuthor = useCallback(
    (authorKey: string, authorName?: string) => {
      if (!authorKey || authorKey === 'me') return;
      const following = !stateRef.current.followedAuthorKeys.includes(authorKey);
      setFollowedAuthorKeys((prev) => toggleInList(prev, authorKey));
      setSyncQueue((prev) =>
        enqueueSync(prev, following ? 'follow' : 'unfollow', authorKey, authorName),
      );
      if (following && authorName) {
        pushNotification(
          'follow',
          `You are following ${authorName}`,
          'Their posts collect under Following.',
        );
      }
      // Server follows need a member profile id; a name key cannot
      // sync yet, so the queue entry stays as the honest record.
      void setRemoteFollow(authorKey, following).then((result) => {
        if (result.ok) {
          setSyncQueue((prev) => dequeueSync(prev, following ? 'follow' : 'unfollow', authorKey));
        }
      });
    },
    [pushNotification],
  );

  const isFollowingAuthor = useCallback(
    (authorKey: string | null) => authorKey !== null && followedAuthorKeys.includes(authorKey),
    [followedAuthorKeys],
  );

  const markNotificationRead = useCallback((id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    void markNotificationsRead();
  }, []);

  const clearNotifications = useCallback(() => setNotifications([]), []);

  const setModerationStatus = useCallback(
    (postId: string, status: ModerationStatus) => {
      setModerationStatusState((prev) => ({ ...prev, [postId]: status }));
      if (status === 'dismissed') unhidePost(postId);
      if (status === 'kept-hidden') hidePost(postId);
    },
    [hidePost, unhidePost],
  );

  const dismissReport = useCallback(
    (postId: string) => {
      setReports((prev) => prev.filter((r) => r.postId !== postId));
      setModerationStatusState((prev) => {
        const next = { ...prev };
        delete next[postId];
        return next;
      });
      unhidePost(postId);
    },
    [unhidePost],
  );

  const isLiked = useCallback((postId: string) => likedPostIds.includes(postId), [likedPostIds]);

  const effectiveLikesFor = useCallback(
    (post: ForumPost) => reactionTotalFor(post),
    [reactionTotalFor],
  );

  // Merged reply view: own on-device replies first, then pulled
  // server replies not already held locally.
  const mergedReplies = useMemo<Record<string, ForumReply[]>>(() => {
    const merged: Record<string, ForumReply[]> = { ...replies };
    for (const [postId, list] of Object.entries(remoteReplies)) {
      const localIds = new Set((merged[postId] ?? []).map((r) => r.id));
      merged[postId] = [...(merged[postId] ?? []), ...list.filter((r) => !localIds.has(r.id))];
    }
    return merged;
  }, [replies, remoteReplies]);

  const ownReplyCount = useMemo(
    () => Object.values(replies).reduce((sum, list) => sum + list.length, 0),
    [replies],
  );

  const allPosts = useMemo<ForumPost[]>(() => {
    const seen = new Set(userPosts.map((p) => p.id));
    return [...userPosts, ...remotePosts.filter((p) => !seen.has(p.id))];
  }, [userPosts, remotePosts]);

  const replyCountFor = useCallback(
    (post: ForumPost) => replyCount(post, mergedReplies[post.id] ?? []),
    [mergedReplies],
  );

  const isUserPost = useCallback(
    (postId: string) =>
      userPosts.some((p) => p.id === postId) ||
      remotePosts.some((p) => p.id === postId && p.mine === true),
    [userPosts, remotePosts],
  );

  const deleteUserPost = useCallback(
    (postId: string) => {
      // Only my own posts can be deleted — never another learner's.
      const own =
        stateRef.current.userPosts.some((p) => p.id === postId) ||
        remotePosts.some((p) => p.id === postId && p.mine === true);
      if (!own) return;
      setUserPosts((prev) => prev.filter((p) => p.id !== postId));
      setRemotePosts((prev) => prev.filter((p) => p.id !== postId));
      // Drop that post's replies, like, hide and report too.
      setReplies((prev) => {
        if (!(postId in prev)) return prev;
        const next = { ...prev };
        delete next[postId];
        return next;
      });
      setRemoteReplies((prev) => {
        if (!(postId in prev)) return prev;
        const next = { ...prev };
        delete next[postId];
        return next;
      });
      setLikedPostIds((prev) => prev.filter((id) => id !== postId));
      setHiddenPostIds((prev) => prev.filter((id) => id !== postId));
      setReports((prev) => prev.filter((r) => r.postId !== postId));
      const dropKey = <T,>(record: Record<string, T>): Record<string, T> => {
        if (!(postId in record)) return record;
        const next = { ...record };
        delete next[postId];
        return next;
      };
      setMyReactions(dropKey);
      setPostExtras(dropKey);
      setShareCounts(dropKey);
      setModerationStatusState(dropKey);
      setSavedPostIds((prev) => prev.filter((id) => id !== postId));
      setNotifications((prev) => prev.filter((n) => n.postId !== postId));
      setSyncQueue((prev) => prev.filter((item) => item.targetId !== postId));
      if (isRemoteId(postId)) {
        void deleteRemotePost(postId).then(noteSync);
      }
    },
    [noteSync, remotePosts],
  );

  const clearMyActivity = useCallback(() => {
    // Local wipe only: server rows are not deleted
    // here, and other learners' posts return on the next sync.
    setUserPosts([]);
    setReplies({});
    setRemotePosts([]);
    setRemoteReplies({});
    setLikedPostIds([]);
    setJoinedGroupIds([]);
    setHiddenPostIds([]);
    setReports([]);
    setMyReactions({});
    setPostExtras({});
    setReplyParents({});
    setShareCounts({});
    setSavedPostIds([]);
    setFollowedAuthorKeys([]);
    setNotifications([]);
    setModerationStatusState({});
    setSyncQueue([]);
  }, []);

  const value = useMemo<ForumContextValue>(
    () => ({
      loaded,
      userPosts,
      remotePosts,
      allPosts,
      replies: mergedReplies,
      ownReplyCount,
      ownReplies: replies,
      syncStatus,
      syncMessage,
      likedPostIds,
      joinedGroupIds,
      hiddenPostIds,
      reports,
      createPost,
      voteOnPoll,
      addReply,
      replyParents,
      myReactions,
      toggleReaction,
      myReactionFor,
      reactionTotalFor,
      postExtras,
      extrasFor,
      sharePost,
      shareCounts,
      shareCountFor,
      savedPostIds,
      toggleSavePost,
      isSaved,
      followedAuthorKeys,
      toggleFollowAuthor,
      isFollowingAuthor,
      notifications,
      unreadNotifications: unreadNotificationCount(notifications),
      markNotificationRead,
      markAllNotificationsRead,
      clearNotifications,
      moderationStatus,
      setModerationStatus,
      dismissReport,
      syncQueue,
      deleteReply,
      toggleJoinGroup,
      isJoinedGroup,
      hidePost,
      unhidePost,
      isHidden,
      reportPost,
      isReported,
      toggleLike,
      isLiked,
      effectiveLikesFor,
      replyCountFor,
      deleteUserPost,
      isUserPost,
      clearMyActivity,
    }),
    [
      loaded,
      userPosts,
      remotePosts,
      allPosts,
      mergedReplies,
      ownReplyCount,
      replies,
      syncStatus,
      syncMessage,
      likedPostIds,
      joinedGroupIds,
      hiddenPostIds,
      reports,
      createPost,
      voteOnPoll,
      addReply,
      replyParents,
      myReactions,
      toggleReaction,
      myReactionFor,
      reactionTotalFor,
      postExtras,
      extrasFor,
      sharePost,
      shareCounts,
      shareCountFor,
      savedPostIds,
      toggleSavePost,
      isSaved,
      followedAuthorKeys,
      toggleFollowAuthor,
      isFollowingAuthor,
      notifications,
      markNotificationRead,
      markAllNotificationsRead,
      clearNotifications,
      moderationStatus,
      setModerationStatus,
      dismissReport,
      syncQueue,
      deleteReply,
      toggleJoinGroup,
      isJoinedGroup,
      hidePost,
      unhidePost,
      isHidden,
      reportPost,
      isReported,
      toggleLike,
      isLiked,
      effectiveLikesFor,
      replyCountFor,
      deleteUserPost,
      isUserPost,
      clearMyActivity,
    ],
  );

  return <ForumContext.Provider value={value}>{children}</ForumContext.Provider>;
}

export function useForum(): ForumContextValue {
  const ctx = useContext(ForumContext);
  if (!ctx) {
    throw new Error('useForum must be used inside <ForumProvider>');
  }
  return ctx;
}

const EMPTY_FORUM: ForumContextValue = {
  loaded: false,
  userPosts: [],
  remotePosts: [],
  allPosts: [],
  replies: {},
  ownReplyCount: 0,
  ownReplies: {},
  syncStatus: 'local-only',
  syncMessage: null,
  likedPostIds: [],
  joinedGroupIds: [],
  hiddenPostIds: [],
  reports: [],
  createPost: (title, body, author, groupId, options) =>
    createPostData(title, body, author, groupId, options?.topicTags ?? []),
  voteOnPoll: async () => false,
  addReply: () => null,
  replyParents: {},
  myReactions: {},
  toggleReaction: () => undefined,
  myReactionFor: () => undefined,
  reactionTotalFor: (post) => reactionTotal(post, undefined),
  postExtras: {},
  extrasFor: () => undefined,
  sharePost: () => null,
  shareCounts: {},
  shareCountFor: () => 0,
  savedPostIds: [],
  toggleSavePost: () => undefined,
  isSaved: () => false,
  followedAuthorKeys: [],
  toggleFollowAuthor: () => undefined,
  isFollowingAuthor: () => false,
  notifications: [],
  unreadNotifications: 0,
  markNotificationRead: () => undefined,
  markAllNotificationsRead: () => undefined,
  clearNotifications: () => undefined,
  moderationStatus: {},
  setModerationStatus: () => undefined,
  dismissReport: () => undefined,
  syncQueue: [],
  deleteReply: () => undefined,
  toggleJoinGroup: () => undefined,
  isJoinedGroup: () => false,
  hidePost: () => undefined,
  unhidePost: () => undefined,
  isHidden: () => false,
  reportPost: () => undefined,
  isReported: () => false,
  toggleLike: () => undefined,
  isLiked: () => false,
  effectiveLikesFor: (post) => effectiveLikes(post, []),
  replyCountFor: (post) => replyCount(post, []),
  deleteUserPost: () => undefined,
  isUserPost: () => false,
  clearMyActivity: () => undefined,
};

/** Read-only-safe forum access for screens rendered outside the provider (tests, previews). */
export function useForumOptional(): ForumContextValue {
  return useContext(ForumContext) ?? EMPTY_FORUM;
}
