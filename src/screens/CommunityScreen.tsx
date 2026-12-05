import { DetailFrame } from '../ui/PageShell';
import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { NavigationProp } from '@react-navigation/native';
import type { RootStackParamList, TabParamList } from '../navigation/types';
import { FORUM_POSTS } from '../data/forum';
import { QUIZ_INDEX } from '../data/catalog-index';
import { COLORS, FONT_SIZE, SPACING, sharedStyles } from '../theme';
import { useForum } from '../state/ForumContext';
import { useProgressOptional } from '../state/ProgressContext';
import { computeTopContributors, tagGroups, trendingTags } from '../utils/community';
import { nextUnattemptedSet } from '../utils/quizStates';
import Card from '../components/Card';
import Chip from '../components/Chip';
import EmptyState from '../components/EmptyState';
import ScreenShell from '../components/ScreenShell';
import SearchBar from '../components/SearchBar';
import SectionHeader from '../components/SectionHeader';
import TopContributors from '../components/TopContributors';

// NOTE: 'Community' / 'DoctorChannels' / 'Library' are registered
// routes (src/navigation/types.ts + AppNavigator.tsx); the local
// extension below is now redundant but harmless, kept for minimal diff.
type AppNavigation = NavigationProp<
  RootStackParamList & TabParamList & { DoctorChannels: undefined; Community: undefined; Library: undefined }
>;

interface CommunityScreenProps {
  navigation?: AppNavigation;
}

type CommunityTab = 'Home' | 'My Groups' | 'Trending' | 'Following';

const TABS: CommunityTab[] = ['Home', 'My Groups', 'Trending', 'Following'];
const FILTERS = ['All Posts', 'Discussions', 'Study Help', 'Events', 'Groups'];

