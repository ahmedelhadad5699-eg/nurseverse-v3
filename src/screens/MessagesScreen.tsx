/**
 * NurseVerse V3 — Messages screen.
 *
 * Mirrors the reference Messages screen's structure (filter chips,
 * search, conversation list, thread view with bubbles and a composer)
 * in the locked navy/cyan theme — but with honest, local-only content:
 *
 * - "Study Coach": reminders generated on this device by the
 *   Notification agent (due reviews, streak warnings, milestones,
 *   weakest quiz). The coach cannot reply; its bubbles open the real
 *   destination instead.
 * - "NurseVerse": new specialty tracks from the same agent.
 * - "My Notes": the user's own notes to themselves, stored on this
 *   device in AsyncStorage. Compose, list, delete.
 *
 * There are NO other people here: the reference's "Dr. Amina Khaled",
 * "Study Group – Pharmacology", "Ahmed Tarek" and all other chats are
 * demo data and are deliberately NOT reproduced — no fake users, no
 * invented conversations, no unread counts from nobody. The screen
 * says so in plain language at the top.
 *
 * Read state is shared with the Notifications screen (the same
 * AsyncStorage key), so reading a coach message here clears its
 * notification badge there, and vice versa.
 *
 * Route (for the integrator — this file does not register itself):
 *   Messages: undefined
 */

import { DetailFrame } from '../ui/PageShell';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { NavigationProp } from '@react-navigation/native';
import type { RootStackParamList, TabParamList } from '../navigation/types';
import { DECK_INDEX, TOTAL_LESSONS } from '../data/catalog-index';
import { useProgressOptional } from '../state/ProgressContext';
import { dayString } from '../agents/studyCoach';
import {
  NOTIFICATION_READ_KEY,
  SPECIALTY_OPENED_KEY,
  buildNotifications,
  notificationDayLabel,
  unreadCount,
} from '../agents/notificationAgent';
import type { AppNotification } from '../agents/notificationAgent';
import { COLORS, FONT_SIZE, RADIUS, SPACING, sharedStyles } from '../theme';
import Card from '../components/Card';
import Chip from '../components/Chip';
import EmptyState from '../components/EmptyState';
import ScreenShell from '../components/ScreenShell';
import SearchBar from '../components/SearchBar';

type MessagesNavigation = NavigationProp<
  RootStackParamList &
    TabParamList & {
      StudyPlan: { weekOffset?: number } | undefined;
      Messages: undefined;
      Notifications: undefined;
    }
>;

interface MessagesScreenProps {
  navigation?: MessagesNavigation;
}

/** AsyncStorage key for the user's own notes. */
const NOTES_KEY = '@nurseverse/messages/notes/v1';

interface SelfNote {
  id: string;
  body: string;
  /** ISO timestamp of when the note was written. */
  createdAt: string;
  /** 'YYYY-MM-DD' of createdAt. */
  date: string;
}

type ThreadId = 'coach' | 'nurseverse' | 'notes';
type FilterId = 'all' | 'coach' | 'notes';

const FILTERS: { id: FilterId; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'coach', label: 'Coach' },
  { id: 'notes', label: 'My Notes' },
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
    // Storage unavailable — state stays in memory only.
  }
}

function parseNotes(raw: string | null): SelfNote[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (n): n is SelfNote =>
        typeof n === 'object' &&
        n !== null &&
        typeof (n as SelfNote).id === 'string' &&
        typeof (n as SelfNote).body === 'string' &&
        typeof (n as SelfNote).createdAt === 'string' &&
        typeof (n as SelfNote).date === 'string',
    );
  } catch {
    return [];
  }
}

