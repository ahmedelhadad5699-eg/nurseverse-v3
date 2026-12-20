/**
 * NurseVerse V3 — community sync client (Phase 4, goal 5).
 *
 * Typed Supabase calls for the tables in
 * db/schema-v5.4-community-competitions.sql (community_groups,
 * community_group_members, forum_posts, forum_replies, forum_likes,
 * forum_reports). That SQL is written but NOT applied yet — Ahmed
 * applies it manually in the Supabase dashboard. Until then every
 * call here fails honestly with reason 'backend-unavailable' (the
 * tables do not exist server-side) and the app stays local-only.
 *
 * Rules, same as src/backend/progressSync.ts:
 * - Local-first: callers keep their AsyncStorage data whatever happens
 *   here. Nothing in this module touches local state.
 * - Never throw into the UI, never fake success: every call resolves
 *   to { ok: true, data } or { ok: false, reason, message }.
 * - Signed-out or unconfigured backend is a failure result, not a
 *   crash and not a silent "synced".
 * - Row Level Security does the real authorization server-side
 *   (anon revoked, writes only for auth.uid()); this client only ever
 *   sends the signed-in user's own id.
 *
 * The optional `deps` parameter is the test seam: tests inject a mock
 * Supabase client and user id instead of the real session.
 */

import type { SupabaseClient } from '@supabase/supabase-js';
import { getSupabase } from '../backend/supabase';
import type { ForumPost, ForumReply } from '../data/types';
import { GROUP_TAG_PREFIX, groupIdForTrack } from './groups';
import {
  isReportReason,
  POST_BODY_MAX,
  POST_TITLE_MAX,
  REPLY_BODY_MAX,
  validatePost,
  validateReply,
  type ReportReason,
} from './moderation';
import { sanitizeUserText } from '../security/contentSanitize';
import { isReactionKind, type ReactionKind } from './social';
import {
  derivePostType,
  isPostType,
  postTypeTag,
  validatePollOptions,
  type PostType,
} from './postTypes';

export type CommunityFailureReason =
  /** No Supabase URL/key in this build. */
  | 'not-configured'
  /** Backend configured but nobody is signed in. */
  | 'not-signed-in'
  /** Tables missing (v5.4 not applied yet) or server unreachable. */
  | 'backend-unavailable'
  /** Server refused the row (RLS, constraint, FK). */
  | 'refused'
  /** Bad input caught before any network call (incl. local-only ids). */
  | 'invalid';

export type CommunityResult<T> =
  { ok: true; data: T } | { ok: false; reason: CommunityFailureReason; message: string };

export interface CommunityRemoteDeps {
  /** undefined = real client from getSupabase(); null = not configured. */
  client?: SupabaseClient | null;
  /** undefined = read the session; null = signed out. */
  userId?: string | null;
}

export interface RemoteCommunityGroup {
  slug: string;
  name: string;
  nameAr: string;
}

export interface RemoteForumPost {
  id: string;
  authorId: string;
  /** True when the signed-in user wrote it. */
  mine: boolean;
  groupSlug: string | null;
  title: string;
  body: string;
  hidden: boolean;
  createdAtISO: string;
  /** Total likes recorded server-side (0 when the likes read failed). */
  likeCount: number;
  likedByMe: boolean;
  imageUrl?: string | null;
  videoUrl?: string | null;
  feeling?: string | null;
  tags?: string[];
  authorName?: string;
  /**
   * v97 post type. Derived from the `type:<type>` tag (and post_type
   * when the row carries it) — POST_SELECT deliberately does NOT name
   * post_type, so reads keep working before db/schema-v5.9 is applied.
   */
  postType: PostType;
  /** Poll option labels as created (createRemotePost only). */
  pollOptions?: string[];
  /** Server poll-option row ids aligned with pollOptions, when synced. */
  pollOptionIds?: string[];
  /**
   * True only when the option rows really landed server-side. False
   * pre-migration: the post still published, the poll stays on-device.
   */
  pollSynced?: boolean;
}

export interface RemotePollOption {
  id: string;
  label: string;
  position: number;
  /** Real server vote rows for this option. */
  votes: number;
}

export interface RemotePoll {
  postId: string;
  options: RemotePollOption[];
  totalVotes: number;
  /** Option id I voted for, or null when I have not voted. */
  myVote: string | null;
  /** Index into options of my vote, or null. */
  myVoteIndex: number | null;
}

export interface RemoteForumReply {
  id: string;
  postId: string;
  authorId: string;
  mine: boolean;
  body: string;
  hidden: boolean;
  createdAtISO: string;
}

export interface RemoteForumFeed {
  posts: RemoteForumPost[];
  repliesByPost: Record<string, RemoteForumReply[]>;
  myLikedPostIds: string[];
  myGroupSlugs: string[];
}

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Server rows have uuid ids; on-device posts ('user-…') do not. */
export function isRemoteId(id: string): boolean {
  return UUID_PATTERN.test((id ?? '').trim());
}

/** Local group id 'specialty:icu' -> server slug 'icu'. Null when not a group id. */
export function groupSlugFromGroupId(groupId: string): string | null {
  const value = (groupId ?? '').trim();
  if (!value.startsWith(GROUP_TAG_PREFIX)) return null;
  const slug = value.slice(GROUP_TAG_PREFIX.length).trim();
  return slug.length > 0 ? slug : null;
}

export function groupIdFromSlug(slug: string): string {
  return groupIdForTrack(slug);
}

