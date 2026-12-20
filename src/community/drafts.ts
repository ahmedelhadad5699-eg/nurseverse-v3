/**
 * NurseVerse V3 — community composer drafts, reply drafts and own-post
 * edits (Front A). Device-only by design and labelled as such in the
 * UI: the community backend has no drafts/edits table, so nothing here
 * claims to sync. Only the learner's own words are stored — no sample
 * drafts, no invented posts.
 *
 * One AsyncStorage key holds all three so export/erasure cover them
 * together (registered in state/localData.ts). A tiny in-module store
 * with subscribers lets ForumScreen (search over edited text) and
 * every PostCard (Forum + Community) see the same edits without
 * touching ForumContext.
 */
import { useEffect, useState } from 'react';
import type { ForumPost } from '../data/types';
import { POST_BODY_MAX, POST_TITLE_MAX, REPLY_BODY_MAX } from './moderation';
import { validateImageUri } from './social';

/** AsyncStorage key for drafts/reply-drafts/post-edits (device-only). */
export const FORUM_DRAFTS_STORAGE_KEY = '@nurseverse/forum/drafts/v1';

export const MAX_POST_DRAFTS = 10;
export const MAX_REPLY_DRAFTS = 50;
export const MAX_POST_EDITS = 100;

export interface PostDraft {
  id: string;
  title: string;
  body: string;
  /** Specialty group tag (specialty:<track>) or undefined = general feed. */
  groupId?: string;
  /** Raw comma-separated topic-tags text, exactly as typed. */
  tagsText: string;
  imageUri?: string;
  updatedAtISO: string;
}

export interface PostEdit {
  postId: string;
  title: string;
  body: string;
  editedAtISO: string;
}

export interface DraftStore {
  drafts: PostDraft[];
  /** Unsent comment text per post id. */
  replyDrafts: Record<string, string>;
  /** Device-local edits of my own on-device posts, per post id. */
  edits: Record<string, PostEdit>;
}

export const EMPTY_DRAFT_STORE: DraftStore = { drafts: [], replyDrafts: {}, edits: {} };

type AsyncStorageLike = {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
};

function getStorage(): AsyncStorageLike {
  // Lazy require, same pattern as bookmarks.ts: keeps pure-logic tests
  // importable without the native AsyncStorage module.

  const mod = require('@react-native-async-storage/async-storage');
  return (mod.default ?? mod) as AsyncStorageLike;
}

function cleanText(value: unknown, max: number): string {
  return typeof value === 'string' ? value.slice(0, max) : '';
}

function isValidISO(value: unknown): value is string {
  return typeof value === 'string' && Number.isFinite(Date.parse(value));
}

/** A draft worth keeping: some real typed content, not just whitespace. */
export function isMeaningfulDraft(
  draft: Pick<PostDraft, 'title' | 'body' | 'tagsText' | 'imageUri'>,
): boolean {
  return Boolean(
    draft.title.trim() || draft.body.trim() || draft.tagsText.trim() || draft.imageUri,
  );
}

function sanitizeDraft(value: unknown): PostDraft | null {
  if (typeof value !== 'object' || value === null) return null;
  const d = value as Partial<PostDraft>;
  if (typeof d.id !== 'string' || !d.id) return null;
  const imageUri =
    typeof d.imageUri === 'string' && validateImageUri(d.imageUri).ok ? d.imageUri : undefined;
  const draft: PostDraft = {
    id: d.id.slice(0, 80),
    title: cleanText(d.title, POST_TITLE_MAX),
    body: cleanText(d.body, POST_BODY_MAX),
    groupId:
      typeof d.groupId === 'string' && d.groupId.startsWith('specialty:')
        ? d.groupId.slice(0, 80)
        : undefined,
    tagsText: cleanText(d.tagsText, 120),
    imageUri,
    updatedAtISO: isValidISO(d.updatedAtISO) ? d.updatedAtISO : new Date(0).toISOString(),
  };
  return isMeaningfulDraft(draft) ? draft : null;
}

