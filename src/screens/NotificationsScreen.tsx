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
import { ScrollView, StyleSheet, Text, TouchableOpacity, View, useWindowDimensions } from 'react-native';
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
import { Ionicons } from '@expo/vector-icons';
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

const KIND_STYLE: Record<AppNotification['kind'], { icon: React.ComponentProps<typeof Ionicons>['name']; color: string }> = {
  review: { icon: 'book-outline', color: '#1E78D8' },
  streak: { icon: 'flame-outline', color: '#E5334B' },
  milestone: { icon: 'trophy-outline', color: '#D9A312' },
  specialty: { icon: 'people-outline', color: '#6B3FD6' },
  quiz: { icon: 'information-circle-outline', color: '#17B6D6' },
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

  const rows = visible;
  const filterX = [194, 338, 475, 612];
  const filterW = [134, 127, 127, 128];
  return (
    <DesignCanvas bg={require('../../assets/design/bg-notifications.jpg')} designW={800} designH={1600} coordScale={CS}>
      <AppShell navigation={navigation as never} current="Notifications" layout={NOTIF_LAYOUT} hideTabBar />
      <Hit x={186} y={22} w={50} h={48} onPress={() => navigation?.goBack?.()} label="Back" />
      {unread > 0 ? (
        <>
          <Box x={400} y={31} w={120} h={30} style={{ borderRadius: 15, borderWidth: 1, borderColor: '#19E3F5', alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ color: '#19E3F5', fontSize: u(12), fontWeight: '700' }}>Mark all read</Text>
          </Box>
          <Hit x={400} y={31} w={120} h={30} onPress={markAllRead} label="Mark all read" />
          <Box x={722} y={26} w={18} h={18} style={{ borderRadius: 9, backgroundColor: '#E5334B', alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ color: '#FFFFFF', fontSize: u(10), fontWeight: '700' }}>{unread > 99 ? '99+' : String(unread)}</Text>
          </Box>
        </>
      ) : null}
      {FILTERS.map((f, i) => {
        const on = filter === f.id;
        return (
          <React.Fragment key={f.id}>
            <Box x={filterX[i]} y={91} w={filterW[i]} h={38} style={{ borderRadius: 19, borderWidth: on ? 0 : 1, borderColor: '#1C4F85', backgroundColor: on ? '#19E3F5' : '#06203F', alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ color: on ? '#02223A' : '#FFFFFF', fontSize: u(14), fontWeight: on ? '700' : '500' }}>{`${f.label} (${counts[f.id]})`}</Text>
            </Box>
            <Hit x={filterX[i]} y={91} w={filterW[i]} h={38} onPress={() => setFilter(f.id)} label={f.label} />
          </React.Fragment>
        );
      })}
      <Box x={186} y={144} w={560} h={1248}>
        <ScrollView showsVerticalScrollIndicator={false} nestedScrollEnabled style={{ flex: 1 }}>
          {rows.length === 0 ? (
            <View style={[cardStyle(false, u(1)), { height: u(150), marginTop: u(2) }]}>
              <Text style={{ color: '#FFFFFF', fontSize: u(16), fontWeight: '700', textAlign: 'center' }}>No notifications yet</Text>
              <Text style={{ color: '#A9C3E0', fontSize: u(13), textAlign: 'center', marginTop: u(8), paddingHorizontal: u(24) }}>
                Finish a lesson or review cards and reminders will appear here.
              </Text>
            </View>
          ) : (
            rows.map((n) => {
              const isRead = readIds.has(n.id);
              const ks = KIND_STYLE[n.kind];
              const abs = (x: number, y: number, w: number) => ({ position: 'absolute' as const, left: u(x - 186), top: u(y), width: u(w) });
              return (
                <TouchableOpacity key={n.id} activeOpacity={0.8} onPress={() => openNotification(n)} accessibilityRole="button" accessibilityLabel={n.title} style={[cardStyle(!isRead, u(1)), { height: u(83), marginTop: u(2), marginBottom: u(4.2) }]}>
                  <View style={[abs(200, 14, 54), { height: u(54), borderRadius: 99, backgroundColor: ks.color, alignItems: 'center', justifyContent: 'center' }]}>
                    <Ionicons name={ks.icon} size={u(28)} color="#FFFFFF" />
                  </View>
                  <View style={[abs(274, 12, 400), { flexDirection: 'row', alignItems: 'center' }]}>
                    <Text numberOfLines={1} style={{ color: '#FFFFFF', fontSize: u(15), fontWeight: '700', flexShrink: 1 }}>{n.title}</Text>
                    {!isRead ? <View style={{ width: u(7), height: u(7), borderRadius: 99, backgroundColor: '#19B8FF', marginLeft: u(8) }} /> : null}
                  </View>
                  <Text numberOfLines={1} style={[abs(274, 36, 420), { color: '#D5E6F8', fontSize: u(12.5) }]}>{n.body}</Text>
                  <Text numberOfLines={1} style={[abs(274, 55, 420), { color: '#A9C3E0', fontSize: u(12), textAlign: 'left' }]}>{n.bodyAr}</Text>
                  <Text style={[abs(560, 12, 150), { color: '#A9C3E0', fontSize: u(12), textAlign: 'right' }]}>{notificationDayLabel(n.date, today)}</Text>
                  <View style={[abs(722, 28, 22), { height: u(24) }]}>
                    <Ionicons name="chevron-forward" size={u(20)} color="#FFFFFF" />
                  </View>
                </TouchableOpacity>
              );
            })
          )}
          <Text style={{ color: '#7F9BBA', fontSize: u(11), textAlign: 'center', marginTop: u(8), marginBottom: u(10) }}>
            Generated on this device from your own progress. Nothing here comes from other people or the internet.
          </Text>
        </ScrollView>
      </Box>
    </DesignCanvas>
  );
}

function cardStyle(unreadRow: boolean, k = 1) {
  return {
    borderRadius: 15 * k,
    borderWidth: 1.4 * k,
    borderColor: unreadRow ? '#256AA8' : '#1B4F86',
    backgroundColor: unreadRow ? '#082B55' : '#071F3F',
    justifyContent: 'center' as const,
  };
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
