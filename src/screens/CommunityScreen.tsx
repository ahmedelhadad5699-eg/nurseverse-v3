import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { NavigationProp } from '@react-navigation/native';
import type { RootStackParamList, TabParamList } from '../navigation/types';
import { FORUM_POSTS } from '../data/forum';
import { ALL_QUIZ_SETS } from '../data/catalog';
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

export default function CommunityScreen({ navigation }: CommunityScreenProps) {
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
    () => nextUnattemptedSet(ALL_QUIZ_SETS, quizAttempts),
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
            {dailyChallenge.questions.length} questions · {dailyChallenge.category} · your next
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