function fail<T>(reason: CommunityFailureReason, message: string): CommunityResult<T> {
  return { ok: false, reason, message };
}

interface PgErrorLike {
  code?: string;
  message?: string;
}

/**
 * Map a PostgREST/Postgres error to an honest reason. A missing table
 * (v5.4 not applied) is 'backend-unavailable', never a fake success
 * and never confused with an RLS refusal.
 */
export function classifyCommunityError(error: PgErrorLike | null | undefined): {
  reason: CommunityFailureReason;
  message: string;
} {
  const message = error?.message ?? 'The community server refused the request.';
  const code = error?.code ?? '';
  if (
    code === 'PGRST205' || // table not in schema cache
    code === 'PGRST204' || // column not in schema cache
    code === '42P01' || // undefined_table
    code === '42703' || // undefined_column
    /could not find the table|does not exist|schema cache/i.test(message)
  ) {
    return {
      reason: 'backend-unavailable',
      message:
        'The community backend is not switched on yet (its tables do not exist on the server). Your posts stay on this device.',
    };
  }
  return { reason: 'refused', message };
}

/**
 * True when the server rejected a write only because a column does not
 * exist yet (db/schema-v5.9 not applied). createRemotePost retries the
 * insert without post_type on exactly this error — never on an RLS or
 * constraint refusal, which must stay an honest failure.
 */
export function isMissingColumnError(error: PgErrorLike | null | undefined): boolean {
  if (!error) return false;
  const code = error.code ?? '';
  const message = error.message ?? '';
  return (
    code === 'PGRST204' ||
    code === '42703' ||
    /could not find the '[^']+' column|column .* does not exist/i.test(message)
  );
}

type Resolved =
  | { ok: true; client: SupabaseClient; userId: string }
  | { ok: false; reason: CommunityFailureReason; message: string };

async function resolve(deps: CommunityRemoteDeps): Promise<Resolved> {
  const client = deps.client === undefined ? await getSupabase() : deps.client;
  if (!client) {
    return {
      ok: false,
      reason: 'not-configured',
      message: 'The backend is not configured in this build. Community stays on this device.',
    };
  }
  if (deps.userId !== undefined) {
    if (!deps.userId) {
      return {
        ok: false,
        reason: 'not-signed-in',
        message: 'Sign in to sync the community. Until then posts stay on this device.',
      };
    }
    return { ok: true, client, userId: deps.userId };
  }
  try {
    const { data, error } = await client.auth.getSession();
    const userId = error ? null : (data.session?.user?.id ?? null);
    if (!userId) {
      return {
        ok: false,
        reason: 'not-signed-in',
        message: 'Sign in to sync the community. Until then posts stay on this device.',
      };
    }
    return { ok: true, client, userId };
  } catch {
    return {
      ok: false,
      reason: 'backend-unavailable',
      message: 'Could not reach the community server. Your posts stay on this device.',
    };
  }
}

/** Run one guarded call: resolve session, then fn; any throw becomes a failure. */
async function guarded<T>(
  deps: CommunityRemoteDeps,
  fn: (client: SupabaseClient, userId: string) => Promise<CommunityResult<T>>,
): Promise<CommunityResult<T>> {
  const resolved = await resolve(deps);
  if (!resolved.ok) return fail(resolved.reason, resolved.message);
  try {
    return await fn(resolved.client, resolved.userId);
  } catch (e) {
    return fail(
      'backend-unavailable',
      e instanceof Error
        ? `Could not reach the community server (${e.message}). Your posts stay on this device.`
        : 'Could not reach the community server. Your posts stay on this device.',
    );
  }
}

const UNIQUE_VIOLATION = '23505';

/* ------------------------------------------------------------------ */
/* Groups + membership                                                 */
/* ------------------------------------------------------------------ */

export async function fetchCommunityGroups(
  deps: CommunityRemoteDeps = {},
): Promise<CommunityResult<RemoteCommunityGroup[]>> {
  return guarded(deps, async (client) => {
    const { data, error } = await client
      .from('community_groups')
      .select('slug,name,name_ar')
      .order('slug', { ascending: true });
    if (error) {
      const c = classifyCommunityError(error);
      return fail(c.reason, c.message);
    }
    return {
      ok: true,
      data: (data ?? []).map((row: { slug: string; name: string; name_ar: string }) => ({
        slug: row.slug,
        name: sanitizeUserText(row.name, { maxLength: 120, singleLine: true }),
        nameAr: sanitizeUserText(row.name_ar ?? '', { maxLength: 120, singleLine: true }),
      })),
    };
  });
}

export async function fetchMyGroupSlugs(
  deps: CommunityRemoteDeps = {},
): Promise<CommunityResult<string[]>> {
  return guarded(deps, async (client, userId) => {
    const { data, error } = await client
      .from('community_group_members')
      .select('group_slug')
      .eq('user_id', userId);
    if (error) {
      const c = classifyCommunityError(error);
      return fail(c.reason, c.message);
    }
    return {
      ok: true,
      data: (data ?? []).map((row: { group_slug: string }) => row.group_slug),
    };
  });
}

export async function joinRemoteGroup(
  slug: string,
  deps: CommunityRemoteDeps = {},
): Promise<CommunityResult<{ slug: string; alreadyMember: boolean }>> {
  const clean = (slug ?? '').trim();
  if (!clean) return fail('invalid', 'No group was given to join.');
  return guarded(deps, async (client, userId) => {
    const { error } = await client
      .from('community_group_members')
      .insert({ group_slug: clean, user_id: userId });
    if (error) {
      if (error.code === UNIQUE_VIOLATION) {
        return { ok: true, data: { slug: clean, alreadyMember: true } };
      }
      const c = classifyCommunityError(error);
      return fail(c.reason, c.message);
    }
    return { ok: true, data: { slug: clean, alreadyMember: false } };
  });
}

