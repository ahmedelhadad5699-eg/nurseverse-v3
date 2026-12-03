/**
 * NurseVerse V3 — Notifications screen.
 *
 * Mirrors the reference Notifications screen (filter chips + a list
 * of notification rows with icon, title, body, time, unread dot and
 * chevron) in the locked navy/cyan theme, but every row is derived
 * from real state by the Notification agent
 * (src/agents/notificationAgent.ts) — due reviews, streak at risk,
 * milestones reached, new specialty tracks, weakest quiz to retry.
 * There are no messages from other people, no community likes, no
 * group updates and no app-update rows here, because none of those
 * exist in this offline app: the reference's "Dr. Amina Khaled",
 * "Ahmed Tarek joined", "Omar Ali liked your post" and similar rows
 * are demo data and are deliberately NOT reproduced.
 *
 * Read/unread is stored on the device (AsyncStorage) as a set of
 * notification ids; "Mark all read" marks exactly the notifications
 * currently listed. Tapping a row marks it read and opens its real
 * destination (due review → that deck in review mode, streak →
 * Home, milestone → Learn, new track → that track, quiz → QuizRunner).
 *
 * Route (for the integrator — this file does not register itself):
 *   Notifications: undefined
 */

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { NavigationProp } from '@react-navigation/native';
import type { RootStackParamList, TabParamList } from '../navigation/types';
import { ALL_DECKS, ALL_LESSONS } from '../data/catalog';
import { useProgressOptional } from '../state/ProgressContext';
import { dayString } from '../agents/studyCoach';
import {
  NOTIFICATION_READ_KEY,
  SPECIALTY_OPENED_KEY,
  buildNotifications,
  filterCounts,
  filterNotifications,
  notificationDayLabel,
  unreadCount,
} from '../agents/notificationAgent';
import type { AppNotification, NotificationFilter } from '../agents/notificationAgent';
import { COLORS, FONT_SIZE, RADIUS, SPACING } from '../theme';
import Card from '../components/Card';
import Chip from '../components/Chip';
import EmptyState from '../components/EmptyState';
import ScreenShell from '../components/ScreenShell';

type NotificationsNavigation = NavigationProp<
  RootStackParamList &
    TabParamList & {
      StudyPlan: { weekOffset?: number } | undefined;
      Messages: undefined;
      Notifications: undefined;
    }
>;

interface NotificationsScreenProps {
  navigation?: NotificationsNavigation;
}

const KIND_STYLE: Record<AppNotification['kind'], { mark: string; color: string }> = {
  review: { mark: '◐', color: COLORS.cyan },
  streak: { mark: '◷', color: COLORS.warning },
  milestone: { mark: '★', color: COLORS.success },
  specialty: { mark: '✦', color: COLORS.cyan },
  quiz: { mark: '▣', color: COLORS.cyanSoft },
};

const FILTERS: { id: NotificationFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'reminders', label: 'Reminders' },
  { id: 'milestones', label: 'Milestones' },
  { id: 'new', label: 'New Tracks' },
];

async function loadStringSet(key: string): Promise<Set<string>> {
  try {
    const raw = await AsyncStorage.getItem(key);
    if (!raw) return new Set();
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed)
      ? new Set(parsed.filter((x): x is string => typeof x === 'string'))
      : new Set();
  } catch {
    return new Set();
  }
}

async function saveStringSet(key: string, set: Set<string>): Promise<void> {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(Array.from(set)));
  } catch {
    // Storage unavailable — read state stays in memory only.
  }
}

