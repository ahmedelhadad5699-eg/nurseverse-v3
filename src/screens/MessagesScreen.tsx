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
            returnKeyType="done"
          />
          <TouchableOpacity
            style={[sharedStyles.primaryButton, styles.saveButton]}
            onPress={saveNote}
            disabled={draft.trim().length === 0}
          >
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
                  <TouchableOpacity onPress={() => deleteNote(note.id)}>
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
                  <TouchableOpacity onPress={() => openNotification(message)}>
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
    color: COLORS.danger,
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

// ---------------------------------------------------------------------------
// Design 07 (Messages), laid out 1:1 on the owner's artwork. The three first
// rows are real (Study Coach, NurseVerse, My Notes) and the chat pane shows
// their real messages. The other rows are the mockup's own conversations,
// kept for the look and marked "Sample": they have no unread counts and
// opening one says plainly that chats with other people are not in this app.
// Reading a coach thread marks it read, the same as the detailed screen.
// ---------------------------------------------------------------------------
import DesignCanvas, { Box, DText, DInput, Hit, useDesign } from '../components/DesignCanvas';
import DesignShell from '../components/DesignShell';
import { DesignList } from '../components/DesignList';
import { Ionicons } from '@expo/vector-icons';

const K = 1.0554;
const kx = (n: number) => n * K;
const SHELL_07 = {
  items: [169, 210, 252, 292, 336, 380, 424, 467, 511, 557, 601, 651, 702, 748].map((y, i) => ({
    y: Math.round(y * K),
    ...([{ tab: 'Home' }, { tab: 'Learn' }, { stack: 'Specialties' }, { tab: 'Quizzes' }, { stack: 'ClinicalCases' },
      { stack: 'SimulationLab' }, { stack: 'Store' }, { stack: 'Forum' }, { stack: 'DoctorChannels' }, { stack: 'Community' },
      { stack: 'Library' }, { stack: 'Messages' }, { stack: 'Notifications' }, { stack: 'Settings' }][i] as object),
  })),
  tabs: [
    { x: 229, tab: 'Home', label: 'Home' }, { x: 324, tab: 'Learn', label: 'Learn' }, { x: 415, stack: 'Store', label: 'Store' },
    { x: 505, stack: 'Forum', label: 'Forum' }, { x: 604, stack: 'Community', label: 'Community' }, { x: 700, tab: 'More', label: 'More' },
  ].map((t) => ({ ...t, x: Math.round(t.x * K) })),
  sidebarW: Math.round(172 * K), itemH: 46, badgeX: Math.round(150 * K), badgeYs: [Math.round(651 * K), Math.round(702 * K)], badgeR: 14,
  user: { nameX: 72, nameY: 968, roleY: 985, avatarX: 36, avatarY: 985, w: 100, cardY: 961, cardH: 47, size: 12 },
  logoutY: Math.round(992 * K), tabY: 1460, tabH: 80, current: 'Messages',
};