export async function leaveRemoteGroup(
  slug: string,
  deps: CommunityRemoteDeps = {},
): Promise<CommunityResult<{ slug: string }>> {
  const clean = (slug ?? '').trim();
  if (!clean) return fail('invalid', 'No group was given to leave.');
  return guarded(deps, async (client, userId) => {
    const { error } = await client
      .from('community_group_members')
      .delete()
      .eq('group_slug', clean)
      .eq('user_id', userId);
    if (error) {
      const c = classifyCommunityError(error);
      return fail(c.reason, c.message);
    }
    return { ok: true, data: { slug: clean } };
  });
}

/* ------------------------------------------------------------------ */
/* Posts                                                               */
/* ------------------------------------------------------------------ */

interface PostRow {
  id: string;
  author_id: string;
  group_slug: string | null;
  title: string;
  body: string;
  hidden: boolean;
  created_at: string;
  image_url?: string | null;
  video_url?: string | null;
  feeling?: string | null;
  tags?: string[];
  post_type?: string | null;
}

// v97 resilience: post_type is NOT in this select. Naming a column that
// does not exist yet (db/schema-v5.9 unapplied) would fail every feed
// read; the type is derived from the `type:<type>` tag instead, which
// createRemotePost always writes alongside post_type.
const POST_SELECT =
  'id,author_id,group_slug,title,body,hidden,created_at,image_url,video_url,feeling,tags';

function mapPost(
  row: PostRow,
  userId: string,
  likeCount = 0,
  likedByMe = false,
  knownPostType?: PostType,
): RemoteForumPost {
  return {
    id: row.id,
    authorId: row.author_id,
    mine: row.author_id === userId,
    groupSlug: row.group_slug ?? null,
    title: row.title,
    body: row.body,
    hidden: Boolean(row.hidden),
    createdAtISO: row.created_at,
    likeCount,
    likedByMe,
    imageUrl: row.image_url,
    videoUrl: row.video_url,
    feeling: row.feeling,
    tags: row.tags || [],
    postType: knownPostType ?? derivePostType({ tags: row.tags ?? [], post_type: row.post_type }),
  };
}

/**
 * Newest visible posts (RLS hides others' hidden posts). Like counts
 * come from forum_likes; if that read fails the posts still return
 * with likeCount 0 — an undercount, never an invented number.
 */
export async function fetchForumPosts(
  options: { groupSlug?: string; limit?: number } = {},
  deps: CommunityRemoteDeps = {},
): Promise<CommunityResult<RemoteForumPost[]>> {
  return guarded(deps, async (client, userId) => {
    let query = client
      .from('forum_posts')
      .select(POST_SELECT)
      .order('created_at', { ascending: false })
      .limit(Math.max(1, Math.min(options.limit ?? 100, 200)));
    if (options.groupSlug) query = query.eq('group_slug', options.groupSlug);
    const { data, error } = await query;
    if (error) {
      const c = classifyCommunityError(error);
      return fail(c.reason, c.message);
    }
    const rows = (data ?? []) as PostRow[];
    const likeCounts = new Map<string, number>();
    const likedByMe = new Set<string>();
    if (rows.length > 0) {
      const likes = await client
        .from('forum_likes')
        .select('post_id,user_id')
        .in(
          'post_id',
          rows.map((r) => r.id),
        )
        .limit(5000);
      if (!likes.error) {
        for (const like of (likes.data ?? []) as { post_id: string; user_id: string }[]) {
          likeCounts.set(like.post_id, (likeCounts.get(like.post_id) ?? 0) + 1);
          if (like.user_id === userId) likedByMe.add(like.post_id);
        }
      }
    }
    const profs = await client
      .from('public_profiles')
      .select('id,display_name')
      .in('id', [...new Set(rows.map((r) => r.author_id))]);
    const names = new Map(
      ((profs.data || []) as { id: string; display_name: string }[]).map((x) => [
        x.id,
        x.display_name,
      ]),
    );
    return {
      ok: true,
      data: rows.map((row) => ({
        ...mapPost(row, userId, likeCounts.get(row.id) ?? 0, likedByMe.has(row.id)),
        authorName: names.get(row.author_id),
      })),
    };
  });
}

