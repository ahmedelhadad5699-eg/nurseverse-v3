/**
 * NurseVerse V3 — forum panels shared by Community and Forum:
 * activity notifications, member profile, and the local moderation
 * queue. All content is derived from real on-device/synced data;
 * empty states say so plainly. Navy/cyan identity, EN first, AR under.
 */

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Share, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import type { ForumPost } from '../data/types';
import { COLORS, FONT_SIZE, RADIUS, SPACING } from '../theme';
import type { ForumContextValue } from '../state/ForumContext';
import Card from '../components/Card';
import EmptyState from '../components/EmptyState';
import SectionHeader from '../components/SectionHeader';
import { deriveModerationQueue, type MemberProfile } from './social';
import { tagLabel, type SpecialtyGroup } from './groups';
import {
  DURATION_CHOICES_MIN,
  MAX_NOTES_LENGTH,
  MAX_STUDY_SESSIONS,
  MAX_TOPIC_LENGTH,
  addStudySession,
  buildStudySessionShareText,
  createStudySession,
  deleteStudySession,
  deliverStudySessionIcs,
  joinedUpcomingSessions,
  loadStudySessions,
  localDateString,
  pastSessions,
  saveStudySessions,
  setSessionRsvp,
  upcomingSessions,
  type StudySession,
} from './events';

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
            {member.name
              .split(' ')
              .map((w) => w[0])
              .join('')
              .slice(0, 2)
              .toUpperCase()}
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
        <TouchableOpacity
          style={styles.smallAction}
          onPress={onClose}
          accessibilityRole="button"
          accessibilityLabel="Close profile"
        >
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
        بلاغات محفوظة على هذا الجهاز لمالكه/المشرف عليه. إشراف الخادم على بلاغات الآخرين لم يُفعّل
        بعد.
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
          {forum.syncQueue.length} social action{forum.syncQueue.length === 1 ? '' : 's'} queued on
          this device (reactions, follows, shares, images) until the next community schema is
          switched on. Nothing queued is claimed as synced.
        </Text>
      ) : null}
    </View>
  );
}

/* ------------------------------------------------------------------ */

/**
 * Study sessions (FRONT B): create a session with date/topic, RSVP
 * join/leave, upcoming list, .ics calendar export + invite share.
 * Local-first and honest: sessions live on this device only, the
 * RSVP is the learner's own answer, and there is no attendee count
 * because other learners' answers are not known. Inviting people
 * hands them the .ics / invite text — nothing claims they were
 * notified inside the app.
 */
