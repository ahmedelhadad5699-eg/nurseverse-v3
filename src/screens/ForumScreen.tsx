import { DetailFrame } from '../ui/PageShell';
import React, { useMemo, useState } from 'react';
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import type { NavigationProp } from '@react-navigation/native';
import type { RootStackParamList, TabParamList } from '../navigation/types';
import { SPECIALTY_TRACKS } from '../data/specialties';
import type { ForumPost } from '../data/types';
import { COLORS, FONT_SIZE, RADIUS, SPACING, sharedStyles } from '../theme';
import { useForum } from '../state/ForumContext';
import { useProfileOptional } from '../state/ProfileContext';
import { deriveSpecialtyGroups } from '../community/groups';
import {
  POST_BODY_MAX,
  POST_TITLE_MAX,
  REPLY_BODY_MAX,
  validatePost,
  validateReply,
} from '../community/moderation';
import {
  buildReplyTree,
  deriveMembers,
  postAuthorKey,
  trendingPosts,
  unansweredPosts,
  validateImageUri,
  type ReplyNode,
} from '../community/social';
import { canPickImageFile, pickImageFile } from '../community/shareLink';
import PostCard from '../community/PostCard';
import { StoriesQaPanels } from '../community/StoriesQaPanels';
import {
  ForumNotificationsPanel,
  MemberProfilePanel,
  ModerationQueuePanel,
} from '../community/ForumPanels';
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

type FeedSort = 'newest' | 'trending' | 'saved' | 'following' | 'unanswered';

/**
 * Forum (goal 5) — Facebook-like system inside the NurseVerse identity.
 *
 * Feed posts with reactions (like/love/insightful/support/celebrate),
 * threaded comments, in-app shares + copy link, saved posts,
 * following identifiable authors, specialty-group feeds, image
 * attachment (web file pick or https link), member profiles, forum
 * notifications, reporting/hiding and a local moderation queue.
 *
 * Only real posts are shown: the learner's own (local-first) plus,
 * when signed in and the community backend is switched on, other
 * signed-in learners' posts. Sample/demo posts with invented authors
 * and counts are NOT shown. Actions the current schema cannot store
 * are queued on this device and labelled as such.
 */
