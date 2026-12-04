import { DetailFrame } from '../ui/PageShell';
import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import type { NavigationProp } from '@react-navigation/native';
import type { RootStackParamList, TabParamList } from '../navigation/types';
import { FORUM_POSTS, FORUM_STATS } from '../data/forum';
import type { ForumPost } from '../data/types';
import { COLORS, FONT_SIZE, SPACING, sharedStyles } from '../theme';
import { useForum } from '../state/ForumContext';
import Card from '../components/Card';
import Chip from '../components/Chip';
import EmptyState from '../components/EmptyState';
import ScreenShell from '../components/ScreenShell';
import SearchBar from '../components/SearchBar';
import SectionHeader from '../components/SectionHeader';
import StatCard from '../components/StatCard';
import TopContributors from '../components/TopContributors';
import { computeTopContributors } from '../utils/community';

type AppNavigation = NavigationProp<RootStackParamList & TabParamList>;

interface ForumScreenProps {
  navigation?: AppNavigation;
}

export function ForumDetail({ navigation }: ForumScreenProps) {
  const [query, setQuery] = useState('');
  const [tag, setTag] = useState('All');
  const [newTitle, setNewTitle] = useState('');
  const [newBody, setNewBody] = useState('');
  const [composerError, setComposerError] = useState('');
  const [composerOpen, setComposerOpen] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});
  const [replyErrors, setReplyErrors] = useState<Record<string, string>>({});
  const forum = useForum();

  // Seed posts are read-only; user posts come first, newest first.
  const allPosts = useMemo(
    () => [...forum.userPosts, ...FORUM_POSTS],
    [forum.userPosts],
  );

  // Real-activity leaderboard: seed (demo) authors plus the local user.
  const contributors = useMemo(
    () => computeTopContributors(FORUM_POSTS, forum.userPosts, forum.replies, forum.likedPostIds),
    [forum.userPosts, forum.replies, forum.likedPostIds],
  );

  // Filter chips derived from the tags actually used by the posts.
  const tags = useMemo(() => {
    const seen = new Set<string>();
    allPosts.forEach((post) => post.tags.forEach((t) => seen.add(t)));
    return ['All', ...Array.from(seen)];
  }, [allPosts]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allPosts.filter((post) => {
      const matchesTag = tag === 'All' || post.tags.includes(tag);
      const matchesQuery =
        q.length === 0 ||
        post.title.toLowerCase().includes(q) ||
        post.body.toLowerCase().includes(q) ||
        post.author.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q));
      return matchesTag && matchesQuery;
    });
  }, [query, tag, allPosts]);

  const handleCreatePost = () => {
    if (newTitle.trim().length === 0) {
      setComposerError('Please add a title.');
      return;
    }
    if (newBody.trim().length === 0) {
      setComposerError('Please write something in the post body.');
      return;
    }
    try {
      forum.createPost(newTitle, newBody);
    } catch (err) {
      setComposerError(err instanceof Error ? err.message : 'Could not post. Please try again.');
      return;
    }
    setNewTitle('');
    setNewBody('');
    setComposerError('');
    setComposerOpen(false);
  };

  const handleAddReply = (postId: string) => {
    const draft = replyDrafts[postId] ?? '';
    if (draft.trim().length === 0) {
      setReplyErrors((prev) => ({ ...prev, [postId]: 'Write a reply first.' }));
      return;
    }
    const reply = forum.addReply(postId, draft);
    if (!reply) {
      setReplyErrors((prev) => ({ ...prev, [postId]: 'Could not post the reply.' }));
      return;
    }
    setReplyDrafts((prev) => ({ ...prev, [postId]: '' }));
    setReplyErrors((prev) => ({ ...prev, [postId]: '' }));
  };

  const renderPost = (post: ForumPost) => {
    const isUserPost = forum.isUserPost(post.id);
    const liked = forum.isLiked(post.id);
    const postReplies = forum.replies[post.id] ?? [];
    const expanded = expandedId === post.id;
    return (
      <Card key={post.id} style={styles.postCard}>
        <View style={styles.postHeader}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {post.author.split(' ').map((w) => w[0]).join('').slice(0, 2)}
            </Text>
          </View>
          <View style={styles.postMeta}>
            <Text style={styles.author}>{post.author}</Text>
            <Text style={styles.role}>
              {post.role} · {post.timeAgo}
            </Text>
          </View>
          {post.tags[0] ? <Text style={styles.category}>{post.tags[0]}</Text> : null}
        </View>
        <Text style={styles.postTitle}>{post.title}</Text>
        <Text style={styles.postBody}>{post.body}</Text>
        {post.bodyAr ? <Text style={styles.postBodyAr}>{post.bodyAr}</Text> : null}
        <View style={styles.postActions}>
          <TouchableOpacity
            style={[styles.likeButton, liked ? styles.likeButtonActive : null]}
            onPress={() => forum.toggleLike(post.id)}
            accessibilityLabel={liked ? `Unlike ${post.title}` : `Like ${post.title}`}
          >
            <Text style={[styles.likeButtonText, liked ? styles.likeButtonTextActive : null]}>
              {liked ? '♥ Liked' : '♡ Like'} · {forum.effectiveLikesFor(post)}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.repliesButton}
            onPress={() => setExpandedId(expanded ? null : post.id)}
          >
            <Text style={styles.repliesButtonText}>
              {forum.replyCountFor(post)} replies {expanded ? '▴' : '▾'}
            </Text>
          </TouchableOpacity>
          {isUserPost ? (
            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() => forum.deleteUserPost(post.id)}
            >
              <Text style={styles.deleteButtonText}>Delete</Text>
            </TouchableOpacity>
          ) : null}
        </View>
        {expanded ? (
          <View style={styles.repliesSection}>
            {postReplies.length === 0 ? (
              <Text style={styles.noReplies}>No replies yet — be the first to reply.</Text>
            ) : (
              postReplies.map((reply) => (
                <View key={reply.id} style={styles.replyCard}>
                  <Text style={styles.replyAuthor}>
                    {reply.author} · {reply.timeAgo}
                  </Text>
                  <Text style={styles.replyBody}>{reply.body}</Text>
                </View>
              ))
            )}
            <TextInput
              style={sharedStyles.input}
              value={replyDrafts[post.id] ?? ''}
              onChangeText={(text) => setReplyDrafts((prev) => ({ ...prev, [post.id]: text }))}
              placeholder="Write a reply..."
              placeholderTextColor={COLORS.mutedDark}
              multiline
            />
            {replyErrors[post.id] ? (
              <Text style={styles.errorText}>{replyErrors[post.id]}</Text>
            ) : null}
            <TouchableOpacity
              style={[sharedStyles.primaryButton, styles.replyPostButton]}
              onPress={() => handleAddReply(post.id)}
            >
              <Text style={sharedStyles.primaryButtonText}>Post reply</Text>
            </TouchableOpacity>
          </View>
        ) : null}
      </Card>
    );
  };

  return (
    <ScreenShell
      title="Forum"
      subtitle="Ask questions, share resources and learn with nurses from around the world."
      showBack
      onBack={() => navigation?.goBack()}
    >
      <View style={styles.statsRow}>
        <StatCard label="Posts (incl. samples)" value={String(FORUM_POSTS.length + forum.userPosts.length)} />
        <StatCard label="Your posts" value={String(forum.userPosts.length)} />
        <StatCard label="Authors" value={String(new Set(FORUM_POSTS.map((x) => x.author)).size)} />
      </View>

      <Card style={styles.localNote}>
        <Text style={styles.localNoteText}>
          On-device forum only — your posts, replies and likes are saved on this device and are
          not shared with anyone.
        </Text>
      </Card>

      <TopContributors contributors={contributors} />

      <SectionHeader title="New post" />
      {composerOpen ? (
        <Card style={styles.composerCard}>
          <Text style={styles.composerLabel}>Title</Text>
          <TextInput
            style={sharedStyles.input}
            value={newTitle}
            onChangeText={setNewTitle}
            placeholder="What is your question or topic?"
            placeholderTextColor={COLORS.mutedDark}
          />
          <Text style={styles.composerLabel}>Body</Text>
          <TextInput
            style={[sharedStyles.input, styles.composerBody]}
            value={newBody}
            onChangeText={setNewBody}
            placeholder="Share details, what you tried, and what you need help with..."
            placeholderTextColor={COLORS.mutedDark}
            multiline
          />
          {composerError ? <Text style={styles.errorText}>{composerError}</Text> : null}
          <View style={styles.composerActions}>
            <TouchableOpacity
              style={[sharedStyles.primaryButton, styles.composerPostButton]}
              onPress={handleCreatePost}
            >
              <Text style={sharedStyles.primaryButtonText}>Post</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={sharedStyles.outlineButton}
              onPress={() => {
                setComposerOpen(false);
                setComposerError('');
              }}
            >
              <Text style={sharedStyles.outlineButtonText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </Card>
      ) : (
        <TouchableOpacity
          style={sharedStyles.primaryButton}
          onPress={() => setComposerOpen(true)}
        >
          <Text style={sharedStyles.primaryButtonText}>+ New post</Text>
        </TouchableOpacity>
      )}

      <SearchBar value={query} onChangeText={setQuery} placeholder="Search the forum..." />
      <View style={styles.chips}>
        {tags.map((t) => (
          <Chip key={t} label={t} selected={tag === t} onPress={() => setTag(t)} />
        ))}
      </View>

      {filtered.length === 0 ? (
        <EmptyState title="No posts found" message="Try a different search term or tag." />
      ) : (
        filtered.map(renderPost)
      )}
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  statsRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  localNote: {
    borderColor: COLORS.warning,
    backgroundColor: COLORS.warningDim,
    marginBottom: SPACING.sm,
  },
  localNoteText: {
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
  },
  composerCard: {
    marginBottom: SPACING.sm,
  },
  composerLabel: {
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    marginTop: SPACING.sm,
    marginBottom: 4,
  },
  composerBody: {
    minHeight: 96,
    textAlignVertical: 'top',
  },
  composerActions: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginTop: SPACING.md,
  },
  composerPostButton: {
    flex: 1,
  },
  errorText: {
    color: COLORS.danger,
    fontSize: FONT_SIZE.sm,
    marginTop: SPACING.sm,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  postCard: {
    marginBottom: SPACING.md,
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.surface3,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.sm,
  },
  avatarText: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.md,
    fontWeight: '800',
  },
  postMeta: {
    flex: 1,
  },
  author: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
  },
  role: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.xs,
    marginTop: 2,
  },
  category: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.xs,
    fontWeight: '700',
  },
  postTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
    lineHeight: 22,
  },
  postBody: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    marginTop: 4,
  },
  postBodyAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    textAlign: 'right',
    marginTop: 4,
  },
  postActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginTop: SPACING.sm,
    paddingTop: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderSoft,
    flexWrap: 'wrap',
  },
  likeButton: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 999,
    paddingHorizontal: SPACING.md,
    paddingVertical: 6,
    backgroundColor: COLORS.surface,
  },
  likeButtonActive: {
    backgroundColor: COLORS.cyanDim,
    borderColor: COLORS.cyan,
  },
  likeButtonText: {
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
  },
  likeButtonTextActive: {
    color: COLORS.cyan,
  },
  repliesButton: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 6,
  },
  repliesButtonText: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
  },
  deleteButton: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 6,
    marginLeft: 'auto',
  },
  deleteButtonText: {
    color: COLORS.danger,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
  },
  repliesSection: {
    marginTop: SPACING.md,
    paddingTop: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderSoft,
  },
  noReplies: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    marginBottom: SPACING.sm,
  },
  replyCard: {
    backgroundColor: COLORS.surface2,
    borderRadius: 12,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
  },
  replyAuthor: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.xs,
    fontWeight: '700',
  },
  replyBody: {
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    marginTop: 4,
  },
  replyPostButton: {
    marginTop: SPACING.sm,
  },
});

