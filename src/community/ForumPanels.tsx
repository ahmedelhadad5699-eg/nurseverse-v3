/**
 * NurseVerse V3 — forum panels shared by Community and Forum:
 * activity notifications, member profile, and the local moderation
 * queue. All content is derived from real on-device/synced data;
 * empty states say so plainly. Navy/cyan identity, EN first, AR under.
 */

import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { ForumPost } from '../data/types';
import { COLORS, FONT_SIZE, RADIUS, SPACING } from '../theme';
import type { ForumContextValue } from '../state/ForumContext';
import Card from '../components/Card';
import EmptyState from '../components/EmptyState';
import SectionHeader from '../components/SectionHeader';
import { deriveModerationQueue, type MemberProfile } from './social';
import { tagLabel, type SpecialtyGroup } from './groups';

function timeLabel(iso: string): string {
  const date = new Date(iso);
  return Number.isFinite(date.getTime()) ? date.toLocaleString() : iso;
}

/* ------------------------------------------------------------------ */

export function ForumNotificationsPanel({
  forum,
  onOpenPost,
}: {
  forum: ForumContextValue;
  onOpenPost?: (postId: string) => void;
}) {
  return (
    <View>
      <SectionHeader
        title={`Forum notifications${forum.unreadNotifications > 0 ? ` (${forum.unreadNotifications} unread)` : ''}`}
      />
      <Text style={styles.note}>
        Real forum activity recorded on this device: replies to your posts and new posts in your
        groups (when sync is on), plus your own publishing, shares, follows and reports.
      </Text>
      <Text style={styles.noteAr}>
        نشاط حقيقي في المنتدى محفوظ على هذا الجهاز: الردود على منشوراتك ومنشورات مجموعاتك.
      </Text>
      {forum.notifications.length === 0 ? (
        <EmptyState
          title="No forum notifications yet"
          message="When someone replies to your post or posts in a group you joined (with sync on), it appears here. Nothing is invented."
        />
      ) : (
        <>
          <View style={styles.rowActions}>
            <TouchableOpacity
              style={styles.smallAction}
              onPress={forum.markAllNotificationsRead}
              accessibilityRole="button"
            >
              <Text style={styles.smallActionText}>Mark all read</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.smallAction}
              onPress={forum.clearNotifications}
              accessibilityRole="button"
            >
              <Text style={styles.dangerText}>Clear</Text>
            </TouchableOpacity>
          </View>
          {forum.notifications.map((notification) => (
            <Card key={notification.id} style={styles.card}>
              <TouchableOpacity
                onPress={() => {
                  forum.markNotificationRead(notification.id);
                  if (notification.postId) onOpenPost?.(notification.postId);
                }}
                accessibilityRole="button"
                accessibilityLabel={`${notification.title}. ${notification.body}`}
              >
                <Text style={styles.itemTitle}>
                  {notification.read ? '' : '● '}
                  {notification.title}
                </Text>
                <Text style={styles.itemBody}>{notification.body}</Text>
                <Text style={styles.itemMeta}>{timeLabel(notification.createdAtISO)}</Text>
              </TouchableOpacity>
            </Card>
          ))}
        </>
      )}
    </View>
  );
}

/* ------------------------------------------------------------------ */

