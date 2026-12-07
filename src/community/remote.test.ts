// Community sync client — Phase 4.
//
// Pins the contract: typed mapping on success, honest failure (never
// a throw, never fake success) when the v5.4 tables do not exist yet
// or nobody is signed in, and local data preserved when sync fails.

import type { SupabaseClient } from '@supabase/supabase-js';
import type { ForumPost } from '../data/types';
import {
  createRemotePost,
  createRemoteReply,
  fetchForumFeed,
  fetchForumPosts,
  groupIdFromSlug,
  groupSlugFromGroupId,
  isRemoteId,
  joinRemoteGroup,
  likeRemotePost,
  mergeRemoteFeed,
  remotePostToForumPost,
  reportRemotePost,
  setRemoteFollow,
  setRemoteReaction,
  shareRemotePost,
  type RemoteForumFeed,
} from './remote';

const USER_ID = '11111111-1111-4111-8111-111111111111';
const OTHER_ID = '22222222-2222-4222-8222-222222222222';
const POST_ID = '33333333-3333-4333-8333-333333333333';
const MY_POST_ID = '44444444-4444-4444-8444-444444444444';

interface Call {
  table: string;
  op: string;
  payload?: unknown;
  filters: [string, unknown][];
}

type Handler = (call: Call) => { data?: unknown; error?: { code?: string; message: string } | null };

/** Chainable, thenable stand-in for the supabase-js query builder. */
function mockClient(handler: Handler, sessionUserId: string | null = USER_ID) {
  const calls: Call[] = [];
  const makeQuery = (table: string) => {
    const call: Call = { table, op: 'select', filters: [] };
    calls.push(call);
    const query: Record<string, unknown> = {};
    const chain =
      (op?: string) =>
      (...args: unknown[]) => {
        if (op) call.op = op;
        if (op === 'insert' || op === 'update' || op === 'upsert') call.payload = args[0];
        if (op === undefined && args.length === 2) {
          call.filters.push([String(args[0]), args[1]]);
        }
        return query;
      };
    query.select = chain();
    query.insert = chain('insert');
    query.update = chain('update');
    query.upsert = chain('upsert');
    query.delete = chain('delete');
    query.eq = chain();
    query.in = chain();
    query.order = chain();
    query.limit = chain();
    query.single = chain();
    query.maybeSingle = chain();
    query.then = (resolve: (value: unknown) => void) => {
      const result = handler(call);
      resolve({ data: result.data ?? null, error: result.error ?? null });
    };
    return query;
  };
  const client = {
    from: (table: string) => makeQuery(table),
    auth: {
      getSession: async () => ({
        data: { session: sessionUserId ? { user: { id: sessionUserId } } : null },
        error: null,
      }),
    },
  } as unknown as SupabaseClient;
  return { client, calls };
}

const MISSING_TABLE = {
  code: 'PGRST205',
  message: "Could not find the table 'public.forum_posts' in the schema cache",
};

const postRow = (overrides: Record<string, unknown> = {}) => ({
  id: POST_ID,
  author_id: OTHER_ID,
  group_slug: 'icu',
  title: 'Ventilator question',
  body: 'How do you wean PEEP?',
  hidden: false,
  created_at: '2026-12-06T10:00:00.000Z',
  ...overrides,
});

describe('community remote: success mapping', () => {
  it('maps posts with like counts, mine flag and group slug', async () => {
    const { client, calls } = mockClient((call) => {
      if (call.table === 'forum_posts') {
        return {
          data: [
            postRow(),
            postRow({ id: MY_POST_ID, author_id: USER_ID, group_slug: null, title: 'Mine' }),
          ],
        };
      }
      if (call.table === 'forum_likes') {
        return {
          data: [
            { post_id: POST_ID, user_id: USER_ID },
            { post_id: POST_ID, user_id: OTHER_ID },
          ],
        };
      }
      return { data: [] };
    });
    const result = await fetchForumPosts({}, { client, userId: USER_ID });
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.data[0]).toMatchObject({
      id: POST_ID,
      mine: false,
      groupSlug: 'icu',
      likeCount: 2,
      likedByMe: true,
    });
    expect(result.data[1]).toMatchObject({ id: MY_POST_ID, mine: true, likeCount: 0 });
    expect(calls[0].table).toBe('forum_posts');
  });

  it('creates a post as the signed-in user with the group slug', async () => {
    const { client, calls } = mockClient(() => ({ data: postRow({ author_id: USER_ID }) }));
    const result = await createRemotePost(
      { title: '  Title ', body: ' Body ', groupSlug: 'icu' },
      { client, userId: USER_ID },
    );
    expect(result.ok).toBe(true);
    expect(calls[0]).toMatchObject({
      table: 'forum_posts',
      op: 'insert',
      payload: { author_id: USER_ID, group_slug: 'icu', title: 'Title', body: 'Body' },
    });
  });

  it('treats an existing group membership / report as already recorded', async () => {
    const { client } = mockClient(() => ({
      error: { code: '23505', message: 'duplicate key value violates unique constraint' },
    }));
    const joined = await joinRemoteGroup('icu', { client, userId: USER_ID });
    expect(joined).toEqual({ ok: true, data: { slug: 'icu', alreadyMember: true } });
    const reported = await reportRemotePost(POST_ID, 'Spam or advertising', {
      client,
      userId: USER_ID,
    });
    expect(reported).toEqual({ ok: true, data: { postId: POST_ID, alreadyReported: true } });
  });

  it('reads the session when no user id is injected', async () => {
    const { client } = mockClient(() => ({ data: [] }));
    const result = await fetchForumPosts({}, { client });
    expect(result.ok).toBe(true);
  });
});