export async function createRemotePost(
  input: {
    title: string;
    body: string;
    groupSlug?: string | null;
    imageUrl?: string | null;
    videoUrl?: string | null;
    feeling?: string | null;
    tags?: string[];
    /** v97 post type; defaults to 'discussion'. */
    postType?: PostType;
    /** v97 poll options — required (2–6) when postType is 'poll'. */
    pollOptions?: string[];
  },
  deps: CommunityRemoteDeps = {},
): Promise<CommunityResult<RemoteForumPost>> {
  const validation = validatePost(input.title ?? '', input.body ?? '');
  if (!validation.ok) return fail('invalid', validation.errors.join(' '));
  const postType: PostType = input.postType ?? 'discussion';
  if (!isPostType(postType)) return fail('invalid', 'Unknown post type.');
  let pollOptions: string[] = [];
  if (postType === 'poll') {
    const pollValidation = validatePollOptions(input.pollOptions);
    if (!pollValidation.ok) return fail('invalid', pollValidation.errors.join(' '));
    pollOptions = pollValidation.options;
  }
  // The type also travels as a tag in the existing tags column, so
  // other clients derive it before db/schema-v5.9 adds post_type.
  const tags = [
    ...new Set([
      ...(input.tags || []),
      ...(postType !== 'discussion' ? [postTypeTag(postType)] : []),
    ]),
  ];
  return guarded(deps, async (client, userId) => {
    const baseRow = {
      author_id: userId,
      group_slug: input.groupSlug?.trim() ? input.groupSlug.trim() : null,
      title: input.title.trim(),
      body: input.body.trim(),
      image_url: input.imageUrl || null,
      video_url: input.videoUrl || null,
      feeling: input.feeling || null,
      tags,
    };
    let inserted = await client
      .from('forum_posts')
      .insert({ ...baseRow, post_type: postType })
      .select(POST_SELECT)
      .single();
    if (inserted.error && isMissingColumnError(inserted.error)) {
      // Pre-migration server: publish without post_type; the type tag
      // above still carries the type to every client.
      inserted = await client.from('forum_posts').insert(baseRow).select(POST_SELECT).single();
    }
    if (inserted.error || !inserted.data) {
      const c = classifyCommunityError(inserted.error);
      return fail(c.reason, c.message);
    }
    const post = mapPost(inserted.data as PostRow, userId, 0, false, postType);
    if (postType !== 'poll') return { ok: true, data: post };
    // Poll option rows. A missing forum_poll_options table (v5.9 not
    // applied) must not fail or duplicate the published post: report
    // pollSynced=false and let the UI keep the poll honestly on-device.
    const optionsInsert = await client
      .from('forum_poll_options')
      .insert(pollOptions.map((label, position) => ({ post_id: post.id, label, position })))
      .select('id,label,position');
    if (optionsInsert.error || !optionsInsert.data) {
      return { ok: true, data: { ...post, pollOptions, pollSynced: false } };
    }
    const optionRows = [
      ...(optionsInsert.data as { id: string; label: string; position: number }[]),
    ].sort((a, b) => a.position - b.position);
    return {
      ok: true,
      data: {
        ...post,
        pollOptions,
        pollOptionIds: optionRows.map((row) => row.id),
        pollSynced: true,
      },
    };
  });
}

/**
 * Real poll state from the server: options in position order, vote
 * counts from actual forum_poll_votes rows, and my own vote. Fails
 * honestly (backend-unavailable) while db/schema-v5.9 is unapplied —
 * the UI then falls back to the on-device poll, labelled as such.
 */
export async function fetchPoll(
  postId: string,
  deps: CommunityRemoteDeps = {},
): Promise<CommunityResult<RemotePoll>> {
  if (!isRemoteId(postId)) {
    return fail(
      'invalid',
      'That poll exists only on this device, so it has no server results yet.',
    );
  }
  return guarded(deps, async (client, userId) => {
    const optionsResult = await client
      .from('forum_poll_options')
      .select('id,label,position')
      .eq('post_id', postId)
      .order('position', { ascending: true });
    if (optionsResult.error) {
      const c = classifyCommunityError(optionsResult.error);
      return fail(c.reason, c.message);
    }
    const optionRows = [
      ...((optionsResult.data ?? []) as { id: string; label: string; position: number }[]),
    ].sort((a, b) => a.position - b.position);
    const votesResult = await client
      .from('forum_poll_votes')
      .select('option_id,user_id')
      .eq('post_id', postId)
      .limit(5000);
    if (votesResult.error) {
      const c = classifyCommunityError(votesResult.error);
      return fail(c.reason, c.message);
    }
    const counts = new Map<string, number>();
    let myVote: string | null = null;
    for (const vote of (votesResult.data ?? []) as { option_id: string; user_id: string }[]) {
      counts.set(vote.option_id, (counts.get(vote.option_id) ?? 0) + 1);
      if (vote.user_id === userId) myVote = vote.option_id;
    }
    const options: RemotePollOption[] = optionRows.map((row) => ({
      id: row.id,
      label: sanitizeUserText(row.label, { maxLength: 80, singleLine: true }),
      position: row.position,
      votes: counts.get(row.id) ?? 0,
    }));
    const myVoteIndex = myVote ? options.findIndex((option) => option.id === myVote) : -1;
    return {
      ok: true,
      data: {
        postId,
        options,
        totalVotes: options.reduce((sum, option) => sum + option.votes, 0),
        myVote,
        myVoteIndex: myVoteIndex >= 0 ? myVoteIndex : null,
      },
    };
  });
}

/** Cast or change my vote (one row per user per poll, upserted). */
export async function votePoll(
  postId: string,
  optionId: string,
  deps: CommunityRemoteDeps = {},
): Promise<CommunityResult<{ postId: string; optionId: string }>> {
  if (!isRemoteId(postId) || !isRemoteId(optionId)) {
    return fail('invalid', 'That poll exists only on this device, so the vote cannot sync yet.');
  }
  return guarded(deps, async (client, userId) => {
    const { error } = await client
      .from('forum_poll_votes')
      .upsert(
        { post_id: postId, option_id: optionId, user_id: userId },
        { onConflict: 'post_id,user_id' },
      );
    if (error) {
      const c = classifyCommunityError(error);
      return fail(c.reason, c.message);
    }
    return { ok: true, data: { postId, optionId } };
  });
}

