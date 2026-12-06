import { DetailFrame } from '../ui/PageShell';
import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import type { NavigationProp } from '@react-navigation/native';
import type { RootStackParamList, TabParamList } from '../navigation/types';
import { SPECIALTY_TRACKS } from '../data/specialties';
import type { ForumPost } from '../data/types';
import { COLORS, FONT_SIZE, RADIUS, SPACING, sharedStyles } from '../theme';
import { useForum } from '../state/ForumContext';
import { useProfileOptional } from '../state/ProfileContext';
import { deriveSpecialtyGroups, tagLabel } from '../community/groups';
import {
  POST_BODY_MAX,
  POST_TITLE_MAX,
  REPLY_BODY_MAX,
  REPORT_REASONS,
  validatePost,
  validateReply,
  type ReportReason,
} from '../community/moderation';
import { computeTopContributors } from '../utils/community';
import Card from '../components/Card';
import Chip from '../components/Chip';
import EmptyState from '../components/EmptyState';
import ScreenShell from '../components/ScreenShell';
import SearchBar from '../components/SearchBar';
import SectionHeader from '../components/SectionHeader';
import StatCard from '../components/StatCard';

type AppNavigation = NavigationProp<RootStackParamList & TabParamList>;

interface ForumScreenProps {
  navigation?: AppNavigation;
}

/**
 * Forum (goal 5), Phase 3 + Phase 4 sync.
 *
 * Only real posts are shown: the learner's own (local-first) plus,
 * when signed in and the community backend is switched on
 * (db/schema-v5.4-community-competitions.sql applied by Ahmed),
 * other signed-in learners' posts pulled by ForumContext.
 * Sample/demo posts with invented authors and like/comment counts
 * are NOT shown. Posts can belong to a real specialty group
 * (catalog track), are validated before storing (empty / over-limit
 * / profanity / link spam), and can be liked, replied to, hidden or
 * reported; only the learner's own posts/replies can be deleted.
 * Reports are recorded on this device and sent to moderators only
 * when sync actually succeeds — the copy reflects the live
 * syncStatus instead of claiming multi-user sync before it exists.
 */
