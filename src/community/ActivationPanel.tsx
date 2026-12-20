/**
 * Community activation panel (goal 5): first-post onboarding checklist,
 * study-group matching suggestion, weekly study challenge opt-in.
 *
 * Real-data rules: every tick/count comes from the learner's actual
 * profile, posts, joins, follows and dated study activity on this
 * device. No fake members, posts or progress. The weekly opt-in is
 * stored locally only (this device, this week) — it claims no
 * leaderboard, prize or other participants.
 * Identity: navy #04101F / cyan #00E5FF via theme tokens only.
 * English first, Arabic underneath.
 *
 * Front C additions (mentions, reputation/badges, report queue) read
 * the real forum state via useForumOptional — no caller change, and
 * outside the provider they show honest empty states. Mentions come
 * only from other people's real posts/replies containing
 * `@<profile name>`; reputation/badges only from real activity; the
 * report queue states each report's delivery honestly (not sent /
 * delivery unconfirmed — never "sent" without recorded proof) and
 * can be exported by the learner. See ./reputation and ./moderation.
 */
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Share, StyleSheet, Text, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { COLORS, FONT_SIZE, RADIUS, SPACING } from '../theme';
import Button from '../components/Button';
import Card from '../components/Card';
import SectionHeader from '../components/SectionHeader';
import type { SpecialtyGroup } from './groups';
import {
  BAND_LABEL,
  WEEKLY_CHALLENGE_STORAGE_KEY,
  buildActivationChecklist,
  parseWeeklyOptIn,
  suggestStudyGroups,
  weekStartKey,
  weeklyChallengeProgress,
  type ActivationProfileLike,
  type WeeklyChallengeOptIn,
} from './activation';
import { useForumOptional } from '../state/ForumContext';
import {
  MENTION_READ_STORAGE_KEY,
  activityFromForum,
  computeReputation,
  deriveMentions,
  parseMentionReadIds,
  serializeMentionReadIds,
  unreadMentionCount,
} from './reputation';
import {
  buildReportQueue,
  buildReportQueueExport,
  reportQueueExportFilename,
  summarizeReportQueue,
} from './moderation';

export interface ActivationPanelProps {
  profile: ActivationProfileLike | null;
  myPostCount: number;
  joinedGroupCount: number;
  followedCount: number;
  followableMemberCount: number;
  groups: SpecialtyGroup[];
  activityDays: string[];
  quizAttemptDatesISO: string[];
  onOpenProfile: () => void;
  onOpenForum: () => void;
  onToggleJoinGroup: (groupId: string) => void;
}