/** Hide/unhide one of the learner's OWN posts (RLS refuses others'). */
export async function setRemotePostHidden(
  postId: string,
  hidden: boolean,
  deps: CommunityRemoteDeps = {},
): Promise<CommunityResult<{ postId: string; hidden: boolean }>> {
  if (!isRemoteId(postId)) {
    return fail(
      'invalid',
      'That post exists only on this device, so there is nothing to hide on the server.',
    );
  }
  return guarded(deps, async (client, userId) => {
    const { error } = await client
      .from('forum_posts')
      .update({ hidden, updated_at: new Date().toISOString() })
      .eq('id', postId)
      .eq('author_id', userId);
    if (error) {
      const c = classifyCommunityError(error);
      return fail(c.reason, c.message);
    }
    return { ok: true, data: { postId, hidden } };
  });
}

export async function deleteRemotePost(
  postId: string,
  deps: CommunityRemoteDeps = {},
): Promise<CommunityResult<{ postId: string }>> {
  if (!isRemoteId(postId)) {
    return fail(
      'invalid',
      'That post exists only on this device, so there is nothing to delete on the server.',
    );
  }
  return guarded(deps, async (client, userId) => {
    const { error } = await client
      .from('forum_posts')
      .delete()
      .eq('id', postId)
      .eq('author_id', userId);
    if (error) {
      const c = classifyCommunityError(error);
      return fail(c.reason, c.message);
    }
    return { ok: true, data: { postId } };
  });
}

/* ------------------------------------------------------------------ */
/* Replies                                                             */
/* ------------------------------------------------------------------ */

interface ReplyRow {
  id: string;
  post_id: string;
  author_id: string;
  body: string;
  hidden: boolean;
  created_at: string;
}

const REPLY_SELECT = 'id,post_id,author_id,body,hidden,created_at';

function mapReply(row: ReplyRow, userId: string): RemoteForumReply {
  return {
    id: row.id,
    postId: row.post_id,
    authorId: row.author_id,
    mine: row.author_id === userId,
    body: row.body,
    hidden: Boolean(row.hidden),
    createdAtISO: row.created_at,
  };
}

export async function fetchForumReplies(
  postId: string,
  deps: CommunityRemoteDeps = {},
): Promise<CommunityResult<RemoteForumReply[]>> {
  if (!isRemoteId(postId)) {
    return fail('invalid', 'That post exists only on this device, so it has no server replies.');
  }
  return guarded(deps, async (client, userId) => {
    const { data, error } = await client
      .from('forum_replies')
      .select(REPLY_SELECT)
      .eq('post_id', postId)
      .order('created_at', { ascending: true })
      .limit(500);
    if (error) {
      const c = classifyCommunityError(error);
      return fail(c.reason, c.message);
    }
    return {
      ok: true,
      data: ((data ?? []) as ReplyRow[])
        .filter((row) => !row.hidden || row.author_id === userId)
        .map((row) => mapReply(row, userId)),
    };
  });
}

export async function createRemoteReply(
  postId: string,
  body: string,
  parentId?: string | null | CommunityRemoteDeps,
  depsArg: CommunityRemoteDeps = {},
): Promise<CommunityResult<RemoteForumReply>> {
  const deps = parentId && typeof parentId === 'object' ? parentId : depsArg;
  const parent = typeof parentId === 'string' ? parentId : null;
  if (!isRemoteId(postId)) {
    return fail('invalid', 'That post exists only on this device, so the reply cannot sync yet.');
  }
  const validation = validateReply(body ?? '');
  if (!validation.ok) return fail('invalid', validation.errors.join(' '));
  return guarded(deps, async (client, userId) => {
    const { data, error } = await client
      .from('forum_replies')
      .insert({
        post_id: postId,
        author_id: userId,
        body: body.trim(),
        parent_id: parent && isRemoteId(parent) ? parent : null,
      })
      .select(REPLY_SELECT)
      .single();
    if (error) {
      const c = classifyCommunityError(error);
      return fail(c.reason, c.message);
    }
    return { ok: true, data: mapReply(data as ReplyRow, userId) };
  });
}

export async function deleteRemoteReply(
  replyId: string,
  deps: CommunityRemoteDeps = {},
): Promise<CommunityResult<{ replyId: string }>> {
  if (!isRemoteId(replyId)) {
    return fail(
      'invalid',
      'That reply exists only on this device, so there is nothing to delete on the server.',
    );
  }
  return guarded(deps, async (client, userId) => {
    const { error } = await client
      .from('forum_replies')
      .delete()
      .eq('id', replyId)
      .eq('author_id', userId);
    if (error) {
      const c = classifyCommunityError(error);
      return fail(c.reason, c.message);
    }
    return { ok: true, data: { replyId } };
  });
}

/* ------------------------------------------------------------------ */
/* Likes + reports                                                     */
/* ------------------------------------------------------------------ */

export async function fetchMyLikedPostIds(
  deps: CommunityRemoteDeps = {},
): Promise<CommunityResult<string[]>> {
  return guarded(deps, async (client, userId) => {
    const { data, error } = await client
      .from('forum_likes')
      .select('post_id')
      .eq('user_id', userId)
      .limit(1000);
    if (error) {
      const c = classifyCommunityError(error);
      return fail(c.reason, c.message);
    }
    return {
      ok: true,
      data: (data ?? []).map((row: { post_id: string }) => row.post_id),
    };
  });
}