// ---------------------------------------------------------------------------
// Design view (design_24). Real posts only: the app's demo posts carry a
// "Sample" pill, your own posts do not. Counts are real (posts, authors,
// replies). The mockup's invented 842 posts / 1.2K members / view counts and
// photos are not shown. Any row, or Create Post, opens the full forum
// (ForumDetail) where replying and posting work.
// ---------------------------------------------------------------------------
import DesignCanvas, { Box, DText, Hit, useDesign } from '../components/DesignCanvas';
import DesignShell from '../components/DesignShell';
import { DesignList, DesignRow } from '../components/DesignList';

const K = 1.0554;
const kx = (n: number) => n * K;
const CYN = '#19E6F4';
const SHELL_24 = {
  items: [200, 247, 294, 340, 386, 436, 487, 539, 593, 642, 691, 743, 793, 846, 903].map((y, i) => ({
    y: Math.round(y * K),
    ...([{ tab: 'Home' }, { tab: 'Learn' }, { stack: 'Specialties' }, { tab: 'Quizzes' }, { stack: 'ClinicalCases' },
      { stack: 'SimulationLab' }, { stack: 'Store' }, { stack: 'Forum' }, { stack: 'DoctorChannels' }, { stack: 'Challenges' },
      { stack: 'Community' }, { stack: 'Library' }, { stack: 'Messages' }, { stack: 'Notifications' }, { stack: 'Settings' }][i] as object),
  })),
  tabs: [
    { x: 265, tab: 'Home', label: 'Home' }, { x: 369, tab: 'Learn', label: 'Learn' }, { x: 477, stack: 'Store', label: 'Store' },
    { x: 584, stack: 'Forum', label: 'Forum' }, { x: 691, tab: 'More', label: 'More' },
  ].map((t) => ({ ...t, x: Math.round(t.x * K) })),
  sidebarW: 216, itemH: 50, badgeX: Math.round(179 * K), badgeYs: [Math.round(793 * K), Math.round(846 * K)], badgeR: 13,
  user: { nameX: 84, nameY: 1160, roleY: 1178, avatarX: 36, avatarY: 1163, w: 110, cardY: 1136, cardH: 56, size: 12 },
  logoutY: 1232, tabY: 1530, tabH: 70, current: 'Forum',
};
const ROW_CY = [480, 598, 704, 810, 917, 1024, 1131, 1236, 1331];
const KINDS = [
  { x: 222, w: 106, k: '' }, { x: 334, w: 88, k: 'question' }, { x: 428, w: 98, k: 'discussion' },
  { x: 532, w: 94, k: 'tip' }, { x: 632, w: 110, k: 'announcement' },
];

