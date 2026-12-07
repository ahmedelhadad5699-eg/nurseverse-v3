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

import React, { useState } from 'react';
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import type { ForumPost } from '../data/types';
import { COLORS, FONT_SIZE, RADIUS, SPACING } from '../theme';
import type { ForumContextValue } from '../state/ForumContext';
import Card from '../components/Card';
import Chip from '../components/Chip';
import { tagLabel, type SpecialtyGroup } from './groups';
import { REPORT_REASONS, type ReportReason } from './moderation';
import { copyPostLink } from './shareLink';
import {
  REACTIONS,
  isFollowableAuthor,
  postAuthorKey,
  reactionMeta,
} from './social';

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
  children,
}: PostCardProps) {
  const [pickerOpen, setPickerOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [shareComment, setShareComment] = useState('');
  const [reportOpen, setReportOpen] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [copyLink, setCopyLink] = useState('');

  const myReaction = forum.myReactionFor(post.id);
  const reactions = forum.reactionTotalFor(post);
  const replies = forum.replyCountFor(post);
  const sharesByMe = forum.shareCountFor(post.id);
  const extras = forum.extrasFor(post.id);
  const authorKey = postAuthorKey(post);
  const followable = isFollowableAuthor(post);
  const following = forum.isFollowingAuthor(authorKey);
  const saved = forum.isSaved(post.id);
  const groupTag = post.tags.find((t) => t.startsWith('specialty:'));
  const topicTags = post.tags.filter((t) => !t.startsWith('specialty:'));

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
              {post.author.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase()}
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
              {following ? 'Following ✓' : '+ Follow'}
            </Text>
          </TouchableOpacity>
        ) : null}
      </View>

      {extras?.sharedFromTitle ? (
        <View style={styles.sharedBanner}>
          <Text style={styles.sharedBannerText}>
            ↪ Shared from {extras.sharedFromAuthor ?? 'a member'}: “{extras.sharedFromTitle}”
          </Text>
        </View>
      ) : null}

      <Text style={styles.title}>{post.title}</Text>
      <Text style={styles.body}>{post.body}</Text>
      {post.bodyAr ? <Text style={styles.bodyAr}>{post.bodyAr}</Text> : null}

      {extras?.imageUri ? (
        <View>
          <Image
            source={{ uri: extras.imageUri }}
            style={styles.image}
            resizeMode="cover"
            accessibilityRole="image"
            accessibilityLabel={extras.imageAlt ?? post.title}
          />
          <Text style={styles.imageNote}>
            Image saved on this device — image sync needs a storage bucket that is not switched
            on yet.
          </Text>
          <Text style={styles.imageNoteAr}>
            الصورة محفوظة على هذا الجهاز — مزامنة الصور تحتاج مساحة تخزين لم تُفعّل بعد.
          </Text>
        </View>
      ) : null}

      {topicTags.length > 0 ? (
        <View style={styles.chips}>
          {topicTags.map((tag) => (
            <Chip key={tag} label={`#${tag}`} />
          ))}
        </View>
      ) : null}

      <Text style={styles.counts} accessibilityLiveRegion="polite">
        {reactions} reaction{reactions === 1 ? '' : 's'}
        {myReaction ? ` · you: ${reactionMeta(myReaction).label}` : ''} · {replies} comment
        {replies === 1 ? '' : 's'}
        {sharesByMe > 0 ? ` · shared by you ${sharesByMe}×` : ''}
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
            {myReaction
              ? `${reactionMeta(myReaction).glyph} ${reactionMeta(myReaction).label}`
              : '♡ Like'}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.action}
          onPress={() => setPickerOpen(!pickerOpen)}
          accessibilityRole="button"
          accessibilityState={{ expanded: pickerOpen }}
          accessibilityLabel={`Choose a reaction for ${post.title}`}
        >
          <Text style={styles.actionText}>React ▾</Text>
        </TouchableOpacity>
        {onToggleReplies ? (
          <TouchableOpacity
            style={styles.action}
            onPress={() => onToggleReplies(post.id)}
            accessibilityRole="button"
            accessibilityState={{ expanded: Boolean(expanded) }}
            accessibilityLabel={`${replies} comments on ${post.title}`}
          >
            <Text style={styles.actionText}>◐ Comment</Text>
          </TouchableOpacity>
        ) : null}
        <TouchableOpacity
          style={styles.action}
          onPress={() => setShareOpen(!shareOpen)}
          accessibilityRole="button"
          accessibilityState={{ expanded: shareOpen }}
          accessibilityLabel={`Share ${post.title}`}
        >
          <Text style={styles.actionText}>↪ Share</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.action, saved ? styles.actionActive : null]}
          onPress={() => forum.toggleSavePost(post.id)}
          accessibilityRole="button"
          accessibilityState={{ selected: saved }}
          accessibilityLabel={saved ? `Remove ${post.title} from saved` : `Save ${post.title}`}
        >
          <Text style={[styles.actionText, saved ? styles.actionTextActive : null]}>
            {saved ? '★ Saved' : '☆ Save'}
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
            Like syncs with the community backend. Other reactions are saved on this device and
            queued until the reactions table is switched on.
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
            <TouchableOpacity style={styles.primaryAction} onPress={handleShare} accessibilityRole="button" accessibilityLabel="Share now">
              <Text style={styles.primaryActionText}>Share now</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.action} onPress={handleCopy} accessibilityRole="button" accessibilityLabel="Copy link">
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
        {forum.isUserPost(post.id) ? (
          <TouchableOpacity
            style={[styles.secondary, styles.deleteSlot]}
            onPress={() => forum.deleteUserPost(post.id)}
            accessibilityRole="button"
            accessibilityLabel={`Delete ${post.title}`}
          >
            <Text style={styles.deleteText}>Delete</Text>
          </TouchableOpacity>
        ) : null}
      </View>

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
  card: { marginBottom: SPACING.md },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: SPACING.sm },
  authorRow: { flex: 1, flexDirection: 'row', alignItems: 'center', minHeight: 44, minWidth: 0 },
  avatar: {
    width: 44, height: 44, borderRadius: 22,
    backgroundColor: COLORS.surface3, borderWidth: 1, borderColor: COLORS.cyan,
    alignItems: 'center', justifyContent: 'center', marginRight: SPACING.sm,
  },
  avatarText: { color: COLORS.cyan, fontSize: FONT_SIZE.md, fontWeight: '800' },
  meta: { flex: 1, minWidth: 0 },
  author: { color: COLORS.text, fontSize: FONT_SIZE.md, fontWeight: '700' },
  role: { color: COLORS.muted, fontSize: FONT_SIZE.xs, marginTop: 2 },
  followButton: {
    minHeight: 44, justifyContent: 'center', backgroundColor: COLORS.cyan,
    borderRadius: RADIUS.pill, paddingHorizontal: SPACING.md,
  },
  followText: { color: COLORS.background, fontSize: FONT_SIZE.sm, fontWeight: '800' },
  followingButton: {
    minHeight: 44, justifyContent: 'center', borderWidth: 1, borderColor: COLORS.cyan,
    borderRadius: RADIUS.pill, paddingHorizontal: SPACING.md, backgroundColor: COLORS.cyanDim,
  },
  followingText: { color: COLORS.cyan, fontSize: FONT_SIZE.sm, fontWeight: '800' },
  sharedBanner: {
    borderWidth: 1, borderColor: COLORS.borderSoft, borderRadius: RADIUS.md,
    padding: SPACING.sm, marginBottom: SPACING.sm, backgroundColor: COLORS.surface2,
  },
  sharedBannerText: { color: COLORS.muted, fontSize: FONT_SIZE.sm, lineHeight: 19 },
  title: { color: COLORS.text, fontSize: FONT_SIZE.lg, fontWeight: '800', lineHeight: 24 },
  body: { color: COLORS.textSoft, fontSize: FONT_SIZE.md, lineHeight: 22, marginTop: 4 },
  bodyAr: { color: COLORS.muted, fontSize: FONT_SIZE.sm, lineHeight: 20, textAlign: 'right', marginTop: 4 },
  image: {
    width: '100%', height: 240, borderRadius: RADIUS.md, marginTop: SPACING.md,
    borderWidth: 1, borderColor: COLORS.borderSoft, backgroundColor: COLORS.surface2,
  },
  imageNote: { color: COLORS.muted, fontSize: FONT_SIZE.xs, lineHeight: 16, marginTop: 4 },
  imageNoteAr: { color: COLORS.muted, fontSize: FONT_SIZE.xs, lineHeight: 16, textAlign: 'right' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm, marginTop: SPACING.sm },
  counts: { color: COLORS.muted, fontSize: FONT_SIZE.sm, marginTop: SPACING.md },
  actions: {
    flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.xs, marginTop: SPACING.sm,
    paddingTop: SPACING.sm, borderTopWidth: 1, borderTopColor: COLORS.borderSoft,
  },
  action: {
    minHeight: 44, justifyContent: 'center', borderWidth: 1, borderColor: COLORS.border,
    borderRadius: RADIUS.pill, paddingHorizontal: SPACING.md, backgroundColor: COLORS.surface,
  },
  actionActive: { backgroundColor: COLORS.cyanDim, borderColor: COLORS.cyan },
  actionText: { color: COLORS.text, fontSize: FONT_SIZE.sm, fontWeight: '700' },
  actionTextActive: { color: COLORS.cyan },
  picker: {
    flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm, marginTop: SPACING.sm,
    padding: SPACING.sm, borderWidth: 1, borderColor: COLORS.borderSoft,
    borderRadius: RADIUS.md, backgroundColor: COLORS.surface2,
  },
  reactionChoice: {
    minWidth: 64, minHeight: 56, alignItems: 'center', justifyContent: 'center',
    borderWidth: 1, borderColor: COLORS.border, borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.sm, paddingVertical: 6, backgroundColor: COLORS.surface,
  },
  reactionGlyph: { color: COLORS.cyan, fontSize: FONT_SIZE.lg, fontWeight: '800' },
  reactionLabel: { color: COLORS.text, fontSize: FONT_SIZE.xs, fontWeight: '700', marginTop: 2 },
  reactionLabelAr: { color: COLORS.muted, fontSize: FONT_SIZE.xs },
  pickerNote: { color: COLORS.muted, fontSize: FONT_SIZE.xs, lineHeight: 16, width: '100%' },
  panel: {
    marginTop: SPACING.md, paddingTop: SPACING.md,
    borderTopWidth: 1, borderTopColor: COLORS.borderSoft,
  },
  panelTitle: { color: COLORS.text, fontSize: FONT_SIZE.md, fontWeight: '800' },
  panelNote: { color: COLORS.muted, fontSize: FONT_SIZE.sm, lineHeight: 20, marginTop: 4 },
  panelNoteAr: { color: COLORS.muted, fontSize: FONT_SIZE.sm, lineHeight: 20, textAlign: 'right', marginTop: 2 },
  shareInput: {
    borderWidth: 1, borderColor: COLORS.border, borderRadius: RADIUS.md,
    color: COLORS.text, backgroundColor: COLORS.surface, padding: SPACING.md,
    marginTop: SPACING.sm, minHeight: 64, textAlignVertical: 'top', fontSize: FONT_SIZE.md,
  },
  panelActions: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm, marginTop: SPACING.sm },
  primaryAction: {
    minHeight: 44, justifyContent: 'center', backgroundColor: COLORS.cyan,
    borderRadius: RADIUS.pill, paddingHorizontal: SPACING.lg,
  },
  primaryActionText: { color: COLORS.background, fontSize: FONT_SIZE.sm, fontWeight: '800' },
  secondaryActions: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.xs, marginTop: SPACING.xs },
  secondary: { minHeight: 44, justifyContent: 'center', paddingHorizontal: SPACING.sm },
  secondaryText: { color: COLORS.muted, fontSize: FONT_SIZE.sm, fontWeight: '700' },
  reportText: { color: COLORS.warning, fontSize: FONT_SIZE.sm, fontWeight: '700' },
  deleteSlot: { marginLeft: 'auto' },
  deleteText: { color: COLORS.dangerText, fontSize: FONT_SIZE.sm, fontWeight: '700' },
  feedback: { color: COLORS.cyan, fontSize: FONT_SIZE.sm, lineHeight: 19, marginTop: SPACING.sm },
  copyLink: { color: COLORS.muted, fontSize: FONT_SIZE.xs, marginTop: 2 },
});

// Phase 14 performance: post cards render in long feeds.
export default React.memo(PostCard);