export async function likeRemotePost(
  postId: string,
  deps: CommunityRemoteDeps = {},
): Promise<CommunityResult<{ postId: string; alreadyLiked: boolean }>> {
  if (!isRemoteId(postId)) {
    return fail('invalid', 'That post exists only on this device, so the like cannot sync yet.');
  }
  return guarded(deps, async (client, userId) => {
    const { error } = await client.from('forum_likes').insert({ post_id: postId, user_id: userId });
    if (error) {
      if (error.code === UNIQUE_VIOLATION) {
        return { ok: true, data: { postId, alreadyLiked: true } };
      }
      const c = classifyCommunityError(error);
      return fail(c.reason, c.message);
    }
    return { ok: true, data: { postId, alreadyLiked: false } };
  });
}

export async function unlikeRemotePost(
  postId: string,
  deps: CommunityRemoteDeps = {},
): Promise<CommunityResult<{ postId: string }>> {
  if (!isRemoteId(postId)) {
    return fail(
      'invalid',
      'That post exists only on this device, so there is no server like to remove.',
    );
  }
  return guarded(deps, async (client, userId) => {
    const { error } = await client
      .from('forum_likes')
      .delete()
      .eq('post_id', postId)
      .eq('user_id', userId);
    if (error) {
      const c = classifyCommunityError(error);
      return fail(c.reason, c.message);
    }
    return { ok: true, data: { postId } };
  });
}

/**
 * Reports are insert-own and unreadable by learners server-side
 * (moderators read them through the owner path). Reporting the same
 * post twice is already-recorded, not an error.
 */
export async function reportRemotePost(
  postId: string,
  reason: ReportReason,
  deps: CommunityRemoteDeps = {},
): Promise<CommunityResult<{ postId: string; alreadyReported: boolean }>> {
  if (!isRemoteId(postId)) {
    return fail(
      'invalid',
      'That post exists only on this device, so the report cannot be sent yet.',
    );
  }
  if (!isReportReason(reason)) return fail('invalid', 'Choose a report reason.');
  return guarded(deps, async (client, userId) => {
    const { error } = await client
      .from('forum_reports')
      .insert({ post_id: postId, reporter_id: userId, reason });
    if (error) {
      if (error.code === UNIQUE_VIOLATION) {
        return { ok: true, data: { postId, alreadyReported: true } };
      }
      const c = classifyCommunityError(error);
      return fail(c.reason, c.message);
    }
    return { ok: true, data: { postId, alreadyReported: false } };
  });
}

/* ------------------------------------------------------------------ */
/* Whole feed (posts + their replies + my likes/groups)                */
/* ------------------------------------------------------------------ */

/**
 * One pull for ForumContext. Fails as a whole when the posts table is
 * unreachable/missing, so the caller keeps local data untouched
 * instead of merging a half-truth. Replies/likes/groups reads that
 * fail degrade to empty for that part only.
 */
export async function fetchForumFeed(
  options: { limit?: number } = {},
  deps: CommunityRemoteDeps = {},
): Promise<CommunityResult<RemoteForumFeed>> {
  const posts = await fetchForumPosts(options, deps);
  if (!posts.ok) return posts;
  return guarded(deps, async (client, userId) => {
    const repliesByPost: Record<string, RemoteForumReply[]> = {};
    const ids = posts.data.map((p) => p.id);
    if (ids.length > 0) {
      const replies = await client
        .from('forum_replies')
        .select(REPLY_SELECT)
        .in('post_id', ids)
        .order('created_at', { ascending: true })
        .limit(1000);
      if (!replies.error) {
        for (const row of (replies.data ?? []) as ReplyRow[]) {
          if (row.hidden && row.author_id !== userId) continue;
          const mapped = mapReply(row, userId);
          repliesByPost[mapped.postId] = [...(repliesByPost[mapped.postId] ?? []), mapped];
        }
      }
    }
    const [liked, groups] = await Promise.all([fetchMyLikedPostIds(deps), fetchMyGroupSlugs(deps)]);
    return {
      ok: true,
      data: {
        posts: posts.data,
        repliesByPost,
        myLikedPostIds: liked.ok ? liked.data : [],
        myGroupSlugs: groups.ok ? groups.data : [],
      },
    };
  });
}

/* ------------------------------------------------------------------ */
/* Mapping into the app's ForumPost/ForumReply shapes (pure)           */
/* ------------------------------------------------------------------ */

/** Honest relative label from a real timestamp; never invented. */
export function relativeTimeLabel(createdAtISO: string, nowMs = Date.now()): string {
  const then = Date.parse(createdAtISO);
  if (!Number.isFinite(then)) return 'Synced post';
  const minutes = Math.floor((nowMs - then) / 60000);
  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  return new Date(then).toLocaleDateString();
}

/**
 * The v5.4 schema stores no display name, so another learner's post
 * is labelled plainly as a NurseVerse member — a real author exists
 * server-side, but inventing their name would be fake data.
 */