function ForumScreenDesign({ navigation }: ForumScreenProps) {
  const [detail, setDetail] = useState(false);
  const [query, setQuery] = useState('');
  const [kind, setKind] = useState('');
  const forum = useForum();
  const all = useMemo(() => [...forum.userPosts, ...FORUM_POSTS], [forum.userPosts]);
  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return all.filter((p) => (!kind || p.tags.some((t) => t.toLowerCase().startsWith(kind))) &&
      (!q || p.title.toLowerCase().includes(q) || p.body.toLowerCase().includes(q) || p.author.toLowerCase().includes(q)));
  }, [all, query, kind]);
  if (detail) {
    return (
      <View style={{ flex: 1, backgroundColor: COLORS.background }}>
        <TouchableOpacity onPress={() => setDetail(false)} accessibilityLabel="Back to Forum" style={{ padding: SPACING.md }}>
          <Text style={{ color: COLORS.cyan, fontSize: FONT_SIZE.md }}>‹ Forum</Text>
        </TouchableOpacity>
        <ForumDetail navigation={navigation} />
      </View>
    );
  }
  const authors = new Set(all.map((p) => p.author)).size;
  const replies = all.reduce((s, p) => s + forum.replyCountFor(p), 0);
  return (
    <DesignCanvas bg={require('../../assets/design/bg-forum.jpg')} designW={800} designH={1600}>
      <Body navigation={navigation} rows={rows} stats={[all.length, authors, replies]} kind={kind} setKind={setKind}
        query={query} setQuery={setQuery} open={() => setDetail(true)} isUser={forum.isUserPost} replyCountFor={forum.replyCountFor} />
    </DesignCanvas>
  );
}