export function StudySessionsPanel({ groups = [] }: { groups?: SpecialtyGroup[] }) {
  const [sessions, setSessions] = useState<StudySession[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [topic, setTopic] = useState('');
  const [notes, setNotes] = useState('');
  const [date, setDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return localDateString(tomorrow);
  });
  const [time, setTime] = useState('19:00');
  const [durationMin, setDurationMin] = useState<number>(45);
  const [groupId, setGroupId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [showPast, setShowPast] = useState(false);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    loadStudySessions().then((stored) => {
      if (!mountedRef.current) return;
      setSessions(stored);
      setLoaded(true);
    });
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const now = new Date();
  const upcoming = useMemo(() => upcomingSessions(sessions, now), [sessions]); // eslint-disable-line react-hooks/exhaustive-deps
  const past = useMemo(() => pastSessions(sessions, now), [sessions]); // eslint-disable-line react-hooks/exhaustive-deps
  const joinedCount = joinedUpcomingSessions(sessions, now).length;
  const joinedGroups = groups.filter((g) => g.joined);

  const persist = async (next: StudySession[], successMessage: string) => {
    setSessions(next);
    const saved = await saveStudySessions(next);
    if (!mountedRef.current) return;
    setFeedback(
      saved
        ? successMessage
        : 'Changed here, but saving on this device failed — it may not survive a restart.',
    );
  };

  const create = () => {
    const result = createStudySession({
      topic,
      notes,
      date,
      time,
      durationMin,
      groupId,
    });
    if (!result.ok) {
      setError(`${result.errorEn} ${result.errorAr}`);
      setFeedback(null);
      return;
    }
    const next = addStudySession(sessions, result.session);
    if (next === sessions) {
      setError(
        `This device already holds ${MAX_STUDY_SESSIONS} sessions — delete an old one first.`,
      );
      return;
    }
    setError(null);
    setTopic('');
    setNotes('');
    void persist(next, 'Session saved on this device. Share the calendar file to invite others.');
  };

  const shareInvite = async (session: StudySession) => {
    const groupName = session.groupId ? tagLabel(session.groupId, groups) : null;
    try {
      const result = await Share.share({
        title: `Study session: ${session.topic}`,
        message: buildStudySessionShareText(session, groupName),
      });
      if (!mountedRef.current) return;
      setFeedback(
        result.action === Share.dismissedAction
          ? 'Sharing was dismissed — nothing was sent.'
          : 'Invite shared.',
      );
    } catch {
      if (mountedRef.current) setFeedback('The invite could not be shared here.');
    }
  };

  const exportIcs = async (session: StudySession) => {
    const result = await deliverStudySessionIcs(session);
    if (!mountedRef.current) return;
    setFeedback(
      result.ok
        ? result.method === 'download'
          ? `Calendar file downloaded (${result.filename}) — open it to add the session to your calendar.`
          : 'Calendar file shared — the receiving app decides whether it can import it.'
        : result.message,
    );
  };

  const renderSession = (session: StudySession, isPast: boolean) => (
    <Card key={session.id} style={styles.card}>
      <Text style={styles.itemTitle}>{session.topic}</Text>
      <Text style={styles.itemBody}>
        {timeLabel(session.startsAtISO)} · {session.durationMin} min
        {session.groupId ? ` · ${tagLabel(session.groupId, groups)}` : ''}
        {isPast
          ? ' · finished'
          : session.joined
            ? ' · you\u2019re in (this device)'
            : ' · not joined'}
      </Text>
      {session.notes ? <Text style={styles.itemBody}>{session.notes}</Text> : null}
      <View style={styles.rowActions}>
        {!isPast ? (
          <TouchableOpacity
            style={session.joined ? styles.followingButton : styles.followButton}
            onPress={() =>
              void persist(
                setSessionRsvp(sessions, session.id, !session.joined),
                session.joined
                  ? 'You left this session on this device.'
                  : 'You joined this session on this device.',
              )
            }
            accessibilityRole="button"
            accessibilityState={{ selected: session.joined }}
            accessibilityLabel={`${session.joined ? 'Leave' : 'Join'} study session ${session.topic}`}
          >
            <Text style={session.joined ? styles.followingText : styles.followText}>
              {session.joined ? 'Joined ✓ — leave' : '+ Join'}
            </Text>
          </TouchableOpacity>
        ) : null}
        {!isPast ? (
          <>
            <TouchableOpacity
              style={styles.smallAction}
              onPress={() => void exportIcs(session)}
              accessibilityRole="button"
              accessibilityLabel={`Download calendar file for ${session.topic}`}
            >
              <Text style={styles.smallActionText}>Calendar .ics</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.smallAction}
              onPress={() => void shareInvite(session)}
              accessibilityRole="button"
              accessibilityLabel={`Share invite for ${session.topic}`}
            >
              <Text style={styles.smallActionText}>Share invite</Text>
            </TouchableOpacity>
          </>
        ) : null}
        <TouchableOpacity
          style={styles.smallAction}
          onPress={() =>
            void persist(
              deleteStudySession(sessions, session.id),
              'Session deleted from this device.',
            )
          }
          accessibilityRole="button"
          accessibilityLabel={`Delete study session ${session.topic}`}
        >
          <Text style={styles.dangerText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </Card>
  );

  return (
    <View>
      <SectionHeader
        title={`Study sessions${upcoming.length > 0 ? ` (${upcoming.length} upcoming)` : ''}`}
      />
      <Text style={styles.note}>
        Plan a study session with a date and topic, join or leave it, and export a calendar (.ics)
        file to invite others. Sessions are saved on this device only — they are not published to
        other learners yet, so there is no attendee list or count.
        {joinedCount > 0
          ? ` You are in ${joinedCount} upcoming session${joinedCount === 1 ? '' : 's'} on this device.`
          : ''}
      </Text>
      <Text style={styles.noteAr}>
        خطط لجلسة مذاكرة بتاريخ وموضوع، وانضم أو غادر، وصدّر ملف تقويم لدعوة الآخرين. الجلسات محفوظة
        على هذا الجهاز فقط وليست منشورة لباقي المتعلمين بعد.
      </Text>

      <Card style={styles.card}>
        <Text style={styles.itemTitle}>New study session</Text>
        <TextInput
          style={styles.input}
          value={topic}
          onChangeText={setTopic}
          placeholder="Topic, e.g. Sepsis bundle revision"
          placeholderTextColor={COLORS.mutedDark}
          maxLength={MAX_TOPIC_LENGTH}
          accessibilityLabel="Study session topic"
        />
        <View style={styles.inputRow}>
          <TextInput
            style={[styles.input, styles.inputHalf]}
            value={date}
            onChangeText={setDate}
            placeholder="YYYY-MM-DD"
            placeholderTextColor={COLORS.mutedDark}
            maxLength={10}
            autoCapitalize="none"
            accessibilityLabel="Study session date, year month day"
          />
          <TextInput
            style={[styles.input, styles.inputHalf]}
            value={time}
            onChangeText={setTime}
            placeholder="HH:MM"
            placeholderTextColor={COLORS.mutedDark}
            maxLength={5}
            autoCapitalize="none"
            accessibilityLabel="Study session start time, 24 hour"
          />
        </View>
        <Text style={styles.itemMeta}>Your local date and time.</Text>
        <View style={styles.rowActions}>
          {DURATION_CHOICES_MIN.map((choice) => (
            <TouchableOpacity
              key={choice}
              style={durationMin === choice ? styles.chipSelected : styles.chip}
              onPress={() => setDurationMin(choice)}
              accessibilityRole="button"
              accessibilityState={{ selected: durationMin === choice }}
              accessibilityLabel={`${choice} minutes`}
            >
              <Text style={durationMin === choice ? styles.chipSelectedText : styles.chipText}>
                {choice} min
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        {joinedGroups.length > 0 ? (
          <View style={styles.rowActions}>
            <TouchableOpacity
              style={groupId === null ? styles.chipSelected : styles.chip}
              onPress={() => setGroupId(null)}
              accessibilityRole="button"
              accessibilityState={{ selected: groupId === null }}
              accessibilityLabel="No group"
            >
              <Text style={groupId === null ? styles.chipSelectedText : styles.chipText}>
                No group
              </Text>
            </TouchableOpacity>
            {joinedGroups.map((group) => (
              <TouchableOpacity
                key={group.id}
                style={groupId === group.id ? styles.chipSelected : styles.chip}
                onPress={() => setGroupId(group.id)}
                accessibilityRole="button"
                accessibilityState={{ selected: groupId === group.id }}
                accessibilityLabel={`Tag session to ${group.name} group`}
              >
                <Text style={groupId === group.id ? styles.chipSelectedText : styles.chipText}>
                  {group.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        ) : null}
        <TextInput
          style={styles.input}
          value={notes}
          onChangeText={setNotes}
          placeholder="Notes (optional), e.g. bring 20 practice questions"
          placeholderTextColor={COLORS.mutedDark}
          maxLength={MAX_NOTES_LENGTH}
          multiline
          accessibilityLabel="Study session notes, optional"
        />
        {error ? (
          <Text style={styles.errorText} accessibilityLiveRegion="assertive">
            {error}
          </Text>
        ) : null}
        <TouchableOpacity
          style={[styles.followButton, styles.createButton]}
          onPress={create}
          accessibilityRole="button"
          accessibilityLabel="Create study session on this device"
        >
          <Text style={styles.followText}>Create session</Text>
        </TouchableOpacity>
      </Card>

      {feedback ? (
        <Text style={styles.feedbackText} accessibilityLiveRegion="polite">
          {feedback}
        </Text>
      ) : null}

      {!loaded ? (
        <Text style={styles.note}>Loading sessions saved on this device…</Text>
      ) : upcoming.length === 0 ? (
        <EmptyState
          title="No upcoming study sessions"
          message="Create one above with a date and topic. It stays on this device until you share its calendar file — nothing is invented here."
          messageAr="أنشئ جلسة أعلاه بتاريخ وموضوع. تبقى على هذا الجهاز حتى تشارك ملف التقويم."
        />
      ) : (
        upcoming.map((session) => renderSession(session, false))
      )}

      {past.length > 0 ? (
        <>
          <TouchableOpacity
            style={styles.smallAction}
            onPress={() => setShowPast((v) => !v)}
            accessibilityRole="button"
            accessibilityState={{ expanded: showPast }}
            accessibilityLabel={`${showPast ? 'Hide' : 'Show'} ${past.length} finished sessions`}
          >
            <Text style={styles.smallActionText}>
              {showPast ? 'Hide' : 'Show'} finished sessions ({past.length})
            </Text>
          </TouchableOpacity>
          {showPast ? past.map((session) => renderSession(session, true)) : null}
        </>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  note: { color: COLORS.muted, fontSize: FONT_SIZE.sm, lineHeight: 20, marginBottom: 2 },
  noteAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginBottom: SPACING.sm,
  },
  card: { marginBottom: SPACING.sm },
  itemTitle: { color: COLORS.text, fontSize: FONT_SIZE.md, fontWeight: '700', lineHeight: 21 },
  itemBody: { color: COLORS.muted, fontSize: FONT_SIZE.sm, lineHeight: 20, marginTop: 2 },
  itemMeta: { color: COLORS.mutedDark, fontSize: FONT_SIZE.xs, marginTop: 2 },
  rowActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginVertical: SPACING.sm,
  },
  smallAction: {
    minHeight: 44,
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.pill,
    paddingHorizontal: SPACING.md,
    backgroundColor: COLORS.surface,
  },
  smallActionText: { color: COLORS.cyan, fontSize: FONT_SIZE.sm, fontWeight: '700' },
  dangerText: { color: COLORS.dangerText, fontSize: FONT_SIZE.sm, fontWeight: '700' },
  profileCard: { borderColor: COLORS.cyan, marginBottom: SPACING.md },
  profileHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: SPACING.sm },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: COLORS.surface3,
    borderWidth: 1,
    borderColor: COLORS.cyan,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.sm,
  },
  avatarText: { color: COLORS.cyan, fontSize: FONT_SIZE.lg, fontWeight: '800' },
  profileMeta: { flex: 1, minWidth: 0 },
  profileName: { color: COLORS.text, fontSize: FONT_SIZE.lg, fontWeight: '800' },
  followButton: {
    minHeight: 44,
    justifyContent: 'center',
    alignSelf: 'flex-start',
    backgroundColor: COLORS.cyan,
    borderRadius: RADIUS.pill,
    paddingHorizontal: SPACING.lg,
    marginTop: SPACING.sm,
  },
  followText: { color: COLORS.background, fontSize: FONT_SIZE.sm, fontWeight: '800' },
  followingButton: {
    minHeight: 44,
    justifyContent: 'center',
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: COLORS.cyan,
    borderRadius: RADIUS.pill,
    paddingHorizontal: SPACING.lg,
    backgroundColor: COLORS.cyanDim,
    marginTop: SPACING.sm,
  },
  followingText: { color: COLORS.cyan, fontSize: FONT_SIZE.sm, fontWeight: '800' },
  profilePosts: { marginTop: SPACING.md },
  profilePostRow: {
    minHeight: 44,
    justifyContent: 'center',
    paddingVertical: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderSoft,
  },
  profilePostTitle: { color: COLORS.text, fontSize: FONT_SIZE.md, fontWeight: '700' },
  input: {
    minHeight: 44,
    borderWidth: 1,
    borderColor: COLORS.borderInteractive,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    backgroundColor: COLORS.surface,
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    marginTop: SPACING.sm,
  },
  inputRow: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
  inputHalf: { flexGrow: 1, flexBasis: 140 },
  chip: {
    minHeight: 44,
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.pill,
    paddingHorizontal: SPACING.md,
    backgroundColor: COLORS.surface,
  },
  chipText: { color: COLORS.muted, fontSize: FONT_SIZE.sm, fontWeight: '700' },
  chipSelected: {
    minHeight: 44,
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.cyan,
    borderRadius: RADIUS.pill,
    paddingHorizontal: SPACING.md,
    backgroundColor: COLORS.cyanDim,
  },
  chipSelectedText: { color: COLORS.cyan, fontSize: FONT_SIZE.sm, fontWeight: '800' },
  createButton: { marginTop: SPACING.md },
  errorText: {
    color: COLORS.dangerText,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    marginTop: SPACING.sm,
  },
  feedbackText: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    marginBottom: SPACING.sm,
  },
});
