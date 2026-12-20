// Community sync client — Phase 4.
//
// Pins the contract: typed mapping on success, honest failure (never
// a throw, never fake success) when the v5.4 tables do not exist yet
// or nobody is signed in, and local data preserved when sync fails.

import type { SupabaseClient } from '@supabase/supabase-js';
import type { ForumPost } from '../data/types';
import {
  createRemotePost,
  deleteRemoteStory,
  fetchRemoteStories,
  mergeRemoteStories,
  publishRemoteStory,
  createRemoteReply,
  fetchForumFeed,
  fetchForumPosts,
  fetchPoll,
  isMissingColumnError,
  votePoll,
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

type Handler = (call: Call) => {
  data?: unknown;
  error?: { code?: string; message: string } | null;
};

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
    const created = await createRemotePost({ title: 'T', body: 'B' }, { client, userId: USER_ID });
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
          id: POST_ID,
          authorId: OTHER_ID,
          mine: false,
          groupSlug: 'icu',
          title: 'Theirs',
          body: 'B',
          hidden: false,
          createdAtISO: '2026-12-06T10:00:00.000Z',
          likeCount: 3,
          likedByMe: true,
          postType: 'discussion',
        },
        {
          id: MY_POST_ID,
          authorId: USER_ID,
          mine: true,
          groupSlug: null,
          title: 'Mine from another device',
          body: 'B',
          hidden: false,
          createdAtISO: '2026-12-06T09:00:00.000Z',
          likeCount: 0,
          likedByMe: false,
          postType: 'discussion',
        },
        {
          id: '55555555-5555-4555-8555-555555555555',
          authorId: OTHER_ID,
          mine: false,
          groupSlug: null,
          title: 'Hidden',
          body: 'B',
          hidden: true,
          createdAtISO: '2026-12-06T08:00:00.000Z',
          likeCount: 0,
          likedByMe: false,
          postType: 'discussion',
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
        id: POST_ID,
        authorId: OTHER_ID,
        mine: false,
        groupSlug: null,
        title: 'T',
        body: 'B',
        hidden: false,
        createdAtISO: '2026-12-06T10:00:00.000Z',
        likeCount: 0,
        likedByMe: false,
        postType: 'discussion',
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
    expect(calls[0].payload).toMatchObject({
      post_id: POST_ID,
      user_id: USER_ID,
      kind: 'insightful',
    });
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

describe('community remote: tip stories sync (Phase 21)', () => {
  const STORY_ID = '55555555-5555-4555-8555-555555555555';
  const future = new Date(Date.now() + 60 * 60 * 1000).toISOString();
  const past = new Date(Date.now() - 60 * 60 * 1000).toISOString();
  const row = (over: Record<string, unknown> = {}) => ({
    id: STORY_ID,
    author_id: OTHER_ID,
    text: 'Check the line every shift.',
    topic: 'IV therapy',
    hidden: false,
    created_at: new Date().toISOString(),
    expires_at: future,
    ...over,
  });

  it('publishes a story with SQL-mirroring limits, refusing oversize before network', async () => {
    const { client, calls } = mockClient(() => ({
      data: row({ author_id: USER_ID }),
      error: null,
    }));
    const ok = await publishRemoteStory('Check the line every shift.', 'IV therapy', {
      client,
      userId: USER_ID,
    });
    expect(ok.ok).toBe(true);
    expect(calls[0].table).toBe('forum_stories');
    expect(calls[0].payload).toMatchObject({ author_id: USER_ID, topic: 'IV therapy' });
    const bad = await publishRemoteStory('x'.repeat(281), undefined, { client, userId: USER_ID });
    expect(bad.ok).toBe(false);
    if (!bad.ok) expect(bad.reason).toBe('invalid');
    expect(calls).toHaveLength(1);
  });

  it('fails honestly while forum_stories does not exist yet', async () => {
    const { client } = mockClient(() => ({ error: MISSING_TABLE }));
    const result = await fetchRemoteStories({ client, userId: USER_ID });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.reason).toBe('backend-unavailable');
  });

  it('fetches only live unhidden stories', async () => {
    const { client } = mockClient(() => ({
      data: [
        row(),
        row({ id: '66666666-6666-4666-8666-666666666666', expires_at: past }),
        row({ id: '77777777-7777-4777-8777-777777777777', hidden: true }),
      ],
      error: null,
    }));
    const result = await fetchRemoteStories({ client, userId: USER_ID });
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.data).toHaveLength(1);
      expect(result.data[0].mine).toBe(false);
    }
  });

  it('deletes only server stories, scoped to my own rows', async () => {
    const { client, calls } = mockClient(() => ({ data: null, error: null }));
    const local = await deleteRemoteStory('story-123', { client, userId: USER_ID });
    expect(local.ok).toBe(false);
    expect(calls).toHaveLength(0);
    const ok = await deleteRemoteStory(STORY_ID, { client, userId: USER_ID });
    expect(ok.ok).toBe(true);
    expect(calls[0].filters).toContainEqual(['author_id', USER_ID]);
  });

  it('merge keeps local copies, drops expired, never removes local', () => {
    const local = [
      { id: STORY_ID, text: 'mine' },
      { id: 'local-1', text: 'device' },
    ];
    const merged = mergeRemoteStories(
      local,
      [
        {
          id: STORY_ID,
          authorId: USER_ID,
          mine: true,
          text: 'server copy',
          createdAtISO: future,
          expiresAtISO: future,
        },
        {
          id: '88888888-8888-4888-8888-888888888888',
          authorId: OTHER_ID,
          mine: false,
          text: 'old',
          createdAtISO: past,
          expiresAtISO: past,
        },
        {
          id: '99999999-9999-4999-8999-999999999999',
          authorId: OTHER_ID,
          mine: false,
          text: 'new',
          createdAtISO: future,
          expiresAtISO: future,
        },
      ],
      (story) => ({ id: story.id, text: story.text }),
    );
    expect(merged.map((m) => m.id)).toEqual([
      STORY_ID,
      'local-1',
      '99999999-9999-4999-8999-999999999999',
    ]);
    expect(merged[0].text).toBe('mine');
  });
});

