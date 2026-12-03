/**
 * NurseVerse V3 — Forum state (on-device only).
 *
 * Seed posts from src/data/forum.ts are read-only sample content.
 * Only posts the user creates, their replies, and their likes are
 * stored — in AsyncStorage on this device. There is no cloud sync,
 * no server, and seed posts are never edited or deleted.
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

export const FORUM_STORAGE_KEY = '@nurseverse/forum/v1';

/**
 * Pure helper: build a new user post. Throws when the title or body
 * is empty (whitespace only counts as empty).
 */
export function createPostData(
  title: string,
  body: string,
  author = 'You',
): ForumPost {
  if (!title || title.trim().length === 0) {
    throw new Error('Title is required.');
  }
  if (!body || body.trim().length === 0) {
    throw new Error('Post body is required.');
  }
  return {
    id: `user-${Date.now()}`,
    author,
    role: 'Member',
    timeAgo: 'Just now',
    title: title.trim(),
    body: body.trim(),
    likes: 0,
    comments: 0,
    tags: [],
  };
}

/** Pure helper: toggle an id in a list (add if absent, remove if present). */
export function toggleLikeInList(list: string[], id: string): string[] {
  return list.includes(id) ? list.filter((item) => item !== id) : [...list, id];
}

/** Pure helper: a post's displayed likes = seed likes + 1 when the user liked it. */
export function effectiveLikes(post: ForumPost, likedPostIds: string[]): number {
  return post.likes + (likedPostIds.includes(post.id) ? 1 : 0);
}

/** Pure helper: displayed comment count = seed comments + the user's replies. */
export function replyCount(post: ForumPost, userReplies: ForumReply[]): number {
  return post.comments + userReplies.length;
}

/** Pure helper: build a reply. Throws when the body is empty. */
export function createReplyData(body: string, author = 'You'): ForumReply {
  if (!body || body.trim().length === 0) {
    throw new Error('Reply body is required.');
  }
  return {
    id: `reply-${Date.now()}-${Math.floor(Math.random() * 100000)}`,
    author,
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
  createPost: (title: string, body: string, author?: string) => ForumPost;
  addReply: (postId: string, body: string, author?: string) => ForumReply | null;
  toggleLike: (postId: string) => void;
  isLiked: (postId: string) => boolean;
  effectiveLikesFor: (post: ForumPost) => number;
  replyCountFor: (post: ForumPost) => number;
  /** Deletes a user-created post only; seed posts are never deleted. */
  deleteUserPost: (postId: string) => void;
  isUserPost: (postId: string) => boolean;
  /** Owner console: wipes every local post, reply and like. Seed posts stay. */
  clearMyActivity: () => void;
}

const ForumContext = createContext<ForumContextValue | null>(null);

interface PersistedForum {
  userPosts: ForumPost[];
  replies: Record<string, ForumReply[]>;
  likedPostIds: string[];
}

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
      likedPostIds: Array.isArray(p.likedPostIds)
        ? p.likedPostIds.filter((id): id is string => typeof id === 'string')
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
          JSON.stringify({ userPosts, replies, likedPostIds }),
        );
      } catch {
        // Storage unavailable — state stays in memory only.
      }
    })();
  }, [userPosts, replies, likedPostIds]);

  const createPost = useCallback((title: string, body: string, author = 'You'): ForumPost => {
    const post = createPostData(title, body, author);
    setUserPosts((prev) => [post, ...prev]);
    return post;
  }, []);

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
    // Drop that post's replies and like too (only user posts can be deleted).
    setReplies((prev) => {
      if (!(postId in prev)) return prev;
      const next = { ...prev };
      delete next[postId];
      return next;
    });
    setLikedPostIds((prev) => prev.filter((id) => id !== postId));
  }, []);

  const isUserPost = useCallback(
    (postId: string) => userPosts.some((p) => p.id === postId),
    [userPosts],
  );

  const clearMyActivity = useCallback(() => {
    setUserPosts([]);
    setReplies({});
    setLikedPostIds([]);
  }, []);

  const value = useMemo<ForumContextValue>(
    () => ({
      loaded,
      userPosts,
      replies,
      likedPostIds,
      createPost,
      addReply,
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
      createPost,
      addReply,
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