export default function NotificationsScreen({ navigation }: NotificationsScreenProps) {
  const {
    completedLessonIds,
    quizAttempts,
    activityDays,
    cardReviews,
  } = useProgressOptional();

  const today = dayString(new Date());
  const [filter, setFilter] = useState<NotificationFilter>('all');
  const [readIds, setReadIds] = useState<Set<string>>(new Set());
  const [openedSpecialtyIds, setOpenedSpecialtyIds] = useState<Set<string>>(new Set());
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const [read, opened] = await Promise.all([
        loadStringSet(NOTIFICATION_READ_KEY),
        loadStringSet(SPECIALTY_OPENED_KEY),
      ]);
      if (cancelled) return;
      setReadIds(read);
      setOpenedSpecialtyIds(opened);
      setLoaded(true);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const notifications = useMemo(
    () =>
      buildNotifications({
        decks: ALL_DECKS,
        cardReviews,
        quizAttempts,
        completedLessonIds,
        totalLessons: ALL_LESSONS.length,
        activityDays,
        openedSpecialtyIds,
        today,
      }),
    [cardReviews, quizAttempts, completedLessonIds, activityDays, openedSpecialtyIds, today],
  );

  const counts = useMemo(() => filterCounts(notifications), [notifications]);
  const visible = useMemo(
    () => filterNotifications(notifications, filter),
    [notifications, filter],
  );
  const unread = useMemo(() => unreadCount(notifications, readIds), [notifications, readIds]);

  const persistRead = useCallback((next: Set<string>) => {
    setReadIds(next);
    void saveStringSet(NOTIFICATION_READ_KEY, next);
  }, []);

  const markAllRead = useCallback(() => {
    persistRead(new Set([...readIds, ...notifications.map((n) => n.id)]));
  }, [persistRead, readIds, notifications]);

  const openNotification = useCallback(
    (notification: AppNotification) => {
      const nextRead = new Set(readIds);
      nextRead.add(notification.id);
      persistRead(nextRead);
      // Opening a new-track notification counts as opening that track,
      // so it stops being "new". (SpecialtyDetail itself cannot record
      // this — it is outside this task's files.)
      if (notification.kind === 'specialty' && notification.params?.trackId) {
        const nextOpened = new Set(openedSpecialtyIds);
        nextOpened.add(String(notification.params.trackId));
        setOpenedSpecialtyIds(nextOpened);
        void saveStringSet(SPECIALTY_OPENED_KEY, nextOpened);
      }
      if (notification.route === 'Home') {
        navigation?.navigate('Home');
      } else if (notification.route === 'Learn') {
        navigation?.navigate('Learn');
      } else if (notification.route === 'FlashcardDeck' && notification.params?.deckId) {
        navigation?.navigate('FlashcardDeck', {
          deckId: String(notification.params.deckId),
          reviewOnly: notification.params.reviewOnly === true,
        });
      } else if (notification.route === 'QuizRunner' && notification.params?.setId) {
        navigation?.navigate('QuizRunner', { setId: String(notification.params.setId) });
      } else if (notification.route === 'SpecialtyDetail' && notification.params?.trackId) {
        navigation?.navigate('SpecialtyDetail', { trackId: String(notification.params.trackId) });
      }
    },
    [navigation, readIds, persistRead, openedSpecialtyIds],
  );

  return (
    <ScreenShell
      title="Notifications"
      subtitle={
        loaded
          ? unread > 0
            ? `${unread} unread · from your study activity on this device`
            : 'All caught up · from your study activity on this device'
          : 'From your study activity on this device'
      }
      showBack
      onBack={() => navigation?.goBack()}
      rightAction={
        unread > 0 ? (
          <TouchableOpacity style={styles.markAllButton} onPress={markAllRead}>
            <Text style={styles.markAllText}>Mark all read</Text>
          </TouchableOpacity>
        ) : undefined
      }
    >
      {/* Filter chips (reference: All / Messages / Community / System — here
          the honest equivalents for what this offline app can produce). */}
      <View style={styles.chipsRow}>
        {FILTERS.map((f) => (
          <Chip
            key={f.id}
            label={`${f.label} (${counts[f.id]})`}
            selected={filter === f.id}
            onPress={() => setFilter(f.id)}
          />
        ))}
      </View>

      {visible.length === 0 ? (
        <EmptyState
          title="No notifications yet"
          message="No notifications yet — finish a lesson or review cards and reminders will appear here."
          actionLabel="Open Study Plan"
          onAction={() => navigation?.navigate('StudyPlan')}
        />
      ) : (
        visible.map((notification) => {
          const isRead = readIds.has(notification.id);
          const style = KIND_STYLE[notification.kind];
          return (
            <Card
              key={notification.id}
              style={[styles.rowCard, !isRead && styles.rowCardUnread]}
              onPress={() => openNotification(notification)}
            >
              <View style={styles.row}>
                <View style={[styles.iconCircle, { borderColor: style.color }]}>
                  <Text style={[styles.iconMark, { color: style.color }]}>{style.mark}</Text>
                </View>
                <View style={styles.rowText}>
                  <View style={styles.titleRow}>
                    <Text style={[styles.rowTitle, !isRead && styles.rowTitleUnread]}>
                      {notification.title}
                    </Text>
                    {!isRead ? <View style={styles.unreadDot} /> : null}
                  </View>
                  <Text style={styles.rowBody} numberOfLines={2}>
                    {notification.body}
                  </Text>
                  <Text style={styles.rowBodyAr} numberOfLines={1}>
                    {notification.bodyAr}
                  </Text>
                </View>
                <View style={styles.rowRight}>
                  <Text style={styles.rowTime}>
                    {notificationDayLabel(notification.date, today)}
                  </Text>
                  <Text style={styles.chevron}>›</Text>
                </View>
              </View>
            </Card>
          );
        })
      )}

      <Text style={styles.footnote}>
        Notifications are generated on this device from your own progress. Nothing here comes from
        other people or the internet.
      </Text>
      <Text style={styles.footnoteAr}>
        هذه التنبيهات مولّدة على جهازك من تقدّمك أنت. لا شيء هنا يأتي من أشخاص آخرين أو من الإنترنت.
      </Text>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  markAllButton: {
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
  },
  markAllText: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  rowCard: {
    marginBottom: SPACING.sm,
  },
  rowCardUnread: {
    borderColor: COLORS.cyan,
    backgroundColor: COLORS.surface2,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  iconMark: {
    fontSize: 20,
    fontWeight: '800',
  },
  rowText: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rowTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '600',
    flex: 1,
    lineHeight: 21,
  },
  rowTitleUnread: {
    fontWeight: '800',
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.cyan,
    marginLeft: SPACING.sm,
  },
  rowBody: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 19,
    marginTop: 4,
  },
  rowBodyAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 19,
    marginTop: 2,
    textAlign: 'right',
  },
  rowRight: {
    alignItems: 'flex-end',
    marginLeft: SPACING.sm,
  },
  rowTime: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.xs,
  },
  chevron: {
    color: COLORS.cyan,
    fontSize: 20,
    fontWeight: '700',
    marginTop: 2,
  },
  footnote: {
    color: COLORS.mutedDark,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    textAlign: 'center',
    marginTop: SPACING.lg,
  },
  footnoteAr: {
    color: COLORS.mutedDark,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    textAlign: 'center',
    marginTop: 4,
  },
});
