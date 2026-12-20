import { getSupabase } from '../backend/supabase';
/** A community table row. Values stay `unknown` until narrowed at the seam
 * where a caller reads a field; casts to a shaped row type happen only on
 * data coming back from Supabase (see NotificationRow / ConversationRow). */
export type Row = Record<string, unknown>;
export type NotificationRow = Row & { kind: string; body: string; post_id?: string | null };
export type ConversationRow = Row & {
  id: string;
  other?: Row & { id?: string; display_name?: string };
};
type Client = NonNullable<Awaited<ReturnType<typeof getSupabase>>>;
export type Res<T> = { ok: true; data: T } | { ok: false; message: string };
async function ctx() {
  const c = await getSupabase();
  if (!c) return null;
  const { data } = await c.auth.getSession();
  const uid = data.session?.user?.id;
  return uid ? { c, uid } : null;
}
async function run<T>(fn: (c: Client, uid: string) => Promise<T>): Promise<Res<T>> {
  try {
    const x = await ctx();
    if (!x)
      return {
        ok: false,
        message: 'سجّل الدخول لتفعيل المزامنة بين الأعضاء. البيانات المحلية محفوظة.',
      };
    return { ok: true, data: await fn(x.c, x.uid) };
  } catch (e: unknown) {
    const message =
      e && typeof e === 'object' && 'message' in e && typeof e.message === 'string'
        ? e.message
        : '';
    return { ok: false, message: message || 'تعذر الاتصال بالخادم' };
  }
}
const q = async (p: PromiseLike<{ data: unknown; error: unknown }>): Promise<unknown> => {
  const { data, error } = await p;
  if (error) throw error;
  return data;
};
export const listRows = (table: string, order = 'created_at') =>
  run(
    async (c) =>
      (await q(c.from(table).select('*').order(order, { ascending: false }).limit(200))) as Row[],
  );
export const insertRow = (table: string, row: Row) =>
  run(async (c, _uid) => (await q(c.from(table).insert(row).select('*').single())) as Row);
export const deleteRow = (table: string, id: string) =>
  run(async (c) => {
    await q(c.from(table).delete().eq('id', id));
    return id;
  });
export const updateRow = (table: string, id: string, row: Row) =>
  run(async (c) => (await q(c.from(table).update(row).eq('id', id).select('*').single())) as Row);
export const toggleJoin = (table: string, rowIn: Row, keys: string[]) =>
  run(async (c, uid) => {
    const row: Row = { ...rowIn, user_id: uid };
    let sel = c.from(table).select('*');
    keys.forEach((k) => (sel = sel.eq(k, row[k])));
    const ex = (await q(sel.maybeSingle())) as Row | null;
    if (ex) {
      let d = c.from(table).delete();
      keys.forEach((k) => (d = d.eq(k, row[k])));
      await q(d);
      return { joined: false };
    }
    await q(c.from(table).insert(row));
    return { joined: true };
  });
export const searchAll = (term: string) =>
  run(async (c) => {
    const t = `%${term.trim().replace(/[%_,()]/g, '')}%`;
    const [profiles, posts, pages, events, listings, groups] = (await Promise.all([
      q(
        c
          .from('public_profiles')
          .select('id,display_name,role,country')
          .ilike('display_name', t)
          .limit(20),
      ),
      q(c.from('forum_posts').select('*').or(`title.ilike.${t},body.ilike.${t}`).limit(20)),
      q(c.from('community_pages').select('*').ilike('name', t).limit(20)),
      q(c.from('community_events').select('*').ilike('title', t).limit(20)),
      q(c.from('marketplace_listings').select('*').ilike('title', t).limit(20)),
      q(c.from('community_groups').select('*').ilike('name', t).limit(20)),
    ])) as Row[][];
    return { profiles, posts, pages, events, listings, groups };
  });
export const myNotifications = () =>
  run(
    async (c, uid) =>
      (await q(
        c
          .from('community_notifications')
          .select('*')
          .eq('user_id', uid)
          .order('created_at', { ascending: false })
          .limit(100),
      )) as NotificationRow[],
  );
export const markNotificationsRead = () =>
  run(async (c, uid) => {
    await q(
      c
        .from('community_notifications')
        .update({ read_at: new Date().toISOString() })
        .eq('user_id', uid)
        .is('read_at', null),
    );
    return true;
  });
export const notifyUser = (userId: string, kind: string, body: string, postId?: string) =>
  run(async (c, uid) =>
    userId === uid
      ? null
      : ((await q(
          c
            .from('community_notifications')
            .insert({ user_id: userId, actor_id: uid, kind, body, post_id: postId || null })
            .select('*')
            .single(),
        )) as Row),
  );
export const conversations = () =>
  run(async (c, uid) => {
    const rows = (await q(
      c
        .from('community_conversations')
        .select('*')
        .or(`user_a.eq.${uid},user_b.eq.${uid}`)
        .order('created_at', { ascending: false }),
    )) as ConversationRow[];
    const ids = [
      ...new Set(
        rows.flatMap((r) => [r.user_a, r.user_b].filter((v): v is string => typeof v === 'string')),
      ),
    ];
    const profiles = ids.length
      ? ((await q(
          c.from('public_profiles').select('id,display_name').in('id', ids),
        )) as ConversationRow['other'][])
      : [];
    return rows.map((r) => ({
      ...r,
      other: profiles.find((p) => p?.id === (r.user_a === uid ? r.user_b : r.user_a)),
    }));
  });
export const startConversation = (otherId: string) =>
  run(async (c, uid) => {
    const [a, b] = [uid, otherId].sort();
    const ex = (await q(
      c.from('community_conversations').select('*').eq('user_a', a).eq('user_b', b).maybeSingle(),
    )) as (Row & { id: string }) | null;
    return (
      ex ||
      ((await q(
        c.from('community_conversations').insert({ user_a: a, user_b: b }).select('*').single(),
      )) as Row & { id: string })
    );
  });
export const messages = (conversationId: string) =>
  run(
    async (c) =>
      (await q(
        c
          .from('community_messages')
          .select('*')
          .eq('conversation_id', conversationId)
          .order('created_at', { ascending: true })
          .limit(300),
      )) as Row[],
  );
export const sendMessage = (conversationId: string, body: string) =>
  insertRow('community_messages', { conversation_id: conversationId, body: body.trim() });
export const uploadMedia = (file: File) =>
  run(async (c, uid) => {
    const ext = (file.name?.split('.').pop() || 'bin').toLowerCase();
    const path = `${uid}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
    const { error } = await c.storage
      .from('community-media')
      .upload(path, file, { contentType: file.type, upsert: false });
    if (error) throw error;
    return c.storage.from('community-media').getPublicUrl(path).data.publicUrl as string;
  });
export const setSaved = (postId: string, saved: boolean) =>
  run(async (c, uid) => {
    if (saved) await q(c.from('forum_saves').upsert({ post_id: postId, user_id: uid }));
    else await q(c.from('forum_saves').delete().eq('post_id', postId).eq('user_id', uid));
    return saved;
  });
export const mySaved = () =>
  run(async (c, uid) =>
    ((await q(c.from('forum_saves').select('post_id').eq('user_id', uid))) as Row[])
      .map((r) => r.post_id)
      .filter((id): id is string => typeof id === 'string'),
  );
export function validateListing(title: string, price: string) {
  const p = Number(price);
  return title.trim().length >= 2 && Number.isFinite(p) && p >= 0;
}
