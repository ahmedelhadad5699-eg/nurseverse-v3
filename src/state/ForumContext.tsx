/**
 * NurseVerse V3 — Forum state (on-device only).
 *
 * Phase 3 (goal 5): only posts the learner creates are shown — the old
 * seed/demo posts (invented authors, like and comment counts) are no
 * longer rendered anywhere in Community/Forum. Posts, replies, likes,
 * joined specialty groups, hidden posts and reports are stored in
 * AsyncStorage on this device. There is no cloud sync yet: the server
 * tables live in db/schema-v5.4-community-competitions.sql, which
 * Ahmed applies manually. Moderation validation (empty / over-limit /
 * profanity / link spam) runs here before anything is stored, via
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
  userPosts: ForumPost[];
  replies: Record<string, ForumReply[]>;
  likedPostIds: string[];
  /** Specialty group ids (specialty:<trackId>) the learner joined on this device. */
  joinedGroupIds: string[];
  /** Posts hidden by the learner (moderation); hidden posts are not rendered in feeds. */
  hiddenPostIds: string[];
  /** Reports recorded on this device; sent nowhere until the backend migration is applied. */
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
  const [likedPostIds, setLikedPostIds] = useState<string[]>([]);
  const [joinedGroupIds, setJoinedGroupIds] = useState<string[]>([]);
  const [hiddenPostIds, setHiddenPostIds] = useState<string[]>([]);
  const [reports, setReports] = useState<PostReport[]>([]);
  const [loaded, setLoaded] = useState(false);
  const hasLoadedRef = useRef(false);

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
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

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
      return post;
    },
    [],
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
      return reply;
    },
    [],
  );

  const deleteReply = useCallback((postId: string, replyId: string) => {
    setReplies((prev) => {
      const list = prev[postId];
      if (!list || !list.some((r) => r.id === replyId)) return prev;
      return { ...prev, [postId]: list.filter((r) => r.id !== replyId) };
    });
  }, []);

  const toggleJoinGroup = useCallback((groupId: string) => {
    if (!groupId) return;
    setJoinedGroupIds((prev) => toggleLikeInList(prev, groupId));
  }, []);

  const isJoinedGroup = useCallback(
    (groupId: string) => joinedGroupIds.includes(groupId),
    [joinedGroupIds],
  );

  const hidePost = useCallback((postId: string) => {
    if (!postId) return;
    setHiddenPostIds((prev) => (prev.includes(postId) ? prev : [...prev, postId]));
  }, []);

  const unhidePost = useCallback((postId: string) => {
    setHiddenPostIds((prev) => prev.filter((id) => id !== postId));
  }, []);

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
    },
    [hidePost],
  );

  const isReported = useCallback(
    (postId: string) => reports.some((r) => r.postId === postId),
    [reports],
  );

  const toggleLike = useCallback((postId: string) => {
    if (!postId) return;
    setLikedPostIds((prev) => toggleLikeInList(prev, postId));
  }, []);

  const isLiked = useCallback(
    (postId: string) => likedPostIds.includes(postId),
    [likedPostIds],
  );

  const effectiveLikesFor = useCallback(
    (post: ForumPost) => effectiveLikes(post, likedPostIds),
    [likedPostIds],
  );

  const replyCountFor = useCallback(
    (post: ForumPost) => replyCount(post, replies[post.id] ?? []),
    [replies],
  );

  const deleteUserPost = useCallback((postId: string) => {
    setUserPosts((prev) => {
      if (!prev.some((p) => p.id === postId)) return prev;
      return prev.filter((p) => p.id !== postId);
    });
    // Drop that post's replies, like, hide and report too.
    setReplies((prev) => {
      if (!(postId in prev)) return prev;
      const next = { ...prev };
      delete next[postId];
      return next;
    });
    setLikedPostIds((prev) => prev.filter((id) => id !== postId));
    setHiddenPostIds((prev) => prev.filter((id) => id !== postId));
    setReports((prev) => prev.filter((r) => r.postId !== postId));
  }, []);

  const isUserPost = useCallback(
    (postId: string) => userPosts.some((p) => p.id === postId),
    [userPosts],
  );

  const clearMyActivity = useCallback(() => {
    setUserPosts([]);
    setReplies({});
    setLikedPostIds([]);
    setJoinedGroupIds([]);
    setHiddenPostIds([]);
    setReports([]);
  }, []);

  const value = useMemo<ForumContextValue>(
    () => ({
      loaded,
      userPosts,
      replies,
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
      replies,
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
  replies: {},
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