export function CommunityDetail({ navigation }: CommunityScreenProps) {
  const forum = useForum();
  const { quizAttempts } = useProgressOptional();
  const [tab, setTab] = useState<CommunityTab>('Home');
  const [filter, setFilter] = useState('All Posts');
  const [query, setQuery] = useState('');

  const allPosts = useMemo(
    () => [...forum.userPosts, ...FORUM_POSTS],
    [forum.userPosts],
  );
  const groups = useMemo(() => tagGroups(allPosts), [allPosts]);
  const trending = useMemo(() => trendingTags(allPosts, 4), [allPosts]);
  const contributors = useMemo(
    () => computeTopContributors(FORUM_POSTS, forum.userPosts, forum.replies, forum.likedPostIds),
    [forum.userPosts, forum.replies, forum.likedPostIds],
  );

  // "My Groups" = tags the user actually touched (posted, replied, liked).
  const myGroups = useMemo(() => {
    const touched = new Set<string>();
    for (const post of forum.userPosts) post.tags.forEach((t) => touched.add(t));
    for (const postId of Object.keys(forum.replies)) {
      const post = allPosts.find((p) => p.id === postId);
      post?.tags.forEach((t) => touched.add(t));
    }
    for (const postId of forum.likedPostIds) {
      const post = allPosts.find((p) => p.id === postId);
      post?.tags.forEach((t) => touched.add(t));
    }
    return groups.filter((g) => touched.has(g.tag));
  }, [forum.userPosts, forum.replies, forum.likedPostIds, allPosts, groups]);

  const eventPosts = useMemo(
    () => allPosts.filter((p) => p.tags.includes('Events')),
    [allPosts],
  );
  const dailyChallenge = useMemo(
    () => nextUnattemptedSet(QUIZ_INDEX, quizAttempts),
    [quizAttempts],
  );

  const feedPosts = useMemo(() => {
    let list = [...allPosts];
    if (tab === 'Trending') {
      list.sort((a, b) => forum.effectiveLikesFor(b) - forum.effectiveLikesFor(a));
    }
    if (tab === 'My Groups') {
      const tags = new Set(myGroups.map((g) => g.tag));
      list = list.filter((p) => p.tags.some((t) => tags.has(t)));
    }
    const q = query.trim().toLowerCase();
    return list.filter((post) => {
      const matchesFilter =
        filter === 'All Posts' ||
        (filter === 'Groups' ? post.tags.length > 0 : post.tags.includes(filter));
      const matchesQuery =
        q.length === 0 ||
        post.title.toLowerCase().includes(q) ||
        post.body.toLowerCase().includes(q) ||
        post.author.toLowerCase().includes(q);
      return matchesFilter && matchesQuery;
    });
  }, [allPosts, tab, filter, query, forum, myGroups]);

  return (
    <ScreenShell
      title="Community"
      subtitle="Groups, events and top contributors — built from your on-device forum activity."
      showBack
      onBack={() => navigation?.goBack()}
    >
      <Card style={styles.bannerCard}>
        <Text style={styles.bannerTitle}>NurseVerse Community</Text>
        <Text style={styles.bannerSub}>
          A supportive community of nurses, students and healthcare professionals — on this
          device your posts, replies and likes stay local.
        </Text>
        <Text style={styles.bannerSubAr}>مجتمع تمريض داعم — منشوراتك وردودك وإعجاباتك محفوظة على هذا الجهاز فقط.</Text>
        <TouchableOpacity
          style={[sharedStyles.primaryButton, styles.bannerButton]}
          onPress={() => navigation?.navigate('Forum')}
        >
          <Text style={sharedStyles.primaryButtonText}>Open the Forum ›</Text>
        </TouchableOpacity>
      </Card>

      <TouchableOpacity
        style={sharedStyles.outlineButton}
        onPress={() => navigation?.navigate('Forum')}
      >
        <Text style={sharedStyles.outlineButtonText}>Share something with the community...</Text>
      </TouchableOpacity>

      <View style={styles.chips}>
        {TABS.map((t) => (
          <Chip key={t} label={t} selected={tab === t} onPress={() => setTab(t)} />
        ))}
      </View>

      {tab === 'Following' ? (
        <EmptyState
          title="No one to follow yet"
          message="Following needs real accounts. This app has no accounts or live members, so there is nothing to follow — your forum activity on this device is listed under My Groups instead."
        />
      ) : (
        <>
          <SearchBar value={query} onChangeText={setQuery} placeholder="Search the community..." />
          <View style={styles.chips}>
            {FILTERS.map((f) => (
              <Chip key={f} label={f} selected={filter === f} onPress={() => setFilter(f)} />
            ))}
          </View>

          {tab === 'My Groups' && myGroups.length === 0 ? (
            <EmptyState
              title="You have no groups yet"
              message="Post, reply or like something in the Forum and its tag becomes one of your groups."
            />
          ) : feedPosts.length === 0 ? (
            <EmptyState title="No posts found" message="Try a different search term or filter." />
          ) : (
            feedPosts.map((post) => (
              <Card key={post.id} style={styles.postCard} onPress={() => navigation?.navigate('Forum')}>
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
                <Text style={styles.postMetaLine}>
                  {forum.effectiveLikesFor(post)} likes · {forum.replyCountFor(post)} replies
                </Text>
              </Card>
            ))
          )}
        </>
      )}

      <SectionHeader title="Popular Groups" />
      {groups.slice(0, 6).map((g) => (
        <Card key={g.tag} style={styles.groupCard} onPress={() => navigation?.navigate('Forum')}>
          <View style={styles.groupRow}>
            <View>
              <Text style={styles.groupName}>{g.tag}</Text>
              <Text style={styles.groupSub}>
                {g.postCount} post{g.postCount === 1 ? '' : 's'} in the forum
              </Text>
            </View>
            <Text style={styles.groupAction}>Open ›</Text>
          </View>
        </Card>
      ))}
      <Text style={styles.sectionNote}>
        Groups are the forum&apos;s real tags — no invented members. Tap a group to open the Forum.
      </Text>

      <SectionHeader title="Trending Topics" />
      {trending.map((t) => (
        <Card key={t.tag} style={styles.groupCard}>
          <Text style={styles.groupName}>#{t.tag}</Text>
          <Text style={styles.groupSub}>
            {t.postCount} post{t.postCount === 1 ? '' : 's'}
          </Text>
        </Card>
      ))}

      <SectionHeader title="Upcoming Events" />
      {dailyChallenge ? (
        <Card
          style={styles.eventCard}
          onPress={() => navigation?.navigate('QuizRunner', { setId: dailyChallenge.id })}
        >
          <Text style={styles.eventTitle}>Daily Challenge — {dailyChallenge.title}</Text>
          <Text style={styles.eventSub}>
            {dailyChallenge.questionCount ?? 0} questions · {dailyChallenge.category} · your next
            unattempted quiz set. No date is shown because the app sets no exam dates.
          </Text>
          <Text style={styles.eventAction}>Take the challenge ›</Text>
        </Card>
      ) : (
        <Card style={styles.eventCard}>
          <Text style={styles.eventTitle}>Daily Challenge — complete!</Text>
          <Text style={styles.eventSub}>You have attempted every quiz set. Retry your weakest one from Quizzes.</Text>
        </Card>
      )}
      {eventPosts.map((post) => (
        <Card key={post.id} style={styles.eventCard} onPress={() => navigation?.navigate('Forum')}>
          <Text style={styles.eventTitle}>{post.title}</Text>
          <Text style={styles.eventSub}>
            {post.author} · {post.timeAgo}
          </Text>
          <Text style={styles.eventBody}>{post.body.slice(0, 160)}…</Text>
        </Card>
      ))}
      {eventPosts.length === 0 && !dailyChallenge ? (
        <EmptyState title="No events" message="Events come from forum posts tagged Events." />
      ) : null}

      <TopContributors contributors={contributors} />
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  bannerCard: {
    backgroundColor: COLORS.surface2,
    borderColor: COLORS.cyan,
    marginBottom: SPACING.md,
  },
  bannerTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.xl,
    fontWeight: '800',
  },
  bannerSub: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    marginTop: SPACING.sm,
  },
  bannerSubAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    textAlign: 'right',
    marginTop: 4,
  },
  bannerButton: {
    marginTop: SPACING.md,
    alignSelf: 'flex-start',
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginTop: SPACING.md,
    marginBottom: SPACING.sm,
  },
  postCard: {
    marginBottom: SPACING.sm,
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
  postMetaLine: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    marginTop: SPACING.sm,
  },
  groupCard: {
    marginBottom: SPACING.sm,
  },
  groupRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  groupName: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
  },
  groupSub: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    marginTop: 2,
  },
  groupAction: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
  },
  sectionNote: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    marginBottom: SPACING.sm,
  },
  eventCard: {
    marginBottom: SPACING.sm,
    borderColor: COLORS.cyan,
  },
  eventTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '800',
  },
  eventSub: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    marginTop: 4,
  },
  eventBody: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    marginTop: 4,
  },
  eventAction: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    marginTop: SPACING.sm,
  },
});