interface SampleChat { name: string; preview: string; time: string; group: boolean }
const SAMPLE_CHATS: SampleChat[] = [
  { name: 'Dr. Amina Khaled', preview: "That's great! Let me know if you need any help with the case.", time: '10:24 AM', group: false },
  { name: 'Study Group - Pharmacology', preview: 'Omar Ali: I uploaded the new summary notes. Check it out!', time: '10:12 AM', group: true },
  { name: 'Ahmed Tarek', preview: 'Are you available for the study session tonight?', time: '9:48 AM', group: false },
  { name: 'Nursing Buddies', preview: 'Lina Mostafa: Good morning everyone!', time: '9:23 AM', group: true },
  { name: 'Fatma Hassan', preview: 'Thank you so much for your support! It really means a lot.', time: '8:56 AM', group: false },
  { name: 'Omar Ali', preview: "Perfect! I'll send you the file in a few minutes.", time: '8:41 AM', group: false },
  { name: 'Aya Mohammed', preview: 'Can you share the latest clinical guidelines?', time: 'Yesterday', group: false },
  { name: 'Nursing Exam Support', preview: 'Rana: The next quiz is now available. Good luck!', time: 'Yesterday', group: true },
  { name: 'Clinical Rotation Team', preview: "Hassan: Tomorrow's briefing is at 8 AM. Don't be late.", time: 'Yesterday', group: true },
  { name: 'Lina Mostafa', preview: 'I attached the assignment file. Let me know if you need…', time: 'Mon', group: false },
  { name: 'Abdullah Saad', preview: 'Thanks for the help earlier!', time: 'Mon', group: false },
  { name: 'Nursing Career', preview: 'New job opportunities are now available. Check the career…', time: 'Sun', group: true },
  { name: 'Sara Ibrahim', preview: 'Good luck with your exam! You can do it!', time: 'Sun', group: false },
  { name: 'Community Support', preview: 'Welcome to the community! Feel free to ask anything.', time: 'Sat', group: true },
];
const AV_SRC = [
  require('../../assets/design/msg-av-01.jpg'), require('../../assets/design/msg-av-02.jpg'), require('../../assets/design/msg-av-03.jpg'),
  require('../../assets/design/msg-av-04.jpg'), require('../../assets/design/msg-av-05.jpg'), require('../../assets/design/msg-av-06.jpg'),
  require('../../assets/design/msg-av-07.jpg'), require('../../assets/design/msg-av-08.jpg'), require('../../assets/design/msg-av-09.jpg'),
  require('../../assets/design/msg-av-10.jpg'), require('../../assets/design/msg-av-11.jpg'), require('../../assets/design/msg-av-12.jpg'),
  require('../../assets/design/msg-av-13.jpg'), require('../../assets/design/msg-av-14.jpg'),
];
const CYAN = '#19E6F4';

interface Row {
  key: string;
  title: string;
  preview: string;
  time: string;
  unread: number;
  group: boolean;
  initials?: string;
  av?: number;
  thread?: ThreadId;
}

function MessagesScreenDesign({ navigation }: MessagesScreenProps) {
  return (
    <DesignCanvas bg={require('../../assets/design/bg-messages.jpg')} designW={800} designH={1600}>
      <MessagesBody navigation={navigation} />
    </DesignCanvas>
  );
}