describe('community remote: honest failures', () => {
  it('missing v5.4 tables fail as backend-unavailable, never fake success', async () => {
    const { client } = mockClient(() => ({ error: MISSING_TABLE }));
    const fetched = await fetchForumPosts({}, { client, userId: USER_ID });
    expect(fetched.ok).toBe(false);
    if (!fetched.ok) {
      expect(fetched.reason).toBe('backend-unavailable');
      expect(fetched.message).toContain('not switched on yet');
    }
    const created = await createRemotePost(
      { title: 'T', body: 'B' },
      { client, userId: USER_ID },
    );
    expect(created.ok).toBe(false);
    if (!created.ok) expect(created.reason).toBe('backend-unavailable');
    const feed = await fetchForumFeed({}, { client, userId: USER_ID });
    expect(feed.ok).toBe(false);
  });

  it('signed out fails before any table call', async () => {
    const { client, calls } = mockClient(() => ({ data: [] }), null);
    const result = await fetchForumPosts({}, { client, userId: null });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.reason).toBe('not-signed-in');
    expect(calls).toHaveLength(0);

    const viaSession = await fetchForumPosts({}, { client });
    expect(viaSession.ok).toBe(false);
    if (!viaSession.ok) expect(viaSession.reason).toBe('not-signed-in');
    expect(calls).toHaveLength(0);
  });

  it('unconfigured backend fails as not-configured', async () => {
    const result = await fetchForumPosts({}, { client: null, userId: USER_ID });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.reason).toBe('not-configured');
  });

  it('local-only ids and invalid input never reach the network', async () => {
    const { client, calls } = mockClient(() => ({ data: [] }));
    const deps = { client, userId: USER_ID };
    expect((await likeRemotePost('user-123-456', deps)).ok).toBe(false);
    expect((await createRemoteReply('user-123-456', 'hello', deps)).ok).toBe(false);
    expect((await reportRemotePost('user-123-456', 'Other', deps)).ok).toBe(false);
    const invalid = await createRemotePost({ title: ' ', body: 'x' }, deps);
    expect(invalid.ok).toBe(false);
    if (!invalid.ok) expect(invalid.reason).toBe('invalid');
    expect(calls).toHaveLength(0);
  });

  it('a network throw becomes a failure result, not an exception', async () => {
    const { client } = mockClient(() => {
      throw new Error('offline');
    });
    const result = await fetchForumPosts({}, { client, userId: USER_ID });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.reason).toBe('backend-unavailable');
  });
});

