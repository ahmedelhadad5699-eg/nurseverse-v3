/**
 * NurseVerse V3 — Smart Review screen.
 *
 * Every question the learner misses in any quiz lands in a spaced-repetition
 * queue (src/agents/reviewQueue.ts). This screen is the queue: what is due
 * today, a session that walks through those exact questions, and the honest
 * numbers behind it (tracked, due, upcoming, misses).
 *
 * All data is the learner's own: no invented questions, no demo scores. An
 * empty queue says so instead of showing a fake streak of reviews.
 */

import React, { useEffect, useMemo, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import { COLORS, FONT_SIZE, RADIUS, SPACING, sharedStyles, TOUCH } from '../theme';
import Card from '../components/Card';
import EmptyState from '../components/EmptyState';
import QuizOption from '../components/QuizOption';
import type { QuizOptionState } from '../components/QuizOption';
import ScreenShell from '../components/ScreenShell';
import SectionHeader from '../components/SectionHeader';
import { QUIZ_INDEX } from '../data/lessonIndex';
import { loadQuizSet } from '../content/repository';
import { questionIndexFrom } from '../engine/appIndex';
import type { QuizQuestion, QuizSet } from '../data/types';
import { dayString } from '../agents/studyCoach';
import {
  MASTERED_STREAK,
  REVIEW_LADDER_DAYS,
  buildReviewQueue,
  reviewStats,
} from '../agents/reviewQueue';
import { interleaveByTopic, topicCount } from '../engine/pedagogy';
import { streakChallengeFor } from '../agents/challengeAgent';
import { useProgressOptional } from '../state/ProgressContext';

type ReviewScreenProps = {
  navigation?: NativeStackScreenProps<RootStackParamList, 'Review'>['navigation'];
};

const LETTERS = ['A', 'B', 'C', 'D', 'E'];
const SESSION_LIMIT = 20;

interface IndexedQuestion {
  question: QuizQuestion;
  setId: string;
  setTitle: string;
}

export default function ReviewScreen({ navigation }: ReviewScreenProps) {
  const { reviewItems, activityDays, quizAttempts, recordReviewAnswer, loaded } =
    useProgressOptional();
  const today = dayString(new Date());

  // Question index over the sets this learner has actually attempted: a review
  // session never pulls the whole 18 MB library into memory.
  const attemptedSetIds = useMemo(() => {
    const ids = new Set(Object.keys(quizAttempts));
    for (const item of Object.values(reviewItems)) {
      if (item.setId) ids.add(item.setId);
    }
    return Array.from(ids);
  }, [quizAttempts, reviewItems]);
  const [sets, setSets] = useState<QuizSet[]>([]);
  useEffect(() => {
    let alive = true;
    Promise.all(attemptedSetIds.map((id) => loadQuizSet(id)))
      .then((loaded) => {
        if (alive) setSets(loaded.filter((set): set is QuizSet => Boolean(set)));
      })
      .catch(() => {
        if (alive) setSets([]);
      });
    return () => {
      alive = false;
    };
  }, [attemptedSetIds]);

  const index = useMemo(() => {
    const map = new Map<string, IndexedQuestion>();
    for (const set of sets) {
      for (const question of set.questions) {
        map.set(question.id, { question, setId: set.id, setTitle: set.title });
      }
    }
    return map;
  }, [sets]);
  const questionIndex = useMemo(() => questionIndexFrom(sets), [sets]);

  const stats = useMemo(() => reviewStats(reviewItems, today), [reviewItems, today]);
  const dueQueue = useMemo(
    () => buildReviewQueue(reviewItems, today, SESSION_LIMIT),
    [reviewItems, today],
  );
  // Interleaving: a session mixes quiz sets instead of blocking every
  // question from one set together. Priority inside each set (most
  // overdue / most missed) is preserved by interleaveByTopic.
  const interleavedQueue = useMemo(
    () => interleaveByTopic(dueQueue, (item) => item.setId),
    [dueQueue],
  );
  const dueSetCount = useMemo(() => topicCount(dueQueue, (item) => item.setId), [dueQueue]);
  const streak = useMemo(() => streakChallengeFor(activityDays, today), [activityDays, today]);
  // The set to open when the learner has nothing to review: the one they took
  // most recently, otherwise the first real set in the catalog.
  const practiceSetId = useMemo(() => {
    const attempts = Object.values(quizAttempts).sort((a, b) => (a.dateISO < b.dateISO ? 1 : -1));
    return attempts[0]?.setId ?? QUIZ_INDEX[0]?.id ?? '';
  }, [quizAttempts]);

  // Session state.
  const [session, setSession] = useState<string[] | null>(null);
  const [position, setPosition] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [answered, setAnswered] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [finished, setFinished] = useState(false);
  // What happens to this question's schedule after the answer just given.
  const [scheduleNote, setScheduleNote] = useState<string | null>(null);

  const current = session ? index.get(session[position]) : undefined;
  const isLast = session ? position === session.length - 1 : false;

  const startSession = () => {
    const ids = interleavedQueue.map((item) => item.questionId).filter((id) => index.has(id));
    if (!ids.length) return;
    setSession(ids);
    setPosition(0);
    setSelected(null);
    setChecked(false);
    setAnswered(0);
    setCorrect(0);
    setFinished(false);
    setScheduleNote(null);
  };

  const endSession = () => {
    setSession(null);
    setFinished(false);
    setPosition(0);
    setSelected(null);
    setChecked(false);
  };

  const checkAnswer = () => {
    if (!current || selected === null) return;
    const isRight = selected === current.question.correctIndex;
    // Capture the schedule consequence before recording updates the store.
    const prevStreak = reviewItems[current.question.id]?.streak ?? 0;
    if (!isRight) {
      setScheduleNote('Back in the queue today — it will return until it sticks.');
    } else if (prevStreak + 1 >= MASTERED_STREAK) {
      setScheduleNote(
        `${MASTERED_STREAK} correct reviews in a row — this question leaves the queue as mastered.`,
      );
    } else {
      const step = REVIEW_LADDER_DAYS[Math.min(prevStreak, REVIEW_LADDER_DAYS.length - 1)];
      setScheduleNote(
        `Scheduled again in ${step} day${step === 1 ? '' : 's'} (streak ${prevStreak + 1} of ${MASTERED_STREAK}).`,
      );
    }
    recordReviewAnswer(current.question.id, current.setId, isRight);
    setChecked(true);
    setAnswered((n) => n + 1);
    if (isRight) setCorrect((n) => n + 1);
  };

  const nextQuestion = () => {
    if (!session) return;
    if (isLast) {
      setFinished(true);
      return;
    }
    setPosition((p) => p + 1);
    setSelected(null);
    setChecked(false);
    setScheduleNote(null);
  };

  const optionState = (optionIndex: number): QuizOptionState => {
    if (!current) return 'default';
    if (!checked) return selected === optionIndex ? 'selected' : 'default';
    if (optionIndex === current.question.correctIndex) return 'correct';
    if (optionIndex === selected) return 'incorrect';
    return 'dimmed';
  };

  const renderSession = () => {
    if (!session || !current) return null;

    if (finished) {
      const pct = answered ? Math.round((correct / answered) * 100) : 0;
      return (
        <Card style={styles.card}>
          <Text style={styles.cardTitle}>Review session done</Text>
          <Text style={styles.bigScore}>
            {correct} / {answered}
          </Text>
          <Text style={styles.cardSub}>
            {pct}% correct. Questions you got right moved further down the schedule; the ones you
            missed came straight back into the queue.
          </Text>
          <TouchableOpacity
            style={sharedStyles.primaryButton}
            onPress={endSession}
            accessibilityRole="button"
          >
            <Text style={sharedStyles.primaryButtonText}>Back to the queue</Text>
          </TouchableOpacity>
        </Card>
      );
    }

    return (
      <Card style={styles.card}>
        <View style={styles.sessionTop}>
          <Text style={styles.sessionCounter}>
            Question {position + 1} of {session.length}
          </Text>
          <Text style={styles.sessionSet}>{current.setTitle}</Text>
        </View>
        {current.question.draft ? (
          <View style={{ flexDirection: 'row', marginTop: SPACING.sm }}>
            <View
              style={{
                backgroundColor: COLORS.warningDim,
                borderColor: COLORS.warningBorder,
                borderWidth: 1,
                borderRadius: RADIUS.sm,
                paddingHorizontal: SPACING.sm,
                paddingVertical: SPACING.xs,
              }}
            >
              <Text style={{ color: COLORS.warning, fontSize: FONT_SIZE.xs, fontWeight: '800' }}>
                DRAFT — needs clinician review
              </Text>
            </View>
          </View>
        ) : null}
        <Text style={styles.question}>{current.question.question}</Text>
        {current.question.questionAr ? (
          <Text style={styles.questionAr}>{current.question.questionAr}</Text>
        ) : null}
        <View style={styles.options}>
          {current.question.options.map((option, i) => (
            <QuizOption
              key={`${current.question.id}-${i}`}
              letter={LETTERS[i] ?? String(i + 1)}
              text={option}
              state={optionState(i)}
              selected={selected === i}
              disabled={checked}
              onPress={() => setSelected(i)}
            />
          ))}
        </View>
        {checked ? (
          <View style={styles.explanationBox}>
            <Text style={styles.explanationTitle}>
              {selected === current.question.correctIndex ? 'Correct' : 'Not quite'}
            </Text>
            <Text style={styles.explanation}>{current.question.explanation}</Text>
            {current.question.explanationAr ? (
              <Text style={styles.explanationAr}>{current.question.explanationAr}</Text>
            ) : null}
            {current.question.optionsAr ? (
              <Text style={styles.optionsAr}>
                {current.question.optionsAr
                  .map((opt, i) => `${LETTERS[i] ?? i + 1}. ${opt}`)
                  .join('\n')}
              </Text>
            ) : null}
            {scheduleNote ? (
              <Text style={styles.scheduleNote} accessibilityLiveRegion="polite">
                {scheduleNote}
              </Text>
            ) : null}
            {(() => {
              const src = questionIndex.get(current.question.id);
              if (!src?.sourceQuote) return null;
              return (
                <View
                  style={{
                    marginTop: SPACING.md,
                    borderLeftWidth: 3,
                    borderLeftColor: COLORS.cyan,
                    paddingLeft: SPACING.md,
                  }}
                >
                  <Text style={{ color: COLORS.cyan, fontSize: FONT_SIZE.xs, fontWeight: '800' }}>
                    {`FROM THE LESSON${src.sectionTitle ? ` — ${src.sectionTitle.toUpperCase()}` : ''}`}
                  </Text>
                  <Text
                    style={{
                      color: COLORS.text,
                      fontSize: FONT_SIZE.sm,
                      lineHeight: 20,
                      marginTop: SPACING.xs,
                    }}
                  >{`"${src.sourceQuote}"`}</Text>
                  <Text
                    style={{ color: COLORS.muted, fontSize: FONT_SIZE.xs, marginTop: SPACING.xs }}
                  >
                    Auto-matched to the lesson text · pending clinician review
                  </Text>
                </View>
              );
            })()}
          </View>
        ) : null}
        <TouchableOpacity
          style={[sharedStyles.primaryButton, selected === null && styles.disabledButton]}
          onPress={checked ? nextQuestion : checkAnswer}
          disabled={selected === null}
          accessibilityRole="button"
          accessibilityState={{ disabled: !!(selected === null) }}
        >
          <Text style={sharedStyles.primaryButtonText}>
            {checked ? (isLast ? 'Finish review' : 'Next question') : 'Check answer'}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={endSession} style={styles.quitRow} accessibilityRole="button">
          <Text style={styles.quitText}>End session</Text>
        </TouchableOpacity>
      </Card>
    );
  };

  return (
    <ScreenShell
      title="Smart Review"
      subtitle="The questions you missed, back exactly when you are about to forget them."
      showBack
      onBack={() => navigation?.goBack()}
    >
      <Card style={styles.card}>
        <View style={styles.heroRow}>
          <View style={styles.heroStat}>
            <Text style={styles.heroNumber}>{stats.due}</Text>
            <Text style={styles.heroLabel}>due now</Text>
          </View>
          <View style={styles.heroDivider} />
          <View style={styles.heroStat}>
            <Text style={styles.heroNumber}>{stats.upcoming}</Text>
            <Text style={styles.heroLabel}>scheduled</Text>
          </View>
          <View style={styles.heroDivider} />
          <View style={styles.heroStat}>
            <Text style={styles.heroNumber}>{streak.currentStreak}</Text>
            <Text style={styles.heroLabel}>day streak</Text>
          </View>
        </View>
        {session ? null : !loaded ? (
          <Text style={styles.cardSub}>Loading your review queue…</Text>
        ) : stats.due > 0 ? (
          <>
            <Text style={styles.cardSub}>
              {`${stats.due} question${stats.due === 1 ? '' : 's'} from ${stats.sets} quiz set${
                stats.sets === 1 ? '' : 's'
              } ${stats.due === 1 ? 'is' : 'are'} due. A session covers up to ${Math.min(
                stats.due,
                SESSION_LIMIT,
              )} of them.${
                dueSetCount > 1
                  ? ` Questions are interleaved across ${dueSetCount} sets — mixing topics strengthens recall more than blocking one topic at a time.`
                  : ''
              }`}
            </Text>
            <TouchableOpacity
              style={sharedStyles.primaryButton}
              onPress={startSession}
              accessibilityRole="button"
            >
              <Text style={sharedStyles.primaryButtonText}>Start review</Text>
            </TouchableOpacity>
          </>
        ) : (
          <Text style={styles.cardSub}>
            Nothing is due right now. New misses from any quiz join the queue the moment you finish
            it, and the queue brings them back on a 1 → 3 → 7 → 21 → 45 day schedule.
          </Text>
        )}
      </Card>

      {session ? renderSession() : null}

      {!session && dueQueue.length > 0 ? (
        <>
          <SectionHeader title="Due now" />
          {interleavedQueue.slice(0, 8).map((item) => {
            const entry = index.get(item.questionId);
            if (!entry) return null;
            return (
              <Card key={item.questionId} style={styles.rowCard}>
                <View style={styles.rowText}>
                  <Text style={styles.rowTitle} numberOfLines={2}>
                    {entry.question.question}
                  </Text>
                  <Text style={styles.rowSub}>
                    {`${entry.setTitle} · missed ${item.misses} time${item.misses === 1 ? '' : 's'}`}
                  </Text>
                </View>
              </Card>
            );
          })}
          {dueQueue.length > 8 ? (
            <Text style={styles.moreText}>+{dueQueue.length - 8} more due today</Text>
          ) : null}
        </>
      ) : null}

      {!session && dueQueue.length === 0 ? (
        <EmptyState
          title={stats.tracked > 0 ? 'All caught up' : 'No mistakes to review yet'}
          message={
            stats.tracked > 0
              ? `${stats.tracked} question${stats.tracked === 1 ? '' : 's'} tracked. The next review lands on its own day — keep the streak going meanwhile.`
              : 'Take any quiz and every question you miss lands here, with the explanation and a schedule built from your own answers.'
          }
          actionLabel="Take a quiz"
          onAction={() => navigation?.navigate('QuizRunner', { setId: practiceSetId })}
        />
      ) : null}

      <SectionHeader title="How the schedule works" />
      <Card style={styles.card}>
        <Text style={styles.cardSub}>
          A missed question is due the same day. Each correct review pushes it out one step: 1 day,
          3 days, 7 days, 21 days, 45 days. Three correct reviews in a row and it leaves the queue
          for good. Everything here comes from your own quiz results.
        </Text>
      </Card>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: SPACING.md,
  },
  heroRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.md,
  },
  heroStat: {
    flex: 1,
    alignItems: 'center',
  },
  heroNumber: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.xxl,
    fontWeight: '800',
  },
  heroLabel: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.xs,
    marginTop: SPACING.xxs,
  },
  heroDivider: {
    width: 1,
    height: 34,
    backgroundColor: COLORS.borderSoft,
  },
  cardTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.lg,
    fontWeight: '800',
  },
  cardSub: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    marginBottom: SPACING.md,
  },
  bigScore: {
    color: COLORS.cyan,
    fontSize: 40,
    fontWeight: '800',
    marginVertical: SPACING.sm,
  },
  sessionTop: {
    marginBottom: SPACING.sm,
  },
  sessionCounter: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.xs,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  sessionSet: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.xs,
    marginTop: SPACING.xxs,
  },
  question: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '600',
    lineHeight: 22,
    marginBottom: SPACING.xs,
  },
  questionAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    marginBottom: SPACING.md,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  options: {
    marginTop: SPACING.xs,
  },
  explanationBox: {
    backgroundColor: COLORS.surface2,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.md,
  },
  explanationTitle: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '800',
    marginBottom: SPACING.xs,
  },
  explanation: {
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
  },
  explanationAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    marginTop: SPACING.xs,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  optionsAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: SPACING.sm,
    paddingTop: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderSoft,
  },
  scheduleNote: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.xs,
    fontWeight: '700',
    lineHeight: 18,
    marginTop: SPACING.sm,
  },
  disabledButton: {
    opacity: 0.5,
  },
  quitRow: {
    minHeight: TOUCH.min,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
  },
  quitText: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
  },
  rowCard: {
    marginBottom: SPACING.sm,
  },
  rowText: {
    flex: 1,
  },
  rowTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
    lineHeight: 19,
  },
  rowSub: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.xs,
    marginTop: SPACING.xs,
  },
  moreText: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.xs,
    textAlign: 'center',
    marginBottom: SPACING.md,
  },
});