function MessagesBody({ navigation }: { navigation?: MessagesNavigation }) {
  const { u } = useDesign();
  const { completedLessonIds, quizAttempts, activityDays, cardReviews } = useProgressOptional();
  const today = dayString(new Date());
  const [filter, setFilter] = useState<'all' | 'direct' | 'groups'>('all');
  const [query, setQuery] = useState('');
  const [sel, setSel] = useState<string>('coach');
  const [readIds, setReadIds] = useState<Set<string>>(new Set());
  const [opened, setOpened] = useState<Set<string>>(new Set());
  const [notes, setNotes] = useState<SelfNote[]>([]);
  const [draft, setDraft] = useState('');

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const [read, op, raw] = await Promise.all([
        loadStringSet(NOTIFICATION_READ_KEY),
        loadStringSet(SPECIALTY_OPENED_KEY),
        AsyncStorage.getItem(NOTES_KEY).catch(() => null),
      ]);
      if (cancelled) return;
      setReadIds(read);
      setOpened(op);
      setNotes(parseNotes(raw));
    })();
    return () => { cancelled = true; };
  }, []);

  const notifications = useMemo(
    () => buildNotifications({ decks: DECK_INDEX, cardReviews, quizAttempts, completedLessonIds, totalLessons: TOTAL_LESSONS, activityDays, openedSpecialtyIds: opened, today }),
    [cardReviews, quizAttempts, completedLessonIds, activityDays, opened, today],
  );
  const coachMsgs = useMemo(() => notifications.filter((n) => n.kind !== 'specialty'), [notifications]);
  const sysMsgs = useMemo(() => notifications.filter((n) => n.kind === 'specialty'), [notifications]);
  const coachUnread = unreadCount(coachMsgs, readIds);
  const sysUnread = unreadCount(sysMsgs, readIds);

  const markRead = (ids: string[]) => {
    const next = new Set([...readIds, ...ids]);
    setReadIds(next);
    void saveStringSet(NOTIFICATION_READ_KEY, next);
  };
  const openNotification = (n: AppNotification) => {
    markRead([n.id]);
    if (n.kind === 'specialty' && n.params?.trackId) {
      const nextOpened = new Set(opened);
      nextOpened.add(String(n.params.trackId));
      setOpened(nextOpened);
      void saveStringSet(SPECIALTY_OPENED_KEY, nextOpened);
    }
    if (n.route === 'Home') navigation?.navigate('Home');
    else if (n.route === 'Learn') navigation?.navigate('Learn');
    else if (n.route === 'FlashcardDeck' && n.params?.deckId) navigation?.navigate('FlashcardDeck', { deckId: String(n.params.deckId), reviewOnly: n.params.reviewOnly === true });
    else if (n.route === 'QuizRunner' && n.params?.setId) navigation?.navigate('QuizRunner', { setId: String(n.params.setId) });
    else if (n.route === 'SpecialtyDetail' && n.params?.trackId) navigation?.navigate('SpecialtyDetail', { trackId: String(n.params.trackId) });
  };
  const persistNotes = (next: SelfNote[]) => {
    setNotes(next);
    AsyncStorage.setItem(NOTES_KEY, JSON.stringify(next)).catch(() => undefined);
  };
  const saveNote = () => {
    const body = draft.trim();
    if (!body) return;
    const now = new Date();
    persistNotes([{ id: `${now.getTime()}-${Math.floor(Math.random() * 100000)}`, body, createdAt: now.toISOString(), date: dayString(now) }, ...notes]);
    setDraft('');
  };
  const select = (key: string, thread?: ThreadId) => {
    setSel(key);
    if (thread === 'coach') markRead(coachMsgs.map((m) => m.id));
    if (thread === 'nurseverse') markRead(sysMsgs.map((m) => m.id));
  };

  const latestCoach = coachMsgs[0];
  const latestSys = sysMsgs[0];
  const latestNote = notes[0];
  const allRows: Row[] = [
    { key: 'coach', thread: 'coach', title: 'Study Coach', initials: 'SC', group: false, unread: coachUnread,
      preview: latestCoach ? latestCoach.body : 'No reminders right now. Finish a lesson or review cards and I will remind you here.',
      time: latestCoach ? notificationDayLabel(latestCoach.date, today) : '' },
    { key: 'nurseverse', thread: 'nurseverse', title: 'NurseVerse', initials: 'NV', group: false, unread: sysUnread,
      preview: latestSys ? latestSys.body : 'No new tracks right now. You have seen all the specialty tracks.',
      time: latestSys ? notificationDayLabel(latestSys.date, today) : '' },
    { key: 'notes', thread: 'notes', title: 'My Notes', initials: '✎', group: false, unread: 0,
      preview: latestNote ? latestNote.body : 'No notes yet. Write your first note to yourself.',
      time: latestNote ? notificationDayLabel(latestNote.date, today) : '' },
    ...SAMPLE_CHATS.map((c, i): Row => ({ key: `sample-${i}`, title: c.name, preview: c.preview, time: c.time, unread: 0, group: c.group, av: i })),
  ];
  const rows = allRows.filter((r) => {
    if (filter === 'groups' && !(r.group)) return false;
    if (filter === 'direct' && r.group) return false;
    const q = query.trim().toLowerCase();
    return !q || r.title.toLowerCase().includes(q) || r.preview.toLowerCase().includes(q);
  });
  const selRow = allRows.find((r) => r.key === sel) ?? allRows[0];
  const isSample = selRow.key.startsWith('sample-');
  const thread = selRow.thread;

  type Bubble = { id: string; out: boolean; title?: string; body: string; date: string; note?: SelfNote; notif?: AppNotification };
  const bubbles: Bubble[] =
    thread === 'coach' ? [...coachMsgs].reverse().map((m) => ({ id: m.id, out: false, title: m.title, body: m.body, date: m.date, notif: m }))
    : thread === 'nurseverse' ? [...sysMsgs].reverse().map((m) => ({ id: m.id, out: false, title: m.title, body: m.body, date: m.date, notif: m }))
    : thread === 'notes' ? [...notes].reverse().map((n) => ({ id: n.id, out: true, body: n.body, date: n.date, note: n }))
    : [];
  const status = isSample ? 'Sample conversation' : thread === 'notes' ? 'Only you can see this' : 'On this device';
  const rowH = 82;
  const pitch = 85.5;
  const chip = (key: 'all' | 'direct' | 'groups', x: number, w: number, label: string, icon: string | null) => {
    const on = filter === key;
    return (
      <React.Fragment key={key}>
        {on ? <Box x={x} y={93} w={w} h={37} style={{ borderRadius: u(18), backgroundColor: CYAN }} /> : null}
        {icon ? <Ionicons name={icon as never} size={u(24)} color={on ? '#04223A' : '#EAF4FF'} style={{ position: 'absolute', left: u(x + (key === 'direct' ? 16 : 13)), top: u(99) }} /> : null}
        <DText x={icon ? x + (key === 'direct' ? 38 : 35) : x} y={104} w={icon ? w - 36 : w} size={13.5} weight="700" color={on ? '#04223A' : '#EAF4FF'} align={icon ? 'left' : 'center'}>{label}</DText>
        <Hit x={x} y={93} w={w} h={37} onPress={() => setFilter(key)} label={`Filter ${label}`} />
      </React.Fragment>
    );
  };
  let lastDate = '';
  return (
    <>
      <DesignShell navigation={navigation as never} cfg={SHELL_07 as never} />
      <Hit x={758 - 20} y={25} w={40} h={40} onPress={() => select('notes', 'notes')} label="New note" />
      {chip('all', 201, 80, 'All', null)}
      {chip('direct', 296, 102, 'Direct', 'person-outline')}
      {chip('groups', 398, 88, 'Groups', 'people-outline')}
      <DInput x={235} y={155} w={190} h={20} size={13} value={query} onChangeText={setQuery} placeholder="Search conversations..." placeholderColor="#A9C3E0" />
      <Hit x={448} y={148} w={34} h={34} onPress={() => { setFilter('all'); setQuery(''); }} label="Reset filters" />
      <DesignList x={190} y={192} w={300} h={1210}>
        <View style={{ height: u(3 + rows.length * pitch + 6), width: u(300) }}>
          {rows.length === 0 ? <DText x={20} y={40} w={260} size={13} color="#BBD3EA">No conversations match.</DText> : null}
          {rows.map((r, i) => {
            const top = 3 + i * pitch;
            const on = r.key === sel;
            const sample = r.key.startsWith('sample-');
            return (
              <React.Fragment key={r.key}>
                <Box x={2} y={top} w={296} h={rowH} style={{ borderRadius: u(16), borderWidth: on ? Math.max(2, u(2)) : Math.max(1, u(1.2)), borderColor: on ? '#2ED8F8' : 'rgba(60,150,210,0.4)', backgroundColor: on ? 'rgba(10,70,120,0.55)' : 'rgba(5,38,68,0.75)' }} />
                <Box x={14} y={top + 15} w={52} h={52} style={{ borderRadius: 999, overflow: 'hidden', borderWidth: Math.max(1, u(1.5)), borderColor: 'rgba(60,200,235,0.8)', backgroundColor: '#0B3556', alignItems: 'center', justifyContent: 'center' }}>
                  {r.av !== undefined ? <Image source={AV_SRC[r.av]} style={{ width: '100%', height: '100%' }} resizeMode="cover" /> : <Text style={{ color: '#fff', fontSize: u(r.initials === '✎' ? 22 : 17), fontWeight: '700' }}>{r.initials}</Text>}
                </Box>
                <DText x={76} y={top + 13} w={182} size={12.8} weight="700">{r.title.length > 24 ? `${r.title.slice(0, 23)}…` : r.title}</DText>
                <DText x={76} y={top + 34} w={166} size={11.5} lh={15} color="#BFD6EC">{r.preview.length > 64 ? `${r.preview.slice(0, 62).trimEnd()}…` : r.preview}</DText>
                <DText x={196} y={top + 15} w={92} size={11} align="right" color="#C6DAEE">{r.time}</DText>
                {r.unread > 0 ? (
                  <Box x={262} y={top + 38} w={24} h={24} style={{ borderRadius: 999, backgroundColor: CYAN, alignItems: 'center', justifyContent: 'center' }}>
                    <Text style={{ color: '#04223A', fontSize: u(12), fontWeight: '800' }}>{r.unread > 99 ? '99+' : r.unread}</Text>
                  </Box>
                ) : null}
                {sample ? (
                  <Box x={236} y={top + 55} w={52} h={16} style={{ borderRadius: 8, borderWidth: 1, borderColor: 'rgba(255,200,80,0.8)', alignItems: 'center', justifyContent: 'center' }}>
                    <Text style={{ color: '#FFD27A', fontSize: u(9) }}>Sample</Text>
                  </Box>
                ) : null}
                <Hit x={2} y={top} w={296} h={rowH} onPress={() => select(r.key, r.thread)} label={`Open ${r.title}`} />
              </React.Fragment>
            );
          })}
        </View>
      </DesignList>
      {/* chat pane header */}
      <Box x={536} y={98} w={44} h={44} style={{ borderRadius: 999, overflow: 'hidden', borderWidth: Math.max(1, u(2)), borderColor: '#2ED8F8', backgroundColor: '#0B3556', alignItems: 'center', justifyContent: 'center' }}>
        {selRow.av !== undefined ? <Image source={AV_SRC[selRow.av]} style={{ width: '100%', height: '100%' }} resizeMode="cover" /> : <Text style={{ color: '#fff', fontSize: u(15), fontWeight: '700' }}>{selRow.initials}</Text>}
      </Box>
      <DText x={591} y={101} w={175} size={16} weight="700">{selRow.title.length > 17 ? `${selRow.title.slice(0, 16)}…` : selRow.title}</DText>
      <DText x={591} y={124} w={175} size={12.5} color="#7FD9E8">{status}</DText>
      {/* chat pane body */}
      <Box x={505} y={160} w={282} h={1186} style={{ overflow: 'hidden' }}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: u(10), paddingBottom: u(20) }} style={{ flex: 1 }}>
          {isSample ? (
            <View style={{ marginTop: u(60), alignItems: 'center', paddingHorizontal: u(16) }}>
              <Text style={{ color: '#FFD27A', fontSize: u(12), borderWidth: 1, borderColor: 'rgba(255,200,80,0.8)', borderRadius: u(8), paddingHorizontal: u(8), paddingVertical: u(2), overflow: 'hidden' }}>Sample</Text>
              <Text style={{ color: '#EAF4FF', fontSize: u(14), fontWeight: '700', marginTop: u(14), textAlign: 'center' }}>Chats with other people are not in this app</Text>
              <Text style={{ color: '#9FB8D0', fontSize: u(12), marginTop: u(8), textAlign: 'center', lineHeight: u(17) }}>This conversation only shows how Messages looks. Nothing is sent anywhere. Your Study Coach and My Notes are real.</Text>
            </View>
          ) : bubbles.length === 0 ? (
            <View style={{ marginTop: u(60), alignItems: 'center', paddingHorizontal: u(16) }}>
              <Text style={{ color: '#9FB8D0', fontSize: u(13), textAlign: 'center', lineHeight: u(18) }}>
                {thread === 'coach' ? 'No reminders yet. Finish a lesson or review cards and your Study Coach will leave reminders here.'
                  : thread === 'nurseverse' ? 'You have seen all the specialty tracks. New tracks will appear here when they are added.'
                  : 'No notes yet. Write one below. Notes stay on this device.'}
              </Text>
            </View>
          ) : (
            bubbles.map((b) => {
              const showDay = b.date !== lastDate;
              lastDate = b.date;
              return (
                <View key={b.id}>
                  {showDay ? (
                    <View style={{ alignSelf: 'center', marginVertical: u(8), paddingHorizontal: u(14), height: u(24), borderRadius: u(10), backgroundColor: 'rgba(10,60,100,0.55)', borderWidth: 1, borderColor: 'rgba(60,150,210,0.35)', justifyContent: 'center' }}>
                      <Text style={{ color: '#EAF4FF', fontSize: u(11.5), fontWeight: '700' }}>{notificationDayLabel(b.date, today)}</Text>
                    </View>
                  ) : null}
                  <View style={{ flexDirection: 'row', justifyContent: b.out ? 'flex-end' : 'flex-start', alignItems: 'flex-end', marginTop: u(10) }}>
                    {!b.out ? (
                      <View style={{ width: u(32), height: u(32), borderRadius: 999, borderWidth: 1, borderColor: '#2ED8F8', backgroundColor: '#0B3556', alignItems: 'center', justifyContent: 'center', marginRight: u(8) }}>
                        <Text style={{ color: '#fff', fontSize: u(11), fontWeight: '700' }}>{selRow.initials}</Text>
                      </View>
                    ) : null}
                    <View style={{ maxWidth: u(b.out ? 215 : 205), borderRadius: u(14), borderWidth: 1, borderColor: b.out ? 'rgba(90,190,255,0.7)' : 'rgba(60,150,220,0.45)', backgroundColor: b.out ? 'rgba(0,95,170,0.75)' : 'rgba(8,48,88,0.9)', padding: u(10) }}>
                      {b.title ? <Text style={{ color: '#fff', fontSize: u(12.5), fontWeight: '700', marginBottom: u(3) }}>{b.title}</Text> : null}
                      <Text style={{ color: '#F2F8FF', fontSize: u(12.5), lineHeight: u(17) }}>{b.body}</Text>
                      <View style={{ flexDirection: 'row', justifyContent: 'flex-end', marginTop: u(6) }}>
                        {b.notif ? <Text onPress={() => openNotification(b.notif as AppNotification)} accessibilityRole="button" style={{ color: CYAN, fontSize: u(11), fontWeight: '700', marginRight: u(10) }}>Open ›</Text> : null}
                        {b.note ? <Text onPress={() => persistNotes(notes.filter((n) => n.id !== b.note?.id))} accessibilityRole="button" style={{ color: '#FF8A8A', fontSize: u(11), marginRight: u(10) }}>Delete</Text> : null}
                        <Text style={{ color: '#9FC0DD', fontSize: u(10.5) }}>{notificationDayLabel(b.date, today)}</Text>
                      </View>
                    </View>
                  </View>
                </View>
              );
            })
          )}
        </ScrollView>
      </Box>
      {/* composer */}
      {thread === 'notes' ? (
        <DInput x={562} y={1373} w={150} h={22} size={13} value={draft} onChangeText={setDraft} placeholder="Write a note to yourself..." onSubmitEditing={saveNote} autoCapitalize="sentences" placeholderColor="#A9C3E0" />
      ) : (
        <DText x={562} y={1375} w={150} size={13} color="#8FA9C2">{isSample ? 'Sample only' : "The coach can't reply"}</DText>
      )}
      {thread === 'notes' ? <Hit x={742} y={1362} w={40} h={40} onPress={saveNote} label="Save note" /> : null}
    </>
  );
}


export default function MessagesScreen({ navigation }: MessagesScreenProps) {
  return (
    <DetailFrame title="Messages" navigation={navigation} current="Messages">
      <MessagesDetail navigation={navigation} />
    </DetailFrame>
  );
}