function Body({ navigation, rows, stats, kind, setKind, query, setQuery, open, isUser, replyCountFor }: {
  navigation?: AppNavigation; rows: ForumPost[]; stats: number[]; kind: string; setKind: (k: string) => void;
  query: string; setQuery: (q: string) => void; open: () => void; isUser: (id: string) => boolean; replyCountFor: (p: ForumPost) => number;
}) {
  const { u } = useDesign();
  return (
    <>
      <DesignShell navigation={navigation as never} cfg={SHELL_24 as never} />
      <Hit x={kx(212)} y={kx(22)} w={kx(40)} h={kx(40)} onPress={() => navigation?.goBack()} label="Back" />
      {[[283, 'Total Posts'], [416, 'Authors'], [534, 'Replies']].map(([x, l], i) => (
        <React.Fragment key={String(l)}>
          <DText x={kx(Number(x))} y={kx(246)} w={kx(70)} size={kx(20)} weight="600">{String(stats[i])}</DText>
          <DText x={kx(Number(x))} y={kx(268)} w={kx(80)} size={kx(11)} color="#D7E8F7">{String(l)}</DText>
        </React.Fragment>
      ))}
      {KINDS.map((c) => (
        <React.Fragment key={c.k || 'all'}>
          {kind === c.k && c.k ? <Box x={kx(c.x)} y={kx(312)} w={kx(c.w)} h={kx(46)} style={{ borderRadius: u(14), borderWidth: 2, borderColor: CYN }} /> : null}
          <Hit x={kx(c.x)} y={kx(312)} w={kx(c.w)} h={kx(46)} onPress={() => setKind(c.k)} label={`Filter ${c.k || 'all'}`} />
        </React.Fragment>
      ))}
      <Box x={kx(262)} y={kx(372)} w={kx(420)} h={kx(34)}>
        <TextInput value={query} onChangeText={setQuery} placeholder="Search forum..." placeholderTextColor="#7F9BB8"
          accessibilityLabel="Search forum" style={{ flex: 1, color: '#fff', fontSize: u(kx(13)) }} />
      </Box>
      <Hit x={kx(612)} y={kx(1388)} w={kx(120)} h={kx(40)} onPress={open} label="Create Post" />
      {rows.length === 0 ? <DText x={kx(300)} y={kx(560)} w={kx(380)} size={kx(15)} color="#BBD3EA">No posts match.</DText> : null}
      <DesignList x={kx(221)} y={kx(417)} w={kx(522)} h={kx(960)}>
        {rows.map((p) => {
          const sample = !isUser(p.id);
          const ini = p.author.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase();
          const body = p.body.length > 100 ? `${p.body.slice(0, 99)}…` : p.body;
          return (
            <DesignRow key={p.id} w={kx(522)} h={kx(104)} gap={kx(3)}>
              <Box x={kx(14)} y={kx(26)} w={kx(52)} h={kx(52)} style={{ borderRadius: 999, borderWidth: 2, borderColor: CYN, backgroundColor: '#0B3556', alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ color: '#fff', fontSize: u(kx(15)), fontWeight: '700' }}>{ini}</Text>
              </Box>
              <DText x={kx(82)} y={kx(11)} w={kx(300)} size={kx(13.5)} weight="700">{p.title.length > 33 ? `${p.title.slice(0, 32)}…` : p.title}</DText>
              <DText x={kx(82)} y={kx(33)} w={kx(318)} size={kx(11)} lh={kx(14)} color="#D7E8F7">{body}</DText>
              <DText x={kx(82)} y={kx(80)} w={kx(240)} size={kx(10.5)} color="#9FB4CC">{`${p.author} · ${p.timeAgo}`}</DText>
              {sample ? (
                <Box x={kx(250)} y={kx(79)} w={kx(52)} h={kx(16)} style={{ borderRadius: 8, borderWidth: 1, borderColor: 'rgba(255,200,80,0.8)', alignItems: 'center', justifyContent: 'center' }}>
                  <Text style={{ color: '#FFD27A', fontSize: u(kx(9)) }}>Sample</Text>
                </Box>
              ) : null}
              <Box x={kx(396)} y={kx(10)} w={kx(112)} h={kx(22)} style={{ borderRadius: 11, borderWidth: 1, borderColor: 'rgba(80,170,255,0.7)', backgroundColor: 'rgba(30,110,200,0.35)', alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ color: '#EAF4FF', fontSize: u(kx(10)) }}>{(p.tags[0] ?? 'General').slice(0, 18)}</Text>
              </Box>
              <DText x={kx(396)} y={kx(80)} w={kx(112)} size={kx(11)} align="right" color="#EAF4FF">{`💬 ${replyCountFor(p)}  ♥ ${p.likes}`}</DText>
              <Box x={kx(486)} y={kx(40)} w={kx(20)} h={kx(26)}><Text style={{ color: '#EAF4FF', fontSize: u(kx(20)) }}>›</Text></Box>
              <Hit x={0} y={0} w={kx(522)} h={kx(104)} onPress={open} label={`Post ${p.title}`} />
            </DesignRow>
          );
        })}
      </DesignList>
    </>
  );
}


export default function ForumScreen({ navigation }: ForumScreenProps) {
  return (
    <DetailFrame title="Forum" navigation={navigation} current="Forum">
      <ForumDetail navigation={navigation} />
    </DetailFrame>
  );
}
