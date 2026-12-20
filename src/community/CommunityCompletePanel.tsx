import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Image, Platform, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { COLORS, RADIUS, SPACING } from '../theme';
import Card from '../components/Card';
import Button from '../components/Button';
import * as R from './remoteComplete';
export type CompleteSection =
  'messenger' | 'marketplace' | 'pages' | 'events' | 'memories' | 'watch' | 'live' | 'search';
const titles: Record<CompleteSection, string> = {
  messenger: 'Messenger — الرسائل',
  marketplace: 'Marketplace — السوق',
  pages: 'الصفحات',
  events: 'الفعاليات',
  memories: 'الذكريات',
  watch: 'Watch والريلز',
  live: 'بث مباشر Q&A',
  search: 'بحث شامل',
};
type PanelPost = R.Row & {
  id: string;
  title?: string;
  body?: string;
  mine?: boolean;
  videoUri?: string;
  imageUri?: string;
  extras?: { videoUri?: string };
};
type PanelRow = R.Row & {
  id: string;
  title?: string;
  name?: string;
  about?: string;
  body?: string;
  price?: number | string;
  currency?: string;
  starts_at?: string;
  image_url?: string;
  imageUri?: string;
  video_url?: string;
  videoUri?: string;
  seller_id?: string;
};
type ChatMessage = R.Row & { id: string; body?: string; sender_id?: string };
const text = (v: unknown): string => (typeof v === 'string' ? v : '');