function sanitizeEdit(postId: string, value: unknown): PostEdit | null {
  if (typeof value !== 'object' || value === null) return null;
  const e = value as Partial<PostEdit>;
  const title = cleanText(e.title, POST_TITLE_MAX).trim();
  const body = cleanText(e.body, POST_BODY_MAX).trim();
  if (!title || !body) return null;
  return {
    postId,
    title,
    body,
    editedAtISO: isValidISO(e.editedAtISO) ? e.editedAtISO : new Date(0).toISOString(),
  };
}

/** Parse a stored value; anything malformed reads as an empty store. */
export function parseDraftStore(raw: string | null | undefined): DraftStore {
  if (!raw) return EMPTY_DRAFT_STORE;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) return EMPTY_DRAFT_STORE;
    const p = parsed as Partial<DraftStore>;
    const drafts: PostDraft[] = [];
    const seen = new Set<string>();
    for (const entry of Array.isArray(p.drafts) ? p.drafts : []) {
      const draft = sanitizeDraft(entry);
      if (draft && !seen.has(draft.id)) {
        seen.add(draft.id);
        drafts.push(draft);
      }
      if (drafts.length >= MAX_POST_DRAFTS) break;
    }
    drafts.sort((a, b) => b.updatedAtISO.localeCompare(a.updatedAtISO));

    const replyDrafts: Record<string, string> = {};
    if (p.replyDrafts && typeof p.replyDrafts === 'object') {
      for (const [postId, text] of Object.entries(p.replyDrafts)) {
        const cleaned = cleanText(text, REPLY_BODY_MAX);
        if (postId && cleaned.trim()) replyDrafts[postId] = cleaned;
        if (Object.keys(replyDrafts).length >= MAX_REPLY_DRAFTS) break;
      }
    }

    const edits: Record<string, PostEdit> = {};
    if (p.edits && typeof p.edits === 'object') {
      for (const [postId, value] of Object.entries(p.edits)) {
        const edit = postId ? sanitizeEdit(postId, value) : null;
        if (edit) edits[postId] = edit;
        if (Object.keys(edits).length >= MAX_POST_EDITS) break;
      }
    }
    return { drafts, replyDrafts, edits };
  } catch {
    return EMPTY_DRAFT_STORE;
  }
}

export function serializeDraftStore(store: DraftStore): string {
  return JSON.stringify({ version: 1, ...parseDraftStore(JSON.stringify(store)) });
}

/** Insert/update a draft (newest first, capped). Empty drafts are dropped. */
export function upsertDraft(store: DraftStore, draft: PostDraft): DraftStore {
  const clean = sanitizeDraft(draft);
  const rest = store.drafts.filter((d) => d.id !== draft.id);
  if (!clean) return { ...store, drafts: rest };
  return {
    ...store,
    drafts: [clean, ...rest]
      .sort((a, b) => b.updatedAtISO.localeCompare(a.updatedAtISO))
      .slice(0, MAX_POST_DRAFTS),
  };
}

export function removeDraft(store: DraftStore, draftId: string): DraftStore {
  return { ...store, drafts: store.drafts.filter((d) => d.id !== draftId) };
}

/** Set/clear one reply draft; whitespace-only text clears it. */
export function setReplyDraft(store: DraftStore, postId: string, text: string): DraftStore {
  const replyDrafts = { ...store.replyDrafts };
  const cleaned = cleanText(text, REPLY_BODY_MAX);
  if (!postId || !cleaned.trim()) delete replyDrafts[postId];
  else if (postId in replyDrafts || Object.keys(replyDrafts).length < MAX_REPLY_DRAFTS) {
    replyDrafts[postId] = cleaned;
  }
  return { ...store, replyDrafts };
}