export function remotePostToForumPost(remote: RemoteForumPost, nowMs = Date.now()): ForumPost {
  return {
    id: remote.id,
    author: remote.mine ? 'You' : remote.authorName || 'NurseVerse member',
    role: 'Member',
    timeAgo: relativeTimeLabel(remote.createdAtISO, nowMs),
    // Ingest-side sanitization: a row inserted straight through the
    // API never passed the composer's validation, so strip spoofing/
    // control characters and cap length before it reaches storage/UI.
    title: sanitizeUserText(remote.title, { maxLength: POST_TITLE_MAX, singleLine: true }),
    body: sanitizeUserText(remote.body, { maxLength: POST_BODY_MAX }),
    // Base likes exclude mine: ForumContext.effectiveLikes adds +1
    // while the post is in likedPostIds.
    likes: Math.max(0, remote.likeCount - (remote.likedByMe ? 1 : 0)),
    comments: 0,
    // Keep (or restore) the type tag so derivePostType works on the
    // local shape even for posts whose type came from post_type.
    tags: [
      ...new Set([
        ...(remote.groupSlug ? [groupIdFromSlug(remote.groupSlug)] : []),
        ...(remote.tags || []),
        ...(remote.postType && remote.postType !== 'discussion'
          ? [postTypeTag(remote.postType)]
          : []),
      ]),
    ],
    mine: remote.mine,
    remote: true,
  };
}

export function remoteReplyToForumReply(remote: RemoteForumReply, nowMs = Date.now()): ForumReply {
  return {
    id: remote.id,
    author: remote.mine ? 'You' : 'NurseVerse member',
    body: sanitizeUserText(remote.body, { maxLength: REPLY_BODY_MAX }),
    timeAgo: relativeTimeLabel(remote.createdAtISO, nowMs),
    likes: 0,
    mine: remote.mine,
    remote: true,
  };
}

/**
 * Merge a pulled feed into local state without losing anything local:
 * - own remote posts join userPosts (deduped by id, local copy wins
 *   so the learner's own author name/time label survive);
 * - other learners' posts go to remotePosts (never counted as mine);
 * - hidden remote posts are not shown.
 * Pure, so "local data preserved on failure" is testable: on failure
 * the caller simply does not call this.
 */
export function mergeRemoteFeed(
  localUserPosts: ForumPost[],
  feed: RemoteForumFeed,
  nowMs = Date.now(),
): { userPosts: ForumPost[]; remotePosts: ForumPost[] } {
  const localIds = new Set(localUserPosts.map((p) => p.id));
  const userPosts = [...localUserPosts];
  const remotePosts: ForumPost[] = [];
  for (const remote of feed.posts) {
    if (remote.hidden) continue;
    if (localIds.has(remote.id)) continue;
    const mapped = remotePostToForumPost(remote, nowMs);
    if (remote.mine) userPosts.push(mapped);
    else remotePosts.push(mapped);
  }
  return { userPosts, remotePosts };
}

/* ------------------------------------------------------------------ */
/* Social layer readiness (reactions / follows / shares)               */
/*                                                                     */
/* Typed calls for the NEXT community schema (forum_reactions,       */
/* forum_follows, forum_shares). Those tables do not exist yet, so   */
/* every call fails honestly as 'backend-unavailable' today and      */
/* ForumContext keeps the action in its local sync queue instead of  */
/* claiming it synced. When Ahmed applies the schema, these calls    */
/* start succeeding with no UI change. "Like" keeps using            */
/* forum_likes above, which already exists in v5.4.                  */
/* ------------------------------------------------------------------ */

export async function setRemoteReaction(
  postId: string,
  kind: ReactionKind | null,
  deps: CommunityRemoteDeps = {},
): Promise<CommunityResult<{ postId: string; kind: ReactionKind | null }>> {
  if (!isRemoteId(postId)) {
    return fail(
      'invalid',
      'That post exists only on this device, so the reaction cannot sync yet.',
    );
  }
  if (kind !== null && !isReactionKind(kind)) return fail('invalid', 'Unknown reaction.');
  return guarded(deps, async (client, userId) => {
    const query =
      kind === null
        ? client.from('forum_reactions').delete().eq('post_id', postId).eq('user_id', userId)
        : client
            .from('forum_reactions')
            .upsert({ post_id: postId, user_id: userId, kind }, { onConflict: 'post_id,user_id' });
    const { error } = await query;
    if (error) {
      const c = classifyCommunityError(error);
      return fail(c.reason, c.message);
    }
    return { ok: true, data: { postId, kind } };
  });
}

export async function setRemoteFollow(
  authorId: string,
  follow: boolean,
  deps: CommunityRemoteDeps = {},
): Promise<CommunityResult<{ authorId: string; follow: boolean }>> {
  if (!isRemoteId(authorId)) {
    return fail(
      'invalid',
      'Following syncs only for signed-in members with a server profile; this follow stays on this device.',
    );
  }
  return guarded(deps, async (client, userId) => {
    if (authorId === userId) return fail('invalid', 'You cannot follow yourself.');
    const query = follow
      ? client.from('forum_follows').insert({ follower_id: userId, followed_id: authorId })
      : client.from('forum_follows').delete().eq('follower_id', userId).eq('followed_id', authorId);
    const { error } = await query;
    if (error && error.code !== UNIQUE_VIOLATION) {
      const c = classifyCommunityError(error);
      return fail(c.reason, c.message);
    }
    return { ok: true, data: { authorId, follow } };
  });
}

export async function shareRemotePost(
  postId: string,
  sharedPostId: string,
  deps: CommunityRemoteDeps = {},
): Promise<CommunityResult<{ postId: string; sharedPostId: string }>> {
  if (!isRemoteId(postId) || !isRemoteId(sharedPostId)) {
    return fail('invalid', 'That share exists only on this device until both posts sync.');
  }
  return guarded(deps, async (client, userId) => {
    const { error } = await client
      .from('forum_shares')
      .insert({ post_id: postId, shared_post_id: sharedPostId, user_id: userId });
    if (error && error.code !== UNIQUE_VIOLATION) {
      const c = classifyCommunityError(error);
      return fail(c.reason, c.message);
    }
    return { ok: true, data: { postId, sharedPostId } };
  });
}

