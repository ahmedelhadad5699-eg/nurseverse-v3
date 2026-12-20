/**
 * NurseVerse V4 — Exam centre.
 *
 * One screen for every exam mode the engine supports: learning (instant
 * feedback), practice, timed assessment, a specialty exam for one level and a
 * comprehensive exam across the library. Questions are chosen adaptively from
 * the learner's own competency profile, and every result records a real quiz
 * attempt so progress and review stay in one place.
 *
 * Questions come from the platform's own bank. Nothing is generated here, and a
 * question flagged as awaiting clinician review keeps its DRAFT chip.
 */

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import Ionicons from '@expo/vector-icons/Ionicons';
import type { RootStackParamList } from '../navigation/types';
import ScreenShell from '../components/ScreenShell';
import Button from '../components/Button';
import { Glass, Pill, UI } from '../ui/kit2';
import { COLORS, FONT_SIZE, RADIUS, SPACING, cyanAlpha, whiteAlpha, TOUCH } from '../theme';
import { LESSON_INDEX } from '../data/lessonIndex';
import { competencyProfile } from '../engine/competency';
import type { CompetencyId } from '../engine/competency';
import {
  buildExam,
  defaultConfig,
  formatClock,
  loadExamBank,
  scoreExam,
  secondsLeft,
} from '../engine/examEngine';
import type { Answer, ExamConfig, ExamMode, ExamQuestion, ExamResult } from '../engine/examEngine';
import { useProgressOptional } from '../state/ProgressContext';
import { recordEvidence } from '../state/evidence';
import { dayString } from '../agents/studyCoach';

type ExamScreenProps = {
  navigation?: NativeStackScreenProps<RootStackParamList, 'Exam'>['navigation'];
  route?: NativeStackScreenProps<RootStackParamList, 'Exam'>['route'];
};

const MODES: { id: ExamMode; title: string; sub: string; icon: keyof typeof Ionicons.glyphMap }[] =
  [
    {
      id: 'learning',
      title: 'Learning',
      sub: '10 questions, instant feedback',
      icon: 'bulb-outline',
    },
    { id: 'practice', title: 'Practice', sub: '15 questions, no clock', icon: 'repeat-outline' },
    {
      id: 'timed',
      title: 'Timed assessment',
      sub: '25 questions in 25 minutes',
      icon: 'timer-outline',
    },
    {
      id: 'specialty',
      title: 'Specialty exam',
      sub: '20 questions from one level',
      icon: 'medkit-outline',
    },
    {
      id: 'comprehensive',
      title: 'Comprehensive',
      sub: '40 questions across the library',
      icon: 'trophy-outline',
    },
  ];

const MODE_TITLES: Record<ExamMode, string> = {
  learning: 'Learning set',
  practice: 'Practice set',
  timed: 'Timed assessment',
  specialty: 'Specialty exam',
  comprehensive: 'Comprehensive exam',
};