export default function ActivationPanel({
  profile,
  myPostCount,
  joinedGroupCount,
  followedCount,
  followableMemberCount,
  groups,
  activityDays,
  quizAttemptDatesISO,
  onOpenProfile,
  onOpenForum,
  onToggleJoinGroup,
}: ActivationPanelProps) {
  const checklist = useMemo(
    () =>
      buildActivationChecklist({
        profile,
        myPostCount,
        joinedGroupCount,
        followedCount,
        followableMemberCount,
      }),
    [profile, myPostCount, joinedGroupCount, followedCount, followableMemberCount],
  );
  const match = useMemo(() => suggestStudyGroups(profile, groups, 3), [profile, groups]);
  const now = useMemo(() => new Date(), []);
  const progress = useMemo(
    () => weeklyChallengeProgress(activityDays, quizAttemptDatesISO, now),
    [activityDays, quizAttemptDatesISO, now],
  );

  const [optIn, setOptIn] = useState<WeeklyChallengeOptIn | null>(null);
  const [optInLoaded, setOptInLoaded] = useState(false);

  /* Front C: mentions + reputation + report queue (real forum state) */
  const forum = useForumOptional();
  const myName = profile?.name?.trim() ?? '';
  const [mentionReadIds, setMentionReadIds] = useState<Set<string>>(new Set());
  const [exportMessage, setExportMessage] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    AsyncStorage.getItem(MENTION_READ_STORAGE_KEY)
      .then((raw) => {
        if (!cancelled) setMentionReadIds(parseMentionReadIds(raw));
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, []);

  const mentions = useMemo(
    () => deriveMentions(myName, forum.allPosts, forum.replies, mentionReadIds),
    [myName, forum.allPosts, forum.replies, mentionReadIds],
  );
  const unreadMentions = unreadMentionCount(mentions);

  const markMentionsRead = useCallback((ids: string[]) => {
    if (ids.length === 0) return;
    setMentionReadIds((prev) => {
      const next = new Set([...prev, ...ids]);
      void AsyncStorage.setItem(MENTION_READ_STORAGE_KEY, serializeMentionReadIds(next)).catch(
        () => undefined,
      );
      return next;
    });
  }, []);

  const reputation = useMemo(
    () =>
      computeReputation(
        activityFromForum({
          myName,
          userPosts: forum.userPosts,
          hiddenPostIds: forum.hiddenPostIds,
          replies: forum.replies,
          ownReplyCount: forum.ownReplyCount,
          joinedGroupCount,
        }),
      ),
    [
      myName,
      forum.userPosts,
      forum.hiddenPostIds,
      forum.replies,
      forum.ownReplyCount,
      joinedGroupCount,
    ],
  );

  const reportQueue = useMemo(
    () =>
      buildReportQueue(forum.reports, forum.allPosts, forum.hiddenPostIds, forum.moderationStatus),
    [forum.reports, forum.allPosts, forum.hiddenPostIds, forum.moderationStatus],
  );
  const reportSummary = useMemo(() => summarizeReportQueue(reportQueue), [reportQueue]);

  const exportReportQueue = useCallback(async () => {
    const doc = buildReportQueueExport(reportQueue);
    const json = JSON.stringify(doc, null, 2);
    const filename = reportQueueExportFilename(new Date(doc.exportedAtISO));
    try {
      const webDocument = (globalThis as { document?: Document }).document;
      if (webDocument && typeof URL !== 'undefined' && typeof Blob !== 'undefined') {
        const url = URL.createObjectURL(new Blob([json], { type: 'application/json' }));
        try {
          const anchor = webDocument.createElement('a');
          anchor.href = url;
          anchor.download = filename;
          webDocument.body.appendChild(anchor);
          anchor.click();
          anchor.remove();
        } finally {
          URL.revokeObjectURL(url);
        }
        setExportMessage(
          `Exported ${filename} (${reportQueue.length} report${reportQueue.length === 1 ? '' : 's'}). Exporting does not send it anywhere.`,
        );
      } else {
        await Share.share({ title: filename, message: json });
        setExportMessage(
          'Report queue handed to the share sheet. Nothing was sent to a moderator by exporting.',
        );
      }
    } catch {
      setExportMessage(
        'Export failed on this device — your reports are still saved in the queue below.',
      );
    }
  }, [reportQueue]);

  useEffect(() => {
    let cancelled = false;
    AsyncStorage.getItem(WEEKLY_CHALLENGE_STORAGE_KEY)
      .then((raw) => {
        if (!cancelled) setOptIn(parseWeeklyOptIn(raw, new Date()));
      })
      .catch(() => {
        if (!cancelled) setOptIn(null);
      })
      .finally(() => {
        if (!cancelled) setOptInLoaded(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const toggleOptIn = useCallback(() => {
    if (optIn) {
      setOptIn(null);
      void AsyncStorage.removeItem(WEEKLY_CHALLENGE_STORAGE_KEY).catch(() => undefined);
    } else {
      const next: WeeklyChallengeOptIn = {
        weekStart: weekStartKey(new Date()),
        optedInAtISO: new Date().toISOString(),
      };
      setOptIn(next);
      void AsyncStorage.setItem(WEEKLY_CHALLENGE_STORAGE_KEY, JSON.stringify(next)).catch(
        () => undefined,
      );
    }
  }, [optIn]);

  return (
    <View>
      <SectionHeader title="Get Started in the Community" />
      <Text style={styles.noteAr}>
        ابدأ في المجتمع — خطوات حقيقية من نشاطك أنت، بلا أعضاء أو منشورات وهمية.
      </Text>

      <Card style={styles.card}>
        <Text style={styles.cardTitle}>
          {checklist.complete
            ? 'Community checklist complete ✓'
            : `Your first steps — ${checklist.doneCount} of ${checklist.totalCount} done`}
        </Text>
        <Text style={styles.cardTitleAr}>
          {checklist.complete ? 'أكملت خطوات البدء في المجتمع ✓' : 'خطواتك الأولى في المجتمع'}
        </Text>
        {checklist.steps.map((step) => (
          <View key={step.id} style={styles.stepRow}>
            <Text
              style={[styles.stepMark, step.done ? styles.stepMarkDone : null]}
              accessibilityLabel={step.done ? 'Done' : 'Not done yet'}
            >
              {step.done ? '✓' : '○'}
            </Text>
            <View style={styles.stepMain}>
              <Text style={[styles.stepTitle, step.done ? styles.stepTitleDone : null]}>
                {step.titleEn}
              </Text>
              <Text style={styles.stepTitleAr}>{step.titleAr}</Text>
              <Text style={styles.stepHint}>{step.hintEn}</Text>
              <Text style={styles.stepHintAr}>{step.hintAr}</Text>
              {!step.done && step.id === 'profile' ? (
                <Button
                  size="sm"
                  label="Open my profile ›"
                  style={styles.stepButton}
                  onPress={onOpenProfile}
                  accessibilityLabel="Open my profile to add name and country"
                />
              ) : null}
              {!step.done && step.id === 'firstPost' ? (
                <Button
                  size="sm"
                  label="Write your first post ›"
                  style={styles.stepButton}
                  onPress={onOpenForum}
                  accessibilityLabel="Open the Forum to write your first post"
                />
              ) : null}
            </View>
          </View>
        ))}
      </Card>

      <Card style={styles.card}>
        <Text style={styles.cardTitle}>Study groups suggested for you</Text>
        <Text style={styles.cardTitleAr}>مجموعات مذاكرة مقترحة لك</Text>
        <Text style={styles.body}>
          Matched from your real profile: {BAND_LABEL[match.band].en}
          {match.country ? ` · ${match.country}` : ''}. Groups are specialty tracks and are not
          split by country yet, so country is context here — the match uses your level and program,
          plus real post activity.
        </Text>
        <Text style={styles.bodyAr}>
          الاقتراح مبني على ملفك الحقيقي ومستواك وبرنامجك. المجموعات مسارات تخصص وليست مقسمة حسب
          الدولة بعد، فالدولة سياق فقط هنا.
        </Text>
        {match.countryMissing ? (
          <>
            <Text style={styles.body}>
              Add your country in your profile so future matching can use it.
            </Text>
            <Button
              size="sm"
              variant="secondary"
              label="Add my country ›"
              style={styles.stepButton}
              onPress={onOpenProfile}
              accessibilityLabel="Open my profile to add your country"
            />
          </>
        ) : null}
        {match.suggestions.length === 0 ? (
          <>
            <Text style={styles.body}>
              You have joined every specialty group — nothing left to suggest.
            </Text>
            <Text style={styles.bodyAr}>انضممت إلى كل مجموعات التخصص — لا اقتراحات متبقية.</Text>
          </>
        ) : (
          match.suggestions.map(({ group, reasonsEn, reasonsAr }) => (
            <View key={group.id} style={styles.suggestRow}>
              <View style={styles.stepMain}>
                <Text style={styles.stepTitle}>{group.name}</Text>
                <Text style={styles.stepTitleAr}>{group.nameAr}</Text>
                <Text style={styles.stepHint}>
                  {group.lessonCount} pathway lessons · {group.quizCount} quiz set
                  {group.quizCount === 1 ? '' : 's'} · {group.totalPostCount} post
                  {group.totalPostCount === 1 ? '' : 's'} in the feed
                </Text>
                {reasonsEn.map((r) => (
                  <Text key={r} style={styles.stepHint}>
                    • {r}
                  </Text>
                ))}
                {reasonsAr.map((r) => (
                  <Text key={r} style={styles.stepHintAr}>
                    {r}
                  </Text>
                ))}
              </View>
              <Button
                size="sm"
                label="Join"
                onPress={() => onToggleJoinGroup(group.id)}
                accessibilityLabel={`Join ${group.name}`}
              />
            </View>
          ))
        )}
      </Card>

      <Card style={styles.card}>
        <Text style={styles.cardTitle}>Weekly study challenge</Text>
        <Text style={styles.cardTitleAr}>تحدي المذاكرة الأسبوعي</Text>
        <Text style={styles.body}>
          Study on {progress.goal} different days this week (Mon–Sun, from {progress.weekStart}).
          This is a personal challenge on this device only — no leaderboard and no other
          participants are claimed.
        </Text>
        <Text style={styles.bodyAr}>
          ذاكر في {progress.goal} أيام مختلفة هذا الأسبوع. تحدٍّ شخصي على هذا الجهاز فقط — بلا لوحة
          صدارة وبلا مشاركين آخرين.
        </Text>
        {optInLoaded && optIn ? (
          <>
            {progress.empty ? (
              <>
                <Text style={styles.body}>
                  You are in — no study activity recorded yet this week. Your first lesson or quiz
                  today starts the count.
                </Text>
                <Text style={styles.bodyAr}>
                  أنت مشارك — لا نشاط مذاكرة مسجل بعد هذا الأسبوع. أول درس أو اختبار اليوم يبدأ
                  العدّ.
                </Text>
              </>
            ) : (
              <>
                <Text style={styles.body}>
                  {progress.activeDaysThisWeek} of {progress.goal} active days
                  {progress.goalMet ? ' — goal met ✓' : ''} · {progress.quizAttemptsThisWeek} quiz
                  attempt{progress.quizAttemptsThisWeek === 1 ? '' : 's'} this week.
                </Text>
                <Text style={styles.bodyAr}>
                  تقدمك محسوب من أيام نشاطك ومحاولات اختباراتك الحقيقية هذا الأسبوع فقط.
                </Text>
                <View
                  style={styles.track}
                  accessibilityRole="progressbar"
                  accessibilityValue={{
                    min: 0,
                    max: progress.goal,
                    now: Math.min(progress.activeDaysThisWeek, progress.goal),
                  }}
                >
                  <View
                    style={[styles.fill, { width: `${Math.round(progress.fraction * 100)}%` }]}
                  />
                </View>
              </>
            )}
            <Button
              size="sm"
              variant="secondary"
              label="Leave this week's challenge"
              style={styles.stepButton}
              onPress={toggleOptIn}
              accessibilityLabel="Leave this week's study challenge"
            />
          </>
        ) : optInLoaded ? (
          <Button
            size="sm"
            label="Join this week's challenge"
            style={styles.stepButton}
            onPress={toggleOptIn}
            accessibilityLabel="Join this week's study challenge"
          />
        ) : (
          <Text style={styles.body}>Loading your challenge status…</Text>
        )}
      </Card>

      <Card style={styles.card}>
        <Text style={styles.cardTitle}>
          Mentions of you{unreadMentions > 0 ? ` — ${unreadMentions} unread` : ''}
        </Text>
        <Text style={styles.cardTitleAr}>إشارات إليك في منشورات وردود حقيقية</Text>
        {myName.length < 2 ? (
          <>
            <Text style={styles.body}>
              Add your name in your profile first — mentions match the exact text @
              {myName || 'Your Name'} in other members' posts and replies, so without a profile name
              there is nothing honest to match.
            </Text>
            <Text style={styles.bodyAr}>
              أضف اسمك في ملفك أولاً — الإشارات تطابق اسمك بالضبط في منشورات وردود الآخرين.
            </Text>
            <Button
              size="sm"
              variant="secondary"
              label="Open my profile ›"
              style={styles.stepButton}
              onPress={onOpenProfile}
              accessibilityLabel="Open my profile to add your name for mentions"
            />
          </>
        ) : mentions.length === 0 ? (
          <>
            <Text style={styles.body}>
              No mentions yet. When another member's real post or reply on this device contains @
              {myName}, it will appear here. Nothing is invented while the community is still small.
            </Text>
            <Text style={styles.bodyAr}>
              لا إشارات بعد. عندما يحتوي منشور أو رد حقيقي من عضو آخر على @{myName} سيظهر هنا.
            </Text>
          </>
        ) : (
          <>
            {mentions.map((mention) => (
              <View key={mention.id} style={styles.stepRow}>
                <Text style={[styles.stepMark, !mention.read ? styles.stepMarkDone : null]}>
                  {mention.read ? '○' : '●'}
                </Text>
                <View style={styles.stepMain}>
                  <Text style={styles.stepTitle}>
                    {mention.author} mentioned you in a {mention.kind}
                  </Text>
                  <Text style={styles.stepHint}>{mention.postTitle}</Text>
                  <Text style={styles.stepHint}>{mention.snippet}</Text>
                  <View style={styles.actionRow}>
                    <Button
                      size="sm"
                      label="Open in Forum ›"
                      onPress={() => {
                        markMentionsRead([mention.id]);
                        onOpenForum();
                      }}
                      accessibilityLabel={`Open the Forum to see the mention by ${mention.author}`}
                    />
                    {!mention.read ? (
                      <Button
                        size="sm"
                        variant="secondary"
                        label="Mark read"
                        onPress={() => markMentionsRead([mention.id])}
                        accessibilityLabel={`Mark mention by ${mention.author} as read`}
                      />
                    ) : null}
                  </View>
                </View>
              </View>
            ))}
            {unreadMentions > 0 ? (
              <Button
                size="sm"
                variant="secondary"
                label="Mark all mentions read"
                style={styles.stepButton}
                onPress={() => markMentionsRead(mentions.map((m) => m.id))}
                accessibilityLabel="Mark all mentions as read"
              />
            ) : null}
          </>
        )}
      </Card>

      <Card style={styles.card}>
        <Text style={styles.cardTitle}>
          Your community reputation — {reputation.points} points · {reputation.earnedBadgeCount} of{' '}
          {reputation.badges.length} badges earned
        </Text>
        <Text style={styles.cardTitleAr}>سمعتك في المجتمع — من نشاطك الحقيقي فقط</Text>
        <Text style={styles.body}>
          Points come only from your real activity below. There is no rank or leaderboard: this
          device cannot see other learners' totals, so none is claimed.
        </Text>
        <Text style={styles.bodyAr}>
          النقاط من نشاطك الحقيقي فقط. لا ترتيب ولا لوحة صدارة لأن هذا الجهاز لا يرى مجموع الآخرين.
        </Text>
        {reputation.empty ? (
          <Text style={styles.body}>
            No community activity recorded yet — your first post, reply or group join starts your
            reputation.
          </Text>
        ) : null}
        {reputation.breakdown.map((row) => (
          <View key={row.id} style={styles.stepRow}>
            <View style={styles.stepMain}>
              <Text style={styles.stepTitle}>
                {row.labelEn}: {row.count} × {row.pointsEach} = {row.points} points
              </Text>
              <Text style={styles.stepTitleAr}>{row.labelAr}</Text>
            </View>
          </View>
        ))}
        {reputation.badges.map((badge) => (
          <View key={badge.id} style={styles.stepRow}>
            <Text
              style={[styles.stepMark, badge.earned ? styles.stepMarkDone : null]}
              accessibilityLabel={badge.earned ? 'Badge earned' : 'Badge not earned yet'}
            >
              {badge.earned ? '★' : '○'}
            </Text>
            <View style={styles.stepMain}>
              <Text style={[styles.stepTitle, !badge.earned ? styles.stepTitleDone : null]}>
                {badge.titleEn} —{' '}
                {badge.earned ? 'earned ✓' : `${badge.current} of ${badge.target}`}
              </Text>
              <Text style={styles.stepTitleAr}>{badge.titleAr}</Text>
              <Text style={styles.stepHint}>{badge.descriptionEn}</Text>
              <Text style={styles.stepHintAr}>{badge.descriptionAr}</Text>
              <View
                style={styles.track}
                accessibilityRole="progressbar"
                accessibilityValue={{ min: 0, max: badge.target, now: badge.current }}
              >
                <View
                  style={[
                    styles.fill,
                    {
                      width: `${badge.target > 0 ? Math.round((badge.current / badge.target) * 100) : 0}%`,
                    },
                  ]}
                />
              </View>
            </View>
          </View>
        ))}
      </Card>

      <Card style={styles.card}>
        <Text style={styles.cardTitle}>
          Your report queue — {reportSummary.total} report{reportSummary.total === 1 ? '' : 's'} on
          this device
        </Text>
        <Text style={styles.cardTitleAr}>قائمة بلاغاتك على هذا الجهاز</Text>
        <Text style={styles.body}>
          {reportSummary.notSent} not sent · {reportSummary.deliveryUnconfirmed} delivery
          unconfirmed · {reportSummary.sent} sent with recorded proof · {reportSummary.open} open ·{' '}
          {reportSummary.keptHidden} kept hidden. A report is never called sent here without
          recorded proof that a moderator received it.
        </Text>
        <Text style={styles.bodyAr}>
          لا يُسمّى أي بلاغ مُرسلاً هنا بلا دليل مسجل أن مشرفاً استلمه. يمكنك تصدير القائمة بنفسك.
        </Text>
        {reportQueue.length === 0 ? (
          <Text style={styles.body}>
            No reports recorded. If you report a post, it will be listed here with its honest
            delivery state.
          </Text>
        ) : (
          reportQueue.map((item) => (
            <View key={item.postId} style={styles.stepRow}>
              <View style={styles.stepMain}>
                <Text style={styles.stepTitle}>{item.postTitle}</Text>
                <Text style={styles.stepHint}>
                  {item.author} · Reason: {item.reason} ·{' '}
                  {new Date(item.reportedAtISO).toLocaleString()} · Status: {item.status}
                  {item.hidden ? ' · hidden from your feed' : ' · visible in your feed'}
                </Text>
                <Text style={styles.stepHintAr}>{item.reasonAr}</Text>
                <Text style={styles.stepHint}>{item.deliveryLabelEn}</Text>
                <Text style={styles.stepHintAr}>{item.deliveryLabelAr}</Text>
                <View style={styles.actionRow}>
                  {item.status !== 'kept-hidden' ? (
                    <Button
                      size="sm"
                      variant="secondary"
                      label="Keep hidden"
                      onPress={() => forum.setModerationStatus(item.postId, 'kept-hidden')}
                      accessibilityLabel={`Keep reported post ${item.postTitle} hidden`}
                    />
                  ) : null}
                  <Button
                    size="sm"
                    variant="ghost"
                    label="Dismiss report"
                    onPress={() => forum.dismissReport(item.postId)}
                    accessibilityLabel={`Dismiss report for ${item.postTitle} and unhide the post`}
                  />
                </View>
              </View>
            </View>
          ))
        )}
        <Button
          size="sm"
          label="Export report queue"
          style={styles.stepButton}
          disabled={reportQueue.length === 0}
          onPress={() => void exportReportQueue()}
          accessibilityLabel="Export your report queue as a JSON file. Exporting does not send it anywhere."
        />
        {exportMessage ? <Text style={styles.body}>{exportMessage}</Text> : null}
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  noteAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginBottom: SPACING.sm,
  },
  card: { borderColor: COLORS.cyan, marginBottom: SPACING.md },
  cardTitle: { color: COLORS.text, fontSize: FONT_SIZE.md, fontWeight: '800', lineHeight: 21 },
  cardTitleAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: SPACING.xxs,
  },
  body: { color: COLORS.muted, fontSize: FONT_SIZE.sm, lineHeight: 20, marginTop: SPACING.sm },
  bodyAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: SPACING.xxs,
  },
  stepRow: { flexDirection: 'row', gap: SPACING.sm, marginTop: SPACING.md },
  stepMark: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.lg,
    fontWeight: '800',
    width: 24,
    textAlign: 'center',
  },
  stepMarkDone: { color: COLORS.cyan },
  stepMain: { flex: 1, minWidth: 0 },
  stepTitle: { color: COLORS.text, fontSize: FONT_SIZE.md, fontWeight: '700', lineHeight: 21 },
  stepTitleDone: { color: COLORS.muted },
  stepTitleAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: SPACING.xxs,
  },
  stepHint: { color: COLORS.muted, fontSize: FONT_SIZE.sm, lineHeight: 19, marginTop: SPACING.xxs },
  stepHintAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 19,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: SPACING.xxs,
  },
  stepButton: { marginTop: SPACING.sm, alignSelf: 'flex-start' },
  actionRow: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm, marginTop: SPACING.sm },
  suggestRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SPACING.sm,
    marginTop: SPACING.md,
  },
  track: {
    height: 10,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.surface3,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: 'hidden',
    marginTop: SPACING.sm,
  },
  fill: { height: '100%', backgroundColor: COLORS.cyan },
});