/* ------------------------------------------------------------------ */
/* Tip stories sync (Phase 21 readiness)                               */
/*                                                                     */
/* db/schema-v5.6-forum-social.sql created forum_stories in Phase 19  */
/* and its header claimed the tables "match the client calls          */
/* exactly" — but no client call for stories existed, so applying    */
/* the SQL would have changed nothing for stories. These typed calls */
/* close that gap with the same honest-failure contract as the rest  */
/* of this module: until Ahmed applies v5.4 + v5.6 and the learner   */
/* is signed in, every call fails as backend-unavailable /           */
/* not-signed-in and StoriesQaPanels keeps the local copy. Limits     */
/* mirror the SQL checks (text 1–280, topic ≤60, 24h expiry) and     */
/* stories.ts, so the client never sends a row the server must       */
/* refuse. No author display name is invented: other learners'       */
/* stories are labelled "NurseVerse member", like remote posts.      */
/* ------------------------------------------------------------------ */

export interface RemoteTipStory {
  id: string;
  authorId: string;
  mine: boolean;
  text: string;
  topic?: string;
  createdAtISO: string;
  expiresAtISO: string;
}

interface StoryRow {
  id: string;
  author_id: string;
  text: string;
  topic: string | null;
  hidden: boolean;
  created_at: string;
  expires_at: string;
}

function storyRowToRemote(row: StoryRow, userId: string): RemoteTipStory {
  return {
    id: row.id,
    authorId: row.author_id,
    mine: row.author_id === userId,
    // Same ingest rule as posts: cap + strip spoofing characters.
    text: sanitizeUserText(row.text, { maxLength: 280 }),
    topic: row.topic ? sanitizeUserText(row.topic, { maxLength: 60, singleLine: true }) : undefined,
    createdAtISO: row.created_at,
    expiresAtISO: row.expires_at,
  };
}

/** Publish one tip story. Returns the server row (uuid id, server times). */
export async function publishRemoteStory(
  text: string,
  topic?: string,
  deps: CommunityRemoteDeps = {},
): Promise<CommunityResult<RemoteTipStory>> {
  const cleanText = (text ?? '').trim();
  const cleanTopic = (topic ?? '').trim();
  if (cleanText.length < 1 || cleanText.length > 280) {
    return fail('invalid', 'A tip story must be between 1 and 280 characters.');
  }
  if (cleanTopic.length > 60) {
    return fail('invalid', 'A story topic must be 60 characters or fewer.');
  }
  return guarded(deps, async (client, userId) => {
    const { data, error } = await client
      .from('forum_stories')
      .insert({ author_id: userId, text: cleanText, topic: cleanTopic || null })
      .select('id,author_id,text,topic,hidden,created_at,expires_at')
      .single();
    if (error || !data) {
      const c = classifyCommunityError(error);
      return fail(c.reason, c.message);
    }
    return { ok: true, data: storyRowToRemote(data as StoryRow, userId) };
  });
}

/** Live (unexpired, unhidden) stories, newest first. RLS also enforces this. */
export async function fetchRemoteStories(
  deps: CommunityRemoteDeps = {},
): Promise<CommunityResult<RemoteTipStory[]>> {
  return guarded(deps, async (client, userId) => {
    const { data, error } = await client
      .from('forum_stories')
      .select('id,author_id,text,topic,hidden,created_at,expires_at')
      .eq('hidden', false)
      .order('created_at', { ascending: false })
      .limit(100);
    if (error) {
      const c = classifyCommunityError(error);
      return fail(c.reason, c.message);
    }
    const now = Date.now();
    const rows = ((data ?? []) as StoryRow[]).filter(
      (row) => !row.hidden && Date.parse(row.expires_at) > now,
    );
    return { ok: true, data: rows.map((row) => storyRowToRemote(row, userId)) };
  });
}

/** Delete my own story (RLS refuses anyone else's). Local-only ids never sync. */
export async function deleteRemoteStory(
  storyId: string,
  deps: CommunityRemoteDeps = {},
): Promise<CommunityResult<{ storyId: string }>> {
  if (!isRemoteId(storyId)) {
    return fail(
      'invalid',
      'That story exists only on this device, so there is nothing to delete on the server.',
    );
  }
  return guarded(deps, async (client, userId) => {
    const { error } = await client
      .from('forum_stories')
      .delete()
      .eq('id', storyId)
      .eq('author_id', userId);
    if (error) {
      const c = classifyCommunityError(error);
      return fail(c.reason, c.message);
    }
    return { ok: true, data: { storyId } };
  });
}

/**
 * Merge server stories into the local list: local copies win by id
 * (own author name survives), expired server rows are dropped, and
 * nothing local is ever removed by a merge — on sync failure the
 * caller simply does not call this.
 */
export function mergeRemoteStories<T extends { id: string }>(
  local: T[],
  remote: RemoteTipStory[],
  mapRemote: (story: RemoteTipStory) => T,
  nowMs = Date.now(),
): T[] {
  const seen = new Set(local.map((s) => s.id));
  const merged = [...local];
  for (const story of remote) {
    if (seen.has(story.id)) continue;
    if (Date.parse(story.expiresAtISO) <= nowMs) continue;
    merged.push(mapRemote(story));
    seen.add(story.id);
  }
  return merged;
}