export function ForumDetail({ navigation }: ForumScreenProps) {
  const [query, setQuery] = useState('');
  const [groupFilter, setGroupFilter] = useState<string>('All');
  const [newTitle, setNewTitle] = useState('');
  const [newBody, setNewBody] = useState('');
  const [newGroupId, setNewGroupId] = useState<string | undefined>(undefined);
  const [composerError, setComposerError] = useState('');
  const [composerOpen, setComposerOpen] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});
  const [replyErrors, setReplyErrors] = useState<Record<string, string>>({});
  const [reportingId, setReportingId] = useState<string | null>(null);
  const forum = useForum();
  const { profile } = useProfileOptional();
  const authorName = profile?.name?.trim() ? profile.name.trim() : 'You';

  const groups = useMemo(
    () => deriveSpecialtyGroups(SPECIALTY_TRACKS, forum.userPosts, forum.joinedGroupIds),
    [forum.userPosts, forum.joinedGroupIds],
  );
  const visiblePosts = useMemo(
    () => forum.allPosts.filter((p) => !forum.hiddenPostIds.includes(p.id)),
    [forum.allPosts, forum.hiddenPostIds],
  );
  const hiddenPosts = useMemo(
    () => forum.allPosts.filter((p) => forum.hiddenPostIds.includes(p.id)),
    [forum.allPosts, forum.hiddenPostIds],
  );
  const contributors = useMemo(
    () => computeTopContributors([], forum.userPosts, forum.ownReplies, forum.likedPostIds),
    [forum.userPosts, forum.ownReplies, forum.likedPostIds],
  );
  const totalReplies = forum.ownReplyCount;
  const syncLive = forum.syncStatus === 'synced';

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return visiblePosts.filter((post) => {
      const matchesGroup = groupFilter === 'All' || post.tags.includes(groupFilter);
      const matchesQuery =
        q.length === 0 ||
        post.title.toLowerCase().includes(q) ||
        post.body.toLowerCase().includes(q) ||
        post.author.toLowerCase().includes(q);
      return matchesGroup && matchesQuery;
    });
  }, [query, groupFilter, visiblePosts]);

  const handleCreatePost = () => {
    const validation = validatePost(newTitle, newBody);
    if (!validation.ok) {
      setComposerError(validation.errors.join(' '));
      return;
    }
    try {
      forum.createPost(newTitle, newBody, authorName, newGroupId);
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
    const validation = validateReply(draft);
    if (!validation.ok) {
      setReplyErrors((prev) => ({ ...prev, [postId]: validation.errors.join(' ') }));
      return;
    }
    const reply = forum.addReply(postId, draft, authorName);
    if (!reply) {
      setReplyErrors((prev) => ({ ...prev, [postId]: 'Could not post the reply.' }));
      return;
    }
    setReplyDrafts((prev) => ({ ...prev, [postId]: '' }));
    setReplyErrors((prev) => ({ ...prev, [postId]: '' }));
  };

  const handleReport = (postId: string, reason: ReportReason) => {
    forum.reportPost(postId, reason);
    setReportingId(null);
    setExpandedId(null);
  };

  const renderPost = (post: ForumPost) => {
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
          {post.tags[0] ? (
            <Text style={styles.category}>{tagLabel(post.tags[0], groups)}</Text>
          ) : null}
        </View>
        <Text style={styles.postTitle}>{post.title}</Text>
        <Text style={styles.postBody}>{post.body}</Text>
        {post.bodyAr ? <Text style={styles.postBodyAr}>{post.bodyAr}</Text> : null}
        <View style={styles.postActions}>
          <TouchableOpacity
            style={[styles.likeButton, liked ? styles.likeButtonActive : null]}
            onPress={() => forum.toggleLike(post.id)}
            accessibilityLabel={liked ? `Unlike ${post.title}` : `Like ${post.title}`} accessibilityRole="button" accessibilityState={{ selected: liked }}>
            <Text style={[styles.likeButtonText, liked ? styles.likeButtonTextActive : null]}>
              {liked ? '♥ Liked' : '♡ Like'} · {forum.effectiveLikesFor(post)}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.repliesButton}
            onPress={() => setExpandedId(expanded ? null : post.id)} accessibilityRole="button" accessibilityLabel={`${forum.replyCountFor(post)} replies to ${post.title}`} accessibilityState={{ expanded }}>
            <Text style={styles.repliesButtonText}>
              {forum.replyCountFor(post)} replies {expanded ? '▴' : '▾'}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.repliesButton}
            onPress={() => forum.hidePost(post.id)}
            accessibilityLabel={`Hide ${post.title}`} accessibilityRole="button">
            <Text style={styles.repliesButtonText}>Hide</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.repliesButton}
            onPress={() => setReportingId(reportingId === post.id ? null : post.id)}
            accessibilityLabel={`Report ${post.title}`} accessibilityRole="button" accessibilityState={{ expanded: reportingId === post.id }}>
            <Text style={styles.reportButtonText}>Report</Text>
          </TouchableOpacity>
          {forum.isUserPost(post.id) ? (
            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() => forum.deleteUserPost(post.id)}
              accessibilityLabel={`Delete ${post.title}`} accessibilityRole="button">
              <Text style={styles.deleteButtonText}>Delete</Text>
            </TouchableOpacity>
          ) : null}
        </View>
        {reportingId === post.id ? (
          <View style={styles.reportSection}>
            <Text style={styles.reportTitle}>Report this post</Text>
            <Text style={styles.reportNote}>
              {syncLive
                ? 'The report is recorded on this device, sent to moderators, and the post is hidden from your feed.'
                : 'The report is recorded on this device and the post is hidden from your feed. It is sent to moderators once you are signed in and the community backend is switched on.'}
            </Text>
            <Text style={styles.reportNoteAr}>
              {syncLive
                ? 'يُحفظ البلاغ على هذا الجهاز ويُرسل للمشرفين، ويُخفى المنشور من خلاصتك.'
                : 'يُحفظ البلاغ على هذا الجهاز ويُخفى المنشور من خلاصتك، ولن يُرسل إلا بعد تسجيل الدخول وتفعيل خادم المجتمع.'}
            </Text>
            <View style={styles.chips}>
              {REPORT_REASONS.map((reason) => (
                <Chip key={reason} label={reason} onPress={() => handleReport(post.id, reason)} />
              ))}
            </View>
            <TouchableOpacity onPress={() => setReportingId(null)} accessibilityRole="button">
              <Text style={styles.repliesButtonText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        ) : null}
        {expanded ? (
          <View style={styles.repliesSection}>
            {postReplies.length === 0 ? (
              <Text style={styles.noReplies}>No replies yet — be the first to reply.</Text>
            ) : (
              postReplies.map((reply) => (
                <View key={reply.id} style={styles.replyCard}>
                  <View style={styles.replyHeader}>
                    <Text style={styles.replyAuthor}>
                      {reply.author} · {reply.timeAgo}
                    </Text>
                    {reply.mine !== false ? (
                      <TouchableOpacity
                        onPress={() => forum.deleteReply(post.id, reply.id)}
                        accessibilityLabel="Delete reply" accessibilityRole="button">
                        <Text style={styles.deleteButtonText}>Delete</Text>
                      </TouchableOpacity>
                    ) : null}
                  </View>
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
              maxLength={REPLY_BODY_MAX}
              multiline accessibilityLabel="Write a reply..." />
            <Text style={styles.charCount}>
              {(replyDrafts[post.id] ?? '').length}/{REPLY_BODY_MAX}
            </Text>
            {replyErrors[post.id] ? (
              <Text style={styles.errorText} accessibilityLiveRegion="assertive">{replyErrors[post.id]}</Text>
            ) : null}
            <TouchableOpacity
              style={[sharedStyles.primaryButton, styles.replyPostButton]}
              onPress={() => handleAddReply(post.id)} accessibilityRole="button">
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
      subtitle={
        syncLive
          ? 'Your posts, replies and likes — synced to your account. Specialty groups come from the real course tracks.'
          : 'Your posts, replies and likes — saved on this device first, synced when you are signed in and the community backend is on. Specialty groups come from the real course tracks.'
      }
      showBack
      onBack={() => navigation?.goBack()}
    >
      <View style={styles.statsRow}>
        <StatCard label="Your posts" value={String(forum.userPosts.length)} />
        <StatCard label="Your replies" value={String(totalReplies)} />
        <StatCard label="Groups joined" value={String(forum.joinedGroupIds.length)} />
      </View>

      <Card style={styles.localNote}>
        <Text style={styles.localNoteText}>
          {syncLive
            ? 'Community sync is on — posts you write while signed in are shared with other signed-in learners. Sample posts with invented authors are never shown.'
            : 'On-device forum for now — sample posts with invented authors are not shown, and your posts are not shared with anyone until you are signed in and the community backend is switched on.'}
        </Text>
        <Text style={styles.localNoteAr}>
          {syncLive
            ? 'مزامنة المجتمع مفعّلة — منشوراتك أثناء تسجيل الدخول تُشارك مع المتعلمين المسجلين. لا تُعرض أبداً منشورات تجريبية بكتّاب وهميين.'
            : 'منتدى على هذا الجهاز حالياً — لا تُعرض منشورات تجريبية بكتّاب وهميين، ومنشوراتك لا تُشارك مع أحد حتى تسجّل الدخول ويتم تفعيل خادم المجتمع.'}
        </Text>
      </Card>

      <SectionHeader title="Top Contributors" />
      {contributors.length === 0 ? (
        <EmptyState
          title="No contributors yet"
          message="Ranked from real activity on this device. Write a post or reply and you will appear here."
        />
      ) : (
        contributors.map((c, index) => (
          <Card key={c.author} style={styles.contributorCard}>
            <Text style={styles.contributorName}>
              {index + 1}. {c.author}
              {c.isYou ? ' · You' : ''}
            </Text>
            <Text style={styles.contributorSub}>
              {c.posts} post{c.posts === 1 ? '' : 's'} · {c.replies} repl
              {c.replies === 1 ? 'y' : 'ies'} · {c.likesReceived} likes received · {c.score} pts
            </Text>
          </Card>
        ))
      )}

      <SectionHeader title="New post" />
      {composerOpen ? (
        <Card style={styles.composerCard}>
          <Text style={styles.composerLabel}>Specialty group (optional)</Text>
          <View style={styles.chips}>
            <Chip
              label="General"
              selected={newGroupId === undefined}
              onPress={() => setNewGroupId(undefined)}
            />
            {groups.map((g) => (
              <Chip
                key={g.id}
                label={g.name}
                selected={newGroupId === g.id}
                onPress={() => setNewGroupId(newGroupId === g.id ? undefined : g.id)}
              />
            ))}
          </View>
          <Text style={styles.composerLabel}>Title</Text>
          <TextInput
            style={sharedStyles.input}
            value={newTitle}
            onChangeText={setNewTitle}
            placeholder="What is your question or topic?"
            placeholderTextColor={COLORS.mutedDark}
            maxLength={POST_TITLE_MAX} accessibilityLabel="What is your question or topic?" />
          <Text style={styles.charCount}>
            {newTitle.length}/{POST_TITLE_MAX}
          </Text>
          <Text style={styles.composerLabel}>Body</Text>
          <TextInput
            style={[sharedStyles.input, styles.composerBody]}
            value={newBody}
            onChangeText={setNewBody}
            placeholder="Share details, what you tried, and what you need help with. Never post patient-identifiable information."
            placeholderTextColor={COLORS.mutedDark}
            maxLength={POST_BODY_MAX}
            multiline accessibilityLabel="Share details, what you tried, and what you need help with. Never post patient-identifiable information." />
          <Text style={styles.charCount}>
            {newBody.length}/{POST_BODY_MAX}
          </Text>
          {composerError ? <Text style={styles.errorText} accessibilityLiveRegion="assertive">{composerError}</Text> : null}
          <View style={styles.composerActions}>
            <TouchableOpacity
              style={[sharedStyles.primaryButton, styles.composerPostButton]}
              onPress={handleCreatePost} accessibilityRole="button">
              <Text style={sharedStyles.primaryButtonText}>Post</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={sharedStyles.outlineButton}
              onPress={() => {
                setComposerOpen(false);
                setComposerError('');
              }} accessibilityRole="button">
              <Text style={sharedStyles.outlineButtonText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </Card>
      ) : (
        <TouchableOpacity style={sharedStyles.primaryButton} onPress={() => setComposerOpen(true)} accessibilityRole="button">
          <Text style={sharedStyles.primaryButtonText}>+ New post</Text>
        </TouchableOpacity>
      )}

      <SearchBar value={query} onChangeText={setQuery} placeholder="Search your posts..." />
      <View style={styles.chips}>
        <Chip label="All" selected={groupFilter === 'All'} onPress={() => setGroupFilter('All')} />
        {groups.map((g) => (
          <Chip
            key={g.id}
            label={g.name}
            selected={groupFilter === g.id}
            onPress={() => setGroupFilter(groupFilter === g.id ? 'All' : g.id)}
          />
        ))}
      </View>

      {filtered.length === 0 ? (
        <EmptyState
          title={visiblePosts.length === 0 ? 'No posts yet' : 'No posts match'}
          message={
            visiblePosts.length === 0
              ? syncLive
                ? 'Write the first post above. It will be saved on this device, synced to your account, and appear here and in Community.'
                : 'Write the first post above. It will be saved on this device and appear here and in Community.'
              : 'Try a different search or group.'
          }
          actionLabel={visiblePosts.length === 0 ? 'Write a post' : undefined}
          onAction={visiblePosts.length === 0 ? () => setComposerOpen(true) : undefined}
        />
      ) : (
        filtered.map(renderPost)
      )}

      {hiddenPosts.length > 0 ? (
        <>
          <SectionHeader title={`Hidden posts (${hiddenPosts.length})`} />
          <Text style={styles.sectionNote}>
            Hidden and reported posts stay out of your feed. Unhide to bring one back; reports
            recorded on this device: {forum.reports.length}.
          </Text>
          {hiddenPosts.map((post) => (
            <Card key={post.id} style={styles.contributorCard}>
              <Text style={styles.contributorName}>{post.title}</Text>
              <Text style={styles.contributorSub}>
                {forum.isReported(post.id) ? 'Reported · hidden' : 'Hidden by you'}
              </Text>
              <View style={styles.hiddenActions}>
                <TouchableOpacity onPress={() => forum.unhidePost(post.id)} accessibilityRole="button">
                  <Text style={styles.repliesButtonText}>Unhide</Text>
                </TouchableOpacity>
                {forum.isUserPost(post.id) ? (
                  <TouchableOpacity onPress={() => forum.deleteUserPost(post.id)} accessibilityRole="button">
                    <Text style={styles.deleteButtonText}>Delete</Text>
                  </TouchableOpacity>
                ) : null}
              </View>
            </Card>
          ))}
        </>
      ) : null}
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
  localNoteAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    textAlign: 'right',
    marginTop: 4,
  },
  contributorCard: {
    marginBottom: SPACING.sm,
  },
  contributorName: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
  },
  contributorSub: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    marginTop: 2,
  },
  sectionNote: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    marginBottom: SPACING.sm,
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
  charCount: {
    color: COLORS.mutedDark,
    fontSize: FONT_SIZE.xs,
    textAlign: 'right',
    marginTop: 2,
  },
  errorText: {
    color: COLORS.dangerText,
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
    minHeight: 44,
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.pill,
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
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: SPACING.sm,
    paddingVertical: 6,
  },
  repliesButtonText: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
  },
  reportButtonText: {
    color: COLORS.warning,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
  },
  deleteButton: {
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: SPACING.sm,
    paddingVertical: 6,
    marginLeft: 'auto',
  },
  deleteButtonText: {
    color: COLORS.dangerText,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
  },
  reportSection: {
    marginTop: SPACING.md,
    paddingTop: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderSoft,
  },
  reportTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
  },
  reportNote: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    marginTop: 4,
  },
  reportNoteAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    textAlign: 'right',
    marginTop: 4,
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
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
  },
  replyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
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
  hiddenActions: {
    flexDirection: 'row',
    gap: SPACING.lg,
    marginTop: SPACING.sm,
  },
});

export default function ForumScreen({ navigation }: ForumScreenProps) {
  return (
    <DetailFrame title="Forum" navigation={navigation} current="Forum">
      <ForumDetail navigation={navigation} />
    </DetailFrame>
  );
}