export function ForumDetail({ navigation }: ForumScreenProps) {
  const [query, setQuery] = useState('');
  const [groupFilter, setGroupFilter] = useState<string>('All');
  const [sort, setSort] = useState<FeedSort>('newest');
  const [newTitle, setNewTitle] = useState('');
  const [newBody, setNewBody] = useState('');
  const [newGroupId, setNewGroupId] = useState<string | undefined>(undefined);
  const [newTags, setNewTags] = useState('');
  const [imageUri, setImageUri] = useState('');
  const [imageUrlDraft, setImageUrlDraft] = useState('');
  const [composerError, setComposerError] = useState('');
  const [composerOpen, setComposerOpen] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});
  const [replyErrors, setReplyErrors] = useState<Record<string, string>>({});
  const [replyingTo, setReplyingTo] = useState<
    Record<string, { parentId: string; author: string } | undefined>
  >({});
  const [profileKey, setProfileKey] = useState<string | null>(null);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showModeration, setShowModeration] = useState(false);
  const forum = useForum();
  const { profile } = useProfileOptional();
  const authorName = profile?.name?.trim() ? profile.name.trim() : 'You';

  const visiblePosts = useMemo(
    () => forum.allPosts.filter((p) => !forum.hiddenPostIds.includes(p.id)),
    [forum.allPosts, forum.hiddenPostIds],
  );
  const hiddenPosts = useMemo(
    () => forum.allPosts.filter((p) => forum.hiddenPostIds.includes(p.id)),
    [forum.allPosts, forum.hiddenPostIds],
  );
  const groups = useMemo(
    () => deriveSpecialtyGroups(SPECIALTY_TRACKS, forum.userPosts, forum.joinedGroupIds, visiblePosts),
    [forum.userPosts, forum.joinedGroupIds, visiblePosts],
  );
  const members = useMemo(
    () => deriveMembers(visiblePosts, forum.replies),
    [visiblePosts, forum.replies],
  );
  const selectedMember = members.find((m) => m.key === profileKey) ?? null;
  const contributors = useMemo(
    () => computeTopContributors([], forum.userPosts, forum.ownReplies, forum.likedPostIds),
    [forum.userPosts, forum.ownReplies, forum.likedPostIds],
  );
  const syncLive = forum.syncStatus === 'synced';

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = visiblePosts.filter((post) => {
      const matchesGroup = groupFilter === 'All' || post.tags.includes(groupFilter);
      const matchesQuery =
        q.length === 0 ||
        post.title.toLowerCase().includes(q) ||
        post.body.toLowerCase().includes(q) ||
        post.author.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q));
      return matchesGroup && matchesQuery;
    });
    if (sort === 'saved') list = list.filter((p) => forum.savedPostIds.includes(p.id));
    if (sort === 'unanswered') list = unansweredPosts(list, forum.replies);
    if (sort === 'following') {
      list = list.filter((p) => {
        const key = postAuthorKey(p);
        return key !== null && forum.followedAuthorKeys.includes(key);
      });
    }
    if (sort === 'trending') {
      const ranked = trendingPosts(list, forum.replies, forum.myReactions, forum.shareCounts, list.length);
      const score = new Map(ranked.map((t) => [t.post.id, t.score]));
      list = [...list].sort((a, b) => (score.get(b.id) ?? 0) - (score.get(a.id) ?? 0));
    }
    return list;
  }, [query, groupFilter, visiblePosts, sort, forum]);

  const handlePickImage = async () => {
    const result = await pickImageFile();
    if (result.ok) {
      setImageUri(result.dataUrl);
      setComposerError('');
    } else {
      setComposerError(result.message);
    }
  };

  const handleAttachUrl = () => {
    const validation = validateImageUri(imageUrlDraft);
    if (!validation.ok) {
      setComposerError(validation.error ?? 'That image link cannot be attached.');
      return;
    }
    setImageUri(imageUrlDraft.trim());
    setImageUrlDraft('');
    setComposerError('');
  };

  const handleCreatePost = () => {
    const validation = validatePost(newTitle, newBody);
    if (!validation.ok) {
      setComposerError(validation.errors.join(' '));
      return;
    }
    try {
      forum.createPost(newTitle, newBody, authorName, newGroupId, {
        imageUri: imageUri || undefined,
        topicTags: newTags.split(/[,\s]+/).filter(Boolean),
      });
    } catch (err) {
      setComposerError(err instanceof Error ? err.message : 'Could not post. Please try again.');
      return;
    }
    setNewTitle('');
    setNewBody('');
    setNewTags('');
    setImageUri('');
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
    const reply = forum.addReply(postId, draft, authorName, replyingTo[postId]?.parentId);
    if (!reply) {
      setReplyErrors((prev) => ({ ...prev, [postId]: 'Could not post the reply.' }));
      return;
    }
    setReplyDrafts((prev) => ({ ...prev, [postId]: '' }));
    setReplyErrors((prev) => ({ ...prev, [postId]: '' }));
    setReplyingTo((prev) => ({ ...prev, [postId]: undefined }));
  };

  const renderReplyNode = (post: ForumPost, node: ReplyNode, depth: number): React.ReactNode => (
    <View key={node.reply.id} style={[styles.replyCard, { marginLeft: Math.min(depth, 4) * 16 }]}>
      <View style={styles.replyHeader}>
        <Text style={styles.replyAuthor}>
          {node.reply.author} · {node.reply.timeAgo}
        </Text>
        {node.reply.mine !== false ? (
          <TouchableOpacity
            style={styles.replyAction}
            onPress={() => forum.deleteReply(post.id, node.reply.id)}
            accessibilityLabel="Delete comment"
            accessibilityRole="button"
          >
            <Text style={styles.deleteText}>Delete</Text>
          </TouchableOpacity>
        ) : null}
      </View>
      <Text style={styles.replyBody}>{node.reply.body}</Text>
      <TouchableOpacity
        style={styles.replyAction}
        onPress={() =>
          setReplyingTo((prev) => ({
            ...prev,
            [post.id]: { parentId: node.reply.id, author: node.reply.author },
          }))
        }
        accessibilityRole="button"
        accessibilityLabel={`Reply to ${node.reply.author}`}
      >
        <Text style={styles.replyActionText}>Reply</Text>
      </TouchableOpacity>
      {node.children.map((child) => renderReplyNode(post, child, depth + 1))}
    </View>
  );

  const renderComments = (post: ForumPost) => {
    const postReplies = forum.replies[post.id] ?? [];
    const tree = buildReplyTree(postReplies, forum.replyParents);
    const target = replyingTo[post.id];
    return (
      <View style={styles.repliesSection}>
        {postReplies.length === 0 ? (
          <Text style={styles.noReplies}>No comments yet — be the first to comment.</Text>
        ) : (
          tree.map((node) => renderReplyNode(post, node, 0))
        )}
        {target ? (
          <View style={styles.replyingRow}>
            <Text style={styles.replyingText}>Replying to {target.author}</Text>
            <TouchableOpacity
              style={styles.replyAction}
              onPress={() => setReplyingTo((prev) => ({ ...prev, [post.id]: undefined }))}
              accessibilityRole="button"
              accessibilityLabel="Cancel threaded reply"
            >
              <Text style={styles.replyActionText}>✕ Cancel</Text>
            </TouchableOpacity>
          </View>
        ) : null}
        <TextInput
          style={sharedStyles.input}
          value={replyDrafts[post.id] ?? ''}
          onChangeText={(text) => setReplyDrafts((prev) => ({ ...prev, [post.id]: text }))}
          placeholder={target ? `Reply to ${target.author}...` : 'Write a comment...'}
          placeholderTextColor={COLORS.mutedDark}
          maxLength={REPLY_BODY_MAX}
          multiline
          accessibilityLabel="Write a comment"
        />
        <Text style={styles.charCount}>
          {(replyDrafts[post.id] ?? '').length}/{REPLY_BODY_MAX}
        </Text>
        {replyErrors[post.id] ? (
          <Text style={styles.errorText} accessibilityLiveRegion="assertive">
            {replyErrors[post.id]}
          </Text>
        ) : null}
        <TouchableOpacity
          style={[sharedStyles.primaryButton, styles.replyPostButton]}
          onPress={() => handleAddReply(post.id)}
          accessibilityRole="button"
        >
          <Text style={sharedStyles.primaryButtonText}>Post comment</Text>
        </TouchableOpacity>
      </View>
    );
  };

  const profileLines = selectedMember?.isMe && profile
    ? [
        profile.role,
        profile.academic.institution,
        profile.academic.program,
        profile.country,
      ].filter((line): line is string => Boolean(line?.trim()))
    : undefined;

  return (
    <ScreenShell
      title="Forum"
      subtitle={
        syncLive
          ? 'Your feed — synced to your account. Specialty groups come from the real course tracks.'
          : 'Your feed — saved on this device first, synced when you are signed in and the community backend is on.'
      }
      showBack
      onBack={() => navigation?.goBack()}
      maxContentWidth={760}
    >
      <View style={styles.column}>
        <View style={styles.statsRow}>
          <StatCard label="Your posts" value={String(forum.userPosts.length)} />
          <StatCard label="Your comments" value={String(forum.ownReplyCount)} />
          <StatCard label="Groups joined" value={String(forum.joinedGroupIds.length)} />
          <StatCard label="Following" value={String(forum.followedAuthorKeys.length)} />
        </View>

        <StoriesQaPanels author={authorName} />

        <Card style={styles.localNote}>
          <Text style={styles.localNoteText}>
            {syncLive
              ? 'Community sync is on — posts you write while signed in are shared with other signed-in learners. Sample posts with invented authors are never shown.'
              : 'On-device forum for now — sample posts with invented authors are not shown, and your posts are not shared with anyone until you are signed in and the community backend is switched on.'}
          </Text>
          <Text style={styles.localNoteAr}>
            {syncLive
              ? 'مزامنة المجتمع مفعّلة — منشوراتك أثناء تسجيل الدخول تُشارك مع المتعلمين المسجلين.'
              : 'منتدى على هذا الجهاز حالياً — منشوراتك لا تُشارك مع أحد حتى تسجّل الدخول ويتم تفعيل خادم المجتمع.'}
          </Text>
          {forum.syncMessage ? <Text style={styles.syncMessage}>{forum.syncMessage}</Text> : null}
          {forum.syncQueue.length > 0 ? (
            <Text style={styles.syncMessage}>
              {forum.syncQueue.length} social action{forum.syncQueue.length === 1 ? '' : 's'}{' '}
              queued on this device until the next community schema is switched on.
            </Text>
          ) : null}
        </Card>

        <View style={styles.toolbar}>
          <TouchableOpacity
            style={styles.toolbarButton}
            onPress={() => setShowNotifications(!showNotifications)}
            accessibilityRole="button"
            accessibilityState={{ expanded: showNotifications }}
            accessibilityLabel={`Forum notifications, ${forum.unreadNotifications} unread`}
          >
            <Text style={styles.toolbarText}>
              ● Notifications{forum.unreadNotifications > 0 ? ` (${forum.unreadNotifications})` : ''}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.toolbarButton}
            onPress={() => setShowModeration(!showModeration)}
            accessibilityRole="button"
            accessibilityState={{ expanded: showModeration }}
            accessibilityLabel="Moderation queue"
          >
            <Text style={styles.toolbarText}>
              ◆ Moderation{forum.reports.length > 0 ? ` (${forum.reports.length})` : ''}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.toolbarButton}
            onPress={() => setProfileKey('me')}
            accessibilityRole="button"
            accessibilityLabel="Your member profile"
          >
            <Text style={styles.toolbarText}>◉ My profile</Text>
          </TouchableOpacity>
        </View>

        {showNotifications ? (
          <ForumNotificationsPanel
            forum={forum}
            onOpenPost={(postId) => setExpandedId(postId)}
          />
        ) : null}
        {showModeration ? <ModerationQueuePanel forum={forum} /> : null}
        {selectedMember ? (
          <MemberProfilePanel
            member={selectedMember}
            posts={visiblePosts}
            groups={groups}
            forum={forum}
            profileLines={profileLines}
            onClose={() => setProfileKey(null)}
            onOpenPost={(postId) => setExpandedId(postId)}
          />
        ) : profileKey === 'me' ? (
          <EmptyState
            title="Your profile starts with your first post"
            message="Post or comment in the forum and your member profile appears here with your real counts."
            actionLabel="Write a post"
            onAction={() => setComposerOpen(true)}
          />
        ) : null}

        <SectionHeader title="Create post" />
        {composerOpen ? (
          <Card style={styles.composerCard}>
            <View style={styles.composerHeader}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {authorName.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase()}
                </Text>
              </View>
              <View>
                <Text style={styles.authorName}>{authorName}</Text>
                <Text style={styles.roleText}>
                  {syncLive ? 'Posting to signed-in learners' : 'Posting on this device'}
                </Text>
              </View>
            </View>
            <Text style={styles.composerLabel}>Specialty group (optional)</Text>
            <View style={styles.chips}>
              <Chip
                label="General feed"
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
              maxLength={POST_TITLE_MAX}
              accessibilityLabel="Post title"
            />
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
              multiline
              accessibilityLabel="Post body"
            />
            <Text style={styles.charCount}>
              {newBody.length}/{POST_BODY_MAX}
            </Text>
            <Text style={styles.composerLabel}>Topic tags (optional, comma separated)</Text>
            <TextInput
              style={sharedStyles.input}
              value={newTags}
              onChangeText={setNewTags}
              placeholder="NCLEX, DKA, IV Therapy"
              placeholderTextColor={COLORS.mutedDark}
              maxLength={120}
              accessibilityLabel="Topic tags"
            />
            <Text style={styles.composerLabel}>Image (optional)</Text>
            {imageUri ? (
              <View>
                <Image
                  source={{ uri: imageUri }}
                  style={styles.composerImage}
                  resizeMode="cover"
                  accessibilityRole="image"
                  accessibilityLabel="Attached image preview"
                />
                <TouchableOpacity
                  style={styles.replyAction}
                  onPress={() => setImageUri('')}
                  accessibilityRole="button"
                  accessibilityLabel="Remove attached image"
                >
                  <Text style={styles.deleteText}>Remove image</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <View>
                {canPickImageFile ? (
                  <TouchableOpacity
                    style={styles.toolbarButton}
                    onPress={handlePickImage}
                    accessibilityRole="button"
                    accessibilityLabel="Attach an image file"
                  >
                    <Text style={styles.toolbarText}>▣ Attach image file</Text>
                  </TouchableOpacity>
                ) : (
                  <Text style={styles.note}>
                    Picking an image file works on the web version. Here, attach an https image
                    link:
                  </Text>
                )}
                <View style={styles.imageUrlRow}>
                  <TextInput
                    style={[sharedStyles.input, styles.imageUrlInput]}
                    value={imageUrlDraft}
                    onChangeText={setImageUrlDraft}
                    placeholder="https://… image link"
                    placeholderTextColor={COLORS.mutedDark}
                    autoCapitalize="none"
                    accessibilityLabel="Image link"
                  />
                  <TouchableOpacity
                    style={styles.toolbarButton}
                    onPress={handleAttachUrl}
                    accessibilityRole="button"
                    accessibilityLabel="Attach image link"
                  >
                    <Text style={styles.toolbarText}>Attach</Text>
                  </TouchableOpacity>
                </View>
                <Text style={styles.note}>
                  Attached images are saved on this device; image sync needs a storage bucket
                  that is not switched on yet.
                </Text>
              </View>
            )}
            {composerError ? (
              <Text style={styles.errorText} accessibilityLiveRegion="assertive">
                {composerError}
              </Text>
            ) : null}
            <View style={styles.composerActions}>
              <TouchableOpacity
                style={[sharedStyles.primaryButton, styles.composerPostButton]}
                onPress={handleCreatePost}
                accessibilityRole="button"
              >
                <Text style={sharedStyles.primaryButtonText}>Post</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={sharedStyles.outlineButton}
                onPress={() => {
                  setComposerOpen(false);
                  setComposerError('');
                }}
                accessibilityRole="button"
              >
                <Text style={sharedStyles.outlineButtonText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </Card>
        ) : (
          <TouchableOpacity
            style={styles.composerPrompt}
            onPress={() => setComposerOpen(true)}
            accessibilityRole="button"
            accessibilityLabel="Create a post"
          >
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {authorName.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase()}
              </Text>
            </View>
            <Text style={styles.composerPromptText}>
              What&apos;s on your mind, {authorName === 'You' ? 'nurse' : authorName.split(' ')[0]}?
            </Text>
          </TouchableOpacity>
        )}

        <SearchBar value={query} onChangeText={setQuery} placeholder="Search posts, people, tags..." />
        <View style={styles.chips}>
          {(
            [
              ['newest', 'Newest'],
              ['trending', 'Trending'],
              ['following', 'Following'],
              ['saved', 'Saved'],
              ['unanswered', `Unanswered (${unansweredPosts(visiblePosts, forum.replies).length})`],
            ] as [FeedSort, string][]
          ).map(([value, label]) => (
            <Chip key={value} label={label} selected={sort === value} onPress={() => setSort(value)} />
          ))}
        </View>
        <View style={styles.chips}>
          <Chip label="All groups" selected={groupFilter === 'All'} onPress={() => setGroupFilter('All')} />
          {groups.map((g) => (
            <Chip
              key={g.id}
              label={`${g.name} (${g.totalPostCount})`}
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
                : sort === 'saved'
                  ? 'No saved posts yet — tap Save on any post and it collects here.'
                  : sort === 'following'
                    ? 'No posts from people you follow yet. Follow an identifiable author from their post and their posts collect here.'
                    : sort === 'unanswered'
                      ? 'No unanswered posts — every visible post already has at least one reply. Nice work, community.'
                      : 'Try a different search, sort or group.'
            }
            actionLabel={visiblePosts.length === 0 ? 'Write a post' : undefined}
            onAction={visiblePosts.length === 0 ? () => setComposerOpen(true) : undefined}
          />
        ) : (
          filtered.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              groups={groups}
              forum={forum}
              authorName={authorName}
              syncLive={syncLive}
              expanded={expandedId === post.id}
              onToggleReplies={(postId) =>
                setExpandedId(expandedId === postId ? null : postId)
              }
              onAuthorPress={setProfileKey}
            >
              {expandedId === post.id ? renderComments(post) : null}
            </PostCard>
          ))
        )}

        {hiddenPosts.length > 0 ? (
          <>
            <SectionHeader title={`Hidden posts (${hiddenPosts.length})`} />
            <Text style={styles.note}>
              Hidden and reported posts stay out of your feed. Unhide to bring one back; reports
              recorded on this device: {forum.reports.length}.
            </Text>
            {hiddenPosts.map((post) => (
              <Card key={post.id} style={styles.hiddenCard}>
                <Text style={styles.authorName}>{post.title}</Text>
                <Text style={styles.roleText}>
                  {forum.isReported(post.id) ? 'Reported · hidden' : 'Hidden by you'}
                </Text>
                <View style={styles.hiddenActions}>
                  <TouchableOpacity
                    style={styles.replyAction}
                    onPress={() => forum.unhidePost(post.id)}
                    accessibilityRole="button"
                  >
                    <Text style={styles.replyActionText}>Unhide</Text>
                  </TouchableOpacity>
                  {forum.isUserPost(post.id) ? (
                    <TouchableOpacity
                      style={styles.replyAction}
                      onPress={() => forum.deleteUserPost(post.id)}
                      accessibilityRole="button"
                    >
                      <Text style={styles.deleteText}>Delete</Text>
                    </TouchableOpacity>
                  ) : null}
                </View>
              </Card>
            ))}
          </>
        ) : null}

        <SectionHeader title="Top Contributors" />
        {contributors.length === 0 ? (
          <EmptyState
            title="No contributors yet"
            message="Ranked from real activity on this device. Write a post or comment and you will appear here."
          />
        ) : (
          contributors.map((c, index) => (
            <Card key={c.author} style={styles.hiddenCard}>
              <Text style={styles.authorName}>
                {index + 1}. {c.author}
                {c.isYou ? ' · You' : ''}
              </Text>
              <Text style={styles.roleText}>
                {c.posts} post{c.posts === 1 ? '' : 's'} · {c.replies} comment
                {c.replies === 1 ? '' : 's'} · {c.likesReceived} likes received · {c.score} pts
              </Text>
            </Card>
          ))
        )}
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  column: { width: '100%', maxWidth: 720, alignSelf: 'center' },
  statsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm, marginBottom: SPACING.md },
  localNote: { borderColor: COLORS.warning, backgroundColor: COLORS.warningDim, marginBottom: SPACING.sm },
  localNoteText: { color: COLORS.text, fontSize: FONT_SIZE.sm, lineHeight: 20 },
  localNoteAr: { color: COLORS.muted, fontSize: FONT_SIZE.sm, lineHeight: 20, textAlign: 'right', marginTop: 4 },
  syncMessage: { color: COLORS.warning, fontSize: FONT_SIZE.sm, lineHeight: 19, marginTop: SPACING.sm },
  toolbar: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm, marginVertical: SPACING.sm },
  toolbarButton: {
    minHeight: 44, justifyContent: 'center', borderWidth: 1, borderColor: COLORS.border,
    borderRadius: RADIUS.pill, paddingHorizontal: SPACING.md, backgroundColor: COLORS.surface,
  },
  toolbarText: { color: COLORS.cyan, fontSize: FONT_SIZE.sm, fontWeight: '700' },
  composerPrompt: {
    flexDirection: 'row', alignItems: 'center', gap: SPACING.sm, minHeight: 64,
    borderWidth: 1, borderColor: COLORS.border, borderRadius: RADIUS.card,
    backgroundColor: COLORS.surface, padding: SPACING.md, marginBottom: SPACING.md,
  },
  composerPromptText: { color: COLORS.muted, fontSize: FONT_SIZE.md, flex: 1 },
  avatar: {
    width: 44, height: 44, borderRadius: 22, backgroundColor: COLORS.surface3,
    borderWidth: 1, borderColor: COLORS.cyan, alignItems: 'center', justifyContent: 'center',
  },
  avatarText: { color: COLORS.cyan, fontSize: FONT_SIZE.md, fontWeight: '800' },
  composerCard: { marginBottom: SPACING.md },
  composerHeader: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm, marginBottom: SPACING.sm },
  authorName: { color: COLORS.text, fontSize: FONT_SIZE.md, fontWeight: '700' },
  roleText: { color: COLORS.muted, fontSize: FONT_SIZE.sm, marginTop: 2 },
  composerLabel: {
    color: COLORS.text, fontSize: FONT_SIZE.sm, fontWeight: '700',
    marginTop: SPACING.md, marginBottom: 4,
  },
  composerBody: { minHeight: 96, textAlignVertical: 'top' },
  composerImage: {
    width: '100%', height: 200, borderRadius: RADIUS.md, marginTop: SPACING.sm,
    borderWidth: 1, borderColor: COLORS.borderSoft, backgroundColor: COLORS.surface2,
  },
  imageUrlRow: { flexDirection: 'row', gap: SPACING.sm, alignItems: 'center', marginTop: SPACING.sm },
  imageUrlInput: { flex: 1, minWidth: 0 },
  composerActions: { flexDirection: 'row', gap: SPACING.sm, marginTop: SPACING.md },
  composerPostButton: { flex: 1 },
  charCount: { color: COLORS.mutedDark, fontSize: FONT_SIZE.xs, textAlign: 'right', marginTop: 2 },
  errorText: { color: COLORS.dangerText, fontSize: FONT_SIZE.sm, marginTop: SPACING.sm },
  note: { color: COLORS.muted, fontSize: FONT_SIZE.sm, lineHeight: 20, marginBottom: SPACING.sm },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm, marginBottom: SPACING.md },
  repliesSection: {
    marginTop: SPACING.md, paddingTop: SPACING.md,
    borderTopWidth: 1, borderTopColor: COLORS.borderSoft,
  },
  noReplies: { color: COLORS.muted, fontSize: FONT_SIZE.sm, marginBottom: SPACING.sm },
  replyCard: {
    backgroundColor: COLORS.surface2, borderRadius: RADIUS.md,
    padding: SPACING.md, marginBottom: SPACING.sm,
    borderLeftWidth: 2, borderLeftColor: COLORS.cyan,
  },
  replyHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  replyAuthor: { color: COLORS.cyan, fontSize: FONT_SIZE.xs, fontWeight: '700', flex: 1 },
  replyBody: { color: COLORS.text, fontSize: FONT_SIZE.sm, lineHeight: 20, marginTop: 4 },
  replyAction: { minHeight: 44, justifyContent: 'center', paddingHorizontal: SPACING.sm },
  replyActionText: { color: COLORS.cyan, fontSize: FONT_SIZE.sm, fontWeight: '700' },
  deleteText: { color: COLORS.dangerText, fontSize: FONT_SIZE.sm, fontWeight: '700' },
  replyingRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  replyingText: { color: COLORS.cyan, fontSize: FONT_SIZE.sm, fontWeight: '700' },
  replyPostButton: { marginTop: SPACING.sm },
  hiddenCard: { marginBottom: SPACING.sm },
  hiddenActions: { flexDirection: 'row', gap: SPACING.lg, marginTop: SPACING.sm },
});

export default function ForumScreen({ navigation }: ForumScreenProps) {
  return (
    <DetailFrame title="Forum" navigation={navigation} current="Forum">
      <ForumDetail navigation={navigation} />
    </DetailFrame>
  );
}
