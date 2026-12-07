import { DetailFrame } from '../ui/PageShell';
import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { NavigationProp } from '@react-navigation/native';
import type { RootStackParamList, TabParamList } from '../navigation/types';
import { QUIZ_INDEX } from '../data/catalog-index';
import { SPECIALTY_TRACKS } from '../data/specialties';
import { COLORS, FONT_SIZE, RADIUS, SPACING, sharedStyles } from '../theme';
import { useForum } from '../state/ForumContext';
import { useProgressOptional } from '../state/ProgressContext';
import { deriveSpecialtyGroups, tagLabel, trendingTopics } from '../community/groups';
import { isFeatureEnabled } from '../config/featureFlags';
import { computeTopContributors } from '../utils/community';
import { nextUnattemptedSet } from '../utils/quizStates';
import Card from '../components/Card';
import Chip from '../components/Chip';
import EmptyState from '../components/EmptyState';
import ScreenShell from '../components/ScreenShell';
import SearchBar from '../components/SearchBar';
import SectionHeader from '../components/SectionHeader';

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

/**
 * Community hub (goal 5), Phase 3.
 *
 * Real-data rules:
 * - Groups are the catalog's real specialty tracks, with their real
 *   lesson/quiz counts. No member counts exist, so none are shown.
 * - The feed contains real posts only: the learner's own
 *   (local-first) plus, when signed in and the community backend is
 *   switched on (db/schema-v5.4-community-competitions.sql applied
 *   by Ahmed), other signed-in learners' posts. The old demo/seed
 *   posts (invented authors and like/comment counts) are never
 *   rendered; with no posts yet the feed is an honest empty state.
 * - Trending topics and Top Contributors are computed from the
 *   learner's own activity only.
 * - Joining a group is persisted on this device and syncs to the
 *   account when the backend is on; no member counts are claimed.
 */