describe('community remote: local data preserved', () => {
  const localPost: ForumPost = {
    id: 'user-1700000000000-42',
    author: 'Ahmed',
    role: 'Member',
    timeAgo: 'Just now',
    title: 'Local only',
    body: 'Written before the backend existed',
    likes: 0,
    comments: 0,
    tags: ['specialty:icu'],
  };

  it('a failed pull leaves the local list untouched (caller pattern)', async () => {
    const { client } = mockClient(() => ({ error: MISSING_TABLE }));
    const local = [localPost];
    const feed = await fetchForumFeed({}, { client, userId: USER_ID });
    const after = feed.ok ? mergeRemoteFeed(local, feed.data).userPosts : local;
    expect(after).toEqual([localPost]);
  });

  it('merge keeps local posts, adds mine to userPosts and others to remotePosts', () => {
    const feed: RemoteForumFeed = {
      posts: [
        {
          id: POST_ID, authorId: OTHER_ID, mine: false, groupSlug: 'icu',
          title: 'Theirs', body: 'B', hidden: false,
          createdAtISO: '2026-12-06T10:00:00.000Z', likeCount: 3, likedByMe: true,
        },
        {
          id: MY_POST_ID, authorId: USER_ID, mine: true, groupSlug: null,
          title: 'Mine from another device', body: 'B', hidden: false,
          createdAtISO: '2026-12-06T09:00:00.000Z', likeCount: 0, likedByMe: false,
        },
        {
          id: '55555555-5555-4555-8555-555555555555', authorId: OTHER_ID, mine: false,
          groupSlug: null, title: 'Hidden', body: 'B', hidden: true,
          createdAtISO: '2026-12-06T08:00:00.000Z', likeCount: 0, likedByMe: false,
        },
      ],
      repliesByPost: {},
      myLikedPostIds: [POST_ID],
      myGroupSlugs: ['icu'],
    };
    const merged = mergeRemoteFeed([localPost], feed, Date.parse('2026-12-06T11:00:00.000Z'));
    expect(merged.userPosts.map((p) => p.id)).toEqual([localPost.id, MY_POST_ID]);
    expect(merged.remotePosts.map((p) => p.id)).toEqual([POST_ID]);
    // Base likes exclude mine so effectiveLikes (+1 while liked) is exact.
    expect(merged.remotePosts[0].likes).toBe(2);
    expect(merged.remotePosts[0].author).toBe('NurseVerse member');
    expect(merged.remotePosts[0].tags).toEqual(['specialty:icu']);
  });

  it('maps a remote post without inventing an author name', () => {
    const mapped = remotePostToForumPost(
      {
        id: POST_ID, authorId: OTHER_ID, mine: false, groupSlug: null,
        title: 'T', body: 'B', hidden: false,
        createdAtISO: '2026-12-06T10:00:00.000Z', likeCount: 0, likedByMe: false,
      },
      Date.parse('2026-12-06T10:30:00.000Z'),
    );
    expect(mapped.author).toBe('NurseVerse member');
    expect(mapped.timeAgo).toBe('30m ago');
    expect(mapped.mine).toBe(false);
  });
});

describe('community remote: id helpers', () => {
  it('distinguishes server uuids from on-device ids', () => {
    expect(isRemoteId(POST_ID)).toBe(true);
    expect(isRemoteId('user-1700000000000-42')).toBe(false);
    expect(isRemoteId('')).toBe(false);
  });

  it('converts between group ids and server slugs', () => {
    expect(groupSlugFromGroupId('specialty:icu')).toBe('icu');
    expect(groupSlugFromGroupId('icu')).toBeNull();
    expect(groupIdFromSlug('emerg')).toBe('specialty:emerg');
  });
});


describe('community remote: social layer readiness', () => {
  it('fails honestly while forum_reactions does not exist yet', async () => {
    const { client } = mockClient(() => ({ error: MISSING_TABLE }));
    const result = await setRemoteReaction(POST_ID, 'love', { client, userId: USER_ID });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.reason).toBe('backend-unavailable');
  });

  it('upserts a reaction when the table exists', async () => {
    const { client, calls } = mockClient(() => ({ data: null, error: null }));
    const result = await setRemoteReaction(POST_ID, 'insightful', { client, userId: USER_ID });
    expect(result.ok).toBe(true);
    expect(calls[0].table).toBe('forum_reactions');
    expect(calls[0].payload).toMatchObject({ post_id: POST_ID, user_id: USER_ID, kind: 'insightful' });
  });

  it('refuses to sync a follow for a name-only author key', async () => {
    const { client, calls } = mockClient(() => ({ data: null, error: null }));
    const result = await setRemoteFollow('name:sara', true, { client, userId: USER_ID });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.reason).toBe('invalid');
    expect(calls).toHaveLength(0);
  });

  it('records a share when both posts are remote, queues honestly otherwise', async () => {
    const { client, calls } = mockClient(() => ({ data: null, error: null }));
    const ok = await shareRemotePost(POST_ID, MY_POST_ID, { client, userId: USER_ID });
    expect(ok.ok).toBe(true);
    expect(calls[0].table).toBe('forum_shares');
    const local = await shareRemotePost('user-1', MY_POST_ID, { client, userId: USER_ID });
    expect(local.ok).toBe(false);
  });
});
