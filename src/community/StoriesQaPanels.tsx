/**
 * NurseVerse V3 — forum depth panels: 24h tip stories + live Q&A.
 *
 * Self-contained and local-first: `StoriesQaPanels` owns an
 * AsyncStorage-backed store (pure logic in ./stories) so the parent
 * screen only renders `<StoriesQaPanels author={...} />`. The two
 * presentational panels are also exported for screens that already
 * hold the state.
 *
 * Honesty rules, same as ForumPanels: no seeded stories, sessions or
 * questions — a fresh device shows empty states that say so. Counts
 * come from real on-device items only. "Live" means the session's
 * question window is open right now (derived from its real start/end
 * timestamps); there is no audio/video stream. Tip stories sync
 * through forum_stories when the backend tables exist and the learner
 * is signed in (Phase 21); until then they stay on this device and
 * the copy says exactly that. Q&A sessions remain device-only.
 * Navy/cyan identity tokens only, English first, Arabic underneath.
 */

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Ionicons from '@expo/vector-icons/Ionicons';
import { COLORS, FONT_SIZE, RADIUS, SPACING, sharedStyles } from '../theme';
import {
  deleteRemoteStory,
  fetchRemoteStories,
  mergeRemoteStories,
  publishRemoteStory,
  type RemoteTipStory,
} from './remote';
import Card from '../components/Card';
import EmptyState from '../components/EmptyState';
import SectionHeader from '../components/SectionHeader';
import {
  QA_ANSWER_MAX,
  QA_QUESTION_MAX,
  QA_SESSION_STATE_META,
  QA_TITLE_MAX,
  STORIES_QA_STORAGE_KEY,
  TIP_TEXT_MAX,
  TIP_TOPIC_MAX,
  activeStories,
  addQaQuestion,
  addQaSession,
  addTipStory,
  createQaQuestion,
  createQaSession,
  createTipStory,
  emptyStoriesQaState,
  isQuestionAnswered,
  markQuestionAnswered,
  parseStoriesQaState,
  qaSessionState,
  questionUpvotes,
  questionsForSession,
  removeQaQuestion,
  removeQaSession,
  removeTipStory,
  serializeStoriesQaState,
  sortQaSessions,
  storyTimeLeftLabel,
  toggleQuestionUpvote,
  type QaQuestion,
  type QaSession,
  type StoriesQaState,
  type TipStory,
} from './stories';

type ActionResult = string | null | void;

function timeLabel(iso: string): string {
  const date = new Date(iso);
  return Number.isFinite(date.getTime()) ? date.toLocaleString() : iso;
}

function initials(name: string): string {
  return (
    name
      .split(' ')
      .map((word) => word[0])
      .filter(Boolean)
      .join('')
      .slice(0, 2)
      .toUpperCase() || '?'
  );
}

/* ------------------------------------------------------------------ */
/* Local store hook (AsyncStorage, load-then-save like ForumContext)   */
/* ------------------------------------------------------------------ */

export interface StoriesQaStore {
  loaded: boolean;
  /** True only after a real server round-trip for stories succeeded. */
  storiesSynced: boolean;
  state: StoriesQaState;
  /** Ticks every minute so expiry / live state re-derive honestly. */
  nowISO: string;
  /** Each action returns an error message to show, or null on success. */
  addTip: (text: string, topic?: string) => string | null;
  deleteStory: (storyId: string) => void;
  createSession: (
    title: string,
    startsAtISO: string,
    endsAtISO: string,
    topic?: string,
  ) => string | null;
  deleteSession: (sessionId: string) => void;
  askQuestion: (sessionId: string, body: string) => string | null;
  toggleUpvote: (questionId: string) => void;
  answerQuestion: (questionId: string, answer?: string) => string | null;
  deleteQuestion: (questionId: string) => void;
}