export default function ExamScreen({ navigation, route }: ExamScreenProps) {
  const { completedLessonIds, quizAttempts, recordQuizAttempt } = useProgressOptional();

  const [mode, setMode] = useState<ExamMode>(route?.params?.mode ?? 'learning');
  const [level, setLevel] = useState<number | undefined>(undefined);
  const [competencyIds, setCompetencyIds] = useState<CompetencyId[]>([]);
  const [bank, setBank] = useState<ExamQuestion[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [config, setConfig] = useState<ExamConfig | null>(null);
  const [questions, setQuestions] = useState<ExamQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<string, Answer>>({});
  const [position, setPosition] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [result, setResult] = useState<ExamResult | null>(null);
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [now, setNow] = useState(Date.now());

  const profile = useMemo(
    () =>
      competencyProfile({
        completedLessonIds,
        quizAttempts,
      }),
    [completedLessonIds, quizAttempts],
  );

  const mastery = useMemo(() => {
    const map: Partial<Record<CompetencyId, number>> = {};
    for (const entry of profile) map[entry.id] = entry.mastery;
    return map;
  }, [profile]);

  // Clock for timed runs.
  useEffect(() => {
    if (!config?.timeLimitSec || result || startedAt === null) return;
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [config?.timeLimitSec, result, startedAt]);

  const finish = useCallback(
    (list: ExamQuestion[], given: Record<string, Answer>) => {
      const scored = scoreExam(list, given);
      setResult(scored);
      for (const setId of scored.setIds) {
        const inSet = list.filter((question) => question.setId === setId);
        const correct = inSet.filter((question) => {
          const answer = given[question.id] ?? null;
          return answer !== null && scored.missedQuestionIds.indexOf(question.id) === -1;
        }).length;
        const total = inSet.length;
        recordQuizAttempt({
          setId,
          score: correct,
          total,
          pct: total === 0 ? 0 : Math.round((correct / total) * 100),
          dateISO: new Date().toISOString(),
          wrongQuestionIds: inSet
            .filter((question) => scored.missedQuestionIds.indexOf(question.id) !== -1)
            .map((question) => question.id),
          questionIds: inSet.map((question) => question.id),
        });
      }
      void recordEvidence(
        scored.perCompetency.map((entry) => ({
          competencyId: entry.id,
          source: 'exam' as const,
          sourceId: scored.setIds.join(',').slice(0, 80),
          score: entry.pct,
          note: `exam run, ${entry.correct}/${entry.total} correct`,
        })),
      );
    },
    [recordQuizAttempt],
  );

  const timeLeft = config?.timeLimitSec
    ? secondsLeft(config.timeLimitSec, startedAt ?? now, now)
    : null;
  useEffect(() => {
    if (timeLeft === 0 && !result && questions.length > 0) {
      finish(questions, answers);
    }
  }, [timeLeft, result, questions, answers, finish]);

  const start = async () => {
    setLoading(true);
    setError(null);
    try {
      // A short run needs one level's chunk, not the whole 18 MB library.
      const shortRun = mode === 'learning' || mode === 'practice';
      const focusLevel =
        level ?? LESSON_INDEX.find((lesson) => !completedLessonIds.has(lesson.id))?.level ?? 1;
      const loaded =
        bank ??
        (await loadExamBank({
          level: mode === 'specialty' ? level : undefined,
          levels: shortRun ? [focusLevel] : undefined,
          competencyIds,
        }));
      setBank(loaded);
      const nextConfig = defaultConfig(mode, {
        level: mode === 'specialty' ? level : undefined,
        competencyIds: competencyIds.length > 0 ? competencyIds : undefined,
      });
      const picked = buildExam(loaded, nextConfig, { mastery });
      if (picked.length === 0) {
        setError('No questions match this selection yet.');
        setLoading(false);
        return;
      }
      setConfig(nextConfig);
      setQuestions(picked);
      setAnswers({});
      setPosition(0);
      setRevealed(false);
      setResult(null);
      setStartedAt(Date.now());
      setNow(Date.now());
    } catch (cause) {
      const detail = cause instanceof Error ? cause.message : String(cause);
      setError(
        `Could not load the question bank (${detail}). Check your connection and try again.`,
      );
    }
    setLoading(false);
  };

  const reset = () => {
    setConfig(null);
    setQuestions([]);
    setAnswers({});
    setResult(null);
    setPosition(0);
    setRevealed(false);
    setStartedAt(null);
  };

  const question = questions[position];
  const currentAnswer = question ? (answers[question.id] ?? null) : null;
  const correctIndexes = question?.correctIndexes ?? [];

  const choose = (optionIndex: number) => {
    if (!question || result) return;
    if (question.type === 'multi') {
      const existing = Array.isArray(answers[question.id])
        ? (answers[question.id] as number[])
        : [];
      const next = existing.includes(optionIndex)
        ? existing.filter((value) => value !== optionIndex)
        : [...existing, optionIndex];
      setAnswers((prev) => ({ ...prev, [question.id]: next }));
      return;
    }
    setAnswers((prev) => ({ ...prev, [question.id]: optionIndex }));
    if (mode === 'learning') setRevealed(true);
  };

  const next = () => {
    if (position + 1 >= questions.length) {
      finish(questions, answers);
      return;
    }
    setPosition(position + 1);
    setRevealed(false);
  };

  // ---------------------------------------------------------------- results
  if (result) {
    const missed = questions.filter((item) => result.missedQuestionIds.indexOf(item.id) !== -1);
    return (
      <ScreenShell title={MODE_TITLES[mode]} showBack onBack={() => navigation?.goBack()}>
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          <Glass glow style={styles.card}>
            <Text style={styles.cardTitle}>{result.passed ? 'Passed' : 'Not passed yet'}</Text>
            <Text style={styles.score}>{result.pct}%</Text>
            <Text style={styles.cardSub}>
              {`${result.correct} of ${result.total} correct · pass mark 70% · ${result.answered} answered`}
            </Text>
          </Glass>

          {result.perCompetency.length > 0 ? (
            <Glass style={styles.card}>
              <Text style={styles.cardTitle}>By competency</Text>
              {result.perCompetency.map((row) => {
                const entry = profile.find((item) => item.id === row.id);
                return (
                  <View key={row.id} style={styles.row}>
                    <Text style={styles.rowLabel}>{entry?.title ?? row.id}</Text>
                    <Text
                      style={styles.rowValue}
                    >{`${row.correct}/${row.total} · ${row.pct}%`}</Text>
                  </View>
                );
              })}
            </Glass>
          ) : null}

          {missed.length > 0 ? (
            <Glass style={styles.card}>
              <Text style={styles.cardTitle}>What to review</Text>
              {missed.slice(0, 8).map((item) => {
                const lesson = LESSON_INDEX.find((entry) => entry.quizSetId === item.setId);
                return (
                  <View key={item.id} style={styles.missed}>
                    <Text style={styles.missedPrompt}>{item.prompt}</Text>
                    <Text style={styles.missedAnswer}>
                      {`Correct answer: ${item.options[item.correctIndex ?? 0]}`}
                    </Text>
                    <Text style={styles.missedBody}>{item.explanation}</Text>
                    {item.explanationAr ? (
                      <Text style={styles.missedBodyAr}>{item.explanationAr}</Text>
                    ) : null}
                    {lesson ? (
                      <Button
                        variant="ghost"
                        size="sm"
                        label={`Open the lesson: ${lesson.title}`}
                        onPress={() =>
                          navigation?.navigate('LessonDetail', { lessonId: lesson.id })
                        }
                        style={{ alignSelf: 'flex-start' }}
                      />
                    ) : null}
                  </View>
                );
              })}
            </Glass>
          ) : null}

          <View style={styles.actions}>
            <Button size="lg" fullWidth label="Retake" onPress={start} />
            <Button variant="secondary" fullWidth label="Change mode" onPress={reset} />
          </View>
        </ScrollView>
      </ScreenShell>
    );
  }

  // ----------------------------------------------------------------- runner
  if (config && question) {
    return (
      <ScreenShell title={MODE_TITLES[mode]} showBack onBack={() => navigation?.goBack()}>
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          <View style={styles.progressRow}>
            <Text
              style={styles.progressText}
            >{`Question ${position + 1} of ${questions.length}`}</Text>
            {timeLeft !== null ? <Text style={styles.clock}>{formatClock(timeLeft)}</Text> : null}
          </View>
          <View
            style={styles.barTrack}
            accessible
            accessibilityRole="progressbar"
            accessibilityLabel="Exam progress"
            accessibilityValue={{
              min: 0,
              max: questions.length,
              now: position + 1,
              text: `Question ${position + 1} of ${questions.length}`,
            }}
          >
            <View
              style={[styles.barFill, { width: `${((position + 1) / questions.length) * 100}%` }]}
            />
          </View>

          <Glass style={styles.card}>
            {question.draft ? <Pill label="DRAFT — needs clinician review" on /> : null}
            <Text style={styles.prompt}>{question.prompt}</Text>
            {question.promptAr ? <Text style={styles.promptAr}>{question.promptAr}</Text> : null}
            <Text style={styles.setLabel}>{question.setTitle}</Text>

            {question.type === 'ordering' || question.type === 'matching' ? (
              <Text style={styles.cardSub}>
                This question type is not supported by this runner yet.
              </Text>
            ) : (
              question.options.map((option, optionIndex) => {
                const picked =
                  question.type === 'multi'
                    ? Array.isArray(currentAnswer) &&
                      (currentAnswer as number[]).includes(optionIndex)
                    : currentAnswer === optionIndex;
                const isCorrect = revealed
                  ? question.type === 'multi'
                    ? correctIndexes.includes(optionIndex)
                    : question.correctIndex === optionIndex
                  : false;
                const isWrongPick = revealed && picked && !isCorrect;
                return (
                  <Pressable
                    key={`${question.id}-${optionIndex}`}
                    onPress={() => choose(optionIndex)}
                    accessibilityRole={question.type === 'multi' ? 'checkbox' : 'radio'}
                    accessibilityLabel={`Option ${String.fromCharCode(65 + optionIndex)}: ${option}${revealed && isCorrect ? ', correct answer' : ''}${revealed && isWrongPick ? ', your answer, incorrect' : ''}`}
                    accessibilityState={{ selected: picked, checked: picked }}
                    style={[
                      styles.option,
                      picked && styles.optionPicked,
                      isCorrect && styles.optionCorrect,
                      isWrongPick && styles.optionWrong,
                    ]}
                  >
                    <Text style={styles.optionLetter}>{String.fromCharCode(65 + optionIndex)}</Text>
                    <Text style={styles.optionText}>{option}</Text>
                  </Pressable>
                );
              })
            )}

            {revealed ? (
              <View style={styles.explainBox}>
                <Text style={styles.explainTitle}>
                  {question.type === 'multi'
                    ? 'Check the correct answers'
                    : question.correctIndex === currentAnswer
                      ? 'Correct'
                      : 'Not quite'}
                </Text>
                <Text style={styles.explainBody}>{question.explanation}</Text>
                {question.explanationAr ? (
                  <Text style={styles.explainBodyAr}>{question.explanationAr}</Text>
                ) : null}
              </View>
            ) : null}
          </Glass>

          <View style={styles.actions}>
            {mode === 'learning' && !revealed ? (
              <Button
                size="lg"
                fullWidth
                label="Check answer"
                onPress={() => setRevealed(true)}
                style={currentAnswer === null ? styles.disabled : undefined}
              />
            ) : (
              <Button
                size="lg"
                fullWidth
                label={position + 1 >= questions.length ? 'Finish exam' : 'Next question'}
                onPress={next}
              />
            )}
            <Button
              variant="secondary"
              fullWidth
              label="Finish now"
              onPress={() => finish(questions, answers)}
            />
          </View>
        </ScrollView>
      </ScreenShell>
    );
  }

  // ---------------------------------------------------------------- picker
  return (
    <ScreenShell title="Exam centre" showBack onBack={() => navigation?.goBack()}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Glass glow style={styles.card}>
          <Text style={styles.cardTitle}>Choose a mode</Text>
          <Text style={styles.cardSub}>
            Questions are chosen from your weakest competencies first. Every run is recorded as a
            real attempt and feeds your competency profile.
          </Text>
        </Glass>

        {MODES.map((item) => (
          <Pressable
            key={item.id}
            onPress={() => {
              setMode(item.id);
              setBank(null);
            }}
            accessibilityRole="radio"
            accessibilityLabel={`${item.title}. ${item.sub}`}
            accessibilityState={{ selected: mode === item.id }}
            style={[styles.modeRow, mode === item.id && styles.modeRowOn]}
          >
            <Ionicons
              name={item.icon}
              size={22}
              color={mode === item.id ? COLORS.cyan : UI.muted}
            />
            <View style={{ flex: 1 }}>
              <Text style={styles.modeTitle}>{item.title}</Text>
              <Text style={styles.modeSub}>{item.sub}</Text>
            </View>
            {mode === item.id ? (
              <Ionicons name="checkmark-circle" size={20} color={COLORS.cyan} />
            ) : null}
          </Pressable>
        ))}

        {mode === 'specialty' ? (
          <Glass style={styles.card}>
            <Text style={styles.cardTitle}>Level</Text>
            <View style={styles.chips}>
              {Array.from({ length: 18 }, (_, i) => i + 1).map((value) => (
                <Pressable
                  key={value}
                  onPress={() => {
                    setLevel(value);
                    setBank(null);
                  }}
                  accessibilityRole="radio"
                  accessibilityLabel={`Level ${value}`}
                  accessibilityState={{ selected: level === value }}
                  style={[styles.chip, level === value && styles.chipOn]}
                >
                  <Text style={[styles.chipText, level === value && styles.chipTextOn]}>
                    {`L${value}`}
                  </Text>
                </Pressable>
              ))}
            </View>
          </Glass>
        ) : null}

        <Glass style={styles.card}>
          <Text style={styles.cardTitle}>Competency filter</Text>
          <Text style={styles.cardSub}>
            Optional: limit the run to the competencies you choose.
          </Text>
          <View style={styles.chips}>
            {profile.map((entry) => {
              const on = competencyIds.includes(entry.id);
              return (
                <Pressable
                  key={entry.id}
                  onPress={() => {
                    setBank(null);
                    setCompetencyIds((prev) =>
                      prev.includes(entry.id)
                        ? prev.filter((id) => id !== entry.id)
                        : [...prev, entry.id],
                    );
                  }}
                  accessibilityRole="checkbox"
                  accessibilityLabel={`${entry.title}, ${entry.mastery}% mastery`}
                  accessibilityState={{ checked: on, selected: on }}
                  style={[styles.chip, on && styles.chipOn]}
                >
                  <Text style={[styles.chipText, on && styles.chipTextOn]}>
                    {`${entry.title} · ${entry.mastery}%`}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </Glass>

        {error ? (
          <Text style={styles.error} accessibilityLiveRegion="assertive">
            {error}
          </Text>
        ) : null}

        <Button
          size="lg"
          fullWidth
          label={loading ? 'Loading questions…' : `Start ${MODE_TITLES[mode].toLowerCase()}`}
          onPress={start}
          disabled={loading}
          loading={loading}
        />
        <Text style={styles.footnote}>
          {`Today is ${dayString(new Date())}. Pass mark 70%. DRAFT questions stay marked until a clinician reviews them.`}
        </Text>
      </ScrollView>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  scroll: { padding: SPACING.md, paddingBottom: 120, gap: SPACING.md },
  card: { padding: SPACING.lg, gap: SPACING.sm },
  cardTitle: { color: UI.text, fontSize: FONT_SIZE.md, fontWeight: '800' },
  cardSub: { color: UI.muted, fontSize: FONT_SIZE.sm, lineHeight: 18 },
  score: { color: COLORS.cyan, fontSize: 44, fontWeight: '800' },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.md,
  },
  rowLabel: { color: UI.text, fontSize: FONT_SIZE.sm, flex: 1 },
  rowValue: { color: UI.muted, fontSize: FONT_SIZE.sm },
  missed: {
    gap: SPACING.xs,
    paddingVertical: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.dividerGlass,
  },
  missedPrompt: { color: UI.text, fontSize: FONT_SIZE.sm, fontWeight: '700' },
  missedAnswer: { color: COLORS.cyan, fontSize: FONT_SIZE.sm },
  missedBody: { color: UI.muted, fontSize: FONT_SIZE.sm, lineHeight: 18 },
  missedBodyAr: {
    color: UI.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  actions: { gap: SPACING.md },
  disabled: { opacity: 0.45 },
  progressRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  progressText: { color: UI.muted, fontSize: FONT_SIZE.sm, fontWeight: '700' },
  clock: { color: COLORS.cyan, fontSize: FONT_SIZE.sm, fontWeight: '800' },
  barTrack: { height: 6, borderRadius: RADIUS.pill, backgroundColor: COLORS.track },
  barFill: { height: '100%', borderRadius: RADIUS.pill, backgroundColor: COLORS.cyan },
  prompt: { color: UI.text, fontSize: FONT_SIZE.md, fontWeight: '800', lineHeight: 22 },
  promptAr: {
    color: UI.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  setLabel: { color: UI.muted, fontSize: FONT_SIZE.xs },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    padding: SPACING.md,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.track,
    backgroundColor: COLORS.glassFaint,
  },
  optionPicked: { borderColor: COLORS.cyan, backgroundColor: cyanAlpha(0.1) },
  optionCorrect: { borderColor: COLORS.successBright, backgroundColor: COLORS.successDim },
  optionWrong: { borderColor: COLORS.dangerText, backgroundColor: COLORS.dangerDim },
  optionLetter: { color: COLORS.cyan, fontSize: FONT_SIZE.sm, fontWeight: '800', width: 18 },
  optionText: { color: UI.text, fontSize: FONT_SIZE.sm, flex: 1, lineHeight: 19 },
  explainBox: {
    gap: SPACING.sm,
    paddingTop: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: whiteAlpha(0.08),
  },
  explainTitle: { color: COLORS.cyan, fontSize: FONT_SIZE.sm, fontWeight: '800' },
  explainBody: { color: UI.text, fontSize: FONT_SIZE.sm, lineHeight: 19 },
  explainBodyAr: {
    color: UI.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  modeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    padding: SPACING.lg,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: whiteAlpha(0.08),
    backgroundColor: COLORS.glassFaint,
  },
  modeRowOn: { borderColor: COLORS.cyan, backgroundColor: cyanAlpha(0.08) },
  modeTitle: { color: UI.text, fontSize: FONT_SIZE.md, fontWeight: '800' },
  modeSub: { color: UI.muted, fontSize: FONT_SIZE.sm },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm, marginTop: SPACING.sm },
  chip: {
    minHeight: TOUCH.min,
    justifyContent: 'center',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    borderColor: COLORS.glass3,
  },
  chipOn: { borderColor: COLORS.cyan, backgroundColor: COLORS.cyanDim },
  chipText: { color: UI.muted, fontSize: FONT_SIZE.xs, fontWeight: '700' },
  chipTextOn: { color: COLORS.cyan },
  error: { color: COLORS.dangerText, fontSize: FONT_SIZE.sm },
  footnote: { color: UI.muted, fontSize: FONT_SIZE.xs, lineHeight: 16, textAlign: 'center' },
});