// ---------------------------------------------------------------------------
// Design 03 (Community), laid out 1:1 on the owner's artwork. The feed is the
// real forum (the user's own posts first, then the 8 seed posts, which carry a
// "Sample" pill). Trending topics and Popular groups are the forum's real tags
// with real post counts. The mockup's member counts, online members, "1.2K
// online", event dates and post photos are not shown because the app has none.
// Events lists the real daily challenge and any forum post tagged Events.
// Everything that needs the full forum opens it.
// ---------------------------------------------------------------------------
import { Image } from 'react-native';
import DesignCanvas, { Box, DText, Hit, useDesign } from '../components/DesignCanvas';
import DesignShell from '../components/DesignShell';
import { DesignList } from '../components/DesignList';
import { useShellCounts } from '../state/useShellCounts';
import { Ionicons } from '@expo/vector-icons';

const K = 1.0554;
const kx = (n: number) => n * K;
const CYAN = '#19E6F4';
const SHELL_03 = {
  items: [168, 211, 255, 299, 343, 387, 432, 476, 521, 570, 620, 666, 712, 756].map((y, i) => ({
    y: Math.round(y * K),
    ...([{ tab: 'Home' }, { tab: 'Learn' }, { stack: 'Specialties' }, { tab: 'Quizzes' }, { stack: 'ClinicalCases' },
      { stack: 'SimulationLab' }, { stack: 'Store' }, { stack: 'Forum' }, { stack: 'DoctorChannels' }, { stack: 'Community' },
      { stack: 'Library' }, { stack: 'Messages' }, { stack: 'Notifications' }, { stack: 'Settings' }][i] as object),
  })),
  tabs: [
    { x: 226, tab: 'Home', label: 'Home' }, { x: 324, tab: 'Learn', label: 'Learn' }, { x: 415, stack: 'Store', label: 'Store' },
    { x: 500, stack: 'Forum', label: 'Forum' }, { x: 599, stack: 'Community', label: 'Community' }, { x: 702, tab: 'More', label: 'More' },
  ].map((t) => ({ ...t, x: Math.round(t.x * K) })),
  sidebarW: Math.round(172 * K), itemH: 46, badgeX: Math.round(151 * K), badgeYs: [Math.round(666 * K), Math.round(712 * K)], badgeR: 14,
  user: { nameX: 72, nameY: 981, roleY: 997, avatarX: 36, avatarY: 997, w: 100, cardY: 974, cardH: 45, size: 12 },
  logoutY: Math.round(1002 * K), tabY: 1462, tabH: 80, current: 'Community',
};
const TAB_POS: [CommunityTab, number, number][] = [['Home', 191, 81], ['My Groups', 283, 83], ['Trending', 378, 80], ['Following', 470, 82]];
const FILTER_POS: [string, number, number][] = [['All Posts', 225, 76], ['Discussions', 307, 80], ['Study Help', 389, 78], ['Events', 462, 66], ['Groups', 528, 60]];
const PALETTE = ['#F5B323', '#2E8CF0', '#F5973B', '#7C83F0', '#A855F7'];
const GROUP_COLORS = ['#8B5CF6', '#EC4899', '#10B981', '#3B82F6', '#A855F7'];
const initialsOf = (n: string) => n.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase();
const trunc = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s);

