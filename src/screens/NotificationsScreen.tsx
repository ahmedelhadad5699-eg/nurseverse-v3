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

import PageShell from '../ui/PageShell';
import { Glass, Pill as PillK, UI } from '../ui/kit2';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { NavigationProp } from '@react-navigation/native';
import type { RootStackParamList, TabParamList } from '../navigation/types';
import { DECK_INDEX, TOTAL_LESSONS } from '../data/lessonIndex';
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
import { COLORS, FONT_SIZE, RADIUS, SPACING, CATEGORY, cyanAlpha } from '../theme';
import Ionicons from '@expo/vector-icons/Ionicons';
import Button from '../components/Button';
import DesignCanvas, { Box, DText, Hit } from '../components/DesignCanvas';
import AppShell, { NOTIF_LAYOUT } from '../components/AppShell';

const CS = 1.0554;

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

const KIND_STYLE: Record<
  AppNotification['kind'],
  { icon: React.ComponentProps<typeof Ionicons>['name']; color: string }
> = {
  review: { icon: 'book-outline', color: CATEGORY.blue },
  streak: { icon: 'flame-outline', color: COLORS.badgeDanger },
  milestone: { icon: 'trophy-outline', color: COLORS.warning },
  specialty: { icon: 'people-outline', color: CATEGORY.violet },
  quiz: { icon: 'information-circle-outline', color: COLORS.cyanSoft },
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
  const { width: winW } = useWindowDimensions();
  const u = (n: number) => n * (Math.min(winW, 480) / 800) * CS;
  const { completedLessonIds, quizAttempts, activityDays, cardReviews, reviewItems } =
    useProgressOptional();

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
        decks: DECK_INDEX,
        cardReviews,
        quizAttempts,
        completedLessonIds,
        totalLessons: TOTAL_LESSONS,
        activityDays,
        openedSpecialtyIds,
        today,
        // Phase 22: Smart Review dues belong here too — they were
        // built by the agent but never passed in, so they never showed.
        reviewItems,
      }),
    [
      cardReviews,
      quizAttempts,
      completedLessonIds,
      activityDays,
      openedSpecialtyIds,
      today,
      reviewItems,
    ],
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
      } else if (notification.route === 'Review') {
        navigation?.navigate('Review' as never);
      } else if (notification.route === 'SpecialtyDetail' && notification.params?.trackId) {
        navigation?.navigate('SpecialtyDetail', { trackId: String(notification.params.trackId) });
      }
    },
    [navigation, readIds, persistRead, openedSpecialtyIds],
  );

  const rows = visible;
  return (
    <PageShell title="Notifications" navigation={navigation} current="Notifications">
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: SPACING.sm, paddingBottom: SPACING.md }}
        style={{ flex: 1 }}
      >
        {FILTERS.map((f) => (
          <Pressable
            key={f.id}
            onPress={() => setFilter(f.id)}
            accessibilityRole="button"
            accessibilityLabel={`${f.label}, ${counts[f.id]} notifications`}
            accessibilityState={{ selected: filter === f.id }}
            style={{ minHeight: 44, justifyContent: 'center' }}
          >
            <PillK on={filter === f.id} label={`${f.label} (${counts[f.id]})`} />
          </Pressable>
        ))}
      </ScrollView>
      {unread > 0 ? (
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: SPACING.md,
          }}
        >
          <Text style={{ color: UI.muted, fontSize: FONT_SIZE.sm }}>{`${unread} unread`}</Text>
          <Button variant="ghost" size="sm" label="Mark all read" onPress={markAllRead} />
        </View>
      ) : null}
      {rows.length === 0 ? (
        <Glass style={{ padding: SPACING.xl, alignItems: 'center' }}>
          <Text style={{ color: UI.text, fontSize: FONT_SIZE.md, fontWeight: '800' }}>
            No notifications yet
          </Text>
          <Text
            style={{
              color: UI.muted,
              fontSize: FONT_SIZE.sm,
              textAlign: 'center',
              marginTop: SPACING.sm,
            }}
          >
            Finish a lesson or review cards and reminders will appear here.
          </Text>
        </Glass>
      ) : (
        rows.map((n) => {
          const isRead = readIds.has(n.id);
          const ks = KIND_STYLE[n.kind];
          return (
            <Pressable
              key={n.id}
              onPress={() => openNotification(n)}
              accessibilityRole="button"
              accessibilityLabel={`${isRead ? '' : 'Unread. '}${n.title}. ${n.body}`}
              style={{ marginBottom: SPACING.md }}
            >
              <Glass
                style={{
                  padding: SPACING.md,
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: SPACING.md,
                  borderColor: isRead ? undefined : cyanAlpha(0.45),
                }}
              >
                <View
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: RADIUS.card,
                    backgroundColor: ks.color,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Ionicons name={ks.icon} size={22} color={COLORS.white} />
                </View>
                <View style={{ flex: 1, minWidth: 0 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', minWidth: 0 }}>
                    {/* 2 lines: at 320dp every "Review due: …" title ellipsised on one. */}
                    <Text
                      numberOfLines={2}
                      style={{
                        color: UI.text,
                        fontSize: FONT_SIZE.md,
                        lineHeight: 21,
                        fontWeight: '800',
                        flexShrink: 1,
                        minWidth: 0,
                      }}
                    >
                      {n.title}
                    </Text>
                    {!isRead ? (
                      <View
                        style={{
                          width: 7,
                          height: 7,
                          borderRadius: 4,
                          backgroundColor: COLORS.cyan,
                          marginLeft: SPACING.sm,
                        }}
                      />
                    ) : null}
                  </View>
                  <Text
                    numberOfLines={2}
                    style={{
                      color: COLORS.textSoft,
                      fontSize: FONT_SIZE.sm,
                      marginTop: SPACING.xxs,
                    }}
                  >
                    {n.body}
                  </Text>
                  <Text
                    numberOfLines={2}
                    style={{
                      color: UI.muted,
                      fontSize: FONT_SIZE.sm,
                      lineHeight: 20,
                      textAlign: 'right',
                      writingDirection: 'rtl',
                      marginTop: SPACING.xxs,
                    }}
                  >
                    {n.bodyAr}
                  </Text>
                  <Text style={{ color: UI.muted, fontSize: FONT_SIZE.xs, marginTop: SPACING.xs }}>
                    {notificationDayLabel(n.date, today)}
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={UI.muted} />
              </Glass>
            </Pressable>
          );
        })
      )}
      <Text
        style={{
          color: COLORS.mutedDark,
          fontSize: FONT_SIZE.xs,
          textAlign: 'center',
          marginTop: SPACING.sm,
        }}
      >
        Generated on this device from your own progress. Nothing here comes from other people or the
        internet.
      </Text>
    </PageShell>
  );
}

function cardStyle(unreadRow: boolean, k = 1) {
  return {
    borderRadius: 15 * k,
    borderWidth: 1.4 * k,
    borderColor: unreadRow ? CATEGORY.blue : CATEGORY.blue,
    backgroundColor: unreadRow ? COLORS.surface2 : COLORS.surface2,
    justifyContent: 'center' as const,
  };
}

const styles = StyleSheet.create({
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
    borderRadius: RADIUS.card,
    borderWidth: 1,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  iconMark: {
    fontSize: FONT_SIZE.xl,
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
    marginTop: SPACING.xs,
  },
  rowBodyAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    marginTop: SPACING.xxs,
    textAlign: 'right',
    writingDirection: 'rtl',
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
    fontSize: FONT_SIZE.xl,
    fontWeight: '700',
    marginTop: SPACING.xxs,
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
    marginTop: SPACING.xs,
  },
});
