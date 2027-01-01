import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NavigationProp } from '@react-navigation/native';
import type { RootStackParamList, TabParamList } from '../navigation/types';
import { SPECIALTY_TRACK_INDEX } from '../data/specialtyIndex';
import type { ForumPost } from '../data/types';
import { COLORS, FONT_SIZE, RADIUS, SPACING, sharedStyles } from '../theme';
import { BRAND_MARK_SOURCE } from '../ui/brandMark';
import { HalfCircles } from '../ui/kit2';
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
  applyPostEdit,
  draftPreview,
  isMeaningfulDraft,
  loadDraftStore,
  newDraftId,
  removeDraft,
  updateDraftStore,
  upsertDraft,
  useDraftStore,
  type PostDraft,
} from '../community/drafts';
import {
  buildReplyTree,
  deriveMembers,
  filterPosts,
  postAuthorKey,
  trendingPosts,
  unansweredPosts,
  validateImageUri,
  type ReplyNode,
} from '../community/social';
import { canPickImageFile, pickImageFile, pickAndUploadMedia } from '../community/shareLink';
import {
  CLINICAL_CASE_WARNING_AR,
  POLL_OPTIONS_MAX,
  POLL_OPTIONS_MIN,
  POST_TYPES,
  POST_TYPE_META,
  clinicalCaseTemplate,
  filterPostsByType,
  validatePollOptions,
  type PostType,
  type PostTypeFilter,
} from '../community/postTypes';
import CommunityCompletePanel, { type CompleteSection } from '../community/CommunityCompletePanel';
import {
  countSavedPosts,
  deriveTopicTags,
  filterFollowedTopicPosts,
  filterSavedPosts,
  isFollowingTopic,
  loadFollowedTopics,
  saveFollowedTopics,
  toggleFollowedTopic,
} from '../community/bookmarks';
import PostCard from '../community/PostCard';
import {
  COMMUNITY_GUIDELINES,
  SAFETY_PANEL_NOTE_AR,
  SAFETY_PANEL_NOTE_EN,
  filterPostsBySafety,
  filterRepliesBySafety,
  useCommunitySafety,
} from '../community/safety';
import { StoriesQaPanels } from '../community/StoriesQaPanels';
import {
  ForumNotificationsPanel,
  MemberProfilePanel,
  ModerationQueuePanel,
} from '../community/ForumPanels';
import { computeTopContributors } from '../utils/community';
import Card from '../components/Card';
import Button from '../components/Button';
import Chip from '../components/Chip';
import EmptyState from '../components/EmptyState';
import SearchBar from '../components/SearchBar';
import SectionHeader from '../components/SectionHeader';
import StatCard from '../components/StatCard';

type AppNavigation = NavigationProp<RootStackParamList & TabParamList>;

interface ForumScreenProps {
  navigation?: AppNavigation;
}

