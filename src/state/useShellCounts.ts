import { useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { DECK_INDEX, TOTAL_LESSONS } from '../data/lessonIndex';
import { useProgressOptional } from './ProgressContext';
import { dayString } from '../agents/studyCoach';
import {
  NOTIFICATION_READ_KEY,
  SPECIALTY_OPENED_KEY,
  buildNotifications,
  unreadCount,
} from '../agents/notificationAgent';

async function loadSet(key: string): Promise<Set<string>> {
  try {
    const raw = await AsyncStorage.getItem(key);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed)
      ? new Set(parsed.filter((x): x is string => typeof x === 'string'))
      : new Set();
  } catch {
    return new Set();
  }
}

/**
 * Real unread count for the sidebar badges (Messages and Notifications
 * both read the same derived notification set, so they share the number).
 * `tick` re-reads storage, e.g. when a screen regains focus.
 */
export function useShellCounts(tick = 0): { unread: number } {
  const { completedLessonIds, quizAttempts, activityDays, cardReviews, reviewItems } =
    useProgressOptional();
  const [readIds, setReadIds] = useState<Set<string>>(new Set());
  const [opened, setOpened] = useState<Set<string>>(new Set());
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const [r, o] = await Promise.all([
        loadSet(NOTIFICATION_READ_KEY),
        loadSet(SPECIALTY_OPENED_KEY),
      ]);
      if (!cancelled) {
        setReadIds(r);
        setOpened(o);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [tick]);
  const today = dayString(new Date());
  const unread = useMemo(
    () =>
      unreadCount(
        buildNotifications({
          decks: DECK_INDEX,
          cardReviews,
          quizAttempts,
          completedLessonIds,
          totalLessons: TOTAL_LESSONS,
          activityDays,
          openedSpecialtyIds: opened,
          today,
          reviewItems,
        }),
        readIds,
      ),
    [
      cardReviews,
      quizAttempts,
      completedLessonIds,
      activityDays,
      opened,
      today,
      readIds,
      reviewItems,
    ],
  );
  return { unread };
}