export function useStoriesQaStore(author = 'You'): StoriesQaStore {
  const [state, setState] = useState<StoriesQaState>(emptyStoriesQaState);
  const [loaded, setLoaded] = useState(false);
  const [storiesSynced, setStoriesSynced] = useState(false);
  const [nowISO, setNowISO] = useState(() => new Date().toISOString());
  const hasLoadedRef = useRef(false);
  const authorRef = useRef(author);
  useEffect(() => {
    authorRef.current = author;
  }, [author]);
  const stateRef = useRef(state);
  stateRef.current = state;

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const persisted = parseStoriesQaState(await AsyncStorage.getItem(STORIES_QA_STORAGE_KEY));
        if (!cancelled) setState(persisted);
        // Phase 21: pull live server stories and merge (local wins by
        // id, nothing local removed). Any failure — tables not applied
        // yet, signed out, offline — leaves the device copy untouched
        // and storiesSynced false, so the copy stays honest.
        const remote = await fetchRemoteStories();
        if (!cancelled && remote.ok) {
          setStoriesSynced(true);
          setState((prev) => ({
            ...prev,
            stories: mergeRemoteStories(prev.stories, remote.data, (story: RemoteTipStory) => ({
              id: story.id,
              author: story.mine ? authorRef.current : 'NurseVerse member',
              mine: story.mine,
              text: story.text,
              topic: story.topic,
              createdAtISO: story.createdAtISO,
              expiresAtISO: story.expiresAtISO,
            })),
          }));
        }
      } catch {
        // Storage unavailable — start from the honest empty state.
      } finally {
        if (!cancelled) {
          hasLoadedRef.current = true;
          setLoaded(true);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!hasLoadedRef.current) return;
    (async () => {
      try {
        await AsyncStorage.setItem(STORIES_QA_STORAGE_KEY, serializeStoriesQaState(state));
      } catch {
        // Storage unavailable — state stays in memory only.
      }
    })();
  }, [state]);

  // Re-derive "active" / "live" as real time passes while on screen.
  useEffect(() => {
    const timer = setInterval(() => setNowISO(new Date().toISOString()), 60000);
    return () => clearInterval(timer);
  }, []);

  const addTip = useCallback(
    (text: string, topic?: string): string | null => {
      try {
        const story = createTipStory(text, author, { topic });
        setState((prev) => addTipStory(prev, story));
        setNowISO(new Date().toISOString());
        // Best-effort publish: on success the local copy adopts the
        // server id/times; on any failure it simply stays device-only.
        void publishRemoteStory(story.text, story.topic).then((result) => {
          if (!result.ok) return;
          setStoriesSynced(true);
          setState((prev) => ({
            ...prev,
            stories: prev.stories.map((item) =>
              item.id === story.id
                ? {
                    ...item,
                    id: result.data.id,
                    createdAtISO: result.data.createdAtISO,
                    expiresAtISO: result.data.expiresAtISO,
                  }
                : item,
            ),
          }));
        });
        return null;
      } catch (error) {
        return error instanceof Error ? error.message : 'That tip could not be posted.';
      }
    },
    [author],
  );

  const deleteStory = useCallback((storyId: string) => {
    setState((prev) => removeTipStory(prev, storyId));
    // Server copy too when it has one; local-only ids fail honestly
    // inside deleteRemoteStory without a network call.
    void deleteRemoteStory(storyId);
  }, []);

  const createSession = useCallback(
    (title: string, startsAtISO: string, endsAtISO: string, topic?: string): string | null => {
      try {
        const session = createQaSession(title, startsAtISO, endsAtISO, author, { topic });
        setState((prev) => addQaSession(prev, session));
        setNowISO(new Date().toISOString());
        return null;
      } catch (error) {
        return error instanceof Error ? error.message : 'That session could not be created.';
      }
    },
    [author],
  );

  const deleteSession = useCallback((sessionId: string) => {
    setState((prev) => removeQaSession(prev, sessionId));
  }, []);

  const askQuestion = useCallback(
    (sessionId: string, body: string): string | null => {
      const session = stateRef.current.sessions.find((s) => s.id === sessionId);
      if (!session) return 'That Q&A session is no longer on this device.';
      try {
        const question = createQaQuestion(session, body, author);
        setState((prev) => addQaQuestion(prev, question));
        return null;
      } catch (error) {
        return error instanceof Error ? error.message : 'That question could not be posted.';
      }
    },
    [author],
  );

  const toggleUpvote = useCallback((questionId: string) => {
    setState((prev) => toggleQuestionUpvote(prev, questionId));
  }, []);

  const answerQuestion = useCallback((questionId: string, answer?: string): string | null => {
    try {
      setState((prev) => markQuestionAnswered(prev, questionId, answer));
      return null;
    } catch (error) {
      return error instanceof Error ? error.message : 'That answer could not be saved.';
    }
  }, []);

  const deleteQuestion = useCallback((questionId: string) => {
    setState((prev) => removeQaQuestion(prev, questionId));
  }, []);

  return {
    loaded,
    storiesSynced,
    state,
    nowISO,
    addTip,
    deleteStory,
    createSession,
    deleteSession,
    askQuestion,
    toggleUpvote,
    answerQuestion,
    deleteQuestion,
  };
}

/* ------------------------------------------------------------------ */
/* Tip stories rail                                                    */
/* ------------------------------------------------------------------ */