function CommunityScreenDesign({ navigation }: CommunityScreenProps) {
  return (
    <DesignCanvas bg={require('../../assets/design/bg-community.jpg')} designW={800} designH={1600}>
      <CommunityBody navigation={navigation} />
    </DesignCanvas>
  );
}

function CommunityBody({ navigation }: { navigation?: CommunityScreenProps['navigation'] }) {
  const { u } = useDesign();
  const forum = useForum();
  const { quizAttempts } = useProgressOptional();
  const { unread } = useShellCounts();
  const [tab, setTab] = useState<CommunityTab>('Home');
  const [filter, setFilter] = useState('All Posts');
  const allPosts = useMemo(() => [...forum.userPosts, ...FORUM_POSTS], [forum.userPosts]);
  const groups = useMemo(() => tagGroups(allPosts), [allPosts]);
  const trending = useMemo(() => trendingTags(allPosts, 5), [allPosts]);
  const contributors = useMemo(
    () => computeTopContributors(FORUM_POSTS, forum.userPosts, forum.replies, forum.likedPostIds),
    [forum.userPosts, forum.replies, forum.likedPostIds],
  );
  const myGroupTags = useMemo(() => {
    const t = new Set<string>();
    forum.userPosts.forEach((p) => p.tags.forEach((x) => t.add(x)));
    for (const id of [...Object.keys(forum.replies), ...forum.likedPostIds]) allPosts.find((p) => p.id === id)?.tags.forEach((x) => t.add(x));
    return t;
  }, [forum.userPosts, forum.replies, forum.likedPostIds, allPosts]);
  const eventPosts = useMemo(() => allPosts.filter((p) => p.tags.includes('Events')), [allPosts]);
  const daily = useMemo(() => nextUnattemptedSet(QUIZ_INDEX, quizAttempts), [quizAttempts]);
  const feed = useMemo(() => {
    let list = [...allPosts];
    if (tab === 'Trending') list.sort((a, b) => forum.effectiveLikesFor(b) - forum.effectiveLikesFor(a));
    if (tab === 'My Groups') list = list.filter((p) => p.tags.some((t) => myGroupTags.has(t)));
    if (tab === 'Following') return [];
    return list.filter((p) => filter === 'All Posts' || (filter === 'Groups' ? p.tags.length > 0 : p.tags.includes(filter)));
  }, [allPosts, tab, filter, forum, myGroupTags]);
  const openForum = () => navigation?.navigate('Forum');
  const mine = forum.userPosts.length;
  const myReplies = Object.values(forum.replies).reduce((s, r) => s + r.length, 0);
  const events: { top: string; title: string; sub: string }[] = [];
  if (daily) events.push({ top: 'TODAY', title: trunc(`Daily challenge: ${daily.title}`, 40), sub: `${daily.questionCount ?? 0} questions` });
  eventPosts.slice(0, 3 - events.length).forEach((p) => events.push({ top: 'EVENT', title: trunc(p.title, 40), sub: p.author }));
  const tag = (label: string, x: number, y: number) => (
    <Box key={label + x} x={x} y={y} w={Math.min(110, 18 + label.length * 5.6)} h={18} style={{ borderRadius: 9, borderWidth: 1, borderColor: 'rgba(60,150,220,0.7)', backgroundColor: 'rgba(20,80,150,0.35)', alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ color: '#9ED0FF', fontSize: u(9.5) }}>{`#${label.replace(/\s+/g, '')}`}</Text>
    </Box>
  );
  return (
    <>
      <DesignShell navigation={navigation as never} cfg={SHELL_03 as never} />
      <Hit x={kx(560)} y={kx(30)} w={kx(44)} h={kx(42)} onPress={() => navigation?.navigate('Notifications')} label="Notifications" />
      <Hit x={kx(656)} y={kx(28)} w={kx(60)} h={kx(46)} onPress={() => navigation?.navigate('Profile')} label="Profile photo" />
      {unread > 0 ? (
        <Box x={kx(626)} y={kx(35)} w={kx(15)} h={kx(15)} style={{ borderRadius: 999, backgroundColor: '#E5383B', alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ color: '#fff', fontSize: u(kx(8.5)), fontWeight: '700' }}>{unread > 9 ? '9+' : String(unread)}</Text>
        </Box>
      ) : null}
      {TAB_POS.map(([t, x, w]) => (
        <React.Fragment key={t}>
          {tab === t ? <Box x={kx(x)} y={kx(97)} w={kx(w)} h={kx(31)} style={{ borderRadius: 999, backgroundColor: CYAN }} /> : null}
          <DText x={kx(x)} y={kx(105)} w={kx(w)} size={kx(12.5)} weight="600" align="center" color={tab === t ? '#04223A' : '#EAF4FF'}>{t}</DText>
          <Hit x={kx(x)} y={kx(97)} w={kx(w)} h={kx(31)} onPress={() => setTab(t)} label={`Tab ${t}`} />
        </React.Fragment>
      ))}
      <Hit x={kx(244)} y={kx(147)} w={kx(304)} h={kx(44)} onPress={openForum} label="Share something" />
      <Hit x={kx(462)} y={kx(200)} w={kx(82)} h={kx(34)} onPress={openForum} label="Post" />
      <Hit x={kx(197)} y={kx(318)} w={kx(108)} h={kx(30)} onPress={openForum} label="Join a Group" />
      <Hit x={kx(193)} y={kx(404)} w={kx(72)} h={kx(54)} onPress={openForum} label="Create Post" />
      <Hit x={kx(273)} y={kx(404)} w={kx(72)} h={kx(54)} onPress={openForum} label="Join a Group tile" />
      <Hit x={kx(350)} y={kx(404)} w={kx(72)} h={kx(54)} onPress={openForum} label="My Posts" />
      <Hit x={kx(669)} y={kx(103)} w={kx(70)} h={kx(20)} onPress={openForum} label="Trending See All" />
      <Hit x={kx(669)} y={kx(365)} w={kx(70)} h={kx(20)} onPress={openForum} label="Groups See All" />
      {FILTER_POS.map(([f, cx, w]) => (
        <React.Fragment key={f}>
          {filter === f ? <Box x={kx(cx - w / 2)} y={kx(481)} w={kx(w)} h={kx(31)} style={{ borderRadius: 999, backgroundColor: CYAN }} /> : null}
          <DText x={kx(cx - w / 2)} y={kx(489)} w={kx(w)} size={kx(11.5)} weight="600" align="center" color={filter === f ? '#04223A' : '#EAF4FF'}>{f}</DText>
          <Hit x={kx(cx - w / 2)} y={kx(481)} w={kx(w)} h={kx(31)} onPress={() => setFilter(f)} label={`Filter ${f}`} />
        </React.Fragment>
      ))}
      <DesignList x={kx(184)} y={kx(522)} w={kx(376)} h={kx(884)}>
        <View style={{ height: u(kx(Math.max(1, feed.length) * 180 + 10)), width: u(kx(376)) }}>
          {feed.length === 0 ? (
            <DText x={kx(20)} y={kx(60)} w={kx(336)} size={kx(12.5)} color="#BBD3EA" align="center">
              {tab === 'Following'
                ? 'Following needs real accounts. This app has none, so there is no one to follow yet.'
                : tab === 'My Groups' ? 'No groups yet. Post, reply or like something in the Forum and its tags become your groups.' : 'No posts found.'}
            </DText>
          ) : null}
          {feed.map((p, i) => {
            const T = i * 180;
            const sample = !forum.isUserPost(p.id);
            const liked = forum.isLiked(p.id);
            return (
              <React.Fragment key={p.id}>
                <Box x={kx(0)} y={kx(T)} w={kx(374)} h={kx(172)} style={{ borderRadius: u(kx(14)), borderWidth: Math.max(1, u(1.3)), borderColor: 'rgba(50,150,215,0.45)', backgroundColor: 'rgba(4,36,66,0.85)' }} />
                <Box x={kx(11)} y={kx(T + 12)} w={kx(42)} h={kx(42)} style={{ borderRadius: 999, borderWidth: Math.max(1, u(1.6)), borderColor: '#2ED8F8', backgroundColor: '#0B3556', alignItems: 'center', justifyContent: 'center' }}>
                  <Text style={{ color: '#fff', fontSize: u(kx(13)), fontWeight: '700' }}>{initialsOf(p.author)}</Text>
                </Box>
                <DText x={kx(63)} y={kx(T + 14)} w={kx(200)} size={kx(12)} weight="700">{trunc(p.author, 24)}</DText>
                <DText x={kx(63)} y={kx(T + 32)} w={kx(250)} size={kx(10)} color="#9FB4CC">{trunc(`${p.role} · ${p.timeAgo}`, 44)}</DText>
                {sample ? (
                  <Box x={kx(314)} y={kx(T + 14)} w={kx(50)} h={kx(16)} style={{ borderRadius: 8, borderWidth: 1, borderColor: 'rgba(255,200,80,0.8)', alignItems: 'center', justifyContent: 'center' }}>
                    <Text style={{ color: '#FFD27A', fontSize: u(kx(9)) }}>Sample</Text>
                  </Box>
                ) : null}
                <DText x={kx(11)} y={kx(T + 60)} w={kx(352)} size={kx(12.5)} weight="700">{trunc(p.title, 52)}</DText>
                <DText x={kx(11)} y={kx(T + 80)} w={kx(352)} size={kx(10.5)} lh={kx(14)} color="#C6D8EA">{trunc(p.body, 150)}</DText>
                {p.tags.slice(0, 3).map((t, j) => tag(t, kx(11 + j * 92), kx(T + 120)))}
                <Box x={kx(11)} y={kx(T + 146)} w={kx(60)} h={kx(20)} style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Ionicons name={liked ? 'heart' : 'heart-outline'} size={u(kx(15))} color="#FF4D6D" />
                  <Text style={{ color: '#FF7A93', fontSize: u(kx(11)), fontWeight: '700', marginLeft: u(kx(4)) }}>{forum.effectiveLikesFor(p)}</Text>
                </Box>
                <Box x={kx(80)} y={kx(T + 146)} w={kx(60)} h={kx(20)} style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Ionicons name="chatbubble-outline" size={u(kx(14))} color="#EAF4FF" />
                  <Text style={{ color: '#EAF4FF', fontSize: u(kx(11)), marginLeft: u(kx(4)) }}>{forum.replyCountFor(p)}</Text>
                </Box>
                <Hit x={kx(8)} y={kx(T + 142)} w={kx(60)} h={kx(26)} onPress={() => forum.toggleLike(p.id)} label={liked ? `Unlike ${p.title}` : `Like ${p.title}`} />
                <Hit x={kx(0)} y={kx(T)} w={kx(374)} h={kx(140)} onPress={openForum} label={`Post ${p.title}`} />
              </React.Fragment>
            );
          })}
        </View>
      </DesignList>
      {/* Trending Topics */}
      {trending.map((t, i) => {
        const cy = [152, 194, 237, 278, 320][i];
        return (
          <React.Fragment key={t.tag}>
            <Box x={kx(578)} y={kx(cy - 12)} w={kx(24)} h={kx(24)} style={{ borderRadius: 999, backgroundColor: PALETTE[i], alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ color: '#fff', fontSize: u(kx(11)), fontWeight: '700' }}>{i + 1}</Text>
            </Box>
            <DText x={kx(612)} y={kx(cy - 16)} w={kx(126)} size={kx(11.5)} weight="600">{trunc(`#${t.tag.replace(/\s+/g, '')}`, 18)}</DText>
            <DText x={kx(612)} y={kx(cy + 1)} w={kx(126)} size={kx(10)} color="#B5C9DE">{`${t.postCount} post${t.postCount === 1 ? '' : 's'}`}</DText>
            <Hit x={kx(574)} y={kx(cy - 20)} w={kx(168)} h={kx(40)} onPress={openForum} label={`Topic ${t.tag}`} />
          </React.Fragment>
        );
      })}
      {/* Popular Groups */}
      {groups.slice(0, 5).map((g, i) => {
        const cy = [411, 452, 497, 547, 594][i];
        return (
          <React.Fragment key={g.tag}>
            <Box x={kx(580)} y={kx(cy - 15)} w={kx(30)} h={kx(30)} style={{ borderRadius: u(kx(8)), backgroundColor: GROUP_COLORS[i], alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ color: '#fff', fontSize: u(kx(11)), fontWeight: '700' }}>{initialsOf(g.tag)}</Text>
            </Box>
            <DText x={kx(620)} y={kx(cy - 16)} w={kx(80)} size={kx(10.5)} weight="600">{trunc(g.tag, 14)}</DText>
            <DText x={kx(620)} y={kx(cy + 1)} w={kx(80)} size={kx(9.5)} color="#B5C9DE">{`${g.postCount} post${g.postCount === 1 ? '' : 's'}`}</DText>
            <Box x={kx(700)} y={kx(cy - 9)} w={kx(38)} h={kx(18)} style={{ borderRadius: 9, backgroundColor: '#1F6FD8', alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ color: '#fff', fontSize: u(kx(9)), fontWeight: '700' }}>Open</Text>
            </Box>
            <Hit x={kx(574)} y={kx(cy - 20)} w={kx(168)} h={kx(40)} onPress={openForum} label={`Group ${g.tag}`} />
          </React.Fragment>
        );
      })}
      {/* Upcoming Events */}
      {events.length === 0 ? <DText x={kx(580)} y={kx(700)} w={kx(158)} size={kx(10.5)} color="#B5C9DE">No events right now.</DText> : null}
      {events.map((e, i) => {
        const cy = [703, 772, 836][i];
        return (
          <React.Fragment key={e.title}>
            <Box x={kx(578)} y={kx(cy - 24)} w={kx(42)} h={kx(48)} style={{ borderRadius: u(kx(8)), borderWidth: 1, borderColor: 'rgba(80,170,255,0.6)', alignItems: 'center', justifyContent: 'center' }}>
              <Ionicons name="calendar-outline" size={u(kx(20))} color="#EAF4FF" />
              <Text style={{ color: '#9ED0FF', fontSize: u(kx(7.5)), fontWeight: '700' }}>{e.top}</Text>
            </Box>
            <DText x={kx(628)} y={kx(cy - 18)} w={kx(110)} size={kx(9.6)} lh={kx(11.5)} weight="600">{e.title}</DText>
            <DText x={kx(628)} y={kx(cy + 8)} w={kx(110)} size={kx(9)} color="#9ED0FF">{trunc(e.sub, 22)}</DText>
          </React.Fragment>
        );
      })}
      {/* Your activity (replaces the mockup's online members) */}
      <DText x={kx(580)} y={kx(900)} w={kx(150)} size={kx(11)} weight="700">Your activity</DText>
      {[['Posts', mine], ['Replies', myReplies], ['Likes', forum.likedPostIds.length]].map(([l, n], i) => (
        <React.Fragment key={String(l)}>
          <DText x={kx(580 + i * 54)} y={kx(920)} w={kx(50)} size={kx(15)} weight="700" color="#2BE3E8">{String(n)}</DText>
          <DText x={kx(580 + i * 54)} y={kx(940)} w={kx(50)} size={kx(9)} color="#B5C9DE">{String(l)}</DText>
        </React.Fragment>
      ))}
      {/* Top Contributors */}
      {contributors.slice(0, 5).map((c, i) => {
        const cy = [1025, 1062, 1099, 1135, 1171][i];
        return (
          <React.Fragment key={c.author}>
            <Box x={kx(584)} y={kx(cy - 14)} w={kx(28)} h={kx(28)} style={{ borderRadius: 999, borderWidth: 1, borderColor: '#2ED8F8', backgroundColor: '#0B3556', alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ color: '#fff', fontSize: u(kx(9.5)), fontWeight: '700' }}>{initialsOf(c.author)}</Text>
            </Box>
            <DText x={kx(620)} y={kx(cy - 15)} w={kx(118)} size={kx(10.8)} weight="600">{trunc(c.isYou ? `${c.author} (you)` : c.author, 20)}</DText>
            <DText x={kx(620)} y={kx(cy + 1)} w={kx(118)} size={kx(9.5)} color="#B5C9DE">{`${c.score} pts · ${c.posts} post${c.posts === 1 ? '' : 's'}`}</DText>
          </React.Fragment>
        );
      })}
      <Hit x={kx(570)} y={kx(1207)} w={kx(176)} h={kx(86)} onPress={openForum} label="Join the Conversation" />
    </>
  );
}


export default function CommunityScreen({ navigation }: CommunityScreenProps) {
  return (
    <DetailFrame title="Community" navigation={navigation} current="Community">
      <CommunityDetail navigation={navigation} />
    </DetailFrame>
  );
}