type FeedSort = 'newest' | 'trending' | 'saved' | 'following' | 'topics' | 'unanswered';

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
  const [editingReply, setEditingReply] = useState<{
    postId: string;
    replyId: string;
    draft: string;
    error: string;
    saving: boolean;
  } | null>(null);
  const [mineOnly, setMineOnly] = useState(false);
  const [withImageOnly, setWithImageOnly] = useState(false);
  const [activeDraftId, setActiveDraftId] = useState<string | null>(null);
  const [draftSaveFailed, setDraftSaveFailed] = useState(false);
  const draftStore = useDraftStore();
  const replyDraftsLoadedRef = useRef(false);
  const lastDraftSigRef = useRef('');
  const [profileKey, setProfileKey] = useState<string | null>(null);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showHeaderSearch, setShowHeaderSearch] = useState(false);
  const [showModeration, setShowModeration] = useState(false);
  const [showSafety, setShowSafety] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [featureNotice] = useState('');
  const [completeSection, setCompleteSection] = useState<CompleteSection | null>(null);
  const pageScrollRef = useRef<ScrollView>(null);
  const closePanels = () => {
    setCompleteSection(null);
    setShowNotifications(false);
    setShowMenu(false);
    setShowModeration(false);
    setShowSafety(false);
  };
  const openPost = (id: string) => {
    closePanels();
    setProfileKey(null);
    setQuery('');
    setGroupFilter('All');
    setTypeFilter('all');
    setMineOnly(false);
    setWithImageOnly(false);
    setSort('newest');
    setExpandedId(id);
    requestAnimationFrame(() => pageScrollRef.current?.scrollTo({ y: 0, animated: true }));
  };
  const [videoUri, setVideoUri] = useState('');
  const [feeling, setFeeling] = useState('');
  // v97 post types: composer selection, poll option drafts, feed filter.
  const [postType, setPostType] = useState<PostType>('discussion');
  const [pollOptionDrafts, setPollOptionDrafts] = useState<string[]>(['', '']);
  const [typeFilter, setTypeFilter] = useState<PostTypeFilter>('all');
  const safety = useCommunitySafety();
  const insets = useSafeAreaInsets();
  const { width: windowWidth } = useWindowDimensions();
  const compactBrand = windowWidth < 380;
  // Followed topics (FRONT C): device-only, persisted via bookmarks.ts.
  // Saved posts keep using ForumContext's single persisted store.
  const [followedTopics, setFollowedTopics] = useState<string[]>([]);
  const [topicsLoaded, setTopicsLoaded] = useState(false);
  const topicsLoadedRef = useRef(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const stored = await loadFollowedTopics();
      if (!cancelled) {
        setFollowedTopics(stored);
        topicsLoadedRef.current = true;
        setTopicsLoaded(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!topicsLoadedRef.current) return;
    void saveFollowedTopics(followedTopics);
  }, [followedTopics]);
  // Reply drafts: restore unsent comments once, then persist changes
  // (device-only, drafts.ts). Typed text wins over the stored copy.
  useEffect(() => {
    let cancelled = false;
    void loadDraftStore().then((loaded) => {
      if (cancelled) return;
      setReplyDrafts((prev) => ({ ...loaded.replyDrafts, ...prev }));
      replyDraftsLoadedRef.current = true;
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!replyDraftsLoadedRef.current) return;
    const timer = setTimeout(() => {
      void updateDraftStore((store) => ({ ...store, replyDrafts }));
    }, 400);
    return () => clearTimeout(timer);
  }, [replyDrafts]);

  // Composer draft autosave: every meaningful change is kept on this
  // device so closing the composer (or the app) never loses a post.
  useEffect(() => {
    if (!composerOpen) return;
    const draft: PostDraft = {
      id: activeDraftId ?? 'pending',
      title: newTitle,
      body: newBody,
      groupId: newGroupId,
      tagsText: newTags,
      imageUri: imageUri || undefined,
      // v102: type + poll options ride along, so resuming a poll or
      // clinical-case draft restores it as what it was, not a plain
      // discussion with the options lost.
      postType: postType !== 'discussion' ? postType : undefined,
      pollOptions: postType === 'poll' ? pollOptionDrafts : undefined,
      updatedAtISO: new Date().toISOString(),
    };
    if (!isMeaningfulDraft(draft) && !activeDraftId) return;
    const sig = JSON.stringify([
      draft.title,
      draft.body,
      draft.groupId,
      draft.tagsText,
      draft.imageUri,
      draft.postType,
      draft.pollOptions,
    ]);
    if (sig === lastDraftSigRef.current) return;
    const timer = setTimeout(() => {
      const id = activeDraftId ?? newDraftId();
      if (!activeDraftId) setActiveDraftId(id);
      lastDraftSigRef.current = sig;
      void updateDraftStore((store) => upsertDraft(store, { ...draft, id })).then((saved) =>
        setDraftSaveFailed(!saved),
      );
    }, 500);
    return () => clearTimeout(timer);
  }, [
    composerOpen,
    activeDraftId,
    newTitle,
    newBody,
    newGroupId,
    newTags,
    imageUri,
    postType,
    pollOptionDrafts,
  ]);

  const forum = useForum();
  const { profile } = useProfileOptional();
  const authorName = profile?.name?.trim() ? profile.name.trim() : 'You';

  const visiblePosts = useMemo(
    () =>
      filterPostsBySafety(
        forum.allPosts
          .filter((p) => !forum.hiddenPostIds.includes(p.id))
          // Device-local edits apply before search/filter so the feed
          // is searched by the text the learner actually sees.
          .map((p) => applyPostEdit(p, draftStore.edits)),
        safety.state,
      ),
    [forum.allPosts, forum.hiddenPostIds, safety.state, draftStore.edits],
  );
  const imagePostIds = useMemo(
    () =>
      new Set(
        Object.entries(forum.postExtras)
          .filter(([, extras]) => extras.imageUri && validateImageUri(extras.imageUri).ok)
          .map(([postId]) => postId),
      ),
    [forum.postExtras],
  );
  const mineCount = useMemo(
    () => filterPosts(visiblePosts, { mineOnly: true }).length,
    [visiblePosts],
  );
  const imageCount = useMemo(
    () => filterPosts(visiblePosts, { withImageOnly: true, imagePostIds }).length,
    [visiblePosts, imagePostIds],
  );
  const hiddenPosts = useMemo(
    () => forum.allPosts.filter((p) => forum.hiddenPostIds.includes(p.id)),
    [forum.allPosts, forum.hiddenPostIds],
  );
  const groups = useMemo(
    () =>
      deriveSpecialtyGroups(
        SPECIALTY_TRACK_INDEX,
        forum.userPosts,
        forum.joinedGroupIds,
        visiblePosts,
      ),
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
  // Topics come only from tags on real visible posts; a followed topic
  // whose posts are all gone stays listed (count 0) so it can be unfollowed.
  const topicTags = useMemo(() => {
    const derived = deriveTopicTags(visiblePosts);
    const present = new Set(derived.map((t) => t.key));
    const orphaned = followedTopics
      .filter((key) => !present.has(key))
      .map((key) => ({ key, label: key, postCount: 0 }));
    return [...derived, ...orphaned];
  }, [visiblePosts, followedTopics]);
  const savedCount = useMemo(
    () => countSavedPosts(visiblePosts, forum.savedPostIds),
    [visiblePosts, forum.savedPostIds],
  );

  const filtered = useMemo(() => {
    // Multi-term AND search (Arabic-variant aware, #tag = tags only)
    // plus group / mine / with-image filters — pure logic in social.ts.
    let list = filterPosts(visiblePosts, {
      query,
      groupId: groupFilter,
      mineOnly,
      withImageOnly,
      imagePostIds,
    });
    if (sort === 'saved') list = filterSavedPosts(list, forum.savedPostIds);
    if (sort === 'topics') list = filterFollowedTopicPosts(list, followedTopics);
    if (sort === 'unanswered') list = unansweredPosts(list, forum.replies);
    if (sort === 'following') {
      list = list.filter((p) => {
        const key = postAuthorKey(p);
        return key !== null && forum.followedAuthorKeys.includes(key);
      });
    }
    if (sort === 'trending') {
      const ranked = trendingPosts(
        list,
        forum.replies,
        forum.myReactions,
        forum.shareCounts,
        list.length,
      );
      const score = new Map(ranked.map((t) => [t.post.id, t.score]));
      list = [...list].sort((a, b) => (score.get(b.id) ?? 0) - (score.get(a.id) ?? 0));
    }
    // v97: type filter (extras win for on-device posts, tag otherwise).
    list = filterPostsByType(list, typeFilter, forum.postExtras);
    return list;
  }, [
    query,
    groupFilter,
    visiblePosts,
    sort,
    forum,
    followedTopics,
    mineOnly,
    withImageOnly,
    imagePostIds,
    typeFilter,
  ]);
  const filtersActive =
    query.trim().length > 0 ||
    groupFilter !== 'All' ||
    sort !== 'newest' ||
    mineOnly ||
    withImageOnly ||
    typeFilter !== 'all';
  const clearFilters = () => {
    setQuery('');
    setGroupFilter('All');
    setSort('newest');
    setMineOnly(false);
    setWithImageOnly(false);
    setTypeFilter('all');
  };

  // Pinned = the newest announcement, shown on top only on the plain "All" feed.
  // Derived from the post type, not a stored flag: a real pin needs backend support.
  const pinnedPosts =
    typeFilter === 'all' && !filtersActive
      ? filterPostsByType(visiblePosts, 'announcement', forum.postExtras).slice(0, 1)
      : [];
  const pinnedIds = new Set(pinnedPosts.map((p) => p.id));
  const listPosts = filtered.filter((p) => !pinnedIds.has(p.id));

  const renderPostCard = (post: ForumPost) => (
    <PostCard
      key={post.id}
      post={post}
      groups={groups}
      forum={forum}
      authorName={authorName}
      syncLive={syncLive}
      expanded={expandedId === post.id}
      onToggleReplies={(postId) => setExpandedId(expandedId === postId ? null : postId)}
      onAuthorPress={setProfileKey}
      searchQuery={query}
      postExtras={forum.extrasFor(post.id)}
      onVotePoll={forum.voteOnPoll}
      onTagPress={(tag) => {
        closePanels();
        setQuery(tag);
        setShowFilters(true);
      }}
    >
      {expandedId === post.id ? renderComments(post) : null}
    </PostCard>
  );

  // v96: a cancelled dialog is silent — no error, and no second picker
  // popping open after the learner already said no.
  const handlePickImage = async () => {
    const up = await pickAndUploadMedia('image');
    if (up.ok) {
      setImageUri(up.url);
      setComposerError('');
      return;
    }
    if (up.cancelled) return;
    const result = await pickImageFile();
    if (result.ok) {
      setImageUri(result.dataUrl);
      setComposerError('');
    } else if (!result.cancelled) setComposerError(up.message);
  };
  const handlePickVideo = async () => {
    const up = await pickAndUploadMedia('video');
    if (up.ok) {
      setVideoUri(up.url);
      setComposerError('');
    } else if (!up.cancelled) setComposerError(up.message);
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

  const openComposerWithType = (type: PostType) => {
    setPostType(type);
    if (type === 'poll' && pollOptionDrafts.length < POLL_OPTIONS_MIN) {
      setPollOptionDrafts(['', '']);
    }
    setComposerError('');
    setComposerOpen(true);
  };

  const handleCreatePost = () => {
    const validation = validatePost(newTitle, newBody);
    if (!validation.ok) {
      setComposerError(validation.errors.join(' '));
      return;
    }
    let pollOptions: string[] | undefined;
    if (postType === 'poll') {
      const pollValidation = validatePollOptions(pollOptionDrafts);
      if (!pollValidation.ok) {
        setComposerError(pollValidation.errors.join(' '));
        return;
      }
      pollOptions = pollValidation.options;
    }
    try {
      forum.createPost(newTitle, newBody, authorName, newGroupId, {
        imageUri: imageUri || undefined,
        videoUri: videoUri || undefined,
        feeling: feeling || undefined,
        topicTags: newTags.split(/[,\s]+/).filter(Boolean),
        postType,
        pollOptions,
      });
    } catch (err) {
      setComposerError(err instanceof Error ? err.message : 'Could not post. Please try again.');
      return;
    }
    if (activeDraftId) {
      const publishedId = activeDraftId;
      void updateDraftStore((store) => removeDraft(store, publishedId));
    }
    setActiveDraftId(null);
    lastDraftSigRef.current = '';
    setNewTitle('');
    setNewBody('');
    setNewTags('');
    setImageUri('');
    setVideoUri('');
    setFeeling('');
    setPostType('discussion');
    setPollOptionDrafts(['', '']);
    setComposerError('');
    setComposerOpen(false);
  };

  const resumeDraft = (draft: PostDraft) => {
    setActiveDraftId(draft.id);
    lastDraftSigRef.current = JSON.stringify([
      draft.title,
      draft.body,
      draft.groupId,
      draft.tagsText,
      draft.imageUri,
      draft.postType,
      draft.pollOptions,
    ]);
    setNewTitle(draft.title);
    setNewBody(draft.body);
    setNewGroupId(draft.groupId);
    setNewTags(draft.tagsText);
    setImageUri(draft.imageUri ?? '');
    setPostType(draft.postType ?? 'discussion');
    setPollOptionDrafts(
      draft.postType === 'poll' && draft.pollOptions && draft.pollOptions.length >= 2
        ? draft.pollOptions
        : ['', ''],
    );
    setComposerError('');
    setComposerOpen(true);
  };

  const discardDraft = (draftId: string) => {
    void updateDraftStore((store) => removeDraft(store, draftId));
    if (draftId === activeDraftId) {
      setActiveDraftId(null);
      lastDraftSigRef.current = '';
      setNewTitle('');
      setNewBody('');
      setNewTags('');
      setImageUri('');
      setNewGroupId(undefined);
      setPostType('discussion');
      setPollOptionDrafts(['', '']);
      setComposerOpen(false);
    }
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

  const saveReplyEdit = async () => {
    if (!editingReply || editingReply.saving) return;
    const validation = validateReply(editingReply.draft);
    if (!validation.ok) {
      setEditingReply({ ...editingReply, error: validation.errors.join(' ') });
      return;
    }
    setEditingReply({ ...editingReply, saving: true, error: '' });
    const ok = await forum.editReply(editingReply.postId, editingReply.replyId, editingReply.draft);
    if (ok) {
      setEditingReply(null);
    } else {
      setEditingReply((prev) =>
        prev
          ? {
              ...prev,
              saving: false,
              error:
                'Edit saved on this device — it will sync automatically when you are signed in and connected. Other learners still see the original until then.',
            }
          : prev,
      );
    }
  };

  const renderReplyNode = (post: ForumPost, node: ReplyNode, depth: number): React.ReactNode => (
    <View key={node.reply.id} style={[styles.replyCard, { marginLeft: Math.min(depth, 4) * 16 }]}>
      <View style={styles.replyHeader}>
        <Text style={styles.replyAuthor}>
          {node.reply.author} · {node.reply.timeAgo}
        </Text>
        {node.reply.mine !== false ? (
          <>
            <Button
              variant="ghost"
              size="sm"
              label="Edit"
              onPress={() =>
                setEditingReply({
                  postId: post.id,
                  replyId: node.reply.id,
                  draft: node.reply.body,
                  error: '',
                  saving: false,
                })
              }
              accessibilityLabel="Edit comment"
            />
            <Button
              variant="danger"
              size="sm"
              label="Delete"
              onPress={() => forum.deleteReply(post.id, node.reply.id)}
              accessibilityLabel="Delete comment"
            />
          </>
        ) : null}
      </View>
      {editingReply?.replyId === node.reply.id ? (
        <>
          <TextInput
            style={sharedStyles.input}
            value={editingReply.draft}
            onChangeText={(text) =>
              setEditingReply((prev) => (prev ? { ...prev, draft: text, error: '' } : prev))
            }
            placeholder="Edit your comment..."
            placeholderTextColor={COLORS.mutedDark}
            maxLength={REPLY_BODY_MAX}
            multiline
            accessibilityLabel="Edit your comment"
          />
          {editingReply.error ? <Text style={styles.charCount}>{editingReply.error}</Text> : null}
          <View style={styles.replyingRow}>
            <Button
              variant="primary"
              size="sm"
              label={editingReply.saving ? 'Saving…' : 'Save edit'}
              onPress={() => void saveReplyEdit()}
              accessibilityLabel="Save comment edit"
            />
            <Button
              variant="ghost"
              size="sm"
              label="Cancel"
              onPress={() => setEditingReply(null)}
              accessibilityLabel="Cancel comment edit"
            />
          </View>
        </>
      ) : (
        <Text style={styles.replyBody}>{node.reply.body}</Text>
      )}
      <Button
        variant="ghost"
        size="sm"
        label="Reply"
        style={{ alignSelf: 'flex-start' }}
        onPress={() =>
          setReplyingTo((prev) => ({
            ...prev,
            [post.id]: { parentId: node.reply.id, author: node.reply.author },
          }))
        }
        accessibilityLabel={`Reply to ${node.reply.author}`}
      />
      {node.children.map((child) => renderReplyNode(post, child, depth + 1))}
    </View>
  );

  const renderComments = (post: ForumPost) => {
    const allReplies = forum.replies[post.id] ?? [];
    const postReplies = filterRepliesBySafety(allReplies, safety.state);
    const blockedReplyCount = allReplies.length - postReplies.length;
    const tree = buildReplyTree(postReplies, forum.replyParents);
    const target = replyingTo[post.id];
    return (
      <View style={styles.repliesSection}>
        {blockedReplyCount > 0 ? (
          <Text style={styles.noReplies}>
            {blockedReplyCount} comment{blockedReplyCount === 1 ? '' : 's'} from blocked authors
            hidden on this device.
          </Text>
        ) : null}
        {postReplies.length === 0 ? (
          <Text style={styles.noReplies}>No comments yet — be the first to comment.</Text>
        ) : (
          tree.map((node) => renderReplyNode(post, node, 0))
        )}
        {target ? (
          <View style={styles.replyingRow}>
            <Text style={styles.replyingText}>Replying to {target.author}</Text>
            <Button
              variant="ghost"
              size="sm"
              label="✕ Cancel"
              onPress={() => setReplyingTo((prev) => ({ ...prev, [post.id]: undefined }))}
              accessibilityLabel="Cancel threaded reply"
            />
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
        <Button
          label="Post comment"
          size="lg"
          fullWidth
          style={styles.replyPostButton}
          onPress={() => handleAddReply(post.id)}
        />
      </View>
    );
  };

  const profileLines =
    selectedMember?.isMe && profile
      ? [
          profile.role,
          profile.academic.institution,
          profile.academic.program,
          profile.country,
        ].filter((line): line is string => Boolean(line?.trim()))
      : undefined;

  // Owner decision 2026-12-18: Community is a complete Facebook-style page
  // in NurseVerse identity — no NurseVerse shell/header/back/title frame.
  return (
    <View style={styles.page}>
      <ScrollView
        ref={pageScrollRef}
        style={styles.pageScroll}
        contentContainerStyle={[
          styles.pageContent,
          {
            paddingTop: insets.top,
            paddingLeft: insets.left,
            paddingRight: insets.right,
            paddingBottom: Math.max(insets.bottom, 16),
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.column}>
          {/* Facebook layout, NurseVerse identity: navy/cyan glass,
            RTL, low-data. Badges are real counts only. */}
          <View style={styles.socialHeader}>
            <View style={styles.socialBrand}>
              <Image
                source={BRAND_MARK_SOURCE}
                style={[styles.socialLogo, compactBrand && styles.socialLogoCompact]}
                resizeMode="contain"
                accessibilityRole="image"
                accessibilityLabel="NurseVerse"
              />
              <Text
                style={[styles.socialTitle, compactBrand && styles.socialTitleCompact]}
                numberOfLines={1}
                adjustsFontSizeToFit
                minimumFontScale={0.72}
              >
                NurseVerse
              </Text>
            </View>
            <View style={styles.socialActions}>
              <TouchableOpacity
                style={styles.socialIconButton}
                onPress={() => setComposerOpen(true)}
                accessibilityRole="button"
                accessibilityLabel="إنشاء منشور"
              >
                <Ionicons name="add" size={27} color={COLORS.text} />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.socialIconButton}
                onPress={() => setShowHeaderSearch(!showHeaderSearch)}
                accessibilityRole="button"
                accessibilityLabel="بحث"
                accessibilityState={{ expanded: showHeaderSearch }}
              >
                <Ionicons name="search" size={24} color={COLORS.text} />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.profileButton}
                onPress={() => setProfileKey('me')}
                accessibilityRole="button"
                accessibilityLabel="ملفك الشخصي والقائمة"
              >
                {profile?.avatarDataUrl ? (
                  <Image
                    source={{ uri: profile.avatarDataUrl }}
                    style={styles.profileImage}
                    accessibilityRole="image"
                    accessibilityLabel={authorName}
                  />
                ) : (
                  <View style={styles.avatar}>
                    <Text style={styles.avatarText}>
                      {authorName
                        .split(' ')
                        .map((w) => w[0])
                        .join('')
                        .slice(0, 2)
                        .toUpperCase()}
                    </Text>
                  </View>
                )}
                <View style={styles.menuBadge}>
                  <Ionicons name="menu" size={13} color={COLORS.text} />
                </View>
              </TouchableOpacity>
            </View>
          </View>
          <View style={styles.socialTabs}>
            <TouchableOpacity
              style={[styles.socialTab, sort === 'newest' && !showMenu && styles.socialTabActive]}
              onPress={() => {
                closePanels();
                setSort('newest');
                setGroupFilter('All');
                setShowFilters(false);
              }}
              accessibilityRole="tab"
              accessibilityState={{ selected: sort === 'newest' && !showMenu }}
              accessibilityLabel="الرئيسية"
            >
              <Ionicons
                name={sort === 'newest' && !showMenu ? 'home' : 'home-outline'}
                size={27}
                color={sort === 'newest' && !showMenu ? COLORS.cyan : COLORS.muted}
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.socialTab, sort === 'trending' && styles.socialTabActive]}
              onPress={() => {
                closePanels();
                setSort('trending');
                setCompleteSection('watch');
              }}
              accessibilityRole="tab"
              accessibilityState={{ selected: sort === 'trending' }}
              accessibilityLabel="Watch والريلز"
            >
              <Ionicons
                name={sort === 'trending' ? 'play-circle' : 'play-circle-outline'}
                size={29}
                color={sort === 'trending' ? COLORS.cyan : COLORS.muted}
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.socialTab,
                completeSection === 'marketplace' && styles.socialTabActive,
              ]}
              onPress={() => {
                closePanels();
                setCompleteSection('marketplace');
              }}
              accessibilityRole="tab"
              accessibilityState={{ selected: completeSection === 'marketplace' }}
              accessibilityLabel="Marketplace — السوق"
            >
              <Ionicons
                name="storefront-outline"
                size={27}
                color={completeSection === 'marketplace' ? COLORS.cyan : COLORS.muted}
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.socialTab}
              onPress={() => {
                closePanels();
                setShowFilters(true);
              }}
              accessibilityRole="tab"
              accessibilityLabel="المجموعات"
            >
              <Ionicons name="people-outline" size={29} color={COLORS.muted} />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.socialTab}
              onPress={() => {
                const next = !showNotifications;
                closePanels();
                setShowNotifications(next);
              }}
              accessibilityRole="tab"
              accessibilityLabel={`الإشعارات، ${forum.unreadNotifications} غير مقروء`}
              accessibilityState={{ selected: showNotifications }}
            >
              <Ionicons
                name={showNotifications ? 'notifications' : 'notifications-outline'}
                size={27}
                color={showNotifications ? COLORS.cyan : COLORS.muted}
              />
              {forum.unreadNotifications > 0 ? (
                <View style={styles.socialBadge}>
                  <Text style={styles.socialBadgeText}>
                    {forum.unreadNotifications > 99 ? '99+' : forum.unreadNotifications}
                  </Text>
                </View>
              ) : null}
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.socialTab, showMenu && styles.socialTabActive]}
              onPress={() => setShowMenu(!showMenu)}
              accessibilityRole="tab"
              accessibilityState={{ selected: showMenu, expanded: showMenu }}
              accessibilityLabel="القائمة"
            >
              <Ionicons name="menu" size={28} color={showMenu ? COLORS.cyan : COLORS.muted} />
              {savedCount > 0 ? (
                <View style={styles.socialBadge}>
                  <Text style={styles.socialBadgeText}>{savedCount > 99 ? '99+' : savedCount}</Text>
                </View>
              ) : null}
            </TouchableOpacity>
          </View>
          {showMenu ? (
            <View style={styles.menuGrid}>
              {(
                [
                  ['person-circle-outline', 'الملف الشخصي', () => setProfileKey('me')],
                  [
                    'people-outline',
                    'الأصدقاء والمتابَعون',
                    () => {
                      setSort('following');
                      setShowMenu(false);
                    },
                  ],
                  [
                    'bookmark-outline',
                    `المحفوظة (${savedCount})`,
                    () => {
                      setSort('saved');
                      setShowMenu(false);
                    },
                  ],
                  [
                    'chatbubble-ellipses-outline',
                    'Messenger',
                    () => {
                      setCompleteSection('messenger');
                      setShowMenu(false);
                    },
                  ],
                  [
                    'notifications-outline',
                    `الإشعارات (${forum.unreadNotifications})`,
                    () => {
                      closePanels();
                      setShowNotifications(true);
                    },
                  ],
                  [
                    'search-outline',
                    'بحث شامل',
                    () => {
                      closePanels();
                      setCompleteSection('search');
                    },
                  ],
                  [
                    'people-outline',
                    'المجموعات',
                    () => {
                      setShowFilters(true);
                      setShowMenu(false);
                    },
                  ],
                  [
                    'storefront-outline',
                    'Marketplace',
                    () => {
                      setCompleteSection('marketplace');
                      setShowMenu(false);
                    },
                  ],
                  [
                    'play-circle-outline',
                    'Watch والريلز',
                    () => {
                      setCompleteSection('watch');
                      setShowMenu(false);
                    },
                  ],
                  [
                    'albums-outline',
                    'الصفحات',
                    () => {
                      setCompleteSection('pages');
                      setShowMenu(false);
                    },
                  ],
                  [
                    'calendar-outline',
                    'الفعاليات',
                    () => {
                      setCompleteSection('events');
                      setShowMenu(false);
                    },
                  ],
                  [
                    'time-outline',
                    'الذكريات',
                    () => {
                      setCompleteSection('memories');
                      setShowMenu(false);
                    },
                  ],
                  [
                    'settings-outline',
                    'الإعدادات',
                    () => navigation?.navigate('Settings' as never),
                  ],
                  ['shield-checkmark-outline', 'السلامة والإرشادات', () => setShowSafety(true)],
                  [
                    'shield-outline',
                    `الإشراف (${forum.reports.length})`,
                    () => setShowModeration(true),
                  ],
                ] as [string, string, () => void][]
              ).map(([glyph, label, action]) => (
                <TouchableOpacity
                  key={label}
                  style={styles.menuItem}
                  onPress={action}
                  accessibilityRole="button"
                  accessibilityLabel={label}
                >
                  <View style={styles.menuGlyph}>
                    <Ionicons name={glyph as never} size={27} color={COLORS.cyan} />
                  </View>
                  <Text style={styles.menuLabel}>{label}</Text>
                </TouchableOpacity>
              ))}
            </View>
          ) : null}
          {featureNotice ? (
            <Text style={styles.featureNotice} accessibilityLiveRegion="polite">
              {featureNotice}
            </Text>
          ) : null}
          {completeSection ? (
            <CommunityCompletePanel
              section={completeSection}
              posts={visiblePosts.map((p) => ({ ...p, ...forum.postExtras[p.id] }))}
              onClose={() => setCompleteSection(null)}
              onOpenPost={openPost}
            />
          ) : null}
          {showHeaderSearch ? (
            <SearchBar value={query} onChangeText={setQuery} placeholder="بحث في NurseVerse…" />
          ) : null}
          {showNotifications ? (
            <ForumNotificationsPanel forum={forum} onOpenPost={openPost} />
          ) : null}
          {showModeration ? <ModerationQueuePanel forum={forum} /> : null}
          {showSafety ? (
            <Card style={styles.safetyCard}>
              <SectionHeader title="Community safety & guidelines" />
              <Text style={styles.note}>{SAFETY_PANEL_NOTE_EN}</Text>
              <Text style={styles.localNoteAr}>{SAFETY_PANEL_NOTE_AR}</Text>
              {safety.state.saveFailed ? (
                <Text style={styles.errorText} accessibilityLiveRegion="assertive">
                  Your block/mute list could not be saved on this device, so it applies only until
                  the app closes.
                </Text>
              ) : null}
              <Text style={styles.composerLabel}>
                Blocked & muted authors ({safety.state.entries.length})
              </Text>
              {safety.state.entries.length === 0 ? (
                <Text style={styles.note}>
                  No blocked or muted authors on this device. Use Mute or Block on any post by an
                  identifiable author.
                </Text>
              ) : (
                safety.state.entries.map((entry) => (
                  <View key={entry.authorKey} style={styles.safetyRow}>
                    <Text style={styles.safetyAuthor}>
                      {entry.authorName} · {entry.kind === 'blocked' ? 'Blocked' : 'Muted'}
                    </Text>
                    <Button
                      variant="ghost"
                      size="sm"
                      label={entry.kind === 'blocked' ? 'Unblock' : 'Unmute'}
                      onPress={() => safety.clear(entry.authorKey)}
                      accessibilityLabel={`${entry.kind === 'blocked' ? 'Unblock' : 'Unmute'} ${entry.authorName}`}
                    />
                  </View>
                ))
              )}
              {COMMUNITY_GUIDELINES.map((rule) => (
                <View key={rule.id} style={styles.guideline}>
                  <Text style={styles.guidelineTitle}>{rule.titleEn}</Text>
                  <Text style={styles.guidelineTitleAr}>{rule.titleAr}</Text>
                  <Text style={styles.note}>{rule.bodyEn}</Text>
                  <Text style={styles.localNoteAr}>{rule.bodyAr}</Text>
                </View>
              ))}
            </Card>
          ) : null}
          {selectedMember ? (
            <MemberProfilePanel
              member={selectedMember}
              posts={visiblePosts}
              groups={groups}
              forum={forum}
              profileLines={profileLines}
              onClose={() => setProfileKey(null)}
              onOpenPost={openPost}
            />
          ) : profileKey === 'me' ? (
            <EmptyState
              style={styles.emptySurface}
              title="Your profile starts with your first post"
              message="Post or comment in the forum and your member profile appears here with your real counts."
              actionLabel="Write a post"
              onAction={() => setComposerOpen(true)}
            />
          ) : null}

          {draftStore.drafts.length > 0 ? (
            <Card style={styles.draftsCard}>
              <Text style={styles.composerLabel}>
                Your drafts ({draftStore.drafts.length}) — saved on this device only
              </Text>
              <Text style={styles.localNoteAr}>
                مسوداتك محفوظة على هذا الجهاز فقط ولا تُشارك مع أحد حتى تنشرها.
              </Text>
              {draftStore.drafts.map((draft) => (
                <View key={draft.id} style={styles.draftRow}>
                  <View style={styles.draftMeta}>
                    <Text style={styles.authorName}>{draftPreview(draft)}</Text>
                    <Text style={styles.roleText}>
                      Updated {draft.updatedAtISO.slice(0, 10)}
                      {draft.postType
                        ? ` · ${POST_TYPE_META[draft.postType].labelAr} ${POST_TYPE_META[draft.postType].labelEn}`
                        : ''}
                      {draft.id === activeDraftId ? ' · open now' : ''}
                    </Text>
                  </View>
                  <Button
                    variant="secondary"
                    size="sm"
                    label="Resume"
                    onPress={() => resumeDraft(draft)}
                    accessibilityLabel={`Resume draft ${draftPreview(draft)}`}
                  />
                  <Button
                    variant="danger"
                    size="sm"
                    label="Discard"
                    onPress={() => discardDraft(draft.id)}
                    accessibilityLabel={`Discard draft ${draftPreview(draft)}`}
                  />
                </View>
              ))}
            </Card>
          ) : null}
          {composerOpen ? (
            <Card style={styles.composerCard}>
              <View style={styles.composerHeader}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>
                    {authorName
                      .split(' ')
                      .map((w) => w[0])
                      .join('')
                      .slice(0, 2)
                      .toUpperCase()}
                  </Text>
                </View>
                <View>
                  <Text style={styles.authorName}>{authorName}</Text>
                  <Text style={styles.roleText}>
                    {syncLive ? 'Posting to signed-in learners' : 'Posting on this device'}
                  </Text>
                </View>
              </View>
              <Text style={styles.composerLabel}>نوع المنشور · Post type</Text>
              <View style={styles.chips}>
                {POST_TYPES.map((type) => (
                  <Chip
                    key={type}
                    label={POST_TYPE_META[type].labelAr}
                    icon={
                      <Ionicons
                        name={POST_TYPE_META[type].icon as never}
                        size={16}
                        color={postType === type ? COLORS.background : COLORS.cyan}
                      />
                    }
                    selected={postType === type}
                    onPress={() => {
                      setPostType(type);
                      setComposerError('');
                    }}
                  />
                ))}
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
              {postType === 'clinical_case' ? (
                <View>
                  <Text style={styles.clinicalWarning}>{CLINICAL_CASE_WARNING_AR}</Text>
                  <Button
                    variant="secondary"
                    size="sm"
                    label="إدراج قالب الحالة الإكلينيكية"
                    style={{ alignSelf: 'flex-end' }}
                    onPress={() => {
                      const template = clinicalCaseTemplate();
                      setNewBody((prev) =>
                        prev.trim()
                          ? `${prev.trim()}\n\n${template}`.slice(0, POST_BODY_MAX)
                          : template,
                      );
                      setComposerError('');
                    }}
                    accessibilityLabel="إدراج قالب الحالة الإكلينيكية في نص المنشور"
                  />
                </View>
              ) : null}
              {postType === 'poll' ? (
                <View>
                  <Text style={styles.composerLabel}>
                    اختيارات الاستطلاع ({POLL_OPTIONS_MIN}–{POLL_OPTIONS_MAX})
                  </Text>
                  {pollOptionDrafts.map((option, index) => (
                    <View key={index} style={styles.pollOptionRow}>
                      <TextInput
                        style={[sharedStyles.input, styles.pollOptionInput]}
                        value={option}
                        onChangeText={(text) =>
                          setPollOptionDrafts((prev) =>
                            prev.map((o, i) => (i === index ? text : o)),
                          )
                        }
                        placeholder={`الاختيار ${index + 1}`}
                        placeholderTextColor={COLORS.mutedDark}
                        maxLength={80}
                        accessibilityLabel={`اختيار الاستطلاع ${index + 1}`}
                      />
                      {pollOptionDrafts.length > POLL_OPTIONS_MIN ? (
                        <Button
                          variant="danger"
                          size="sm"
                          label="حذف"
                          onPress={() =>
                            setPollOptionDrafts((prev) => prev.filter((_, i) => i !== index))
                          }
                          accessibilityLabel={`حذف اختيار الاستطلاع ${index + 1}`}
                        />
                      ) : null}
                    </View>
                  ))}
                  {pollOptionDrafts.length < POLL_OPTIONS_MAX ? (
                    <Button
                      variant="secondary"
                      size="sm"
                      label="إضافة اختيار"
                      style={{ alignSelf: 'flex-end' }}
                      onPress={() => setPollOptionDrafts((prev) => [...prev, ''])}
                      accessibilityLabel="إضافة اختيار للاستطلاع"
                    />
                  ) : null}
                  <Text style={styles.note}>
                    التصويت حقيقي: النتائج تُحسب من الأصوات المسجلة فقط، وتظهر بعد التصويت.
                  </Text>
                </View>
              ) : null}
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
              <Text style={styles.composerLabel}>Feeling / شعور</Text>
              <TextInput
                style={sharedStyles.input}
                value={feeling}
                onChangeText={setFeeling}
                placeholder="سعيد، متحمس…"
                placeholderTextColor={COLORS.mutedDark}
                accessibilityLabel="Feeling"
              />
              <Text style={styles.composerLabel}>Video / فيديو</Text>
              {videoUri ? (
                <Text style={styles.note}>{videoUri}</Text>
              ) : (
                <Button variant="secondary" size="sm" label="رفع فيديو" onPress={handlePickVideo} />
              )}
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
                  <Button
                    variant="danger"
                    size="sm"
                    label="Remove image"
                    style={{ alignSelf: 'flex-start' }}
                    onPress={() => setImageUri('')}
                    accessibilityLabel="Remove attached image"
                  />
                </View>
              ) : (
                <View>
                  {canPickImageFile ? (
                    <Button
                      variant="secondary"
                      size="sm"
                      label="Attach image file"
                      style={{ alignSelf: 'flex-start' }}
                      onPress={handlePickImage}
                      accessibilityLabel="Attach an image file"
                    />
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
                    <Button
                      variant="secondary"
                      size="sm"
                      label="Attach"
                      onPress={handleAttachUrl}
                      accessibilityLabel="Attach image link"
                    />
                  </View>
                  <Text style={styles.note}>
                    الصور المرفوعة تُحفظ في مساحة مجتمع NurseVerse وتُزامن عند تسجيل الدخول.
                  </Text>
                </View>
              )}
              {composerError ? (
                <Text style={styles.errorText} accessibilityLiveRegion="assertive">
                  {composerError}
                </Text>
              ) : null}
              <Text style={styles.note} accessibilityLiveRegion="polite">
                {draftSaveFailed
                  ? 'Draft could not be saved on this device — keep this open or post now.'
                  : isMeaningfulDraft({
                        title: newTitle,
                        body: newBody,
                        tagsText: newTags,
                        imageUri: imageUri || undefined,
                      })
                    ? 'Draft auto-saved on this device. Closing keeps it under Your drafts.'
                    : 'Start typing and your draft auto-saves on this device.'}
              </Text>
              <Text style={styles.localNoteAr}>
                تُحفظ المسودة تلقائياً على هذا الجهاز، وإغلاق المحرر لا يحذفها.
              </Text>
              <View style={styles.composerActions}>
                <Button
                  label="Post"
                  size="lg"
                  style={styles.composerPostButton}
                  onPress={handleCreatePost}
                />
                <Button
                  variant="secondary"
                  label="Close"
                  size="lg"
                  onPress={() => {
                    setComposerOpen(false);
                    setComposerError('');
                  }}
                />
                {activeDraftId ? (
                  <Button
                    variant="danger"
                    label="Discard draft"
                    size="lg"
                    onPress={() => discardDraft(activeDraftId)}
                  />
                ) : null}
              </View>
            </Card>
          ) : (
            <View style={styles.composerPrompt}>
              <TouchableOpacity
                style={styles.composerAvatarButton}
                onPress={() => setProfileKey('me')}
                accessibilityRole="button"
                accessibilityLabel="ملفك الشخصي"
              >
                {profile?.avatarDataUrl ? (
                  <Image
                    source={{ uri: profile.avatarDataUrl }}
                    style={styles.composerAvatarImage}
                    accessibilityRole="image"
                    accessibilityLabel={authorName}
                  />
                ) : (
                  <View style={styles.avatar}>
                    <Text style={styles.avatarText}>
                      {authorName
                        .split(' ')
                        .map((w) => w[0])
                        .join('')
                        .slice(0, 2)
                        .toUpperCase()}
                    </Text>
                  </View>
                )}
                <View style={styles.onlineDot} />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.composerPill}
                onPress={() => setComposerOpen(true)}
                accessibilityRole="button"
                accessibilityLabel="إنشاء منشور — بم تفكر؟"
              >
                <Text style={styles.composerPromptText}>
                  بم تفكر؟
                  {draftStore.drafts.length > 0 ? ` · ${draftStore.drafts.length} مسودة` : ''}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.photoButton}
                onPress={() => {
                  setComposerOpen(true);
                  if (canPickImageFile) void handlePickImage();
                }}
                accessibilityRole="button"
                accessibilityLabel="إضافة صورة"
              >
                <Ionicons name="image" size={27} color={COLORS.cyan} />
                <Text style={styles.photoLabel}>صورة</Text>
              </TouchableOpacity>
            </View>
          )}

          <View style={styles.createRow}>
            <TouchableOpacity
              style={styles.createItem}
              onPress={() => setCompleteSection('live')}
              accessibilityRole="button"
              accessibilityLabel="بث مباشر"
            >
              <Ionicons name="videocam" size={25} color={COLORS.danger} />
              <Text style={styles.createLabel}>بث مباشر</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.createItem}
              onPress={() => {
                setComposerOpen(true);
                if (canPickImageFile) void handlePickImage();
              }}
              accessibilityRole="button"
              accessibilityLabel="صورة"
            >
              <Ionicons name="image" size={25} color={COLORS.cyan} />
              <Text style={styles.createLabel}>صورة</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.createItem}
              onPress={() => {
                setComposerOpen(true);
                void handlePickVideo();
              }}
              accessibilityRole="button"
              accessibilityLabel="فيديو وريلز"
            >
              <Ionicons name="play-circle" size={25} color={COLORS.cyan} />
              <Text style={styles.createLabel}>فيديو</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.createItem}
              onPress={() => {
                setComposerOpen(true);
                const feelings = ['سعيد', 'متحمس', 'ممتن', 'مركز', 'تعبان'];
                setFeeling((f) => feelings[(feelings.indexOf(f) + 1) % feelings.length]);
              }}
              accessibilityRole="button"
              accessibilityLabel="شعور أو نشاط"
            >
              <Ionicons name="happy" size={25} color={COLORS.warning} />
              <Text style={styles.createLabel}>شعور</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.createItem}
              onPress={() => openComposerWithType('poll')}
              accessibilityRole="button"
              accessibilityLabel="إنشاء استطلاع"
            >
              <Ionicons name="bar-chart" size={25} color={COLORS.cyan} />
              <Text style={styles.createLabel}>استطلاع</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.createItem}
              onPress={() => openComposerWithType('clinical_case')}
              accessibilityRole="button"
              accessibilityLabel="إنشاء حالة إكلينيكية"
            >
              <Ionicons name="pulse" size={25} color={COLORS.cyan} />
              <Text style={styles.createLabel}>حالة إكلينيكية</Text>
            </TouchableOpacity>
          </View>
          <StoriesQaPanels
            author={authorName}
            feedChildren={
              <>
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  style={styles.typeFilterScroll}
                  contentContainerStyle={styles.typeFilterRow}
                >
                  {FORUM_TABS.map((tab) => {
                    const active = typeFilter === tab.type;
                    return (
                      <Chip
                        key={tab.type}
                        label={tab.label}
                        icon={
                          tab.type === 'all' ? undefined : (
                            <Ionicons
                              name={POST_TYPE_META[tab.type].icon as never}
                              size={16}
                              color={active ? COLORS.background : COLORS.cyan}
                            />
                          )
                        }
                        selected={active}
                        onPress={() =>
                          setTypeFilter(tab.type === 'all' || active ? 'all' : tab.type)
                        }
                      />
                    );
                  })}
                </ScrollView>
                <TouchableOpacity
                  style={styles.filterToggle}
                  onPress={() => setShowFilters(!showFilters)}
                  accessibilityRole="button"
                  accessibilityState={{ expanded: showFilters }}
                  accessibilityLabel="تصفية الخلاصة"
                >
                  <Text style={styles.filterToggleText}>
                    {showFilters ? 'إخفاء التصفية' : 'تصفية الخلاصة'}
                    {filtersActive ? ' · مفعّلة' : ''}
                  </Text>
                </TouchableOpacity>
                {showFilters ? (
                  <>
                    <SearchBar
                      value={query}
                      onChangeText={setQuery}
                      placeholder="Search posts, people, #tags… (every word must match)"
                    />
                    <View style={styles.chips}>
                      <Chip
                        label={`My posts (${mineCount})`}
                        selected={mineOnly}
                        onPress={() => setMineOnly(!mineOnly)}
                      />
                      <Chip
                        label={`With image (${imageCount})`}
                        selected={withImageOnly}
                        onPress={() => setWithImageOnly(!withImageOnly)}
                      />
                      {filtersActive ? (
                        <Chip
                          label="✕ Clear search & filters"
                          selected={false}
                          onPress={clearFilters}
                        />
                      ) : null}
                    </View>
                    {filtersActive ? (
                      <Text style={styles.note} accessibilityLiveRegion="polite">
                        {filtered.length} of {visiblePosts.length} post
                        {visiblePosts.length === 1 ? '' : 's'} match the current search and filters.
                      </Text>
                    ) : null}
                    <View style={styles.chips}>
                      {(
                        [
                          ['newest', 'Newest'],
                          ['trending', 'Trending'],
                          ['following', 'Following'],
                          ['topics', `Topics (${followedTopics.length})`],
                          ['saved', `Saved (${savedCount})`],
                          [
                            'unanswered',
                            `Unanswered (${unansweredPosts(visiblePosts, forum.replies).length})`,
                          ],
                        ] as [FeedSort, string][]
                      ).map(([value, label]) => (
                        <Chip
                          key={value}
                          label={label}
                          selected={sort === value}
                          onPress={() => setSort(value)}
                        />
                      ))}
                    </View>
                    <View style={styles.chips}>
                      <Chip
                        label="All groups"
                        selected={groupFilter === 'All'}
                        onPress={() => setGroupFilter('All')}
                      />
                      {groups.map((g) => (
                        <Chip
                          key={g.id}
                          label={`${g.name} (${g.totalPostCount})`}
                          selected={groupFilter === g.id}
                          onPress={() => setGroupFilter(groupFilter === g.id ? 'All' : g.id)}
                        />
                      ))}
                    </View>

                    <Text style={styles.topicLabel}>Specialty groups — join or leave</Text>
                    <View style={styles.chips}>
                      {groups.map((g) => (
                        <Chip
                          key={`join-${g.id}`}
                          label={`${forum.joinedGroupIds.includes(g.id) ? '✓ Joined' : '+ Join'} ${g.name}`}
                          selected={forum.joinedGroupIds.includes(g.id)}
                          onPress={() => forum.toggleJoinGroup(g.id)}
                        />
                      ))}
                    </View>
                    <Text style={styles.topicLabel}>Topics from real posts — tap to follow</Text>
                    <Text style={styles.topicLabelAr}>
                      مواضيع من منشورات حقيقية — اضغط للمتابعة، وتظهر في تبويب Topics
                    </Text>
                    {topicTags.length === 0 ? (
                      <Text style={styles.note}>
                        No topic tags yet. Add topic tags when you write a post and they will appear
                        here to follow — no sample topics are shown.
                      </Text>
                    ) : (
                      <View style={styles.chips}>
                        {topicTags.map((topic) => (
                          <Chip
                            key={topic.key}
                            label={`#${topic.label} (${topic.postCount})`}
                            selected={isFollowingTopic(followedTopics, topic.key)}
                            disabled={!topicsLoaded}
                            onPress={() =>
                              setFollowedTopics((prev) => toggleFollowedTopic(prev, topic.key))
                            }
                          />
                        ))}
                      </View>
                    )}
                  </>
                ) : null}
                {pinnedPosts.length > 0 ? (
                  <>
                    <SectionHeader title="Pinned · مثبّت" />
                    {pinnedPosts.map((post) => renderPostCard(post))}
                    <SectionHeader title="Latest posts · أحدث المنشورات" />
                  </>
                ) : null}
                {filtered.length === 0 ? (
                  <EmptyState
                    style={styles.emptySurface}
                    title={
                      visiblePosts.length === 0
                        ? safety.state.entries.length > 0 && forum.allPosts.length > 0
                          ? 'Feed filtered by your block/mute list'
                          : 'No posts yet'
                        : 'No posts match'
                    }
                    message={
                      visiblePosts.length === 0
                        ? safety.state.entries.length > 0 && forum.allPosts.length > 0
                          ? 'Every post here is from an author you blocked or muted on this device. Open Safety & guidelines above to unblock or unmute.'
                          : syncLive
                            ? 'Write the first post above. It will be saved on this device, synced to your account, and appear here and in Community.'
                            : 'Write the first post above. It will be saved on this device and appear here and in Community.'
                        : sort === 'saved'
                          ? 'No saved posts yet — tap Save on any post and it collects here, on this device.'
                          : sort === 'topics'
                            ? followedTopics.length === 0
                              ? 'You are not following any topic yet. Tap a topic above — topics come only from tags on real posts — and matching posts collect here.'
                              : 'No visible posts match the topics you follow with the current search and group. Try clearing the search or choosing All groups.'
                            : sort === 'following'
                              ? 'No posts from people you follow yet. Follow an identifiable author from their post and their posts collect here.'
                              : sort === 'unanswered'
                                ? 'No unanswered posts — every visible post already has at least one reply. Nice work, community.'
                                : mineOnly
                                  ? 'None of your posts match. Clear the My posts filter or write a new post above.'
                                  : withImageOnly
                                    ? 'No posts with an image match. Clear the With image filter to see the rest.'
                                    : 'Try a different search, sort or group — or clear the search and filters.'
                    }
                    messageAr={
                      visiblePosts.length > 0 && sort === 'saved'
                        ? 'لا منشورات محفوظة بعد — اضغط Save على أي منشور وسيتجمع هنا على هذا الجهاز.'
                        : visiblePosts.length > 0 && sort === 'topics'
                          ? followedTopics.length === 0
                            ? 'أنت لا تتابع أي موضوع بعد. اضغط موضوعاً بالأعلى — المواضيع تأتي فقط من وسوم منشورات حقيقية.'
                            : 'لا منشورات ظاهرة تطابق المواضيع التي تتابعها مع البحث والمجموعة الحاليين.'
                          : undefined
                    }
                    actionLabel={
                      visiblePosts.length === 0 && safety.state.entries.length === 0
                        ? 'Write a post'
                        : undefined
                    }
                    onAction={
                      visiblePosts.length === 0 && safety.state.entries.length === 0
                        ? () => setComposerOpen(true)
                        : undefined
                    }
                  />
                ) : (
                  listPosts.map((post) => (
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
                      searchQuery={query}
                      postExtras={forum.extrasFor(post.id)}
                      onVotePoll={forum.voteOnPoll}
                      onTagPress={(tag) => {
                        closePanels();
                        setQuery(tag);
                        setShowFilters(true);
                      }}
                    >
                      {expandedId === post.id ? renderComments(post) : null}
                    </PostCard>
                  ))
                )}
                <TouchableOpacity
                  style={styles.createPostCard}
                  onPress={() => setComposerOpen(true)}
                  accessibilityRole="button"
                  accessibilityLabel="Start a new discussion. ابدأ نقاش جديد"
                >
                  <Ionicons name="create-outline" size={22} color={COLORS.cyan} />
                  <View style={styles.createPostTextWrap}>
                    <Text style={styles.createPostTitle}>Start a new discussion</Text>
                    <Text style={styles.createPostSub}>ابدأ نقاش جديد</Text>
                  </View>
                </TouchableOpacity>
              </>
            }
          />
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
            <Button
              variant="secondary"
              size="sm"
              selected={showNotifications}
              label={`Notifications${forum.unreadNotifications > 0 ? ` (${forum.unreadNotifications})` : ''}`}
              onPress={() => {
                const next = !showNotifications;
                closePanels();
                setShowNotifications(next);
              }}
              accessibilityState={{ expanded: showNotifications }}
              accessibilityLabel={`Forum notifications, ${forum.unreadNotifications} unread`}
            />
            <Button
              variant="secondary"
              size="sm"
              selected={showModeration}
              label={`Moderation${forum.reports.length > 0 ? ` (${forum.reports.length})` : ''}`}
              onPress={() => setShowModeration(!showModeration)}
              accessibilityState={{ expanded: showModeration }}
              accessibilityLabel="Moderation queue"
            />
            <Button
              variant="secondary"
              size="sm"
              selected={showSafety}
              label={`Safety & guidelines${safety.state.entries.length > 0 ? ` (${safety.state.entries.length})` : ''}`}
              onPress={() => setShowSafety(!showSafety)}
              accessibilityState={{ expanded: showSafety }}
              accessibilityLabel="Community safety and guidelines"
            />
            <Button
              variant="secondary"
              size="sm"
              label="My profile"
              onPress={() => setProfileKey('me')}
              accessibilityLabel="Your member profile"
            />
          </View>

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
                    <Button
                      variant="ghost"
                      size="sm"
                      label="Unhide"
                      onPress={() => forum.unhidePost(post.id)}
                    />
                    {forum.isUserPost(post.id) ? (
                      <Button
                        variant="danger"
                        size="sm"
                        label="Delete"
                        onPress={() => forum.deleteUserPost(post.id)}
                      />
                    ) : null}
                  </View>
                </Card>
              ))}
            </>
          ) : null}

          <View style={styles.bottomPanel}>
            <View style={styles.statsRow}>
              <StatCard label="Your posts" value={String(forum.userPosts.length)} />
              <StatCard label="Your comments" value={String(forum.ownReplyCount)} />
              <StatCard label="Groups joined" value={String(forum.joinedGroupIds.length)} />
              <StatCard label="Following" value={String(forum.followedAuthorKeys.length)} />
            </View>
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
        </View>
      </ScrollView>
    </View>
  );
}

