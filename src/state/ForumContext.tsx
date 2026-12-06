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
  setRemotePostHidden,
  unlikeRemotePost,
  type CommunityResult,
} from '../community/remote';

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
    // A specialty group id (specialty:<trackId>) is the post's group.
    tags: groupId ? [groupId] : [],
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
  createPost: (title: string, body: string, author?: string, groupId?: string) => ForumPost;
  addReply: (postId: string, body: string, author?: string) => ForumReply | null;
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
  /** Owner console: wipes every local post, reply, like, group join, hide and report. */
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
}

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

function parsePersisted(raw: string | null): PersistedForum | null {
  if (!raw) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) return null;
    const p = parsed as Partial<PersistedForum>;
    const replies: Record<string, ForumReply[]> = {};
    if (p.replies && typeof p.replies === 'object') {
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
    return {
      userPosts: Array.isArray(p.userPosts) ? p.userPosts.filter(isForumPost) : [],
      replies,
      likedPostIds: stringList(p.likedPostIds),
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
  } catch {
    return null;
  }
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
  const [syncStatus, setSyncStatus] = useState<ForumSyncStatus>('local-only');
  const [syncMessage, setSyncMessage] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);
  const hasLoadedRef = useRef(false);
  const stateRef = useRef({ userPosts, replies, likedPostIds, joinedGroupIds, hiddenPostIds, reports });
  stateRef.current = { userPosts, replies, likedPostIds, joinedGroupIds, hiddenPostIds, reports };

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
    setReports((prev) =>
      prev.map((r) => (r.postId === localId ? { ...r, postId: remoteId } : r)),
    );
  }, []);

  const remapReplyId = useCallback((postId: string, localId: string, remoteId: string) => {
    if (localId === remoteId) return;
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
      const created = await createRemotePost({
        title: post.title,
        body: post.body,
        groupSlug: post.tags[0] ? groupSlugFromGroupId(post.tags[0]) : null,
      });
      if (!created.ok) {
        allOk = false;
        continue;
      }
      remapPostId(post.id, created.data.id);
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
    if (allOk) {
      setSyncStatus('synced');
      setSyncMessage(null);
    } else {
      setSyncStatus('unavailable');
      setSyncMessage(
        'Some community activity could not sync yet. It stays saved on this device and will retry.',
      );
    }
  }, [noteSync, pushLocalReplies, remapPostId]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const persisted = parsePersisted(await AsyncStorage.getItem(FORUM_STORAGE_KEY));
        if (!cancelled && persisted) {
          setUserPosts(persisted.userPosts);
          setReplies(persisted.replies);
          setLikedPostIds(persisted.likedPostIds);
          setJoinedGroupIds(persisted.joinedGroupIds);
          setHiddenPostIds(persisted.hiddenPostIds);
          setReports(persisted.reports);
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
    (async () => {
      try {
        await AsyncStorage.setItem(
          FORUM_STORAGE_KEY,
          JSON.stringify({ userPosts, replies, likedPostIds, joinedGroupIds, hiddenPostIds, reports }),
        );
      } catch {
        // Storage unavailable — state stays in memory only.
      }
    })();
  }, [userPosts, replies, likedPostIds, joinedGroupIds, hiddenPostIds, reports]);

  const createPost = useCallback(
    (title: string, body: string, author = 'You', groupId?: string): ForumPost => {
      const post = createPostData(title, body, author, groupId);
      setUserPosts((prev) => [post, ...prev]);
      // Local first; push after. On success the post adopts its
      // server id, on failure it simply stays on this device.
      void (async () => {
        const result = await createRemotePost({
          title: post.title,
          body: post.body,
          groupSlug: groupId ? groupSlugFromGroupId(groupId) : null,
        });
        if (noteSync(result) && result.ok) {
          remapPostId(post.id, result.data.id);
          await pushLocalReplies(result.data.id, stateRef.current.replies[post.id] ?? []);
        }
      })();
      return post;
    },
    [noteSync, pushLocalReplies, remapPostId],
  );

  const addReply = useCallback(
    (postId: string, body: string, author = 'You'): ForumReply | null => {
      if (!postId) return null;
      let reply: ForumReply;
      try {
        reply = createReplyData(body, author);
      } catch {
        return null;
      }
      setReplies((prev) => ({ ...prev, [postId]: [...(prev[postId] ?? []), reply] }));
      if (isRemoteId(postId)) {
        void (async () => {
          const result = await createRemoteReply(postId, reply.body);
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
      const own = (stateRef.current.replies[postId] ?? []).some(
        (r) => r.id === replyId && r.mine !== false,
      );
      if (!own) return;
      setReplies((prev) => {
        const list = prev[postId];
        if (!list || !list.some((r) => r.id === replyId)) return prev;
        return { ...prev, [postId]: list.filter((r) => r.id !== replyId) };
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

  const isHidden = useCallback(
    (postId: string) => hiddenPostIds.includes(postId),
    [hiddenPostIds],
  );

  const reportPost = useCallback(
    (postId: string, reason: ReportReason) => {
      if (!postId || !isReportReason(reason)) return;
      setReports((prev) =>
        upsertReport(prev, { postId, reason, reportedAtISO: new Date().toISOString() }),
      );
      hidePost(postId);
      // Sent to moderators only when the post exists server-side and
      // sync succeeds; otherwise the report stays recorded here.
      if (isRemoteId(postId)) {
        void reportRemotePost(postId, reason).then(noteSync);
      }
    },
    [hidePost, noteSync],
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
      if (isRemoteId(postId)) {
        void (liking ? likeRemotePost(postId) : unlikeRemotePost(postId)).then(noteSync);
      }
    },
    [noteSync],
  );

  const isLiked = useCallback(
    (postId: string) => likedPostIds.includes(postId),
    [likedPostIds],
  );

  const effectiveLikesFor = useCallback(
    (post: ForumPost) => effectiveLikes(post, likedPostIds),
    [likedPostIds],
  );

  // Merged reply view: own on-device replies first, then pulled
  // server replies not already held locally.
  const mergedReplies = useMemo<Record<string, ForumReply[]>>(() => {
    const merged: Record<string, ForumReply[]> = { ...replies };
    for (const [postId, list] of Object.entries(remoteReplies)) {
      const localIds = new Set((merged[postId] ?? []).map((r) => r.id));
      merged[postId] = [
        ...(merged[postId] ?? []),
        ...list.filter((r) => !localIds.has(r.id)),
      ];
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
      if (isRemoteId(postId)) {
        void deleteRemotePost(postId).then(noteSync);
      }
    },
    [noteSync, remotePosts],
  );

  const clearMyActivity = useCallback(() => {
    // Local wipe only (owner console): server rows are not deleted
    // here, and other learners' posts return on the next sync.
    setUserPosts([]);
    setReplies({});
    setRemotePosts([]);
    setRemoteReplies({});
    setLikedPostIds([]);
    setJoinedGroupIds([]);
    setHiddenPostIds([]);
    setReports([]);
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
      addReply,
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
      addReply,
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
  createPost: (title, body, author, groupId) => createPostData(title, body, author, groupId),
  addReply: () => null,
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