/** Record/clear a device-local edit of my own post. */
export function setPostEdit(
  store: DraftStore,
  postId: string,
  title: string,
  body: string,
  editedAtISO = new Date().toISOString(),
): DraftStore {
  const edit = sanitizeEdit(postId, { title, body, editedAtISO });
  if (!edit) return store;
  const edits = { ...store.edits };
  if (!(postId in edits) && Object.keys(edits).length >= MAX_POST_EDITS) return store;
  edits[postId] = edit;
  return { ...store, edits };
}

export function removePostEdit(store: DraftStore, postId: string): DraftStore {
  if (!(postId in store.edits)) return store;
  const edits = { ...store.edits };
  delete edits[postId];
  return { ...store, edits };
}

/** The post as the learner edited it on this device (identity untouched). */
export function applyPostEdit(post: ForumPost, edits: Record<string, PostEdit>): ForumPost {
  const edit = edits[post.id];
  if (!edit || (edit.title === post.title && edit.body === post.body)) return post;
  return { ...post, title: edit.title, body: edit.body };
}

/** One-line preview for the drafts list: title, else first body words. */
export function draftPreview(draft: PostDraft): string {
  const text = draft.title.trim() || draft.body.trim().replace(/\s+/g, ' ');
  return text.length > 80 ? `${text.slice(0, 80)}…` : text || 'Untitled draft';
}

export function newDraftId(now = Date.now()): string {
  return `draft-${now}-${Math.floor(Math.random() * 100000)}`;
}

/* ------------------------------------------------------------------ */
/* Shared in-module store (ForumScreen + every PostCard)               */
/* ------------------------------------------------------------------ */

let cache: DraftStore | null = null;
let loadPromise: Promise<DraftStore> | null = null;
const listeners = new Set<(store: DraftStore) => void>();

function notify(): void {
  if (cache) for (const listener of listeners) listener(cache);
}

/** Load once per app run; corrupt/unavailable storage = honest empty. */
export async function loadDraftStore(storage?: AsyncStorageLike): Promise<DraftStore> {
  if (!storage && cache) return cache;
  if (!storage && loadPromise) return loadPromise;
  const run = (async () => {
    try {
      const store = storage ?? getStorage();
      return parseDraftStore(await store.getItem(FORUM_DRAFTS_STORAGE_KEY));
    } catch {
      return EMPTY_DRAFT_STORE;
    }
  })();
  if (!storage) loadPromise = run;
  const loaded = await run;
  if (!storage) {
    cache = loaded;
    loadPromise = null;
    notify();
  }
  return loaded;
}

/**
 * Apply a mutation to the shared store and persist it. Returns false
 * when the write failed (the in-memory copy still applies this run,
 * and the UI can say so) instead of throwing into the feed.
 */
export async function updateDraftStore(
  mutate: (store: DraftStore) => DraftStore,
  storage?: AsyncStorageLike,
): Promise<boolean> {
  const current = storage ? await loadDraftStore(storage) : await loadDraftStore();
  const next = parseDraftStore(serializeDraftStore(mutate(current)));
  if (!storage) {
    cache = next;
    notify();
  }
  try {
    const store = storage ?? getStorage();
    await store.setItem(FORUM_DRAFTS_STORAGE_KEY, serializeDraftStore(next));
    return true;
  } catch {
    return false;
  }
}

/** Test seam: forget the in-memory cache (storage itself is untouched). */
export function resetDraftStoreCacheForTests(): void {
  cache = null;
  loadPromise = null;
}

/** Live view of the shared store; loads on first use. */
export function useDraftStore(): DraftStore {
  const [store, setStore] = useState<DraftStore>(cache ?? EMPTY_DRAFT_STORE);
  useEffect(() => {
    let cancelled = false;
    const listener = (next: DraftStore) => {
      if (!cancelled) setStore(next);
    };
    listeners.add(listener);
    void loadDraftStore().then((loaded) => {
      if (!cancelled) setStore(loaded);
    });
    return () => {
      cancelled = true;
      listeners.delete(listener);
    };
  }, []);
  return store;
}