describe('v97 post types + polls (pre-migration resilient)', () => {
  const OPTION_A = 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa';
  const OPTION_B = 'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb';
  const MISSING_COLUMN = {
    code: 'PGRST204',
    message: "Could not find the 'post_type' column of 'forum_posts' in the schema cache",
  };

  it('isMissingColumnError matches only missing-column failures', () => {
    expect(isMissingColumnError(MISSING_COLUMN)).toBe(true);
    expect(
      isMissingColumnError({
        code: '42703',
        message: 'column forum_posts.post_type does not exist',
      }),
    ).toBe(true);
    expect(isMissingColumnError({ code: '42501', message: 'permission denied' })).toBe(false);
    expect(isMissingColumnError(null)).toBe(false);
  });

  it('retries the insert without post_type when the column does not exist yet', async () => {
    let postInserts = 0;
    const { client, calls } = mockClient((call) => {
      if (call.table === 'forum_posts' && call.op === 'insert') {
        postInserts += 1;
        if (postInserts === 1) return { error: MISSING_COLUMN };
        return { data: postRow({ author_id: USER_ID, tags: ['type:question'] }) };
      }
      return { data: [] };
    });
    const result = await createRemotePost(
      { title: 'Q', body: 'B', postType: 'question' },
      { client, userId: USER_ID },
    );
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.data.postType).toBe('question');
    const inserts = calls.filter((c) => c.table === 'forum_posts' && c.op === 'insert');
    expect(inserts).toHaveLength(2);
    expect(inserts[0].payload).toMatchObject({ post_type: 'question', tags: ['type:question'] });
    expect(inserts[1].payload).not.toHaveProperty('post_type');
    expect(inserts[1].payload).toMatchObject({ tags: ['type:question'] });
  });

  it('does not retry an RLS refusal as if it were a missing column', async () => {
    const { client, calls } = mockClient(() => ({
      error: { code: '42501', message: 'new row violates row-level security policy' },
    }));
    const result = await createRemotePost(
      { title: 'Q', body: 'B', postType: 'question' },
      { client, userId: USER_ID },
    );
    expect(result.ok).toBe(false);
    expect(calls.filter((c) => c.op === 'insert')).toHaveLength(1);
  });

  it('derives postType from the type tag on feed reads (POST_SELECT has no post_type)', async () => {
    const { client } = mockClient((call) => {
      if (call.table === 'forum_posts') {
        return {
          data: [postRow({ tags: ['ICU', 'type:clinical_case'] }), postRow({ id: MY_POST_ID })],
        };
      }
      return { data: [] };
    });
    const result = await fetchForumPosts({}, { client, userId: USER_ID });
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.data[0].postType).toBe('clinical_case');
    expect(result.data[1].postType).toBe('discussion');
  });

  it('publishes the poll post and reports pollSynced=false when poll tables are missing', async () => {
    const { client } = mockClient((call) => {
      if (call.table === 'forum_posts') {
        return { data: postRow({ author_id: USER_ID, tags: ['type:poll'] }) };
      }
      if (call.table === 'forum_poll_options') return { error: MISSING_TABLE };
      return { data: [] };
    });
    const result = await createRemotePost(
      { title: 'Poll', body: 'Choose', postType: 'poll', pollOptions: ['نعم', 'لا'] },
      { client, userId: USER_ID },
    );
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.data.postType).toBe('poll');
    expect(result.data.pollOptions).toEqual(['نعم', 'لا']);
    expect(result.data.pollSynced).toBe(false);
    expect(result.data.pollOptionIds).toBeUndefined();
  });

  it('syncs poll option rows and returns their ids in position order', async () => {
    const { client, calls } = mockClient((call) => {
      if (call.table === 'forum_posts') {
        return { data: postRow({ author_id: USER_ID, tags: ['type:poll'] }) };
      }
      if (call.table === 'forum_poll_options') {
        return {
          data: [
            { id: OPTION_B, label: 'لا', position: 1 },
            { id: OPTION_A, label: 'نعم', position: 0 },
          ],
        };
      }
      return { data: [] };
    });
    const result = await createRemotePost(
      { title: 'Poll', body: 'Choose', postType: 'poll', pollOptions: ['نعم', 'لا'] },
      { client, userId: USER_ID },
    );
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.data.pollSynced).toBe(true);
    expect(result.data.pollOptionIds).toEqual([OPTION_A, OPTION_B]);
    const optionInsert = calls.find((c) => c.table === 'forum_poll_options');
    expect(optionInsert?.payload).toEqual([
      { post_id: POST_ID, label: 'نعم', position: 0 },
      { post_id: POST_ID, label: 'لا', position: 1 },
    ]);
  });

  it('rejects an invalid poll before any network call', async () => {
    const { client, calls } = mockClient(() => ({ data: postRow() }));
    const result = await createRemotePost(
      { title: 'Poll', body: 'Choose', postType: 'poll', pollOptions: ['only one'] },
      { client, userId: USER_ID },
    );
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.reason).toBe('invalid');
    expect(calls).toHaveLength(0);
  });

  it('fetchPoll counts real vote rows and finds my vote', async () => {
    const { client } = mockClient((call) => {
      if (call.table === 'forum_poll_options') {
        return {
          data: [
            { id: OPTION_A, label: 'نعم', position: 0 },
            { id: OPTION_B, label: 'لا', position: 1 },
          ],
        };
      }
      if (call.table === 'forum_poll_votes') {
        return {
          data: [
            { option_id: OPTION_A, user_id: USER_ID },
            { option_id: OPTION_A, user_id: OTHER_ID },
            { option_id: OPTION_B, user_id: 'cccccccc-cccc-4ccc-8ccc-cccccccccccc' },
          ],
        };
      }
      return { data: [] };
    });
    const result = await fetchPoll(POST_ID, { client, userId: USER_ID });
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.data.options.map((o) => o.votes)).toEqual([2, 1]);
    expect(result.data.totalVotes).toBe(3);
    expect(result.data.myVote).toBe(OPTION_A);
    expect(result.data.myVoteIndex).toBe(0);
  });

  it('fetchPoll/votePoll fail honestly while the poll tables do not exist', async () => {
    const { client } = mockClient(() => ({ error: MISSING_TABLE }));
    const fetched = await fetchPoll(POST_ID, { client, userId: USER_ID });
    expect(fetched.ok).toBe(false);
    if (!fetched.ok) expect(fetched.reason).toBe('backend-unavailable');
    const voted = await votePoll(POST_ID, OPTION_A, { client, userId: USER_ID });
    expect(voted.ok).toBe(false);
    if (!voted.ok) expect(voted.reason).toBe('backend-unavailable');
    // Local-only ids never reach the network.
    const local = await votePoll('user-1', OPTION_A, { client, userId: USER_ID });
    expect(local.ok).toBe(false);
    if (!local.ok) expect(local.reason).toBe('invalid');
  });

  it('votePoll upserts my single vote row', async () => {
    const { client, calls } = mockClient(() => ({ data: null, error: null }));
    const result = await votePoll(POST_ID, OPTION_B, { client, userId: USER_ID });
    expect(result.ok).toBe(true);
    expect(calls[0]).toMatchObject({
      table: 'forum_poll_votes',
      op: 'upsert',
      payload: { post_id: POST_ID, option_id: OPTION_B, user_id: USER_ID },
    });
  });
});