/**
 * Forum tabs. Tips is the existing "study" post type (no separate Tips type
 * exists yet); Cases and Polls stay reachable after the five main tabs.
 */
const FORUM_TABS: { type: PostType | 'all'; label: string }[] = [
  { type: 'all', label: 'All · الكل' },
  { type: 'question', label: 'Questions · أسئلة' },
  { type: 'discussion', label: 'Discussions · نقاش' },
  { type: 'study', label: 'Tips · نصايح' },
  { type: 'announcement', label: 'Announcements · إعلانات' },
  { type: 'clinical_case', label: 'Cases · حالات' },
  { type: 'poll', label: 'Polls · استطلاعات' },
];

const styles = StyleSheet.create({
  page: { flex: 1, width: '100%', minWidth: 0, backgroundColor: COLORS.background },
  pageScroll: { flex: 1, width: '100%' },
  pageContent: { width: '100%', alignItems: 'center' },
  column: {
    width: '100%',
    maxWidth: 680,
    alignSelf: 'center',
    backgroundColor: COLORS.background,
    paddingHorizontal: 0,
    paddingBottom: 8,
  },
  bottomPanel: {
    backgroundColor: COLORS.background,
    marginHorizontal: 8,
    marginTop: 8,
    padding: 12,
    borderRadius: 12,
  },
  statsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginHorizontal: 0,
    marginBottom: SPACING.md,
  },
  socialHeader: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
    backgroundColor: COLORS.background,
    paddingTop: 8,
    paddingBottom: 4,
    paddingHorizontal: 12,
    marginHorizontal: 0,
    width: '100%',
    minWidth: 0,
  },
  socialBrand: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 6,
    flex: 1,
    flexShrink: 1,
    minWidth: 0,
    overflow: 'hidden',
  },
  socialLogo: { width: 36, height: 36, flexShrink: 0 },
  socialLogoCompact: { width: 28, height: 28 },
  socialTitle: {
    color: COLORS.cyan,
    fontSize: 27,
    lineHeight: 32,
    fontWeight: '800',
    letterSpacing: -0.7,
    flexShrink: 1,
    minWidth: 0,
  },
  socialTitleCompact: { fontSize: 20, lineHeight: 25, letterSpacing: -0.9 },
  socialSubtitle: { color: COLORS.muted, fontSize: FONT_SIZE.xs },
  socialActions: { flexDirection: 'row-reverse', alignItems: 'center', gap: 7, flexShrink: 0 },
  socialIconButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.surface3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  socialIcon: { color: COLORS.text, fontSize: 24, fontWeight: '800' },
  socialBadge: {
    position: 'absolute',
    top: -2,
    right: -2,
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: COLORS.dangerButton,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  socialBadgeText: { color: COLORS.white, fontSize: FONT_SIZE.xs, fontWeight: '800' },
  socialAvatarButton: { borderColor: COLORS.cyan },
  socialAvatarText: { color: COLORS.cyan, fontSize: FONT_SIZE.sm, fontWeight: '800' },
  socialTabs: {
    flexDirection: 'row-reverse',
    flexWrap: 'nowrap',
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderSoft,
    marginHorizontal: 0,
    marginBottom: 8,
  },
  socialTab: {
    flex: 1,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 3,
    borderBottomColor: 'transparent',
    position: 'relative',
  },
  socialTabActive: { borderBottomColor: COLORS.cyan },
  socialTabText: { color: COLORS.muted, fontSize: FONT_SIZE.sm, fontWeight: '700' },
  socialTabGlyph: { color: COLORS.muted, fontSize: 22, fontWeight: '800' },
  socialTabTextActive: { color: COLORS.cyan },
  menuGrid: {
    flexDirection: 'row-reverse',
    flexWrap: 'wrap',
    backgroundColor: COLORS.surface,
    marginHorizontal: 0,
    marginBottom: 8,
    padding: 8,
  },
  menuItem: {
    width: '50%',
    minHeight: 56,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 10,
  },
  menuGlyph: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.cyanDim,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  menuLabel: { color: COLORS.text, fontSize: FONT_SIZE.sm, fontWeight: '700', textAlign: 'right' },
  featureNotice: {
    backgroundColor: COLORS.warningDim,
    color: COLORS.warning,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    textAlign: 'right',
    writingDirection: 'rtl',
    padding: 10,
    marginHorizontal: 0,
    marginBottom: 8,
  },
  createRow: {
    flexDirection: 'row-reverse',
    flexWrap: 'wrap',
    backgroundColor: COLORS.surface,
    marginHorizontal: 0,
    marginBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderSoft,
  },
  createItem: {
    flexGrow: 1,
    flexBasis: '30%',
    minWidth: 0,
    minHeight: 52,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingHorizontal: 2,
  },
  createGlyph: { fontSize: 22, fontWeight: '800' },
  createLabel: {
    color: COLORS.textSoft,
    fontSize: 13,
    fontWeight: '700',
    flexShrink: 1,
    textAlign: 'center',
  },
  localNote: {
    borderColor: COLORS.warning,
    backgroundColor: COLORS.warningDim,
    marginHorizontal: 8,
    marginBottom: SPACING.sm,
  },
  localNoteText: { color: COLORS.text, fontSize: FONT_SIZE.sm, lineHeight: 20 },
  localNoteAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: SPACING.xs,
  },
  syncMessage: {
    color: COLORS.warning,
    fontSize: FONT_SIZE.sm,
    lineHeight: 19,
    marginTop: SPACING.sm,
  },
  toolbar: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginHorizontal: 8,
    marginVertical: SPACING.sm,
  },
  composerPrompt: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 10,
    backgroundColor: COLORS.surface,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginHorizontal: 0,
    marginBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderSoft,
  },
  composerAvatarButton: { position: 'relative' },
  composerAvatarImage: { width: 44, height: 44, borderRadius: 22 },
  onlineDot: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: COLORS.success,
    borderWidth: 2,
    borderColor: COLORS.background,
  },
  composerPill: {
    flex: 1,
    minHeight: 44,
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.borderInteractive,
    borderRadius: 999,
    paddingHorizontal: 16,
    backgroundColor: COLORS.surface,
  },
  composerPromptText: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  photoButton: { minWidth: 48, minHeight: 48, alignItems: 'center', justifyContent: 'center' },
  photoGlyph: { color: COLORS.cyan, fontSize: 26, fontWeight: '800', lineHeight: 28 },
  photoLabel: { color: COLORS.text, fontSize: FONT_SIZE.xs, fontWeight: '700' },
  profileButton: { position: 'relative', width: 44, height: 44 },
  profileImage: { width: 44, height: 44, borderRadius: 22 },
  menuBadge: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: COLORS.surface3,
    borderWidth: 2,
    borderColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuBadgeText: { color: COLORS.text, fontSize: 11, fontWeight: '800' },
  emptySurface: { backgroundColor: COLORS.background, marginHorizontal: 8, marginBottom: 8 },
  filterToggle: {
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.surface,
    marginHorizontal: 0,
    marginBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderSoft,
  },
  filterToggleText: { color: COLORS.cyan, fontSize: FONT_SIZE.sm, fontWeight: '800' },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.surface3,
    borderWidth: 1,
    borderColor: COLORS.cyan,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: COLORS.cyan, fontSize: FONT_SIZE.md, fontWeight: '800' },
  composerCard: { marginHorizontal: 8, marginBottom: SPACING.md },
  draftsCard: { borderColor: COLORS.cyan, marginHorizontal: 8, marginBottom: SPACING.md },
  draftRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderSoft,
  },
  draftMeta: { flex: 1, minWidth: 0 },
  composerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  authorName: { color: COLORS.text, fontSize: FONT_SIZE.md, fontWeight: '700' },
  roleText: { color: COLORS.muted, fontSize: FONT_SIZE.sm, marginTop: SPACING.xxs },
  composerLabel: {
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    marginTop: SPACING.md,
    marginBottom: SPACING.xs,
  },
  composerBody: { minHeight: 96, textAlignVertical: 'top' },
  clinicalWarning: {
    color: COLORS.warning,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginBottom: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.warning,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.warningDim,
    padding: SPACING.sm,
  },
  pollOptionRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  pollOptionInput: { flex: 1, minWidth: 0, textAlign: 'right', writingDirection: 'rtl' },
  createPostCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minHeight: 56,
    marginHorizontal: 12,
    marginVertical: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.cyan,
    backgroundColor: COLORS.surface,
  },
  createPostTextWrap: { flex: 1 },
  createPostTitle: { color: COLORS.text, fontSize: FONT_SIZE.md, fontWeight: '600' },
  createPostSub: { color: COLORS.muted, fontSize: FONT_SIZE.sm },
  typeFilterScroll: { backgroundColor: COLORS.surface, marginBottom: 8 },
  typeFilterRow: {
    flexDirection: 'row-reverse',
    gap: SPACING.sm,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  composerImage: {
    width: '100%',
    height: 200,
    borderRadius: RADIUS.md,
    marginTop: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.borderSoft,
    backgroundColor: COLORS.surface2,
  },
  imageUrlRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    alignItems: 'center',
    marginTop: SPACING.sm,
  },
  imageUrlInput: { flex: 1, minWidth: 0 },
  composerActions: { flexDirection: 'row', gap: SPACING.sm, marginTop: SPACING.md },
  composerPostButton: { flex: 1 },
  charCount: {
    color: COLORS.mutedDark,
    fontSize: FONT_SIZE.xs,
    textAlign: 'right',
    marginTop: SPACING.xxs,
  },
  errorText: { color: COLORS.dangerText, fontSize: FONT_SIZE.sm, marginTop: SPACING.sm },
  note: { color: COLORS.muted, fontSize: FONT_SIZE.sm, lineHeight: 20, marginBottom: SPACING.sm },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm, marginBottom: SPACING.md },
  topicLabel: { color: COLORS.text, fontSize: FONT_SIZE.sm, fontWeight: '700' },
  topicLabelAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginBottom: SPACING.sm,
  },
  repliesSection: {
    marginTop: SPACING.md,
    paddingTop: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderSoft,
  },
  noReplies: { color: COLORS.muted, fontSize: FONT_SIZE.sm, marginBottom: SPACING.sm },
  replyCard: {
    backgroundColor: COLORS.surface2,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    borderLeftWidth: 2,
    borderLeftColor: COLORS.cyan,
  },
  replyHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  replyAuthor: { color: COLORS.cyan, fontSize: FONT_SIZE.xs, fontWeight: '700', flex: 1 },
  replyBody: { color: COLORS.text, fontSize: FONT_SIZE.sm, lineHeight: 20, marginTop: SPACING.xs },
  replyingRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  replyingText: { color: COLORS.cyan, fontSize: FONT_SIZE.sm, fontWeight: '700' },
  replyPostButton: { marginTop: SPACING.sm },
  hiddenCard: { marginBottom: SPACING.sm },
  hiddenActions: { flexDirection: 'row', gap: SPACING.lg, marginTop: SPACING.sm },
  safetyCard: { borderColor: COLORS.cyan, marginHorizontal: 8, marginBottom: SPACING.md },
  safetyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
    minHeight: 44,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderSoft,
  },
  safetyAuthor: { color: COLORS.text, fontSize: FONT_SIZE.sm, fontWeight: '700', flex: 1 },
  guideline: {
    marginTop: SPACING.md,
    paddingTop: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderSoft,
  },
  guidelineTitle: { color: COLORS.cyan, fontSize: FONT_SIZE.md, fontWeight: '800' },
  guidelineTitleAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: 2,
    marginBottom: SPACING.xs,
  },
});

export default function ForumScreen({ navigation }: ForumScreenProps) {
  // Owner decision 2026-12-18: the Facebook-like social experience lives
  // in Community, not Forum. Legacy Forum entries redirect there.
  useEffect(() => {
    navigation?.navigate('Community' as never);
  }, [navigation]);
  return (
    <View style={[styles.page, { overflow: 'hidden' }]}>
      <HalfCircles />
      <Text style={[styles.filterToggleText, { textAlign: 'center', padding: SPACING.xl }]}>
        Opening Community…
      </Text>
    </View>
  );
}