export function StoriesRailPanel({
  stories,
  nowISO,
  storiesSynced = false,
  onAddTip,
  onDeleteStory,
}: {
  stories: TipStory[];
  nowISO?: string;
  /** True only after a real server round-trip; copy follows it. */
  storiesSynced?: boolean;
  onAddTip: (text: string, topic?: string) => ActionResult;
  onDeleteStory?: (storyId: string) => void;
}) {
  const now = nowISO ?? new Date().toISOString();
  const active = useMemo(() => activeStories(stories, now), [stories, now]);
  const [composerOpen, setComposerOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [topicDraft, setTopicDraft] = useState('');
  const [error, setError] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = active.find((story) => story.id === selectedId) ?? null;

  const submit = () => {
    const result = onAddTip(draft, topicDraft.trim() || undefined);
    if (typeof result === 'string' && result) {
      setError(result);
      return;
    }
    setDraft('');
    setTopicDraft('');
    setError('');
    setComposerOpen(false);
  };

  return (
    <View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.rail}
        accessibilityLabel="Tip stories rail"
      >
        <TouchableOpacity
          style={styles.railItem}
          onPress={() => setComposerOpen((open) => !open)}
          accessibilityRole="button"
          accessibilityState={{ expanded: composerOpen }}
          accessibilityLabel={composerOpen ? 'إغلاق إنشاء القصة' : 'إنشاء قصة نصيحة تمريض'}
        >
          <View style={styles.addCardTop}>
            <Ionicons name="medical" size={54} color={COLORS.cyan} />
            <Text style={styles.addCardBrandText}>NurseVerse</Text>
          </View>
          <View style={styles.addPlus}>
            <Ionicons name="add" size={26} color={COLORS.background} />
          </View>
          <Text style={styles.addCardLabel}>إنشاء قصة</Text>
        </TouchableOpacity>
        {active.map((story) => (
          <TouchableOpacity
            key={story.id}
            style={styles.railItem}
            onPress={() => setSelectedId(selectedId === story.id ? null : story.id)}
            accessibilityRole="button"
            accessibilityState={{ selected: selectedId === story.id }}
            accessibilityLabel={`Tip by ${story.author}: ${story.text}. ${storyTimeLeftLabel(story, now)}`}
          >
            <View
              style={[styles.storyCard, selectedId === story.id ? styles.storyCardSelected : null]}
            >
              <View style={styles.storyAvatar}>
                <Text style={styles.storyInitials}>{initials(story.author)}</Text>
              </View>
              <Text style={styles.storyCardText} numberOfLines={4}>
                {story.text}
              </Text>
              <Text style={styles.railLabel} numberOfLines={1}>
                {story.mine ? 'أنت' : story.author}
              </Text>
              <Text style={styles.railMeta}>{storyTimeLeftLabel(story, now)}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {composerOpen ? (
        <Card style={styles.card}>
          <Text style={styles.itemTitle}>Share a short nursing tip</Text>
          <Text style={styles.noteAr}>شارك نصيحة تمريض قصيرة — تختفي بعد ٢٤ ساعة.</Text>
          <TextInput
            style={[sharedStyles.input, styles.multiline]}
            value={draft}
            onChangeText={setDraft}
            placeholder="One practical tip, e.g. what you check before hanging an IV antibiotic…"
            placeholderTextColor={COLORS.mutedDark}
            maxLength={TIP_TEXT_MAX}
            multiline
            accessibilityLabel="Nursing tip text"
          />
          <Text style={styles.charCount}>
            {draft.length}/{TIP_TEXT_MAX}
          </Text>
          <TextInput
            style={sharedStyles.input}
            value={topicDraft}
            onChangeText={setTopicDraft}
            placeholder="Topic (optional), e.g. IV therapy"
            placeholderTextColor={COLORS.mutedDark}
            maxLength={TIP_TOPIC_MAX}
            accessibilityLabel="Tip topic, optional"
          />
          {error ? (
            <Text style={styles.errorText} accessibilityLiveRegion="assertive">
              {error}
            </Text>
          ) : null}
          <TouchableOpacity
            style={[sharedStyles.primaryButton, styles.submitButton]}
            onPress={submit}
            accessibilityRole="button"
            accessibilityLabel="Post tip story for 24 hours"
          >
            <Text style={sharedStyles.primaryButtonText}>Post tip · 24h</Text>
          </TouchableOpacity>
        </Card>
      ) : null}

      <Text style={styles.storiesNote}>
        {storiesSynced
          ? 'قصص نصائح حقيقية تختفي بعد 24 ساعة · متزامنة'
          : 'قصص نصائح حقيقية تختفي بعد 24 ساعة · على هذا الجهاز حتى تفعيل المزامنة'}
      </Text>

      {selected ? (
        <Card style={[styles.card, styles.selectedCard]}>
          <Text style={styles.itemTitle}>
            {selected.mine ? 'You' : selected.author}
            {selected.topic ? ` · ${selected.topic}` : ''}
          </Text>
          <Text style={styles.itemBody}>{selected.text}</Text>
          <Text style={styles.itemMeta}>
            Posted {timeLabel(selected.createdAtISO)} · {storyTimeLeftLabel(selected, now)} ·
            expires {timeLabel(selected.expiresAtISO)}
          </Text>
          {selected.mine && onDeleteStory ? (
            <TouchableOpacity
              style={styles.smallAction}
              onPress={() => {
                onDeleteStory(selected.id);
                setSelectedId(null);
              }}
              accessibilityRole="button"
              accessibilityLabel="Delete your tip story"
            >
              <Text style={styles.dangerText}>Delete tip</Text>
            </TouchableOpacity>
          ) : null}
        </Card>
      ) : null}
    </View>
  );
}

/* ------------------------------------------------------------------ */
/* Live Q&A sessions                                                   */
/* ------------------------------------------------------------------ */

const START_PRESETS = [
  { key: 'now', label: 'Start now', offsetMs: 0 },
  { key: 'hour', label: 'In 1 hour', offsetMs: 60 * 60 * 1000 },
  { key: 'tomorrow', label: 'Tomorrow', offsetMs: 24 * 60 * 60 * 1000 },
] as const;

const DURATION_PRESETS = [
  { key: '30', label: '30 min', durationMs: 30 * 60 * 1000 },
  { key: '60', label: '1 hour', durationMs: 60 * 60 * 1000 },
  { key: '120', label: '2 hours', durationMs: 120 * 60 * 1000 },
] as const;

export function QaSessionsPanel({
  sessions,
  questions,
  nowISO,
  onCreateSession,
  onAskQuestion,
  onToggleUpvote,
  onAnswerQuestion,
  onDeleteSession,
  onDeleteQuestion,
}: {
  sessions: QaSession[];
  questions: QaQuestion[];
  nowISO?: string;
  onCreateSession: (
    title: string,
    startsAtISO: string,
    endsAtISO: string,
    topic?: string,
  ) => ActionResult;
  onAskQuestion: (sessionId: string, body: string) => ActionResult;
  onToggleUpvote: (questionId: string) => void;
  onAnswerQuestion?: (questionId: string, answer?: string) => ActionResult;
  onDeleteSession?: (sessionId: string) => void;
  onDeleteQuestion?: (questionId: string) => void;
}) {
  const now = nowISO ?? new Date().toISOString();
  const sorted = useMemo(() => sortQaSessions(sessions, now), [sessions, now]);
  const liveCount = sorted.filter((s) => qaSessionState(s, now) === 'live').length;

  const [composerOpen, setComposerOpen] = useState(false);
  const [titleDraft, setTitleDraft] = useState('');
  const [topicDraft, setTopicDraft] = useState('');
  const [startKey, setStartKey] = useState<(typeof START_PRESETS)[number]['key']>('now');
  const [durationKey, setDurationKey] = useState<(typeof DURATION_PRESETS)[number]['key']>('60');
  const [composerError, setComposerError] = useState('');
  const [askDrafts, setAskDrafts] = useState<Record<string, string>>({});
  const [answerDrafts, setAnswerDrafts] = useState<Record<string, string>>({});
  const [rowErrors, setRowErrors] = useState<Record<string, string>>({});

  const setRowError = (key: string, message: string) =>
    setRowErrors((prev) => ({ ...prev, [key]: message }));

  const submitSession = () => {
    const startPreset = START_PRESETS.find((p) => p.key === startKey) ?? START_PRESETS[0];
    const durationPreset =
      DURATION_PRESETS.find((p) => p.key === durationKey) ?? DURATION_PRESETS[1];
    const startMs = Date.now() + startPreset.offsetMs;
    const result = onCreateSession(
      titleDraft,
      new Date(startMs).toISOString(),
      new Date(startMs + durationPreset.durationMs).toISOString(),
      topicDraft.trim() || undefined,
    );
    if (typeof result === 'string' && result) {
      setComposerError(result);
      return;
    }
    setTitleDraft('');
    setTopicDraft('');
    setComposerError('');
    setComposerOpen(false);
  };

  const submitQuestion = (session: QaSession) => {
    const result = onAskQuestion(session.id, askDrafts[session.id] ?? '');
    if (typeof result === 'string' && result) {
      setRowError(session.id, result);
      return;
    }
    setAskDrafts((prev) => ({ ...prev, [session.id]: '' }));
    setRowError(session.id, '');
  };

  const submitAnswer = (question: QaQuestion) => {
    if (!onAnswerQuestion) return;
    const result = onAnswerQuestion(question.id, answerDrafts[question.id]?.trim() || undefined);
    if (typeof result === 'string' && result) {
      setRowError(question.id, result);
      return;
    }
    setAnswerDrafts((prev) => ({ ...prev, [question.id]: '' }));
    setRowError(question.id, '');
  };

  return (
    <View style={styles.qaPanel}>
      <SectionHeader
        title={`Live Q&A sessions${liveCount > 0 ? ` (${liveCount} live)` : ''}`}
        actionLabel={composerOpen ? 'Close' : 'Host a session'}
        onAction={() => setComposerOpen((open) => !open)}
      />
      <Text style={styles.note}>
        Host a timed question session: questions queue before and during it, ordered by real
        upvotes. “Live” means the question window is open now — there is no audio/video stream or
        multi-user sync for sessions yet, and sessions live on this device.
      </Text>
      <Text style={styles.noteAr}>
        استضف جلسة أسئلة محددة بوقت: الأسئلة تنتظر قبل الجلسة وأثناءها مرتبة بالتصويت الحقيقي.
        «مباشرة» تعني أن نافذة الأسئلة مفتوحة الآن — لا يوجد بث صوت/فيديو أو مزامنة متعددة
        المستخدمين بعد.
      </Text>

      {composerOpen ? (
        <Card style={styles.card}>
          <Text style={styles.itemTitle}>Host a Q&A session</Text>
          <TextInput
            style={sharedStyles.input}
            value={titleDraft}
            onChangeText={setTitleDraft}
            placeholder="Session title, e.g. NCLEX pharmacology Q&A"
            placeholderTextColor={COLORS.mutedDark}
            maxLength={QA_TITLE_MAX}
            accessibilityLabel="Q&A session title"
          />
          <Text style={styles.charCount}>
            {titleDraft.length}/{QA_TITLE_MAX}
          </Text>
          <TextInput
            style={sharedStyles.input}
            value={topicDraft}
            onChangeText={setTopicDraft}
            placeholder="Topic (optional)"
            placeholderTextColor={COLORS.mutedDark}
            maxLength={TIP_TOPIC_MAX}
            accessibilityLabel="Q&A session topic, optional"
          />
          <Text style={styles.composerLabel}>Starts</Text>
          <View style={styles.chipRow}>
            {START_PRESETS.map((preset) => (
              <TouchableOpacity
                key={preset.key}
                style={[styles.chip, startKey === preset.key ? styles.chipSelected : null]}
                onPress={() => setStartKey(preset.key)}
                accessibilityRole="button"
                accessibilityState={{ selected: startKey === preset.key }}
                accessibilityLabel={`Session starts: ${preset.label}`}
              >
                <Text style={startKey === preset.key ? styles.chipTextSelected : styles.chipText}>
                  {preset.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <Text style={styles.composerLabel}>Duration</Text>
          <View style={styles.chipRow}>
            {DURATION_PRESETS.map((preset) => (
              <TouchableOpacity
                key={preset.key}
                style={[styles.chip, durationKey === preset.key ? styles.chipSelected : null]}
                onPress={() => setDurationKey(preset.key)}
                accessibilityRole="button"
                accessibilityState={{ selected: durationKey === preset.key }}
                accessibilityLabel={`Session duration: ${preset.label}`}
              >
                <Text
                  style={durationKey === preset.key ? styles.chipTextSelected : styles.chipText}
                >
                  {preset.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          {composerError ? (
            <Text style={styles.errorText} accessibilityLiveRegion="assertive">
              {composerError}
            </Text>
          ) : null}
          <TouchableOpacity
            style={[sharedStyles.primaryButton, styles.submitButton]}
            onPress={submitSession}
            accessibilityRole="button"
            accessibilityLabel="Create Q&A session"
          >
            <Text style={sharedStyles.primaryButtonText}>Create session</Text>
          </TouchableOpacity>
        </Card>
      ) : null}

      {sorted.length === 0 && !composerOpen ? (
        <EmptyState
          title="No Q&A sessions yet"
          message="No session is scheduled, live or ended on this device. Host the first real one — no fake sessions, hosts or viewers are shown."
        />
      ) : (
        sorted.map((session) => {
          const sessionState = qaSessionState(session, now);
          const meta = QA_SESSION_STATE_META[sessionState];
          const queue = questionsForSession(questions, session.id);
          const openCount = queue.filter((q) => !isQuestionAnswered(q)).length;
          return (
            <Card
              key={session.id}
              style={[styles.card, sessionState === 'live' ? styles.liveCard : null]}
            >
              <View style={styles.sessionHeader}>
                <Text style={styles.itemTitle}>{session.title}</Text>
                <View
                  style={[
                    styles.stateBadge,
                    sessionState === 'live' ? styles.stateBadgeLive : null,
                  ]}
                  accessibilityLabel={`Session state: ${meta.label}`}
                >
                  <Text
                    style={[
                      styles.stateBadgeText,
                      sessionState === 'live' ? styles.stateBadgeTextLive : null,
                    ]}
                  >
                    {sessionState === 'live' ? '● ' : ''}
                    {meta.label} · {meta.labelAr}
                  </Text>
                </View>
              </View>
              <Text style={styles.itemBody}>
                Hosted by {session.mine ? 'You' : session.host}
                {session.topic ? ` · ${session.topic}` : ''} · {openCount} open question
                {openCount === 1 ? '' : 's'} · {queue.length - openCount} answered
              </Text>
              <Text style={styles.itemMeta}>
                {timeLabel(session.startsAtISO)} → {timeLabel(session.endsAtISO)}
              </Text>

              {queue.length === 0 ? (
                <Text style={styles.itemBody}>
                  {sessionState === 'ended'
                    ? 'No questions were asked in this session.'
                    : 'No questions yet — the queue is empty. Ask the first real question below.'}
                </Text>
              ) : (
                queue.map((question) => {
                  const answered = isQuestionAnswered(question);
                  const upvotes = questionUpvotes(question);
                  return (
                    <View key={question.id} style={styles.questionRow}>
                      <View style={styles.questionMain}>
                        <Text style={styles.questionBody}>{question.body}</Text>
                        <Text style={styles.itemMeta}>
                          {question.mine ? 'You' : question.author} ·{' '}
                          {timeLabel(question.createdAtISO)}
                          {answered ? ' · Answered ✓' : ''}
                        </Text>
                        {question.answer ? (
                          <Text style={styles.answerText}>Answer: {question.answer}</Text>
                        ) : null}
                        {rowErrors[question.id] ? (
                          <Text style={styles.errorText} accessibilityLiveRegion="assertive">
                            {rowErrors[question.id]}
                          </Text>
                        ) : null}
                        {session.mine && !answered && onAnswerQuestion ? (
                          <View>
                            <TextInput
                              style={[sharedStyles.input, styles.multiline]}
                              value={answerDrafts[question.id] ?? ''}
                              onChangeText={(text) =>
                                setAnswerDrafts((prev) => ({ ...prev, [question.id]: text }))
                              }
                              placeholder="Write your answer (optional)…"
                              placeholderTextColor={COLORS.mutedDark}
                              maxLength={QA_ANSWER_MAX}
                              multiline
                              accessibilityLabel={`Answer to: ${question.body}`}
                            />
                            <TouchableOpacity
                              style={styles.smallAction}
                              onPress={() => submitAnswer(question)}
                              accessibilityRole="button"
                              accessibilityLabel={`Mark answered: ${question.body}`}
                            >
                              <Text style={styles.smallActionText}>Mark answered</Text>
                            </TouchableOpacity>
                          </View>
                        ) : null}
                        {question.mine && onDeleteQuestion ? (
                          <TouchableOpacity
                            style={styles.smallAction}
                            onPress={() => onDeleteQuestion(question.id)}
                            accessibilityRole="button"
                            accessibilityLabel={`Delete your question: ${question.body}`}
                          >
                            <Text style={styles.dangerText}>Delete question</Text>
                          </TouchableOpacity>
                        ) : null}
                      </View>
                      <TouchableOpacity
                        style={[
                          styles.upvoteButton,
                          question.upvotedByMe ? styles.upvoteButtonSelected : null,
                        ]}
                        onPress={() => onToggleUpvote(question.id)}
                        accessibilityRole="button"
                        accessibilityState={{ selected: question.upvotedByMe }}
                        accessibilityLabel={`${question.upvotedByMe ? 'Remove upvote from' : 'Upvote'} question: ${question.body}. ${upvotes} upvote${upvotes === 1 ? '' : 's'}`}
                      >
                        <Text
                          style={[
                            styles.upvoteText,
                            question.upvotedByMe ? styles.upvoteTextSelected : null,
                          ]}
                        >
                          ▲ {upvotes}
                        </Text>
                      </TouchableOpacity>
                    </View>
                  );
                })
              )}

              {sessionState !== 'ended' ? (
                <View style={styles.askBlock}>
                  <TextInput
                    style={[sharedStyles.input, styles.multiline]}
                    value={askDrafts[session.id] ?? ''}
                    onChangeText={(text) =>
                      setAskDrafts((prev) => ({ ...prev, [session.id]: text }))
                    }
                    placeholder={
                      sessionState === 'live'
                        ? 'Ask a question — the session is live…'
                        : 'Ask ahead — your question queues for this session…'
                    }
                    placeholderTextColor={COLORS.mutedDark}
                    maxLength={QA_QUESTION_MAX}
                    multiline
                    accessibilityLabel={`Ask a question in ${session.title}`}
                  />
                  <Text style={styles.charCount}>
                    {(askDrafts[session.id] ?? '').length}/{QA_QUESTION_MAX}
                  </Text>
                  {rowErrors[session.id] ? (
                    <Text style={styles.errorText} accessibilityLiveRegion="assertive">
                      {rowErrors[session.id]}
                    </Text>
                  ) : null}
                  <TouchableOpacity
                    style={styles.smallAction}
                    onPress={() => submitQuestion(session)}
                    accessibilityRole="button"
                    accessibilityLabel={`Post question to ${session.title}`}
                  >
                    <Text style={styles.smallActionText}>Ask question</Text>
                  </TouchableOpacity>
                </View>
              ) : (
                <Text style={styles.itemMeta}>
                  This session has ended — its question queue is closed.
                </Text>
              )}

              {session.mine && onDeleteSession ? (
                <TouchableOpacity
                  style={styles.smallAction}
                  onPress={() => onDeleteSession(session.id)}
                  accessibilityRole="button"
                  accessibilityLabel={`Delete your Q&A session ${session.title} and its questions`}
                >
                  <Text style={styles.dangerText}>Delete session</Text>
                </TouchableOpacity>
              ) : null}
            </Card>
          );
        })
      )}
    </View>
  );
}

/* ------------------------------------------------------------------ */
/* Container: one-line integration for ForumScreen                     */
/* ------------------------------------------------------------------ */

export function StoriesQaPanels({
  author = 'You',
  feedChildren,
}: {
  author?: string;
  feedChildren?: React.ReactNode;
}) {
  const store = useStoriesQaStore(author);
  return (
    <View>
      <StoriesRailPanel
        stories={store.state.stories}
        nowISO={store.nowISO}
        storiesSynced={store.storiesSynced}
        onAddTip={store.addTip}
        onDeleteStory={store.deleteStory}
      />
      {feedChildren}
      <QaSessionsPanel
        sessions={store.state.sessions}
        questions={store.state.questions}
        nowISO={store.nowISO}
        onCreateSession={store.createSession}
        onAskQuestion={store.askQuestion}
        onToggleUpvote={store.toggleUpvote}
        onAnswerQuestion={store.answerQuestion}
        onDeleteSession={store.deleteSession}
        onDeleteQuestion={store.deleteQuestion}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  note: { color: COLORS.muted, fontSize: FONT_SIZE.sm, lineHeight: 20, marginBottom: 2 },
  noteAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginBottom: SPACING.sm,
  },
  qaPanel: {
    backgroundColor: COLORS.background,
    marginHorizontal: 8,
    marginTop: 8,
    padding: 12,
    borderRadius: 12,
  },
  card: { marginBottom: SPACING.sm },
  selectedCard: { borderColor: COLORS.cyan },
  liveCard: { borderColor: COLORS.cyan },
  itemTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
    lineHeight: 21,
    flexShrink: 1,
  },
  itemBody: { color: COLORS.muted, fontSize: FONT_SIZE.sm, lineHeight: 20, marginTop: 2 },
  itemMeta: { color: COLORS.mutedDark, fontSize: FONT_SIZE.xs, marginTop: 2 },
  errorText: {
    color: COLORS.dangerText,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    marginTop: SPACING.sm,
  },
  charCount: { color: COLORS.mutedDark, fontSize: FONT_SIZE.xs, textAlign: 'right', marginTop: 2 },
  multiline: { minHeight: 72, textAlignVertical: 'top', marginTop: SPACING.sm },
  submitButton: { marginTop: SPACING.md },
  composerLabel: {
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    marginTop: SPACING.md,
    marginBottom: SPACING.xs,
  },
  rail: {
    direction: 'rtl',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    flexGrow: 1,
    gap: 8,
    paddingVertical: 8,
    paddingHorizontal: 8,
    backgroundColor: COLORS.surface,
  },
  railItem: {
    width: 112,
    height: 190,
    borderRadius: 14,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.borderSoft,
    overflow: 'hidden',
    alignItems: 'center',
  },
  addCardTop: {
    width: '100%',
    height: 128,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addCardBrand: { color: COLORS.cyan, fontSize: 54, fontWeight: '800' },
  addCardBrandText: { color: COLORS.text, fontSize: FONT_SIZE.sm, fontWeight: '800' },
  addPlus: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: COLORS.cyan,
    borderWidth: 4,
    borderColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -21,
  },
  addCardLabel: { color: COLORS.text, fontSize: FONT_SIZE.sm, fontWeight: '800', marginTop: 4 },
  storyCard: {
    width: '100%',
    height: '100%',
    backgroundColor: COLORS.surface,
    padding: 10,
    alignItems: 'flex-end',
  },
  storyCardSelected: { borderWidth: 3, borderColor: COLORS.cyan },
  storyAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.surface,
    borderWidth: 3,
    borderColor: COLORS.cyan,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-end',
  },
  storyCardText: {
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    lineHeight: 19,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: 12,
    flex: 1,
  },
  storiesNote: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.xs,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginBottom: 8,
    paddingHorizontal: 12,
    paddingTop: 6,
    backgroundColor: COLORS.surface,
  },
  storyCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.surface3,
    borderWidth: 2,
    borderColor: COLORS.cyan,
    alignItems: 'center',
    justifyContent: 'center',
  },
  storyCircleSelected: { backgroundColor: COLORS.cyanDim },
  addCircle: { borderStyle: 'dashed', backgroundColor: COLORS.surface },
  addGlyph: { color: COLORS.text, fontSize: 26, fontWeight: '800', lineHeight: 28 },
  storyInitials: { color: COLORS.text, fontSize: FONT_SIZE.sm, fontWeight: '800' },
  railLabel: {
    color: COLORS.text,
    fontSize: FONT_SIZE.xs,
    fontWeight: '800',
    maxWidth: 92,
    textAlign: 'right',
  },
  railMeta: { color: COLORS.textSoft, fontSize: FONT_SIZE.xs, marginTop: 1 },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
  chip: {
    minHeight: 44,
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.pill,
    paddingHorizontal: SPACING.md,
    backgroundColor: COLORS.surface,
  },
  chipSelected: { backgroundColor: COLORS.cyan, borderColor: COLORS.cyan },
  chipText: { color: COLORS.cyan, fontSize: FONT_SIZE.sm, fontWeight: '700' },
  chipTextSelected: { color: COLORS.background, fontSize: FONT_SIZE.sm, fontWeight: '800' },
  smallAction: {
    minHeight: 44,
    justifyContent: 'center',
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.pill,
    paddingHorizontal: SPACING.md,
    backgroundColor: COLORS.surface,
    marginTop: SPACING.sm,
  },
  smallActionText: { color: COLORS.cyan, fontSize: FONT_SIZE.sm, fontWeight: '700' },
  dangerText: { color: COLORS.dangerText, fontSize: FONT_SIZE.sm, fontWeight: '700' },
  sessionHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: SPACING.sm,
  },
  stateBadge: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.pill,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    backgroundColor: COLORS.surface,
  },
  stateBadgeLive: { backgroundColor: COLORS.cyanDim, borderColor: COLORS.cyan },
  stateBadgeText: { color: COLORS.muted, fontSize: FONT_SIZE.xs, fontWeight: '700' },
  stateBadgeTextLive: { color: COLORS.cyan },
  questionRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SPACING.sm,
    paddingVertical: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderSoft,
    marginTop: SPACING.sm,
  },
  questionMain: { flex: 1, minWidth: 0 },
  questionBody: { color: COLORS.text, fontSize: FONT_SIZE.md, lineHeight: 21 },
  answerText: { color: COLORS.cyanSoft, fontSize: FONT_SIZE.sm, lineHeight: 20, marginTop: 2 },
  upvoteButton: {
    minHeight: 44,
    minWidth: 56,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.pill,
    paddingHorizontal: SPACING.sm,
    backgroundColor: COLORS.surface,
  },
  upvoteButtonSelected: { backgroundColor: COLORS.cyan, borderColor: COLORS.cyan },
  upvoteText: { color: COLORS.cyan, fontSize: FONT_SIZE.sm, fontWeight: '800' },
  upvoteTextSelected: { color: COLORS.background },
  askBlock: { marginTop: SPACING.sm },
});