export function MessagesDetail({ navigation }: MessagesScreenProps) {
  const {
    completedLessonIds,
    quizAttempts,
    activityDays,
    cardReviews,
  } = useProgressOptional();

  const today = dayString(new Date());
  const [filter, setFilter] = useState<FilterId>('all');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<ThreadId | null>(null);
  const [readIds, setReadIds] = useState<Set<string>>(new Set());
  const [openedSpecialtyIds, setOpenedSpecialtyIds] = useState<Set<string>>(new Set());
  const [notes, setNotes] = useState<SelfNote[]>([]);
  const [draft, setDraft] = useState('');

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const [read, opened, rawNotes] = await Promise.all([
        loadStringSet(NOTIFICATION_READ_KEY),
        loadStringSet(SPECIALTY_OPENED_KEY),
        AsyncStorage.getItem(NOTES_KEY).catch(() => null),
      ]);
      if (cancelled) return;
      setReadIds(read);
      setOpenedSpecialtyIds(opened);
      setNotes(parseNotes(rawNotes));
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
      }),
    [cardReviews, quizAttempts, completedLessonIds, activityDays, openedSpecialtyIds, today],
  );

  const coachMessages = useMemo(
    () => notifications.filter((n) => n.kind !== 'specialty'),
    [notifications],
  );
  const systemMessages = useMemo(
    () => notifications.filter((n) => n.kind === 'specialty'),
    [notifications],
  );
  const coachUnread = useMemo(
    () => unreadCount(coachMessages, readIds),
    [coachMessages, readIds],
  );
  const systemUnread = useMemo(
    () => unreadCount(systemMessages, readIds),
    [systemMessages, readIds],
  );

  const persistRead = useCallback((next: Set<string>) => {
    setReadIds(next);
    void saveStringSet(NOTIFICATION_READ_KEY, next);
  }, []);

  const markRead = useCallback(
    (ids: string[]) => {
      persistRead(new Set([...readIds, ...ids]));
    },
    [persistRead, readIds],
  );

  const openNotification = useCallback(
    (notification: AppNotification) => {
      markRead([notification.id]);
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
    [markRead, navigation, openedSpecialtyIds],
  );

  const openThread = useCallback(
    (thread: ThreadId) => {
      // Opening a thread means its messages have been seen.
      if (thread === 'coach') markRead(coachMessages.map((m) => m.id));
      if (thread === 'nurseverse') markRead(systemMessages.map((m) => m.id));
      setSelected(thread);
    },
    [markRead, coachMessages, systemMessages],
  );

  const persistNotes = useCallback((next: SelfNote[]) => {
    setNotes(next);
    AsyncStorage.setItem(NOTES_KEY, JSON.stringify(next)).catch(() => {
      // Storage unavailable — notes stay in memory only.
    });
  }, []);

  const saveNote = useCallback(() => {
    const body = draft.trim();
    if (body.length === 0) return;
    const now = new Date();
    const note: SelfNote = {
      id: `${now.getTime()}-${Math.floor(Math.random() * 100000)}`,
      body,
      createdAt: now.toISOString(),
      date: dayString(now),
    };
    persistNotes([note, ...notes]);
    setDraft('');
  }, [draft, notes, persistNotes]);

  const deleteNote = useCallback(
    (id: string) => {
      persistNotes(notes.filter((n) => n.id !== id));
    },
    [notes, persistNotes],
  );

  const latestNote = notes[0];
  const latestCoach = coachMessages[0];
  const latestSystem = systemMessages[0];

  const threads: {
    id: ThreadId;
    title: string;
    initials: string;
    preview: string;
    previewAr?: string;
    time: string;
    unread: number;
    filterId: FilterId;
  }[] = [
    {
      id: 'coach',
      title: 'Study Coach',
      initials: 'SC',
      preview: latestCoach
        ? latestCoach.body
        : 'No reminders right now — finish a lesson or review cards and I will remind you here.',
      previewAr: latestCoach ? latestCoach.bodyAr : undefined,
      time: latestCoach ? notificationDayLabel(latestCoach.date, today) : '',
      unread: coachUnread,
      filterId: 'coach',
    },
    {
      id: 'nurseverse',
      title: 'NurseVerse',
      initials: 'NV',
      preview: latestSystem
        ? latestSystem.body
        : 'No new tracks right now — you have seen all 6 specialty tracks.',
      previewAr: latestSystem ? latestSystem.bodyAr : undefined,
      time: latestSystem ? notificationDayLabel(latestSystem.date, today) : '',
      unread: systemUnread,
      filterId: 'coach',
    },
    {
      id: 'notes',
      title: 'My Notes',
      initials: '✎',
      preview: latestNote ? latestNote.body : 'No notes yet — write your first note to yourself.',
      time: latestNote ? notificationDayLabel(latestNote.date, today) : '',
      unread: 0,
      filterId: 'notes',
    },
  ];

  const visibleThreads = threads.filter((t) => {
    if (filter !== 'all' && t.filterId !== filter) return false;
    const q = query.trim().toLowerCase();
    if (q.length === 0) return true;
    return (
      t.title.toLowerCase().includes(q) ||
      t.preview.toLowerCase().includes(q)
    );
  });

  // Thread view (oldest first, like a chat).
  const threadMessages =
    selected === 'coach'
      ? [...coachMessages].reverse()
      : selected === 'nurseverse'
        ? [...systemMessages].reverse()
        : [];

  const title =
    selected === 'coach'
      ? 'Study Coach'
      : selected === 'nurseverse'
        ? 'NurseVerse'
        : selected === 'notes'
          ? 'My Notes'
          : 'Messages';
  const subtitle =
    selected === 'coach'
      ? 'Reminders from your on-device coach — it cannot reply.'
      : selected === 'nurseverse'
        ? 'New content on this device.'
        : selected === 'notes'
          ? 'Notes to yourself, stored only on this device.'
          : 'Your on-device coach and your own notes. No chats with other people.';

  return (
    <ScreenShell
      title={title}
      subtitle={subtitle}
      showBack
      onBack={() => {
        if (selected) setSelected(null);
        else navigation?.goBack();
      }}
    >
      {selected === null ? (
        <>
          {/* Honesty label (required): what Messages is and is not. */}
          <Card style={styles.noticeCard}>
            <Text style={styles.noticeTitle}>Messages here are from your on-device coach and your own notes.</Text>
            <Text style={styles.noticeBody}>
              There is no chat with other people in this app — nothing is sent anywhere.
            </Text>
            <Text style={styles.noticeBodyAr}>
              الرسائل هنا من مدرب المذاكرة على جهازك ومن ملاحظاتك أنت. لا توجد محادثات مع أشخاص آخرين في هذا التطبيق — ولا يُرسَل أي شيء إلى أي مكان.
            </Text>
          </Card>

          {/* Filter chips + search (reference: All / Direct / Groups + search). */}
          <View style={styles.chipsRow}>
            {FILTERS.map((f) => (
              <Chip
                key={f.id}
                label={f.label}
                selected={filter === f.id}
                onPress={() => setFilter(f.id)}
              />
            ))}
          </View>
          <SearchBar value={query} onChangeText={setQuery} placeholder="Search messages..." />

          {visibleThreads.length === 0 ? (
            <EmptyState
              title="Nothing matches"
              message="No conversation matches that search."
            />
          ) : (
            visibleThreads.map((thread) => (
              <Card key={thread.id} style={styles.threadCard} onPress={() => openThread(thread.id)}>
                <View style={styles.threadRow}>
                  <View style={styles.avatar}>
                    <Text style={styles.avatarText}>{thread.initials}</Text>
                  </View>
                  <View style={styles.threadText}>
                    <View style={styles.threadTitleRow}>
                      <Text style={styles.threadTitle}>{thread.title}</Text>
                      {thread.unread > 0 ? (
                        <View style={styles.unreadBadge}>
                          <Text style={styles.unreadBadgeText}>{thread.unread}</Text>
                        </View>
                      ) : null}
                    </View>
                    <Text style={styles.threadPreview} numberOfLines={2}>
                      {thread.preview}
                    </Text>
                  </View>
                  <View style={styles.threadRight}>
                    {thread.time ? <Text style={styles.threadTime}>{thread.time}</Text> : null}
                    <Text style={styles.chevron}>›</Text>
                  </View>
                </View>
              </Card>
            ))
          )}
        </>
      ) : selected === 'notes' ? (
        <>
          {/* Composer: a note to yourself. */}
          <TextInput
            style={[sharedStyles.input, styles.composer]}
            value={draft}
            onChangeText={setDraft}
            placeholder="Write a note to yourself..."
            placeholderTextColor={COLORS.mutedDark}
            multiline
            returnKeyType="done" accessibilityLabel="Write a note to yourself..." />
          <TouchableOpacity
            style={[sharedStyles.primaryButton, styles.saveButton]}
            onPress={saveNote}
            disabled={draft.trim().length === 0} accessibilityRole="button" accessibilityState={{ disabled: !!(draft.trim().length === 0) }}>
            <Text style={sharedStyles.primaryButtonText}>Save note</Text>
          </TouchableOpacity>
          <Text style={styles.notesHint}>
            Notes stay on this device. Only you can see them.
          </Text>
          <Text style={styles.notesHintAr}>ملاحظاتك تبقى على جهازك. أنت فقط من يراها.</Text>

          {notes.length === 0 ? (
            <EmptyState
              title="No notes yet"
              message="Write your first note to yourself above — a reminder, a summary, anything you want to keep."
            />
          ) : (
            notes.map((note) => (
              <Card key={note.id} style={styles.noteCard}>
                <Text style={styles.noteBody}>{note.body}</Text>
                <View style={styles.noteFooter}>
                  <Text style={styles.noteDate}>
                    {notificationDayLabel(note.date, today)}
                  </Text>
                  <TouchableOpacity onPress={() => deleteNote(note.id)} accessibilityRole="button">
                    <Text style={styles.deleteText}>Delete</Text>
                  </TouchableOpacity>
                </View>
              </Card>
            ))
          )}
        </>
      ) : (
        <>
          {/* Coach / NurseVerse thread: bubbles, oldest first. */}
          {threadMessages.length === 0 ? (
            <EmptyState
              title={selected === 'coach' ? 'No reminders yet' : 'Nothing new right now'}
              message={
                selected === 'coach'
                  ? 'Finish a lesson or review cards and your Study Coach will leave reminders here.'
                  : 'You have seen all 6 specialty tracks. New tracks will appear here when they are added.'
              }
            />
          ) : (
            threadMessages.map((message) => (
              <View key={message.id} style={styles.bubble}>
                <Text style={styles.bubbleTitle}>{message.title}</Text>
                <Text style={styles.bubbleBody}>{message.body}</Text>
                <Text style={styles.bubbleBodyAr}>{message.bodyAr}</Text>
                <View style={styles.bubbleFooter}>
                  <Text style={styles.bubbleTime}>
                    {notificationDayLabel(message.date, today)}
                  </Text>
                  <TouchableOpacity onPress={() => openNotification(message)} accessibilityRole="button">
                    <Text style={styles.bubbleOpen}>Open ›</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))
          )}
          <Text style={styles.threadFootnote}>
            {selected === 'coach'
              ? 'The Study Coach runs on this device and reminds you from your own progress. It cannot reply.'
              : 'Specialty tracks are part of the app. Opening one marks it as seen.'}
          </Text>
        </>
      )}
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  noticeCard: {
    borderColor: COLORS.cyan,
    backgroundColor: COLORS.surface2,
    marginBottom: SPACING.lg,
  },
  noticeTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '800',
    lineHeight: 21,
  },
  noticeBody: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    marginTop: SPACING.xs,
  },
  noticeBodyAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    marginTop: 4,
    textAlign: 'right',
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  threadCard: {
    marginBottom: SPACING.sm,
  },
  threadRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface2,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  avatarText: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.md,
    fontWeight: '800',
  },
  threadText: {
    flex: 1,
  },
  threadTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  threadTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '800',
  },
  unreadBadge: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: COLORS.cyan,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
    marginLeft: SPACING.sm,
  },
  unreadBadgeText: {
    color: COLORS.background,
    fontSize: FONT_SIZE.xs,
    fontWeight: '800',
  },
  threadPreview: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 19,
    marginTop: 4,
  },
  threadRight: {
    alignItems: 'flex-end',
    marginLeft: SPACING.sm,
  },
  threadTime: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.xs,
  },
  chevron: {
    color: COLORS.cyan,
    fontSize: 20,
    fontWeight: '700',
    marginTop: 2,
  },
  composer: {
    minHeight: 72,
    textAlignVertical: 'top',
  },
  saveButton: {
    marginTop: SPACING.sm,
    opacity: 1,
  },
  notesHint: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    marginTop: SPACING.sm,
  },
  notesHintAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    marginTop: 2,
    textAlign: 'right',
  },
  noteCard: {
    marginTop: SPACING.md,
  },
  noteBody: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    lineHeight: 22,
  },
  noteFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: SPACING.sm,
  },
  noteDate: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
  },
  deleteText: {
    color: COLORS.dangerText,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
  },
  bubble: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    marginBottom: SPACING.sm,
    marginRight: SPACING.xxxl,
  },
  bubbleTitle: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.md,
    fontWeight: '800',
    lineHeight: 21,
  },
  bubbleBody: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    lineHeight: 22,
    marginTop: SPACING.xs,
  },
  bubbleBodyAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    marginTop: 4,
    textAlign: 'right',
  },
  bubbleFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: SPACING.sm,
  },
  bubbleTime: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.xs,
  },
  bubbleOpen: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
  },
  threadFootnote: {
    color: COLORS.mutedDark,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    textAlign: 'center',
    marginTop: SPACING.lg,
  },
});


export default function MessagesScreen({ navigation }: MessagesScreenProps) {
  return (
    <DetailFrame title="Messages" navigation={navigation} current="Messages">
      <MessagesDetail navigation={navigation} />
    </DetailFrame>
  );
}
