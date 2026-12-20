/**
 * NurseVerse V3 — Facebook-like forum post card, shared by Community
 * and Forum so both feeds behave identically.
 *
 * Real-data rules: every count comes from the post/replies/reactions
 * that exist; shares show only shares recorded on this device and say
 * so; following is offered only for identifiable authors (the generic
 * backend label may be many people — see social.authorKeyFor).
 * Identity: navy/cyan tokens only, English first, Arabic underneath.
 */

import React, { useEffect, useState } from 'react';
import { Image, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import type { ForumPost } from '../data/types';
import { COLORS, FONT_SIZE, RADIUS, SPACING } from '../theme';
import type { ForumContextValue } from '../state/ForumContext';
import Card from '../components/Card';
import Chip from '../components/Chip';
import { tagLabel, type SpecialtyGroup } from './groups';
import {
  POST_BODY_MAX,
  POST_TITLE_MAX,
  REPORT_REASONS,
  validatePost,
  type ReportReason,
} from './moderation';
import {
  applyPostEdit,
  removePostEdit,
  setPostEdit,
  updateDraftStore,
  useDraftStore,
} from './drafts';
import { copyPostLink } from './shareLink';
import { canBlockOrMuteAuthor, safetyKindFor, useCommunitySafety, type SafetyKind } from './safety';
import {
  REACTIONS,
  validateImageUri,
  isFollowableAuthor,
  postAuthorKey,
  reactionMeta,
  splitHighlight,
  type PostExtras,
} from './social';
import {
  POST_TYPE_META,
  derivePostType,
  pollResults,
  pollTotalVotes,
  visibleTags,
} from './postTypes';
import { fetchPoll, isRemoteId, type RemotePoll } from './remote';

export interface PostCardProps {
  post: ForumPost;
  groups: SpecialtyGroup[];
  forum: ForumContextValue;
  /** My display name, used as the author of shares. */
  authorName: string;
  syncLive: boolean;
  expanded?: boolean;
  onToggleReplies?: (postId: string) => void;
  onAuthorPress?: (authorKey: string) => void;
  /** Active feed search; literal matches in title/body are highlighted. */
  searchQuery?: string;
  /**
   * v97 extras override (ForumScreen passes forum.extrasFor(post.id));
   * defaults to reading them from the forum context directly.
   */
  postExtras?: PostExtras;
  /**
   * v97 poll vote handler (ForumScreen passes forum.voteOnPoll).
   * Number = local option index, string = server option id.
   */
  onVotePoll?: (postId: string, optionIndexOrId: number | string) => Promise<boolean> | boolean;
  onTagPress?: (tag: string) => void;
  children?: React.ReactNode;
}

function PostCard({
  post,
  groups,
  forum,
  authorName,
  syncLive,
  expanded,
  onToggleReplies,
  onAuthorPress,
  searchQuery,
  postExtras: postExtrasProp,
  onVotePoll,
  onTagPress,
  children,
}: PostCardProps) {
  const [pickerOpen, setPickerOpen] = useState(false);
  const [optionsOpen, setOptionsOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [shareComment, setShareComment] = useState('');
  const [reportOpen, setReportOpen] = useState(false);
  const [safetyConfirm, setSafetyConfirm] = useState<SafetyKind | null>(null);
  const safety = useCommunitySafety();
  const [feedback, setFeedback] = useState('');
  const [copyLink, setCopyLink] = useState('');
  const [editOpen, setEditOpen] = useState(false);
  const [editTitle, setEditTitle] = useState('');
  const [editBody, setEditBody] = useState('');
  const [editError, setEditError] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState(false);
  const draftStore = useDraftStore();
  const postEdit = draftStore.edits[post.id];
  const displayPost = applyPostEdit(post, draftStore.edits);
  // Own-post controls only for posts that are really mine: a post in
  // the local store with mine === false is someone else's. Editing is
  // device-local (no edits table yet), so synced posts are not offered
  // an edit that other learners would never see.
  const ownPost = forum.isUserPost(post.id) && post.mine !== false;
  const canEdit = ownPost && !post.remote;

  const myReaction = forum.myReactionFor(post.id);
  const reactions = forum.reactionTotalFor(post);
  const replies = forum.replyCountFor(post);
  const sharesByMe = forum.shareCountFor(post.id);
  const extras = postExtrasProp ?? forum.extrasFor(post.id);
  const authorKey = postAuthorKey(post);
  const followable = isFollowableAuthor(post);
  const following = forum.isFollowingAuthor(authorKey);
  const saved = forum.isSaved(post.id);
  const groupTag = post.tags.find((t) => t.startsWith('specialty:'));
  const topicTags = visibleTags(post.tags).filter((t) => !t.startsWith('specialty:'));
  // v97: type from local extras first, then the type: tag other
  // clients receive pre-migration. Poll state: real server rows when
  // fetchPoll succeeds, otherwise this device's extras, labelled.
  const postType = derivePostType(post, extras?.postType);
  const postTypeMeta = POST_TYPE_META[postType];
  const localPollOptions =
    postType === 'poll' && Array.isArray(extras?.pollOptions) ? extras.pollOptions : undefined;
  const [remotePoll, setRemotePoll] = useState<RemotePoll | null>(null);
  const [pollError, setPollError] = useState('');
  const [pollVoting, setPollVoting] = useState(false);
  const isRemotePoll = postType === 'poll' && isRemoteId(post.id);

  useEffect(() => {
    if (!isRemotePoll) return;
    let cancelled = false;
    void fetchPoll(post.id).then((result) => {
      if (cancelled) return;
      if (result.ok && result.data.options.length > 0) {
        setRemotePoll(result.data);
        setPollError('');
      } else if (!result.ok) {
        // Honest small note; local options (if any) still render below.
        setPollError('نتائج الاستطلاع المشتركة غير متاحة بعد على الخادم.');
      }
    });
    return () => {
      cancelled = true;
    };
  }, [isRemotePoll, post.id]);

  const handleVotePoll = async (optionIndexOrId: number | string) => {
    if (pollVoting) return;
    setPollVoting(true);
    try {
      const vote = onVotePoll ?? forum.voteOnPoll;
      const recorded = await vote(post.id, optionIndexOrId);
      if (typeof optionIndexOrId === 'string') {
        if (recorded) {
          // Re-read real server counts after voting — never guess them.
          const refreshed = await fetchPoll(post.id);
          if (refreshed.ok && refreshed.data.options.length > 0) {
            setRemotePoll(refreshed.data);
            setPollError('');
          }
        } else {
          setPollError('لم يُسجَّل تصويتك على الخادم — حاول مرة أخرى.');
        }
      }
    } finally {
      setPollVoting(false);
    }
  };

  const handleCopy = async () => {
    const result = await copyPostLink(post.id, post.title);
    setCopyLink(result.link);
    setFeedback(
      result.ok
        ? result.method === 'clipboard'
          ? 'Link copied.'
          : 'Share sheet opened with the post link.'
        : result.message,
    );
  };

  const handleShare = () => {
    const shared = forum.sharePost(post, authorName, shareComment);
    setShareComment('');
    setShareOpen(false);
    setFeedback(
      shared
        ? syncLive
          ? 'Shared to the forum. The share record syncs when the shares table is switched on.'
          : 'Shared to the forum on this device. It syncs once the community backend is on.'
        : 'Could not share this post.',
    );
  };

  // Blocked/muted authors leave every feed that renders PostCard
  // (Forum + Community). Undo lives in Forum > Safety & guidelines.
  if (safetyKindFor(safety.state, authorKey)) return null;

  const handleReport = (reason: ReportReason) => {
    forum.reportPost(post.id, reason);
    setReportOpen(false);
  };

  return (
    <Card style={styles.card}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.authorRow}
          onPress={() => authorKey && onAuthorPress?.(authorKey)}
          disabled={!authorKey || !onAuthorPress}
          accessibilityRole="button"
          accessibilityLabel={`View ${post.author} profile`}
        >
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {post.author
                .split(' ')
                .map((w) => w[0])
                .join('')
                .slice(0, 2)
                .toUpperCase()}
            </Text>
          </View>
          <View style={styles.meta}>
            <Text style={styles.author}>{post.author}</Text>
            <Text style={styles.role}>
              {post.role} · {post.timeAgo}
              {groupTag ? ` · ${tagLabel(groupTag, groups)}` : ''}
            </Text>
          </View>
        </TouchableOpacity>
        {followable && authorKey ? (
          <TouchableOpacity
            style={following ? styles.followingButton : styles.followButton}
            onPress={() => forum.toggleFollowAuthor(authorKey, post.author)}
            accessibilityRole="button"
            accessibilityState={{ selected: following }}
            accessibilityLabel={following ? `Unfollow ${post.author}` : `Follow ${post.author}`}
          >
            <Text style={following ? styles.followingText : styles.followText}>
              {following ? 'تتابعه ✓' : '+ متابعة'}
            </Text>
          </TouchableOpacity>
        ) : null}
        <TouchableOpacity
          style={styles.headerIcon}
          onPress={() => setOptionsOpen(!optionsOpen)}
          accessibilityRole="button"
          accessibilityState={{ expanded: optionsOpen }}
          accessibilityLabel="خيارات المنشور"
        >
          <Ionicons name="ellipsis-horizontal" size={24} color={COLORS.muted} />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.headerIcon}
          onPress={() => forum.hidePost(post.id)}
          accessibilityRole="button"
          accessibilityLabel="إخفاء المنشور"
        >
          <Ionicons name="close" size={24} color={COLORS.muted} />
        </TouchableOpacity>
      </View>
      {extras?.sharedFromTitle ? (
        <View style={styles.sharedBanner}>
          <Text style={styles.sharedBannerText}>
            ↪ مشاركةd from {extras.sharedFromAuthor ?? 'a member'}: “{extras.sharedFromTitle}”
          </Text>
        </View>
      ) : null}

      {postType !== 'discussion' ? (
        <View style={styles.typeBadge} accessibilityLabel={`نوع المنشور: ${postTypeMeta.labelAr}`}>
          <Ionicons name={postTypeMeta.icon as never} size={16} color={COLORS.cyan} />
          <Text style={styles.typeBadgeText}>{postTypeMeta.labelAr}</Text>
          <Text style={styles.typeBadgeTextEn}>{postTypeMeta.labelEn}</Text>
        </View>
      ) : null}

      <Text style={styles.title}>
        {splitHighlight(displayPost.title, searchQuery ?? '').map((segment, i) => (
          <Text key={i} style={segment.highlighted ? styles.highlight : undefined}>
            {segment.text}
          </Text>
        ))}
      </Text>
      <Text style={styles.body}>
        {splitHighlight(displayPost.body, searchQuery ?? '').map((segment, i) => (
          <Text key={i} style={segment.highlighted ? styles.highlight : undefined}>
            {segment.text}
          </Text>
        ))}
      </Text>
      {postEdit ? (
        <Text style={styles.editedNote}>
          Edited on this device · {postEdit.editedAtISO.slice(0, 10)} — edits are not synced yet.
          {'\n'}
          <Text style={styles.editedNoteAr}>
            تم التعديل على هذا الجهاز — التعديلات لا تُزامن بعد.
          </Text>
        </Text>
      ) : null}
      {post.bodyAr ? <Text style={styles.bodyAr}>{post.bodyAr}</Text> : null}

      {/* Render-time re-validation: extras can arrive from storage/sync,
          not only from the composer that validated them. */}
      {extras?.imageUri && validateImageUri(extras.imageUri).ok ? (
        <View>
          <Image
            source={{ uri: extras.imageUri }}
            style={styles.image}
            resizeMode="cover"
            accessibilityRole="image"
            accessibilityLabel={extras.imageAlt ?? post.title}
          />
        </View>
      ) : null}

      {extras?.feeling ? <Text style={styles.body}>يشعر بـ {extras.feeling}</Text> : null}
      {extras?.videoUri && Platform.OS === 'web' ? (
        React.createElement('video', {
          src: extras.videoUri,
          controls: true,
          style: { width: '100%', maxHeight: 420, borderRadius: 14, marginVertical: 8 },
        })
      ) : extras?.videoUri ? (
        <Text style={styles.body}>فيديو مرفق: {extras.videoUri}</Text>
      ) : null}
      {topicTags.length > 0 ? (
        <View style={styles.chips}>
          {topicTags.map((tag) => (
            <Chip
              key={tag}
              label={`#${tag}`}
              onPress={onTagPress ? () => onTagPress(tag) : undefined}
            />
          ))}
        </View>
      ) : null}

      {postType === 'poll' ? (
        <View style={styles.pollPanel}>
          {remotePoll ? (
            (() => {
              const results = pollResults(
                remotePoll.options,
                remotePoll.options.map((o) => o.votes),
              );
              const voted = remotePoll.myVoteIndex !== null;
              return (
                <>
                  {remotePoll.options.map((option, index) => (
                    <TouchableOpacity
                      key={option.id}
                      style={[
                        styles.pollOption,
                        remotePoll.myVoteIndex === index && styles.pollOptionMine,
                      ]}
                      onPress={() => void handleVotePoll(option.id)}
                      disabled={pollVoting}
                      accessibilityRole="button"
                      accessibilityState={{
                        selected: remotePoll.myVoteIndex === index,
                        disabled: pollVoting,
                      }}
                      accessibilityLabel={`التصويت لـ ${option.label}`}
                    >
                      {voted ? (
                        <View style={[styles.pollBar, { width: `${results[index].percent}%` }]} />
                      ) : null}
                      <Text style={styles.pollOptionLabel}>
                        {option.label}
                        {remotePoll.myVoteIndex === index ? ' ✓' : ''}
                      </Text>
                      {voted ? (
                        <Text style={styles.pollPercent}>{results[index].percent}%</Text>
                      ) : null}
                    </TouchableOpacity>
                  ))}
                  {voted ? (
                    <Text style={styles.pollNote}>إجمالي الأصوات: {pollTotalVotes(results)}</Text>
                  ) : (
                    <Text style={styles.pollNote}>صوّت لترى النتائج الحقيقية.</Text>
                  )}
                </>
              );
            })()
          ) : localPollOptions && localPollOptions.length >= 2 ? (
            (() => {
              const results = pollResults(localPollOptions, extras?.pollVotes);
              const voted = extras?.myPollVote !== undefined;
              return (
                <>
                  {localPollOptions.map((label, index) => (
                    <TouchableOpacity
                      key={`${index}-${label}`}
                      style={[
                        styles.pollOption,
                        extras?.myPollVote === index && styles.pollOptionMine,
                      ]}
                      onPress={() => void handleVotePoll(index)}
                      disabled={pollVoting}
                      accessibilityRole="button"
                      accessibilityState={{
                        selected: extras?.myPollVote === index,
                        disabled: pollVoting,
                      }}
                      accessibilityLabel={`التصويت لـ ${label}`}
                    >
                      {voted ? (
                        <View style={[styles.pollBar, { width: `${results[index].percent}%` }]} />
                      ) : null}
                      <Text style={styles.pollOptionLabel}>
                        {label}
                        {extras?.myPollVote === index ? ' ✓' : ''}
                      </Text>
                      {voted ? (
                        <Text style={styles.pollPercent}>{results[index].percent}%</Text>
                      ) : null}
                    </TouchableOpacity>
                  ))}
                  <Text style={styles.pollNote}>
                    استطلاع على هذا الجهاز فقط — النتائج لا تُشارك بعد
                    {voted
                      ? ` · إجمالي الأصوات على هذا الجهاز: ${pollTotalVotes(results)}`
                      : ' · صوّت لترى نتيجتك'}
                  </Text>
                </>
              );
            })()
          ) : (
            <Text style={styles.pollNote}>
              اختيارات هذا الاستطلاع غير متاحة على هذا الجهاز بعد — تُزامن عندما يُفعَّل خادم
              الاستطلاعات.
            </Text>
          )}
          {pollError ? <Text style={styles.pollError}>{pollError}</Text> : null}
        </View>
      ) : null}

      <Text style={styles.counts} accessibilityLiveRegion="polite">
        {reactions} تفاعل{myReaction ? ` · أنت: ${reactionMeta(myReaction).labelAr}` : ''} ·{' '}
        {replies} تعليق{sharesByMe > 0 ? ` · شاركته ${sharesByMe}×` : ''}
      </Text>

      <View style={styles.actions}>
        <TouchableOpacity
          style={[styles.action, myReaction ? styles.actionActive : null]}
          onPress={() => forum.toggleReaction(post.id, myReaction ?? 'like')}
          onLongPress={() => setPickerOpen(!pickerOpen)}
          accessibilityRole="button"
          accessibilityState={{ selected: Boolean(myReaction) }}
          accessibilityLabel={
            myReaction
              ? `Remove your ${reactionMeta(myReaction).label} reaction from ${post.title}`
              : `Like ${post.title}. Long press for more reactions.`
          }
        >
          <Text style={[styles.actionText, myReaction ? styles.actionTextActive : null]}>
            {myReaction ? reactionMeta(myReaction).labelAr : 'أعجبني'}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.action}
          onPress={() => setPickerOpen(!pickerOpen)}
          accessibilityRole="button"
          accessibilityState={{ expanded: pickerOpen }}
          accessibilityLabel={`Choose a reaction for ${post.title}`}
        >
          <Ionicons name="heart-outline" size={20} color={COLORS.muted} />
          <Text style={styles.actionText}>تفاعل</Text>
        </TouchableOpacity>
        {onToggleReplies ? (
          <TouchableOpacity
            style={styles.action}
            onPress={() => onToggleReplies(post.id)}
            accessibilityRole="button"
            accessibilityState={{ expanded: Boolean(expanded) }}
            accessibilityLabel={`${replies} comments on ${post.title}`}
          >
            <Ionicons name="chatbubble-outline" size={20} color={COLORS.muted} />
            <Text style={styles.actionText}>تعليق</Text>
          </TouchableOpacity>
        ) : null}
        <TouchableOpacity
          style={styles.action}
          onPress={() => setShareOpen(!shareOpen)}
          accessibilityRole="button"
          accessibilityState={{ expanded: shareOpen }}
          accessibilityLabel={`Share ${post.title}`}
        >
          <Ionicons name="share-outline" size={20} color={COLORS.muted} />
          <Text style={styles.actionText}>مشاركة</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.action, saved ? styles.actionActive : null]}
          onPress={() => forum.toggleSavePost(post.id)}
          accessibilityRole="button"
          accessibilityState={{ selected: saved }}
          accessibilityLabel={saved ? `Remove ${post.title} from saved` : `Save ${post.title}`}
        >
          <Text style={[styles.actionText, saved ? styles.actionTextActive : null]}>
            {saved ? 'محفوظ' : 'حفظ'}
          </Text>
        </TouchableOpacity>
      </View>

      {pickerOpen ? (
        <View style={styles.picker} accessibilityLabel="Reaction choices">
          {REACTIONS.map((reaction) => (
            <TouchableOpacity
              key={reaction.kind}
              style={[
                styles.reactionChoice,
                myReaction === reaction.kind ? styles.actionActive : null,
              ]}
              onPress={() => {
                forum.toggleReaction(post.id, reaction.kind);
                setPickerOpen(false);
              }}
              accessibilityRole="button"
              accessibilityState={{ selected: myReaction === reaction.kind }}
              accessibilityLabel={`React with ${reaction.label}`}
            >
              <Text style={styles.reactionGlyph}>{reaction.glyph}</Text>
              <Text style={styles.reactionLabel}>{reaction.label}</Text>
              <Text style={styles.reactionLabelAr}>{reaction.labelAr}</Text>
            </TouchableOpacity>
          ))}
          <Text style={styles.pickerNote}>
            كل التفاعلات تُزامن مع خادم المجتمع عند تسجيل الدخول.
          </Text>
        </View>
      ) : null}

      {shareOpen ? (
        <View style={styles.panel}>
          <Text style={styles.panelTitle}>Share this post</Text>
          <Text style={styles.panelNote}>
            Repost it to the forum feed with your comment, or copy its link.
          </Text>
          <Text style={styles.panelNoteAr}>أعد نشره في المنتدى مع تعليقك، أو انسخ رابطه.</Text>
          <TextInput
            style={styles.shareInput}
            value={shareComment}
            onChangeText={setShareComment}
            placeholder="Say something about this (optional)..."
            placeholderTextColor={COLORS.mutedDark}
            maxLength={2000}
            multiline
            accessibilityLabel="Share comment"
          />
          <View style={styles.panelActions}>
            <TouchableOpacity
              style={styles.primaryAction}
              onPress={handleShare}
              accessibilityRole="button"
              accessibilityLabel="Share now"
            >
              <Text style={styles.primaryActionText}>Share now</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.action}
              onPress={handleCopy}
              accessibilityRole="button"
              accessibilityLabel="Copy link"
            >
              <Text style={styles.actionText}>Copy link</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.action}
              onPress={() => setShareOpen(false)}
              accessibilityRole="button"
            >
              <Text style={styles.actionText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : null}

      {optionsOpen ? (
        <View style={styles.secondaryActions}>
          <TouchableOpacity
            style={styles.secondary}
            onPress={() => forum.hidePost(post.id)}
            accessibilityRole="button"
            accessibilityLabel={`Hide ${post.title}`}
          >
            <Text style={styles.secondaryText}>Hide</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.secondary}
            onPress={() => setReportOpen(!reportOpen)}
            accessibilityRole="button"
            accessibilityState={{ expanded: reportOpen }}
            accessibilityLabel={`Report ${post.title}`}
          >
            <Text style={styles.reportText}>Report</Text>
          </TouchableOpacity>
          {canBlockOrMuteAuthor(post) && authorKey ? (
            <>
              <TouchableOpacity
                style={styles.secondary}
                onPress={() => setSafetyConfirm('muted')}
                accessibilityRole="button"
                accessibilityState={{ expanded: safetyConfirm === 'muted' }}
                accessibilityLabel={`Mute ${post.author}`}
              >
                <Text style={styles.secondaryText}>Mute</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.secondary}
                onPress={() => setSafetyConfirm('blocked')}
                accessibilityRole="button"
                accessibilityState={{ expanded: safetyConfirm === 'blocked' }}
                accessibilityLabel={`Block ${post.author}`}
              >
                <Text style={styles.reportText}>Block</Text>
              </TouchableOpacity>
            </>
          ) : null}
          {canEdit ? (
            <TouchableOpacity
              style={styles.secondary}
              onPress={() => {
                setEditTitle(displayPost.title);
                setEditBody(displayPost.body);
                setEditError('');
                setEditOpen(!editOpen);
              }}
              accessibilityRole="button"
              accessibilityState={{ expanded: editOpen }}
              accessibilityLabel={`Edit ${post.title}`}
            >
              <Text style={styles.editText}>Edit</Text>
            </TouchableOpacity>
          ) : null}
          {ownPost ? (
            <TouchableOpacity
              style={[styles.secondary, styles.deleteSlot]}
              onPress={() => setDeleteConfirm(!deleteConfirm)}
              accessibilityRole="button"
              accessibilityState={{ expanded: deleteConfirm }}
              accessibilityLabel={`Delete ${post.title}`}
            >
              <Text style={styles.deleteText}>Delete</Text>
            </TouchableOpacity>
          ) : null}
        </View>
      ) : null}

      {editOpen && canEdit ? (
        <View style={styles.panel}>
          <Text style={styles.panelTitle}>Edit your post</Text>
          <Text style={styles.panelNote}>
            Saved on this device only — post edits are not synced yet, so other learners still see
            the original if this post was shared.
          </Text>
          <Text style={styles.panelNoteAr}>
            يُحفظ التعديل على هذا الجهاز فقط — تعديلات المنشورات لا تُزامن بعد.
          </Text>
          <TextInput
            style={styles.shareInput}
            value={editTitle}
            onChangeText={setEditTitle}
            placeholder="Post title"
            placeholderTextColor={COLORS.mutedDark}
            maxLength={POST_TITLE_MAX}
            accessibilityLabel="Edit post title"
          />
          <Text style={styles.charCount}>
            {editTitle.length}/{POST_TITLE_MAX}
          </Text>
          <TextInput
            style={[styles.shareInput, styles.editBodyInput]}
            value={editBody}
            onChangeText={setEditBody}
            placeholder="Post body"
            placeholderTextColor={COLORS.mutedDark}
            maxLength={POST_BODY_MAX}
            multiline
            accessibilityLabel="Edit post body"
          />
          <Text style={styles.charCount}>
            {editBody.length}/{POST_BODY_MAX}
          </Text>
          {editError ? (
            <Text style={styles.editError} accessibilityLiveRegion="assertive">
              {editError}
            </Text>
          ) : null}
          <View style={styles.panelActions}>
            <TouchableOpacity
              style={styles.primaryAction}
              onPress={async () => {
                const validation = validatePost(editTitle, editBody);
                if (!validation.ok) {
                  setEditError(validation.errors.join(' '));
                  return;
                }
                const saved = await updateDraftStore((store) =>
                  setPostEdit(store, post.id, editTitle, editBody),
                );
                setEditOpen(false);
                setFeedback(
                  saved
                    ? 'Post edited on this device.'
                    : 'Post edited for this session, but it could not be saved on this device.',
                );
              }}
              accessibilityRole="button"
              accessibilityLabel="Save post edit"
            >
              <Text style={styles.primaryActionText}>Save edit</Text>
            </TouchableOpacity>
            {postEdit ? (
              <TouchableOpacity
                style={styles.action}
                onPress={async () => {
                  await updateDraftStore((store) => removePostEdit(store, post.id));
                  setEditOpen(false);
                  setFeedback('Edit removed — the original post text is back.');
                }}
                accessibilityRole="button"
                accessibilityLabel="Undo post edit"
              >
                <Text style={styles.actionText}>Undo edit</Text>
              </TouchableOpacity>
            ) : null}
            <TouchableOpacity
              style={styles.action}
              onPress={() => setEditOpen(false)}
              accessibilityRole="button"
              accessibilityLabel="Cancel editing"
            >
              <Text style={styles.actionText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : null}

      {deleteConfirm && ownPost ? (
        <View style={styles.panel}>
          <Text style={styles.panelTitle}>Delete your post?</Text>
          <Text style={styles.panelNote}>
            “{displayPost.title}” and its comments on this device will be removed
            {post.remote ? ', and the synced post will be deleted from your account' : ''}. This
            cannot be undone.
          </Text>
          <Text style={styles.panelNoteAr}>
            سيُحذف منشورك وتعليقاته على هذا الجهاز، ولا يمكن التراجع عن ذلك.
          </Text>
          <View style={styles.panelActions}>
            <TouchableOpacity
              style={styles.dangerAction}
              onPress={async () => {
                await updateDraftStore((store) => removePostEdit(store, post.id));
                setDeleteConfirm(false);
                forum.deleteUserPost(post.id);
              }}
              accessibilityRole="button"
              accessibilityLabel={`Confirm delete ${post.title}`}
            >
              <Text style={styles.dangerActionText}>Delete post</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.action}
              onPress={() => setDeleteConfirm(false)}
              accessibilityRole="button"
              accessibilityLabel="Keep post"
            >
              <Text style={styles.actionText}>Keep post</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : null}

      {safetyConfirm && authorKey ? (
        <View style={styles.panel}>
          <Text style={styles.panelTitle}>
            {safetyConfirm === 'blocked' ? `Block ${post.author}?` : `Mute ${post.author}?`}
          </Text>
          <Text style={styles.panelNote}>
            {safetyConfirm === 'blocked'
              ? 'Their posts and replies will be hidden on this device only. They are not notified, and this does not stop them posting or sync to your other devices. Undo anytime in Forum \u203a Safety & guidelines.'
              : 'Their posts will be hidden from your feed on this device only; their replies in threads you open still show. They are not notified. Undo anytime in Forum \u203a Safety & guidelines.'}
          </Text>
          <Text style={styles.panelNoteAr}>
            {safetyConfirm === 'blocked'
              ? 'ستُخفى منشوراتهم وردودهم على هذا الجهاز فقط، دون إعلامهم. يمكنك التراجع من المنتدى \u203a السلامة والإرشادات.'
              : 'ستُخفى منشوراتهم من خلاصتك على هذا الجهاز فقط، دون إعلامهم. يمكنك التراجع من المنتدى \u203a السلامة والإرشادات.'}
          </Text>
          <View style={styles.panelActions}>
            <TouchableOpacity
              style={styles.primaryAction}
              onPress={() => {
                if (safetyConfirm === 'blocked') safety.block(authorKey, post.author);
                else safety.mute(authorKey, post.author);
                setSafetyConfirm(null);
              }}
              accessibilityRole="button"
              accessibilityLabel={
                safetyConfirm === 'blocked'
                  ? `Confirm block ${post.author}`
                  : `Confirm mute ${post.author}`
              }
            >
              <Text style={styles.primaryActionText}>
                {safetyConfirm === 'blocked' ? 'Block on this device' : 'Mute on this device'}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.action}
              onPress={() => setSafetyConfirm(null)}
              accessibilityRole="button"
              accessibilityLabel="Cancel"
            >
              <Text style={styles.actionText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : null}

      {reportOpen ? (
        <View style={styles.panel}>
          <Text style={styles.panelTitle}>Report this post</Text>
          <Text style={styles.panelNote}>
            {syncLive
              ? 'The report is recorded on this device, sent to moderators, and the post is hidden from your feed.'
              : 'The report is recorded on this device, listed in the moderation queue, and the post is hidden from your feed. It is sent to moderators once you are signed in and the community backend is switched on.'}
          </Text>
          <Text style={styles.panelNoteAr}>
            يُحفظ البلاغ على هذا الجهاز ويُخفى المنشور من خلاصتك.
          </Text>
          <View style={styles.chips}>
            {REPORT_REASONS.map((reason) => (
              <Chip key={reason} label={reason} onPress={() => handleReport(reason)} />
            ))}
          </View>
          <TouchableOpacity onPress={() => setReportOpen(false)} accessibilityRole="button">
            <Text style={styles.actionText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      ) : null}

      {feedback ? (
        <Text style={styles.feedback} accessibilityLiveRegion="polite">
          {feedback}
        </Text>
      ) : null}
      {copyLink ? (
        <Text style={styles.copyLink} selectable>
          {copyLink}
        </Text>
      ) : null}

      {children}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 8,
    marginHorizontal: 0,
    borderRadius: 0,
    backgroundColor: COLORS.surface,
    borderColor: COLORS.borderSoft,
  },
  header: { flexDirection: 'row-reverse', alignItems: 'center', marginBottom: SPACING.sm, gap: 4 },
  authorRow: {
    flex: 1,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    minHeight: 44,
    minWidth: 0,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.background,
    borderWidth: 2,
    borderColor: COLORS.cyan,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: SPACING.sm,
  },
  avatarText: { color: COLORS.text, fontSize: FONT_SIZE.md, fontWeight: '800' },
  meta: { flex: 1, minWidth: 0, alignItems: 'flex-end' },
  author: { color: COLORS.text, fontSize: FONT_SIZE.md, fontWeight: '700' },
  role: { color: COLORS.muted, fontSize: FONT_SIZE.xs, marginTop: 2 },
  headerIcon: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  headerIconText: { color: COLORS.muted, fontSize: 20, fontWeight: '800' },
  followButton: {
    minHeight: 44,
    justifyContent: 'center',
    backgroundColor: COLORS.cyan,
    borderRadius: RADIUS.pill,
    paddingHorizontal: SPACING.md,
  },
  followText: { color: COLORS.background, fontSize: FONT_SIZE.sm, fontWeight: '800' },
  followingButton: {
    minHeight: 44,
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.cyan,
    borderRadius: RADIUS.pill,
    paddingHorizontal: SPACING.md,
    backgroundColor: COLORS.cyanDim,
  },
  followingText: { color: COLORS.cyan, fontSize: FONT_SIZE.sm, fontWeight: '800' },
  sharedBanner: {
    borderWidth: 1,
    borderColor: COLORS.borderSoft,
    borderRadius: RADIUS.md,
    padding: SPACING.sm,
    marginBottom: SPACING.sm,
    backgroundColor: COLORS.surface2,
  },
  sharedBannerText: { color: COLORS.muted, fontSize: FONT_SIZE.sm, lineHeight: 19 },
  title: {
    color: COLORS.text,
    fontSize: FONT_SIZE.lg,
    fontWeight: '800',
    lineHeight: 24,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  body: {
    color: COLORS.textSoft,
    fontSize: FONT_SIZE.md,
    lineHeight: 22,
    marginTop: 4,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  bodyAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: 4,
  },
  image: {
    width: '100%',
    height: 340,
    borderRadius: 0,
    marginTop: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.borderSoft,
    backgroundColor: COLORS.surface2,
  },
  imageNote: { color: COLORS.muted, fontSize: FONT_SIZE.xs, lineHeight: 16, marginTop: 4 },
  imageNoteAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.xs,
    lineHeight: 16,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm, marginTop: SPACING.sm },
  typeBadge: {
    flexDirection: 'row-reverse',
    alignSelf: 'flex-end',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: COLORS.cyan,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.cyanDim,
    paddingHorizontal: SPACING.md,
    paddingVertical: 4,
    marginBottom: SPACING.sm,
  },
  typeBadgeText: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '800',
    writingDirection: 'rtl',
  },
  typeBadgeTextEn: { color: COLORS.muted, fontSize: FONT_SIZE.xs, fontWeight: '700' },
  pollPanel: { marginTop: SPACING.md, gap: SPACING.sm },
  pollOption: {
    position: 'relative',
    overflow: 'hidden',
    minHeight: 48,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: COLORS.borderInteractive,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surface2,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  pollOptionMine: { borderColor: COLORS.cyan, borderWidth: 2 },
  pollBar: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    right: 0,
    backgroundColor: COLORS.cyanDim,
  },
  pollOptionLabel: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
    textAlign: 'right',
    writingDirection: 'rtl',
    flexShrink: 1,
  },
  pollPercent: { color: COLORS.cyan, fontSize: FONT_SIZE.md, fontWeight: '800' },
  pollNote: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  pollError: {
    color: COLORS.warning,
    fontSize: FONT_SIZE.xs,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  counts: {
    color: COLORS.muted,
    textAlign: 'right',
    writingDirection: 'rtl',
    fontSize: FONT_SIZE.sm,
    marginTop: SPACING.md,
  },
  actions: {
    flexDirection: 'row-reverse',
    flexWrap: 'wrap',
    gap: SPACING.xs,
    marginTop: SPACING.sm,
    paddingTop: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderSoft,
  },
  action: {
    flexDirection: 'row-reverse',
    gap: 5,
    minHeight: 44,
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.pill,
    paddingHorizontal: SPACING.md,
    backgroundColor: COLORS.surface,
  },
  actionActive: { backgroundColor: COLORS.cyanDim, borderColor: COLORS.cyan },
  actionText: { color: COLORS.textSoft, fontSize: FONT_SIZE.sm, fontWeight: '700' },
  actionTextActive: { color: COLORS.cyan },
  picker: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginTop: SPACING.sm,
    padding: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.borderSoft,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surface2,
  },
  reactionChoice: {
    minWidth: 64,
    minHeight: 56,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 6,
    backgroundColor: COLORS.surface,
  },
  reactionGlyph: { color: COLORS.cyan, fontSize: FONT_SIZE.lg, fontWeight: '800' },
  reactionLabel: { color: COLORS.text, fontSize: FONT_SIZE.xs, fontWeight: '700', marginTop: 2 },
  reactionLabelAr: { color: COLORS.muted, fontSize: FONT_SIZE.xs },
  pickerNote: { color: COLORS.muted, fontSize: FONT_SIZE.xs, lineHeight: 16, width: '100%' },
  panel: {
    marginTop: SPACING.md,
    paddingTop: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderSoft,
  },
  panelTitle: { color: COLORS.text, fontSize: FONT_SIZE.md, fontWeight: '800' },
  panelNote: { color: COLORS.muted, fontSize: FONT_SIZE.sm, lineHeight: 20, marginTop: 4 },
  panelNoteAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: 2,
  },
  shareInput: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    color: COLORS.text,
    backgroundColor: COLORS.surface,
    padding: SPACING.md,
    marginTop: SPACING.sm,
    minHeight: 64,
    textAlignVertical: 'top',
    fontSize: FONT_SIZE.md,
  },
  panelActions: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm, marginTop: SPACING.sm },
  primaryAction: {
    minHeight: 44,
    justifyContent: 'center',
    backgroundColor: COLORS.cyan,
    borderRadius: RADIUS.pill,
    paddingHorizontal: SPACING.lg,
  },
  primaryActionText: { color: COLORS.background, fontSize: FONT_SIZE.sm, fontWeight: '800' },
  secondaryActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.xs,
    marginTop: SPACING.xs,
  },
  secondary: { minHeight: 44, justifyContent: 'center', paddingHorizontal: SPACING.sm },
  secondaryText: { color: COLORS.muted, fontSize: FONT_SIZE.sm, fontWeight: '700' },
  reportText: { color: COLORS.warning, fontSize: FONT_SIZE.sm, fontWeight: '700' },
  deleteSlot: { marginLeft: 'auto' },
  deleteText: { color: COLORS.dangerText, fontSize: FONT_SIZE.sm, fontWeight: '700' },
  highlight: { color: COLORS.background, backgroundColor: COLORS.cyan, fontWeight: '800' },
  editedNote: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.xs,
    lineHeight: 16,
    marginTop: SPACING.xs,
  },
  editedNoteAr: { color: COLORS.muted, fontSize: FONT_SIZE.xs, writingDirection: 'rtl' },
  editText: { color: COLORS.cyan, fontSize: FONT_SIZE.sm, fontWeight: '700' },
  editBodyInput: { minHeight: 96 },
  charCount: { color: COLORS.mutedDark, fontSize: FONT_SIZE.xs, textAlign: 'right', marginTop: 2 },
  editError: { color: COLORS.dangerText, fontSize: FONT_SIZE.sm, marginTop: SPACING.sm },
  dangerAction: {
    minHeight: 44,
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.dangerText,
    borderRadius: RADIUS.pill,
    paddingHorizontal: SPACING.lg,
    backgroundColor: COLORS.surface,
  },
  dangerActionText: { color: COLORS.dangerText, fontSize: FONT_SIZE.sm, fontWeight: '800' },
  feedback: { color: COLORS.cyan, fontSize: FONT_SIZE.sm, lineHeight: 19, marginTop: SPACING.sm },
  copyLink: { color: COLORS.muted, fontSize: FONT_SIZE.xs, marginTop: 2 },
});

// Phase 14 performance: post cards render in long feeds.
export default React.memo(PostCard);