export function CommunityDetail({ navigation }: CommunityScreenProps) {
  const forum = useForum();
  const { quizAttempts } = useProgressOptional();
  const [tab, setTab] = useState<CommunityTab>('Home');
  const [query, setQuery] = useState('');
  const [selectedGroupId, setSelectedGroupId] = useState<string | null>(null);

  const visiblePosts = useMemo(
    () => forum.allPosts.filter((p) => !forum.hiddenPostIds.includes(p.id)),
    [forum.allPosts, forum.hiddenPostIds],
  );
  const myVisiblePosts = useMemo(
    () => forum.userPosts.filter((p) => !forum.hiddenPostIds.includes(p.id)),
    [forum.userPosts, forum.hiddenPostIds],
  );
  const syncLive = forum.syncStatus === 'synced';
  const groups = useMemo(
    () => deriveSpecialtyGroups(SPECIALTY_TRACKS, myVisiblePosts, forum.joinedGroupIds),
    [myVisiblePosts, forum.joinedGroupIds],
  );
  const myGroups = useMemo(() => groups.filter((g) => g.joined), [groups]);
  const trending = useMemo(() => trendingTopics(myVisiblePosts, 5), [myVisiblePosts]);
  const contributors = useMemo(
    () => computeTopContributors([], forum.userPosts, forum.ownReplies, forum.likedPostIds),
    [forum.userPosts, forum.ownReplies, forum.likedPostIds],
  );
  const dailyChallenge = useMemo(
    () => nextUnattemptedSet(QUIZ_INDEX, quizAttempts),
    [quizAttempts],
  );

  const feedPosts = useMemo(() => {
    let list = [...visiblePosts];
    if (tab === 'Trending') {
      list.sort((a, b) => forum.effectiveLikesFor(b) - forum.effectiveLikesFor(a));
    }
    if (tab === 'My Groups') {
      const ids = new Set(myGroups.map((g) => g.id));
      list = list.filter((p) => p.tags.some((t) => ids.has(t)));
    }
    if (selectedGroupId) {
      list = list.filter((p) => p.tags.includes(selectedGroupId));
    }
    const q = query.trim().toLowerCase();
    if (q.length > 0) {
      list = list.filter(
        (post) =>
          post.title.toLowerCase().includes(q) ||
          post.body.toLowerCase().includes(q) ||
          post.author.toLowerCase().includes(q),
      );
    }
    return list;
  }, [visiblePosts, tab, query, forum, myGroups, selectedGroupId]);

  const openForum = () => navigation?.navigate('Forum');

  return (
    <ScreenShell
      title="Community"
      subtitle={
        syncLive
          ? 'Specialty groups from your real course tracks. Community sync is on — your posts are shared with signed-in learners.'
          : 'Specialty groups from your real course tracks. Your posts stay on this device until you are signed in and the community backend is switched on.'
      }
      showBack
      onBack={() => navigation?.goBack()}
    >
      <Card style={styles.bannerCard}>
        <Text style={styles.bannerTitle}>NurseVerse Community</Text>
        <Text style={styles.bannerSub}>
          {groups.length} specialty groups from the real catalog · {myVisiblePosts.length} post
          {myVisiblePosts.length === 1 ? '' : 's'} written by you ·{' '}
          {myGroups.length} group{myGroups.length === 1 ? '' : 's'} joined.
        </Text>
        <Text style={styles.bannerSubAr}>
          {syncLive
            ? 'مجموعات تخصصية من المسارات الحقيقية — مزامنة المجتمع مفعّلة ومنشوراتك تُشارك مع المتعلمين المسجلين.'
            : 'مجموعات تخصصية من المسارات الحقيقية — منشوراتك محفوظة على هذا الجهاز حتى تسجّل الدخول ويتم تفعيل خادم المجتمع.'}
        </Text>
        <TouchableOpacity style={[sharedStyles.primaryButton, styles.bannerButton]} onPress={openForum} accessibilityRole="button">
          <Text style={sharedStyles.primaryButtonText}>Open the Forum ›</Text>
        </TouchableOpacity>
      </Card>

      {isFeatureEnabled('competitions') ? (
        <Card style={styles.competitionCard} onPress={() => navigation?.navigate('Challenges')}>
          <Text style={styles.competitionTitle}>University Competitions</Text>
          <Text style={styles.competitionSub}>
            Create or join a university team with a team code, play timed rounds from the real
            question bank, and climb a leaderboard built only from recorded scores.
          </Text>
          <Text style={styles.competitionSubAr}>
            مسابقات الجامعات: أنشئ فريقاً أو انضم بكود الفريق، والعب جولات مؤقتة من بنك الأسئلة
            الحقيقي.
          </Text>
          <Text style={styles.competitionAction}>Open competitions ›</Text>
        </Card>
      ) : null}

      <View style={styles.chips}>
        {TABS.map((t) => (
          <Chip key={t} label={t} selected={tab === t} onPress={() => setTab(t)} />
        ))}
      </View>

      {tab === 'Following' ? (
        <EmptyState
          title="No one to follow yet"
          message={
            syncLive
              ? 'Following individual learners is not part of the community backend yet — your joined specialty groups are under My Groups instead.'
              : 'Following needs real accounts on a server. That backend is not switched on yet, so there is nobody to follow — your joined specialty groups are under My Groups instead.'
          }
          actionLabel="See my groups"
          onAction={() => setTab('My Groups')}
        />
      ) : (
        <>
          <SearchBar value={query} onChangeText={setQuery} placeholder="Search your posts..." />
          {selectedGroupId ? (
            <View style={styles.chips}>
              <Chip
                label={`${tagLabel(selectedGroupId, groups)} ✕`}
                selected
                onPress={() => setSelectedGroupId(null)}
              />
            </View>
          ) : null}
          {tab === 'My Groups' && myGroups.length === 0 ? (
            <EmptyState
              title="You have not joined a group yet"
              message={
                syncLive
                  ? 'Join a specialty group below and its posts will collect here. Joining syncs to your account.'
                  : 'Join a specialty group below and its posts will collect here. Joining is saved on this device and syncs once the backend is on.'
              }
            />
          ) : feedPosts.length === 0 ? (
            <EmptyState
              title={visiblePosts.length === 0 ? 'No posts yet' : 'No posts match'}
              message={
                visiblePosts.length === 0
                  ? syncLive
                    ? 'This feed only shows real posts from signed-in learners. Sample posts with invented authors are not shown. Write the first post in the Forum.'
                    : 'This feed only shows real posts — yours, on this device for now. Sample posts with invented authors are not shown. Write the first post in the Forum.'
                  : 'Try a different search, tab or group.'
              }
              actionLabel="Write a post"
              onAction={openForum}
            />
          ) : (
            feedPosts.map((post) => (
              <Card key={post.id} style={styles.postCard} onPress={openForum}>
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
                  {post.tags[0] ? (
                    <Text style={styles.category}>{tagLabel(post.tags[0], groups)}</Text>
                  ) : null}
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
      <Text style={styles.sectionNote}>
        Specialty groups derived from the real catalog tracks — lesson and quiz counts are the
        track&apos;s actual content. Member counts are not shown: membership is private to each
        learner, so no count is invented.
      </Text>
      {groups.map((g) => (
        <Card key={g.id} style={styles.groupCard}>
          <View style={styles.groupRow}>
            <View style={styles.groupMain}>
              <Text style={styles.groupName}>{g.name}</Text>
              <Text style={styles.groupNameAr}>{g.nameAr}</Text>
              <Text style={styles.groupSub}>
                {g.lessonCount} lessons · {g.quizCount} quiz set{g.quizCount === 1 ? '' : 's'} ·{' '}
                {g.myPostCount} post{g.myPostCount === 1 ? '' : 's'} by you
              </Text>
            </View>
            <TouchableOpacity
              style={g.joined ? styles.joinedButton : styles.joinButton}
              onPress={() => forum.toggleJoinGroup(g.id)}
              accessibilityLabel={g.joined ? `Leave ${g.name}` : `Join ${g.name}`} accessibilityRole="button">
              <Text style={g.joined ? styles.joinedButtonText : styles.joinButtonText}>
                {g.joined ? 'Joined ✓' : 'Join'}
              </Text>
            </TouchableOpacity>
          </View>
          <TouchableOpacity
            onPress={() => {
              setSelectedGroupId(selectedGroupId === g.id ? null : g.id);
              setTab('Home');
            }}
            accessibilityLabel={`Show posts in ${g.name}`} accessibilityRole="button">
            <Text style={styles.groupAction}>
              {selectedGroupId === g.id ? 'Showing this group — tap to clear' : 'Show posts in this group ›'}
            </Text>
          </TouchableOpacity>
        </Card>
      ))}

      <SectionHeader title="Trending Topics" />
      {trending.length === 0 ? (
        <EmptyState
          title="No trending topics yet"
          message="Topics come from tags on your own posts. Post in the Forum and your most-used topics appear here — nothing is invented."
        />
      ) : (
        trending.map((t) => (
          <Card key={t.tag} style={styles.groupCard}>
            <Text style={styles.groupName}>#{t.tag}</Text>
            <Text style={styles.groupSub}>
              {t.postCount} post{t.postCount === 1 ? '' : 's'} by you
            </Text>
          </Card>
        ))
      )}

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
          <Text style={styles.eventSub}>
            You have attempted every quiz set. Retry your weakest one from Quizzes.
          </Text>
        </Card>
      )}

      <SectionHeader title="Top Contributors" />
      {contributors.length === 0 ? (
        <EmptyState
          title="No contributors yet"
          message="Contributors are ranked from real activity on this device. Post or reply in the Forum and you will appear here."
          actionLabel="Open the Forum"
          onAction={openForum}
        />
      ) : (
        contributors.map((c, index) => (
          <Card key={c.author} style={styles.groupCard}>
            <Text style={styles.groupName}>
              {index + 1}. {c.author}
              {c.isYou ? ' · You' : ''}
            </Text>
            <Text style={styles.groupSub}>
              {c.posts} post{c.posts === 1 ? '' : 's'} · {c.replies} repl
              {c.replies === 1 ? 'y' : 'ies'} · {c.likesReceived} likes received · {c.score} pts
            </Text>
          </Card>
        ))
      )}
      <Text style={styles.sectionNote}>
        Ranked from your own activity only — other learners are not ranked under one shared name,
        so nobody is credited with someone else&apos;s posts.
      </Text>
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
  competitionCard: {
    borderColor: COLORS.cyan,
    marginBottom: SPACING.md,
  },
  competitionTitle: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.lg,
    fontWeight: '800',
  },
  competitionSub: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    marginTop: SPACING.sm,
  },
  competitionSubAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    textAlign: 'right',
    marginTop: 4,
  },
  competitionAction: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    marginTop: SPACING.sm,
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
  groupMain: {
    flex: 1,
    marginRight: SPACING.sm,
  },
  groupName: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
  },
  groupNameAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    textAlign: 'right',
    marginTop: 2,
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
    marginTop: SPACING.sm,
  },
  joinButton: {
    minHeight: 44,
    justifyContent: 'center',
    backgroundColor: COLORS.cyan,
    borderRadius: RADIUS.pill,
    paddingHorizontal: SPACING.lg,
    paddingVertical: 8,
  },
  joinButtonText: {
    color: COLORS.background,
    fontSize: FONT_SIZE.sm,
    fontWeight: '800',
  },
  joinedButton: {
    minHeight: 44,
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.cyan,
    borderRadius: RADIUS.pill,
    paddingHorizontal: SPACING.lg,
    paddingVertical: 8,
    backgroundColor: COLORS.cyanDim,
  },
  joinedButtonText: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '800',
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
  eventAction: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    marginTop: SPACING.sm,
  },
});

export default function CommunityScreen({ navigation }: CommunityScreenProps) {
  return (
    <DetailFrame title="Community" navigation={navigation} current="Community">
      <CommunityDetail navigation={navigation} />
    </DetailFrame>
  );
}