export default function CommunityCompletePanel({
  section,
  posts,
  onClose,
  onOpenPost,
}: {
  section: CompleteSection;
  posts: PanelPost[];
  onClose: () => void;
  onOpenPost?: (id: string) => void;
}) {
  const [rows, setRows] = useState<PanelRow[]>([]);
  const [msg, setMsg] = useState('جارٍ التحميل…');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [price, setPrice] = useState('');
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Record<string, R.Row[]> | null>(null);
  const [conv, setConv] = useState<R.ConversationRow[]>([]);
  const [joined, setJoined] = useState<Record<string, boolean>>({});
  const [activeConv, setActiveConv] = useState<R.ConversationRow | null>(null);
  const [chat, setChat] = useState<ChatMessage[]>([]);
  const postsRef = useRef(posts);
  useEffect(() => {
    postsRef.current = posts;
  }, [posts]);
  const load = useCallback(async () => {
    setMsg('جارٍ التحميل…');
    if (section === 'messenger') {
      const r = await R.conversations();
      if (r.ok) {
        setConv(r.data);
        setMsg(r.data.length ? '' : 'لا محادثات بعد. ابحث عن عضو من البحث الشامل وابدأ محادثة.');
      } else setMsg(r.message);
      return;
    }
    if (section === 'watch' || section === 'memories') {
      setRows(
        postsRef.current.filter((p) =>
          section === 'watch' ? p.videoUri || p.extras?.videoUri : p.mine !== false,
        ),
      );
      setMsg(section === 'memories' ? 'منشوراتك الحقيقية على المنصة' : '');
      return;
    }
    const table =
      section === 'marketplace'
        ? 'marketplace_listings'
        : section === 'pages'
          ? 'community_pages'
          : 'community_events';
    const r = await R.listRows(
      table,
      section === 'events' || section === 'live' ? 'starts_at' : 'created_at',
    );
    if (r.ok) {
      setRows(r.data as PanelRow[]);
      setMsg(r.data.length ? '' : 'لا عناصر حقيقية بعد — أنشئ أول عنصر.');
    } else setMsg(r.message);
  }, [section]);
  useEffect(() => {
    void load();
  }, [load]);
  const create = async () => {
    let r: R.Res<R.Row>;
    if (section === 'marketplace') {
      if (!R.validateListing(title, price)) {
        setMsg('اكتب عنواناً وسعراً صحيحاً.');
        return;
      }
      r = await R.insertRow('marketplace_listings', {
        title: title.trim(),
        about: body.trim(),
        price: Number(price),
      });
    } else if (!title.trim()) {
      setMsg('اكتب عنواناً أولاً.');
      return;
    } else if (section === 'pages')
      r = await R.insertRow('community_pages', { name: title.trim(), about: body.trim() });
    else
      r = await R.insertRow('community_events', {
        title: title.trim(),
        about: body.trim(),
        starts_at: new Date(Date.now() + 86400000).toISOString(),
        kind: section === 'live' ? 'live_qa' : 'event',
      });
    if (r.ok) {
      setTitle('');
      setBody('');
      setPrice('');
      await load();
    } else setMsg(r.message);
  };
  const doSearch = async () => {
    const r = await R.searchAll(query);
    if (r.ok) {
      setResults(r.data);
      setMsg('');
    } else setMsg(r.message);
  };
  const openChat = async (c: R.ConversationRow) => {
    setActiveConv(c);
    const r = await R.messages(c.id);
    if (r.ok) setChat(r.data as ChatMessage[]);
    else setMsg(r.message);
  };
  const send = async () => {
    if (!activeConv || !body.trim()) return;
    const r = await R.sendMessage(activeConv.id, body);
    if (r.ok) {
      setBody('');
      await openChat(activeConv);
    } else setMsg(r.message);
  };
  const startChat = async (id: string) => {
    if (!id) {
      setMsg('لا يوجد بائع مرتبط بهذا الإعلان بعد.');
      return;
    }
    const r = await R.startConversation(id);
    if (r.ok) {
      setMsg('تم فتح المحادثة — افتح Messenger من القائمة لمتابعتها.');
    } else setMsg(r.message);
  };
  const input = {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: RADIUS.md,
    color: COLORS.text,
    padding: 12,
    marginVertical: 6,
  } as const;
  return (
    <Card style={{ margin: SPACING.md, borderColor: COLORS.cyan }}>
      <View
        style={{
          flexDirection: 'row-reverse',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Text style={{ color: COLORS.text, fontSize: 22, fontWeight: '800' }}>
          {titles[section]}
        </Text>
        <TouchableOpacity onPress={onClose} accessibilityLabel="إغلاق">
          <Ionicons name="close" size={26} color={COLORS.cyan} />
        </TouchableOpacity>
      </View>
      {msg ? <Text style={{ color: COLORS.muted, marginVertical: 8 }}>{msg}</Text> : null}
      {section === 'search' ? (
        <>
          <TextInput
            style={input}
            value={query}
            onChangeText={setQuery}
            placeholder="ابحث عن أشخاص ومنشورات وصفحات وفعاليات وسوق ومجموعات"
            placeholderTextColor={COLORS.muted}
          />
          <Button label="بحث" onPress={doSearch} />
          {results
            ? Object.entries(results).map(([k, v]) => (
                <View key={k}>
                  <Text style={{ color: COLORS.cyan, fontWeight: '700', marginTop: 10 }}>
                    {k} ({v.length})
                  </Text>
                  {v.map((x) => (
                    <View
                      key={text(x.id) || text(x.slug)}
                      style={{
                        flexDirection: 'row-reverse',
                        justifyContent: 'space-between',
                        paddingVertical: 6,
                      }}
                    >
                      <Text style={{ color: COLORS.text }}>
                        {text(x.display_name) || text(x.title) || text(x.name)}
                      </Text>
                      {k === 'profiles' ? (
                        <Button size="sm" label="مراسلة" onPress={() => startChat(text(x.id))} />
                      ) : k === 'posts' ? (
                        <Button size="sm" label="فتح" onPress={() => onOpenPost?.(text(x.id))} />
                      ) : null}
                    </View>
                  ))}
                </View>
              ))
            : null}
        </>
      ) : null}
      {section === 'messenger' ? (
        <>
          {conv.map((c) => (
            <TouchableOpacity
              key={c.id}
              onPress={() => openChat(c)}
              style={{ padding: 12, borderBottomWidth: 1, borderColor: COLORS.border }}
            >
              <Text style={{ color: COLORS.text, fontWeight: '700' }}>
                {c.other?.display_name || 'عضو NurseVerse'}
              </Text>
            </TouchableOpacity>
          ))}
          {activeConv ? (
            <>
              {chat.map((m) => (
                <Text
                  key={m.id}
                  style={{
                    color: COLORS.text,
                    padding: 8,
                    textAlign: m.sender_id === activeConv.other?.id ? 'left' : 'right',
                  }}
                >
                  {m.body}
                </Text>
              ))}
              <TextInput
                style={input}
                value={body}
                onChangeText={setBody}
                placeholder="اكتب رسالة…"
                placeholderTextColor={COLORS.muted}
              />
              <Button label="إرسال" onPress={send} />
            </>
          ) : null}
        </>
      ) : null}
      {['marketplace', 'pages', 'events', 'live'].includes(section) ? (
        <>
          <TextInput
            style={input}
            value={title}
            onChangeText={setTitle}
            placeholder={section === 'pages' ? 'اسم الصفحة' : 'العنوان'}
            placeholderTextColor={COLORS.muted}
          />
          <TextInput
            style={input}
            value={body}
            onChangeText={setBody}
            placeholder="الوصف"
            placeholderTextColor={COLORS.muted}
          />
          {section === 'marketplace' ? (
            <TextInput
              style={input}
              value={price}
              onChangeText={setPrice}
              keyboardType="numeric"
              placeholder="السعر"
              placeholderTextColor={COLORS.muted}
            />
          ) : null}
          <Button
            label={section === 'live' ? 'إنشاء جلسة Q&A مجدولة (بدون بث فيديو)' : 'إنشاء'}
            onPress={create}
          />
        </>
      ) : null}
      {rows.map((x) => (
        <View
          key={x.id}
          style={{ paddingVertical: 10, borderBottomWidth: 1, borderColor: COLORS.border }}
        >
          <Text style={{ color: COLORS.text, fontWeight: '800' }}>{x.title || x.name}</Text>
          <Text style={{ color: COLORS.muted }}>
            {x.about || x.body || ''}
            {x.price !== undefined ? ` · ${x.price} ${x.currency || 'EGP'}` : ''}
            {x.starts_at ? ` · ${new Date(x.starts_at).toLocaleString()}` : ''}
          </Text>
          {x.image_url || x.imageUri ? (
            <Image
              source={{ uri: x.image_url || x.imageUri }}
              style={{ height: 180, borderRadius: 12, marginTop: 8 }}
            />
          ) : null}
          {(x.video_url || x.videoUri) && Platform.OS === 'web'
            ? React.createElement('video', {
                src: x.video_url || x.videoUri,
                controls: true,
                style: { width: '100%', maxHeight: 360, borderRadius: 12, marginTop: 8 },
              })
            : null}
          <View style={{ flexDirection: 'row-reverse', gap: 8, marginTop: 8 }}>
            {section === 'pages' ? (
              <Button
                size="sm"
                label={joined[x.id] ? 'إلغاء المتابعة' : 'متابعة الصفحة'}
                onPress={async () => {
                  const r = await R.toggleJoin('community_page_follows', { page_id: x.id }, [
                    'page_id',
                    'user_id',
                  ]);
                  if (r.ok) setJoined((j) => ({ ...j, [x.id]: r.data.joined }));
                  setMsg(r.ok ? (r.data.joined ? 'تمت المتابعة' : 'أُلغيت المتابعة') : r.message);
                }}
              />
            ) : null}
            {section === 'events' || section === 'live' ? (
              <Button
                size="sm"
                label={joined[x.id] ? 'إلغاء الحضور' : 'سأحضر'}
                onPress={async () => {
                  const r = await R.toggleJoin(
                    'community_event_rsvps',
                    { event_id: x.id, status: 'going' },
                    ['event_id', 'user_id'],
                  );
                  if (r.ok) setJoined((j) => ({ ...j, [x.id]: r.data.joined }));
                  setMsg(r.ok ? (r.data.joined ? 'تم تأكيد الحضور' : 'أُلغي الحضور') : r.message);
                }}
              />
            ) : null}
            {section === 'marketplace' ? (
              <Button
                size="sm"
                label="مراسلة البائع"
                onPress={() => startChat(x.seller_id ?? '')}
              />
            ) : null}
            {section === 'watch' || section === 'memories' ? (
              <Button size="sm" label="فتح المنشور" onPress={() => onOpenPost?.(x.id)} />
            ) : null}
          </View>
        </View>
      ))}
    </Card>
  );
}