export function MemberProfilePanel({
  member,
  posts,
  groups,
  forum,
  profileLines,
  onClose,
  onOpenPost,
}: {
  member: MemberProfile;
  posts: ForumPost[];
  groups: SpecialtyGroup[];
  forum: ForumContextValue;
  /** Extra real profile lines (only for the learner's own profile). */
  profileLines?: string[];
  onClose: () => void;
  onOpenPost?: (postId: string) => void;
}) {
  const following = forum.isFollowingAuthor(member.key);
  const theirPosts = posts.filter((post) =>
    member.isMe
      ? forum.isUserPost(post.id)
      : post.author.trim().toLowerCase() === member.name.trim().toLowerCase(),
  );
  return (
    <Card style={styles.profileCard}>
      <View style={styles.profileHeader}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {member.name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase()}
          </Text>
        </View>
        <View style={styles.profileMeta}>
          <Text style={styles.profileName}>
            {member.name}
            {member.isMe ? ' · You' : ''}
          </Text>
          <Text style={styles.itemMeta}>{member.role}</Text>
          {(profileLines ?? []).map((line) => (
            <Text key={line} style={styles.itemMeta}>
              {line}
            </Text>
          ))}
        </View>
        <TouchableOpacity style={styles.smallAction} onPress={onClose} accessibilityRole="button" accessibilityLabel="Close profile">
          <Text style={styles.smallActionText}>✕</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.itemBody}>
        {member.postCount} post{member.postCount === 1 ? '' : 's'} · {member.replyCount} comment
        {member.replyCount === 1 ? '' : 's'} · {member.reactionsReceived} reactions received
        {member.groupIds.length > 0
          ? ` · active in ${member.groupIds.map((id) => tagLabel(id, groups)).join(', ')}`
          : ''}
      </Text>
      <Text style={styles.noteAr}>الأعداد من نشاط حقيقي ظاهر في المنتدى فقط.</Text>
      {!member.isMe ? (
        <TouchableOpacity
          style={following ? styles.followingButton : styles.followButton}
          onPress={() => forum.toggleFollowAuthor(member.key, member.name)}
          accessibilityRole="button"
          accessibilityState={{ selected: following }}
          accessibilityLabel={following ? `Unfollow ${member.name}` : `Follow ${member.name}`}
        >
          <Text style={following ? styles.followingText : styles.followText}>
            {following ? 'Following ✓' : '+ Follow'}
          </Text>
        </TouchableOpacity>
      ) : null}
      {theirPosts.length > 0 ? (
        <View style={styles.profilePosts}>
          <Text style={styles.itemTitle}>Posts</Text>
          {theirPosts.slice(0, 10).map((post) => (
            <TouchableOpacity
              key={post.id}
              style={styles.profilePostRow}
              onPress={() => onOpenPost?.(post.id)}
              accessibilityRole="button"
              accessibilityLabel={`Open post ${post.title}`}
            >
              <Text style={styles.profilePostTitle}>{post.title}</Text>
              <Text style={styles.itemMeta}>
                {forum.reactionTotalFor(post)} reactions · {forum.replyCountFor(post)} comments
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      ) : (
        <Text style={styles.itemBody}>No posts visible from this member yet.</Text>
      )}
    </Card>
  );
}

/* ------------------------------------------------------------------ */

export function ModerationQueuePanel({ forum }: { forum: ForumContextValue }) {
  const queue = deriveModerationQueue(
    forum.reports,
    forum.allPosts,
    forum.hiddenPostIds,
    forum.moderationStatus,
    forum.isUserPost,
  );
  const open = queue.filter((item) => item.status === 'open');
  return (
    <View>
      <SectionHeader title={`Moderation queue (${open.length} open)`} />
      <Text style={styles.note}>
        Reports recorded on this device, for the owner/moderator of this device. Server-side
        moderation of other learners&apos; reports needs moderator roles on the backend, which are
        not switched on yet — this queue does not claim to be that.
      </Text>
      <Text style={styles.noteAr}>
        بلاغات محفوظة على هذا الجهاز لمالكه/المشرف عليه. إشراف الخادم على بلاغات الآخرين لم يُفعّل بعد.
      </Text>
      {queue.length === 0 ? (
        <EmptyState
          title="Moderation queue is empty"
          message="Report a post and it lands here with its reason, ready to dismiss or keep hidden."
        />
      ) : (
        queue.map((item) => (
          <Card key={item.postId} style={styles.card}>
            <Text style={styles.itemTitle}>{item.postTitle}</Text>
            <Text style={styles.itemBody}>
              By {item.author} · {item.reason} · {item.status}
              {item.hidden ? ' · hidden from your feed' : ''}
            </Text>
            <Text style={styles.itemMeta}>Reported {timeLabel(item.reportedAtISO)}</Text>
            <View style={styles.rowActions}>
              <TouchableOpacity
                style={styles.smallAction}
                onPress={() => forum.dismissReport(item.postId)}
                accessibilityRole="button"
                accessibilityLabel={`Dismiss report on ${item.postTitle} and unhide it`}
              >
                <Text style={styles.smallActionText}>Dismiss + unhide</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.smallAction}
                onPress={() => forum.setModerationStatus(item.postId, 'kept-hidden')}
                accessibilityRole="button"
                accessibilityLabel={`Keep ${item.postTitle} hidden`}
              >
                <Text style={styles.smallActionText}>Keep hidden</Text>
              </TouchableOpacity>
              {item.isMine ? (
                <TouchableOpacity
                  style={styles.smallAction}
                  onPress={() => forum.deleteUserPost(item.postId)}
                  accessibilityRole="button"
                  accessibilityLabel={`Delete your post ${item.postTitle}`}
                >
                  <Text style={styles.dangerText}>Delete post</Text>
                </TouchableOpacity>
              ) : null}
            </View>
          </Card>
        ))
      )}
      {forum.syncQueue.length > 0 ? (
        <Text style={styles.note}>
          {forum.syncQueue.length} social action{forum.syncQueue.length === 1 ? '' : 's'} queued
          on this device (reactions, follows, shares, images) until the next community schema is
          switched on. Nothing queued is claimed as synced.
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  note: { color: COLORS.muted, fontSize: FONT_SIZE.sm, lineHeight: 20, marginBottom: 2 },
  noteAr: { color: COLORS.muted, fontSize: FONT_SIZE.sm, lineHeight: 20, textAlign: 'right', marginBottom: SPACING.sm },
  card: { marginBottom: SPACING.sm },
  itemTitle: { color: COLORS.text, fontSize: FONT_SIZE.md, fontWeight: '700', lineHeight: 21 },
  itemBody: { color: COLORS.muted, fontSize: FONT_SIZE.sm, lineHeight: 20, marginTop: 2 },
  itemMeta: { color: COLORS.mutedDark, fontSize: FONT_SIZE.xs, marginTop: 2 },
  rowActions: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm, marginVertical: SPACING.sm },
  smallAction: {
    minHeight: 44, justifyContent: 'center', borderWidth: 1, borderColor: COLORS.border,
    borderRadius: RADIUS.pill, paddingHorizontal: SPACING.md, backgroundColor: COLORS.surface,
  },
  smallActionText: { color: COLORS.cyan, fontSize: FONT_SIZE.sm, fontWeight: '700' },
  dangerText: { color: COLORS.dangerText, fontSize: FONT_SIZE.sm, fontWeight: '700' },
  profileCard: { borderColor: COLORS.cyan, marginBottom: SPACING.md },
  profileHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: SPACING.sm },
  avatar: {
    width: 52, height: 52, borderRadius: 26, backgroundColor: COLORS.surface3,
    borderWidth: 1, borderColor: COLORS.cyan, alignItems: 'center',
    justifyContent: 'center', marginRight: SPACING.sm,
  },
  avatarText: { color: COLORS.cyan, fontSize: FONT_SIZE.lg, fontWeight: '800' },
  profileMeta: { flex: 1, minWidth: 0 },
  profileName: { color: COLORS.text, fontSize: FONT_SIZE.lg, fontWeight: '800' },
  followButton: {
    minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start', backgroundColor: COLORS.cyan,
    borderRadius: RADIUS.pill, paddingHorizontal: SPACING.lg, marginTop: SPACING.sm,
  },
  followText: { color: COLORS.background, fontSize: FONT_SIZE.sm, fontWeight: '800' },
  followingButton: {
    minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start', borderWidth: 1,
    borderColor: COLORS.cyan, borderRadius: RADIUS.pill, paddingHorizontal: SPACING.lg,
    backgroundColor: COLORS.cyanDim, marginTop: SPACING.sm,
  },
  followingText: { color: COLORS.cyan, fontSize: FONT_SIZE.sm, fontWeight: '800' },
  profilePosts: { marginTop: SPACING.md },
  profilePostRow: {
    minHeight: 44, justifyContent: 'center', paddingVertical: SPACING.sm,
    borderTopWidth: 1, borderTopColor: COLORS.borderSoft,
  },
  profilePostTitle: { color: COLORS.text, fontSize: FONT_SIZE.md, fontWeight: '700' },
});
