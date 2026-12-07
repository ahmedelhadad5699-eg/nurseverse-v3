import { DetailFrame } from '../ui/PageShell';
import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { NavigationProp } from '@react-navigation/native';
import type { RootStackParamList, TabParamList } from '../navigation/types';
import { QUIZ_INDEX } from '../data/catalog-index';
import { SPECIALTY_TRACKS } from '../data/specialties';
import { COLORS, FONT_SIZE, RADIUS, SPACING, sharedStyles } from '../theme';
import { useForum } from '../state/ForumContext';
import { useProfileOptional } from '../state/ProfileContext';
import { useProgressOptional } from '../state/ProgressContext';
import { deriveSpecialtyGroups, tagLabel, trendingTopics } from '../community/groups';
import {
  deriveMembers,
  postAuthorKey,
  searchCommunity,
  trendingPosts,
} from '../community/social';
import PostCard from '../community/PostCard';
import { ForumNotificationsPanel, MemberProfilePanel } from '../community/ForumPanels';
import { isFeatureEnabled } from '../config/featureFlags';
import { computeTopContributors } from '../utils/community';
import { nextUnattemptedSet } from '../utils/quizStates';
import Card from '../components/Card';
import Chip from '../components/Chip';
import EmptyState from '../components/EmptyState';
import ScreenShell from '../components/ScreenShell';
import SearchBar from '../components/SearchBar';
import SectionHeader from '../components/SectionHeader';

type AppNavigation = NavigationProp<
  RootStackParamList & TabParamList & { DoctorChannels: undefined; Community: undefined; Library: undefined }
>;

interface CommunityScreenProps {
  navigation?: AppNavigation;
}

type CommunityTab = 'Feed' | 'My Groups' | 'Trending' | 'Following' | 'Saved' | 'Notifications';

const TABS: CommunityTab[] = ['Feed', 'My Groups', 'Trending', 'Following', 'Saved', 'Notifications'];

/**
 * Community hub (goal 5) — Facebook-like feed inside NurseVerse.
 *
 * Real-data rules:
 * - Groups are the catalog's real specialty tracks with real
 *   lesson/quiz counts and real visible post counts. Member counts
 *   are private per learner, so none are invented.
 * - The feed contains real posts only (mine local-first + synced
 *   learners' posts when the backend is on). Demo posts with invented
 *   authors/counts are never rendered.
 * - Trending, people, search and contributors are computed from the
 *   posts/replies/reactions that actually exist.
 * - Following works for identifiable authors; the generic backend
 *   label (no display names stored yet) is honestly not followable.
 */
export function CommunityDetail({ navigation }: CommunityScreenProps) {
  const forum = useForum();
  const { profile } = useProfileOptional();
  const { quizAttempts } = useProgressOptional();
  const [tab, setTab] = useState<CommunityTab>('Feed');
  const [query, setQuery] = useState('');
  const [selectedGroupId, setSelectedGroupId] = useState<string | null>(null);
  const [profileKey, setProfileKey] = useState<string | null>(null);
  const authorName = profile?.name?.trim() ? profile.name.trim() : 'You';
  const syncLive = forum.syncStatus === 'synced';

  const visiblePosts = useMemo(
    () => forum.allPosts.filter((p) => !forum.hiddenPostIds.includes(p.id)),
    [forum.allPosts, forum.hiddenPostIds],
  );
  const myVisiblePosts = useMemo(
    () => forum.userPosts.filter((p) => !forum.hiddenPostIds.includes(p.id)),
    [forum.userPosts, forum.hiddenPostIds],
  );
  const groups = useMemo(
    () => deriveSpecialtyGroups(SPECIALTY_TRACKS, myVisiblePosts, forum.joinedGroupIds, visiblePosts),
    [myVisiblePosts, forum.joinedGroupIds, visiblePosts],
  );
  const myGroups = useMemo(() => groups.filter((g) => g.joined), [groups]);
  const members = useMemo(
    () => deriveMembers(visiblePosts, forum.replies),
    [visiblePosts, forum.replies],
  );
  const selectedMember = members.find((m) => m.key === profileKey) ?? null;
  const topics = useMemo(() => trendingTopics(visiblePosts, 5), [visiblePosts]);
  const trending = useMemo(
    () => trendingPosts(visiblePosts, forum.replies, forum.myReactions, forum.shareCounts, 5),
    [visiblePosts, forum.replies, forum.myReactions, forum.shareCounts],
  );
  const contributors = useMemo(
    () => computeTopContributors([], forum.userPosts, forum.ownReplies, forum.likedPostIds),
    [forum.userPosts, forum.ownReplies, forum.likedPostIds],
  );
  const dailyChallenge = useMemo(
    () => nextUnattemptedSet(QUIZ_INDEX, quizAttempts),
    [quizAttempts],
  );
  const search = useMemo(
    () => searchCommunity(query, visiblePosts, groups, members),
    [query, visiblePosts, groups, members],
  );
  const searching = query.trim().length > 0;

  const feedPosts = useMemo(() => {
    let list = [...visiblePosts];
    if (tab === 'Trending') {
      const ranked = trendingPosts(list, forum.replies, forum.myReactions, forum.shareCounts, list.length);
      const score = new Map(ranked.map((t) => [t.post.id, t.score]));
      list = list
        .filter((p) => (score.get(p.id) ?? 0) > 0)
        .sort((a, b) => (score.get(b.id) ?? 0) - (score.get(a.id) ?? 0));
    }
    if (tab === 'My Groups') {
      const ids = new Set(myGroups.map((g) => g.id));
      list = list.filter((p) => p.tags.some((t) => ids.has(t)));
    }
    if (tab === 'Following') {
      list = list.filter((p) => {
        const key = postAuthorKey(p);
        return key !== null && forum.followedAuthorKeys.includes(key);
      });
    }
    if (tab === 'Saved') list = list.filter((p) => forum.savedPostIds.includes(p.id));
    if (selectedGroupId) list = list.filter((p) => p.tags.includes(selectedGroupId));
    return list;
  }, [visiblePosts, tab, forum, myGroups, selectedGroupId]);

  const openForum = () => navigation?.navigate('Forum');
  const selectedGroup = groups.find((g) => g.id === selectedGroupId) ?? null;

  const renderPost = (postId: string) => {
    const post = visiblePosts.find((p) => p.id === postId);
    if (!post) return null;
    return (
      <PostCard
        key={post.id}
        post={post}
        groups={groups}
        forum={forum}
        authorName={authorName}
        syncLive={syncLive}
        onToggleReplies={openForum}
        onAuthorPress={setProfileKey}
      />
    );
  };

  const emptyForTab = () => {
    if (visiblePosts.length === 0) {
      return (
        <EmptyState
          title="No posts yet"
          message={
            syncLive
              ? 'This feed only shows real posts from signed-in learners. Sample posts with invented authors are not shown. Write the first post in the Forum.'
              : 'This feed only shows real posts — yours, on this device for now. Sample posts with invented authors are not shown. Write the first post in the Forum.'
          }
          actionLabel="Write a post"
          onAction={openForum}
        />
      );
    }
    if (tab === 'My Groups' && myGroups.length === 0) {
      return (
        <EmptyState
          title="You have not joined a group yet"
          message="Join a specialty group below and its posts will collect here."
        />
      );
    }
    if (tab === 'Following') {
      return (
        <EmptyState
          title="No posts from people you follow yet"
          message={
            forum.followedAuthorKeys.length === 0
              ? 'Follow an identifiable author from their post or profile below and their posts collect here. Members whose display name has not synced yet cannot be followed — one shared label could be many people.'
              : 'The people you follow have no visible posts yet.'
          }
        />
      );
    }
    if (tab === 'Saved') {
      return (
        <EmptyState
          title="No saved posts yet"
          message="Tap Save on any post and it collects here for later."
        />
      );
    }
    if (tab === 'Trending') {
      return (
        <EmptyState
          title="Nothing trending yet"
          message="Trending ranks real reactions, comments and shares. Engage with a post and it can trend — nothing is invented."
        />
      );
    }
    return (
      <EmptyState
        title="No posts match"
        message="Try a different tab or group, or write the first post in this group."
        actionLabel="Open the Forum"
        onAction={openForum}
      />
    );
  };

  return (
    <ScreenShell
      title="Community"
      subtitle={
        syncLive
          ? 'Your nursing feed — community sync is on, posts are shared with signed-in learners.'
          : 'Your nursing feed — posts stay on this device until you are signed in and the community backend is switched on.'
      }
      showBack
      onBack={() => navigation?.goBack()}
      maxContentWidth={860}
    >
      <View style={styles.column}>
        <Card style={styles.bannerCard}>
          <Text style={styles.bannerTitle}>NurseVerse Community</Text>
          <Text style={styles.bannerSub}>
            {groups.length} specialty groups · {visiblePosts.length} real post
            {visiblePosts.length === 1 ? '' : 's'} in the feed · {myGroups.length} group
            {myGroups.length === 1 ? '' : 's'} joined · {forum.followedAuthorKeys.length}{' '}
            following · {forum.savedPostIds.length} saved
            {forum.unreadNotifications > 0
              ? ` · ${forum.unreadNotifications} unread notification${forum.unreadNotifications === 1 ? '' : 's'}`
              : ''}
            .
          </Text>
          <Text style={styles.bannerSubAr}>
            {syncLive
              ? 'خلاصة تمريض حقيقية — مزامنة المجتمع مفعّلة ومنشوراتك تُشارك مع المتعلمين المسجلين.'
              : 'خلاصة تمريض حقيقية — منشوراتك محفوظة على هذا الجهاز حتى تسجّل الدخول ويتم تفعيل خادم المجتمع.'}
          </Text>
          <TouchableOpacity
            activeOpacity={0.85}
            style={[sharedStyles.primaryButton, styles.bannerButton]}
            onPress={openForum}
            accessibilityRole="button"
          >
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

        <SearchBar
          value={query}
          onChangeText={setQuery}
          placeholder="Search posts, groups and people..."
        />

        {searching ? (
          <View>
            <SectionHeader title="Search results" />
            {search.posts.length === 0 && search.groups.length === 0 && search.people.length === 0 ? (
              <EmptyState
                title="No matches"
                message="Nothing in the real feed, groups or members matches that search yet."
              />
            ) : null}
            {search.people.length > 0 ? (
              <>
                <Text style={styles.resultLabel}>People</Text>
                {search.people.map((member) => (
                  <Card key={member.key} style={styles.rowCard}>
                    <TouchableOpacity
                      onPress={() => setProfileKey(member.key)}
                      accessibilityRole="button"
                      accessibilityLabel={`View ${member.name} profile`}
                    >
                      <Text style={styles.rowTitle}>
                        {member.name}
                        {member.isMe ? ' · You' : ''}
                      </Text>
                      <Text style={styles.rowSub}>
                        {member.role} · {member.postCount} posts · {member.replyCount} comments
                      </Text>
                    </TouchableOpacity>
                  </Card>
                ))}
              </>
            ) : null}
            {search.groups.length > 0 ? (
              <>
                <Text style={styles.resultLabel}>Groups</Text>
                {search.groups.map((group) => (
                  <Card key={group.id} style={styles.rowCard}>
                    <TouchableOpacity
                      onPress={() => {
                        setSelectedGroupId(group.id);
                        setTab('Feed');
                        setQuery('');
                      }}
                      accessibilityRole="button"
                      accessibilityLabel={`Open ${group.name} group feed`}
                    >
                      <Text style={styles.rowTitle}>{group.name}</Text>
                      <Text style={styles.rowSub}>
                        {group.nameAr} · {group.totalPostCount} posts in the feed
                      </Text>
                    </TouchableOpacity>
                  </Card>
                ))}
              </>
            ) : null}
            {search.posts.length > 0 ? (
              <>
                <Text style={styles.resultLabel}>Posts</Text>
                {search.posts.map((post) => renderPost(post.id))}
              </>
            ) : null}
          </View>
        ) : (
          <>
            <View style={styles.chips}>
              {TABS.map((t) => (
                <Chip
                  key={t}
                  label={
                    t === 'Notifications' && forum.unreadNotifications > 0
                      ? `Notifications (${forum.unreadNotifications})`
                      : t
                  }
                  selected={tab === t}
                  onPress={() => setTab(t)}
                />
              ))}
            </View>

            {selectedMember ? (
              <MemberProfilePanel
                member={selectedMember}
                posts={visiblePosts}
                groups={groups}
                forum={forum}
                profileLines={
                  selectedMember.isMe && profile
                    ? [profile.role, profile.academic.institution, profile.country].filter(
                        (line): line is string => Boolean(line?.trim()),
                      )
                    : undefined
                }
                onClose={() => setProfileKey(null)}
                onOpenPost={openForum}
              />
            ) : null}

            {tab === 'Notifications' ? (
              <ForumNotificationsPanel forum={forum} onOpenPost={openForum} />
            ) : (
              <>
                {selectedGroup ? (
                  <Card style={styles.groupFeedCard}>
                    <Text style={styles.rowTitle}>{selectedGroup.name}</Text>
                    <Text style={styles.rowSubAr}>{selectedGroup.nameAr}</Text>
                    <Text style={styles.rowSub}>
                      {selectedGroup.tagline} · {selectedGroup.totalPostCount} post
                      {selectedGroup.totalPostCount === 1 ? '' : 's'} in this group ·{' '}
                      {selectedGroup.lessonCount} lessons · {selectedGroup.quizCount} quiz sets
                    </Text>
                    <View style={styles.groupFeedActions}>
                      <TouchableOpacity
                        style={selectedGroup.joined ? styles.joinedButton : styles.joinButton}
                        onPress={() => forum.toggleJoinGroup(selectedGroup.id)}
                        accessibilityRole="button"
                        accessibilityState={{ selected: selectedGroup.joined }}
                        accessibilityLabel={
                          selectedGroup.joined
                            ? `Leave ${selectedGroup.name}`
                            : `Join ${selectedGroup.name}`
                        }
                      >
                        <Text style={selectedGroup.joined ? styles.joinedText : styles.joinText}>
                          {selectedGroup.joined ? 'Joined ✓ — tap to leave' : 'Join group'}
                        </Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={styles.smallAction}
                        onPress={() => setSelectedGroupId(null)}
                        accessibilityRole="button"
                      >
                        <Text style={styles.smallActionText}>All posts ✕</Text>
                      </TouchableOpacity>
                    </View>
                  </Card>
                ) : null}
                {feedPosts.length === 0
                  ? emptyForTab()
                  : feedPosts.map((post) => renderPost(post.id))}
              </>
            )}
          </>
        )}

        <SectionHeader title="Popular Groups" />
        <Text style={styles.sectionNote}>
          Specialty groups derived from the real catalog tracks — lesson, quiz and post counts are
          real. Member counts are not shown: membership is private to each learner, so no count
          is invented.
        </Text>
        <View style={styles.groupGrid}>
          {groups.map((g) => (
            <Card key={g.id} style={styles.groupCard}>
              <Text style={styles.rowTitle}>{g.name}</Text>
              <Text style={styles.rowSubAr}>{g.nameAr}</Text>
              <Text style={styles.rowSub}>
                {g.lessonCount} lessons · {g.quizCount} quiz set{g.quizCount === 1 ? '' : 's'} ·{' '}
                {g.totalPostCount} post{g.totalPostCount === 1 ? '' : 's'} in the feed ·{' '}
                {g.myPostCount} by you
              </Text>
              <View style={styles.groupFeedActions}>
                <TouchableOpacity
                  style={g.joined ? styles.joinedButton : styles.joinButton}
                  onPress={() => forum.toggleJoinGroup(g.id)}
                  accessibilityRole="button"
                  accessibilityState={{ selected: g.joined }}
                  accessibilityLabel={g.joined ? `Leave ${g.name}` : `Join ${g.name}`}
                >
                  <Text style={g.joined ? styles.joinedText : styles.joinText}>
                    {g.joined ? 'Joined ✓' : 'Join'}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.smallAction}
                  onPress={() => {
                    setSelectedGroupId(selectedGroupId === g.id ? null : g.id);
                    setTab('Feed');
                  }}
                  accessibilityRole="button"
                  accessibilityLabel={`Show posts in ${g.name}`}
                >
                  <Text style={styles.smallActionText}>
                    {selectedGroupId === g.id ? 'Showing — tap to clear' : 'Group feed ›'}
                  </Text>
                </TouchableOpacity>
              </View>
            </Card>
          ))}
        </View>

        <SectionHeader title="People" />
        {members.length === 0 ? (
          <EmptyState
            title="No members to show yet"
            message="Members appear from real posts and comments. Post in the Forum and you will be the first — no invented users are shown."
            actionLabel="Open the Forum"
            onAction={openForum}
          />
        ) : (
          members.map((member) => {
            const following = forum.isFollowingAuthor(member.key);
            return (
              <Card key={member.key} style={styles.rowCard}>
                <View style={styles.peopleRow}>
                  <TouchableOpacity
                    style={styles.peopleMain}
                    onPress={() => setProfileKey(member.key)}
                    accessibilityRole="button"
                    accessibilityLabel={`View ${member.name} profile`}
                  >
                    <Text style={styles.rowTitle}>
                      {member.name}
                      {member.isMe ? ' · You' : ''}
                    </Text>
                    <Text style={styles.rowSub}>
                      {member.role} · {member.postCount} posts · {member.replyCount} comments ·{' '}
                      {member.reactionsReceived} reactions received
                    </Text>
                  </TouchableOpacity>
                  {!member.isMe ? (
                    <TouchableOpacity
                      style={following ? styles.joinedButton : styles.joinButton}
                      onPress={() => forum.toggleFollowAuthor(member.key, member.name)}
                      accessibilityRole="button"
                      accessibilityState={{ selected: following }}
                      accessibilityLabel={following ? `Unfollow ${member.name}` : `Follow ${member.name}`}
                    >
                      <Text style={following ? styles.joinedText : styles.joinText}>
                        {following ? 'Following ✓' : '+ Follow'}
                      </Text>
                    </TouchableOpacity>
                  ) : null}
                </View>
              </Card>
            );
          })
        )}
        <Text style={styles.sectionNote}>
          Members whose display name has not synced yet appear in the feed as “NurseVerse member”
          and cannot be followed or profiled — one shared label could be many different people.
        </Text>

        <SectionHeader title="Trending Topics" />
        {topics.length === 0 && trending.length === 0 ? (
          <EmptyState
            title="No trending topics yet"
            message="Topics and trending posts come from real tags, reactions, comments and shares in the feed. Nothing is invented."
          />
        ) : (
          <>
            {topics.map((t) => (
              <Card key={t.tag} style={styles.rowCard}>
                <TouchableOpacity
                  onPress={() => setQuery(t.tag)}
                  accessibilityRole="button"
                  accessibilityLabel={`Search ${t.tag}`}
                >
                  <Text style={styles.rowTitle}>#{t.tag}</Text>
                  <Text style={styles.rowSub}>
                    {t.postCount} post{t.postCount === 1 ? '' : 's'} in the feed
                  </Text>
                </TouchableOpacity>
              </Card>
            ))}
            {trending.map((t, index) => (
              <Card key={t.post.id} style={styles.rowCard}>
                <TouchableOpacity
                  onPress={openForum}
                  accessibilityRole="button"
                  accessibilityLabel={`Open trending post ${t.post.title}`}
                >
                  <Text style={styles.rowTitle}>
                    {index + 1}. {t.post.title}
                  </Text>
                  <Text style={styles.rowSub}>
                    {t.reactions} reactions · {t.replies} comments
                    {t.sharesByMe > 0 ? ` · shared by you ${t.sharesByMe}×` : ''}
                    {t.post.tags[0] ? ` · ${tagLabel(t.post.tags[0], groups)}` : ''}
                  </Text>
                </TouchableOpacity>
              </Card>
            ))}
          </>
        )}

        <SectionHeader title="Upcoming Events" />
        {dailyChallenge ? (
          <Card
            style={styles.eventCard}
            onPress={() => navigation?.navigate('QuizRunner', { setId: dailyChallenge.id })}
          >
            <Text style={styles.eventTitle}>Daily Challenge — {dailyChallenge.title}</Text>
            <Text style={styles.eventSub}>
              {dailyChallenge.questionCount ?? 0} questions · {dailyChallenge.category} · your
              next unattempted quiz set. No date is shown because the app sets no exam dates.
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
            message="Contributors are ranked from real activity on this device. Post or comment in the Forum and you will appear here."
            actionLabel="Open the Forum"
            onAction={openForum}
          />
        ) : (
          contributors.map((c, index) => (
            <Card key={c.author} style={styles.rowCard}>
              <Text style={styles.rowTitle}>
                {index + 1}. {c.author}
                {c.isYou ? ' · You' : ''}
              </Text>
              <Text style={styles.rowSub}>
                {c.posts} post{c.posts === 1 ? '' : 's'} · {c.replies} comment
                {c.replies === 1 ? '' : 's'} · {c.likesReceived} likes received · {c.score} pts
              </Text>
            </Card>
          ))
        )}
        <Text style={styles.sectionNote}>
          Ranked from your own activity only — other learners are not ranked under one shared
          name, so nobody is credited with someone else&apos;s posts.
        </Text>
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  column: { width: '100%', maxWidth: 760, alignSelf: 'center' },
  bannerCard: { backgroundColor: COLORS.surface2, borderColor: COLORS.cyan, marginBottom: SPACING.md },
  bannerTitle: { color: COLORS.text, fontSize: FONT_SIZE.xl, fontWeight: '800', lineHeight: 28 },
  bannerSub: { color: COLORS.muted, fontSize: FONT_SIZE.sm, lineHeight: 20, marginTop: SPACING.sm },
  bannerSubAr: { color: COLORS.muted, fontSize: FONT_SIZE.sm, lineHeight: 20, textAlign: 'right', marginTop: 4 },
  bannerButton: { marginTop: SPACING.md, alignSelf: 'flex-start' },
  competitionCard: { borderColor: COLORS.cyan, marginBottom: SPACING.md },
  competitionTitle: { color: COLORS.cyan, fontSize: FONT_SIZE.lg, fontWeight: '800' },
  competitionSub: { color: COLORS.muted, fontSize: FONT_SIZE.sm, lineHeight: 20, marginTop: SPACING.sm },
  competitionSubAr: { color: COLORS.muted, fontSize: FONT_SIZE.sm, lineHeight: 20, textAlign: 'right', marginTop: 4 },
  competitionAction: { color: COLORS.cyan, fontSize: FONT_SIZE.sm, fontWeight: '700', marginTop: SPACING.sm },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm, marginVertical: SPACING.md },
  resultLabel: { color: COLORS.cyan, fontSize: FONT_SIZE.sm, fontWeight: '800', marginVertical: SPACING.sm },
  rowCard: { marginBottom: SPACING.sm },
  rowTitle: { color: COLORS.text, fontSize: FONT_SIZE.md, fontWeight: '700', lineHeight: 21 },
  rowSub: { color: COLORS.muted, fontSize: FONT_SIZE.sm, lineHeight: 19, marginTop: 2 },
  rowSubAr: { color: COLORS.muted, fontSize: FONT_SIZE.sm, textAlign: 'right', marginTop: 2 },
  groupGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
  groupCard: { flexGrow: 1, flexBasis: 320, minWidth: 0, marginBottom: SPACING.sm },
  groupFeedCard: { borderColor: COLORS.cyan, marginBottom: SPACING.md },
  groupFeedActions: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm, marginTop: SPACING.sm },
  joinButton: {
    minHeight: 44, justifyContent: 'center', backgroundColor: COLORS.cyan,
    borderRadius: RADIUS.pill, paddingHorizontal: SPACING.lg,
  },
  joinText: { color: COLORS.background, fontSize: FONT_SIZE.sm, fontWeight: '800' },
  joinedButton: {
    minHeight: 44, justifyContent: 'center', borderWidth: 1, borderColor: COLORS.cyan,
    borderRadius: RADIUS.pill, paddingHorizontal: SPACING.lg, backgroundColor: COLORS.cyanDim,
  },
  joinedText: { color: COLORS.cyan, fontSize: FONT_SIZE.sm, fontWeight: '800' },
  smallAction: {
    minHeight: 44, justifyContent: 'center', borderWidth: 1, borderColor: COLORS.border,
    borderRadius: RADIUS.pill, paddingHorizontal: SPACING.md, backgroundColor: COLORS.surface,
  },
  smallActionText: { color: COLORS.cyan, fontSize: FONT_SIZE.sm, fontWeight: '700' },
  peopleRow: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm },
  peopleMain: { flex: 1, minWidth: 0, minHeight: 44, justifyContent: 'center' },
  sectionNote: { color: COLORS.muted, fontSize: FONT_SIZE.sm, lineHeight: 20, marginBottom: SPACING.sm },
  eventCard: { marginBottom: SPACING.sm, borderColor: COLORS.cyan },
  eventTitle: { color: COLORS.text, fontSize: FONT_SIZE.md, fontWeight: '800' },
  eventSub: { color: COLORS.cyan, fontSize: FONT_SIZE.sm, fontWeight: '700', marginTop: 4 },
  eventAction: { color: COLORS.cyan, fontSize: FONT_SIZE.sm, fontWeight: '700', marginTop: SPACING.sm },
});

export default function CommunityScreen({ navigation }: CommunityScreenProps) {
  return (
    <DetailFrame title="Community" navigation={navigation} current="Community">
      <CommunityDetail navigation={navigation} />
    </DetailFrame>
  );
}
