import React, { useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TouchableOpacity, View, useWindowDimensions } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Screen, CTA, Hero, Glass, Confetti, UI } from '../ui/kit2';
import { Nura } from '../ui/Nura';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import { COLORS, FONT_SIZE, RADIUS, SPACING, sharedStyles, whiteAlpha } from '../theme';
import Card from '../components/Card';
import EmptyState from '../components/EmptyState';
import QuizOption from '../components/QuizOption';
import type { QuizOptionState } from '../components/QuizOption';
import { totalXp, XP_PER_CORRECT } from '../data/xp';
import ScreenShell from '../components/ScreenShell';
import { LESSON_INDEX } from '../data/catalog-index';
import { loadQuizSet } from '../content/repository';
import type { QuizSet } from '../data/types';
import { useProgress } from '../state/ProgressContext';
import {
  missedQuestions,
  orderQuestions,
  recommendLessonForSet,
} from '../agents/adaptiveQuiz';
import { questionIndexFrom } from '../engine/appIndex';
import { competenciesForSet } from '../engine/competency';
import { recordEvidence } from '../state/evidence';

type QuizRunnerScreenProps = {
  navigation?: NativeStackScreenProps<RootStackParamList, 'QuizRunner'>['navigation'];
  route?: NativeStackScreenProps<RootStackParamList, 'QuizRunner'>['route'];
};

const LETTERS = ['A', 'B', 'C', 'D'];
const PASS_MARK = 70;

export default function QuizRunnerScreen({ navigation, route }: QuizRunnerScreenProps) {
  const setId = route?.params?.setId;
  const { width: winW } = useWindowDimensions();
  const nuraResultSize = winW >= 768 ? 140 : winW < 380 ? 104 : 120;
  const nuraFeedbackSize = winW >= 768 ? 68 : winW < 380 ? 52 : 60;
  // The questions for this set live in a lazily loaded content chunk.
  const [quiz, setQuiz] = useState<QuizSet | undefined>(undefined);
  const [quizLoading, setQuizLoading] = useState(Boolean(setId));
  const [retryNonce, setRetryNonce] = useState(0);
  useEffect(() => {
    let alive = true;
    if (!setId) {
      setQuizLoading(false);
      return () => {
        alive = false;
      };
    }
    setQuizLoading(true);
    loadQuizSet(setId)
      .then((loaded) => {
        if (!alive) return;
        setQuiz(loaded);
        setQuizLoading(false);
      })
      .catch(() => {
        if (alive) setQuizLoading(false);
      });
    return () => {
      alive = false;
    };
  }, [setId, retryNonce]);
  const { quizAttempts, recordQuizAttempt, completedLessonIds } = useProgress();

  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});

  // Adaptive order (Adaptive Quiz agent): questions this learner got
  // wrong last time come first, then the rest in original order.
  const lastAttempt = setId ? quizAttempts[setId] : undefined;
  const questions = useMemo(
    () =>
      quiz
        ? orderQuestions(quiz.questions, lastAttempt?.wrongQuestionIds ?? [])
        : [],
    [quiz, lastAttempt],
  );
  const total = questions.length;
  const question = questions[index];
  const isLast = index === total - 1;
  // The lesson that teaches this set, for the post-quiz recommendation.
  const recommendedLesson = setId ? recommendLessonForSet(setId, LESSON_INDEX) : undefined;
  const questionIndex = useMemo(() => questionIndexFrom(quiz ? [quiz] : []), [quiz]);

  const optionState = useMemo(
    () =>
      (optionIndex: number): QuizOptionState => {
        if (!question) return 'default';
        if (!checked) return selected === optionIndex ? 'selected' : 'default';
        if (optionIndex === question.correctIndex) return 'correct';
        if (optionIndex === selected) return 'incorrect';
        return 'dimmed';
      },
    [checked, selected, question],
  );

  if (quizLoading) {
    return (
      <ScreenShell title="Quiz" showBack onBack={() => navigation?.goBack()}>
        <View style={styles.column}>
          <Text style={{ color: COLORS.muted, fontSize: FONT_SIZE.md, paddingTop: SPACING.lg }} accessibilityLiveRegion="polite">Loading quiz…</Text>
          <Text style={styles.explanationAr}>جارٍ تحميل الاختبار…</Text>
        </View>
      </ScreenShell>
    );
  }

  if (!quiz || !question) {
    return (
      <ScreenShell title="Quiz" showBack onBack={() => navigation?.goBack()}>
        <View style={styles.column}>
        <EmptyState
          title="Quiz not available yet"
          message="This quiz could not be loaded. If you are offline, reconnect once — or download all lessons for offline use in Settings — then try again."
          actionLabel="Try again"
          onAction={() => setRetryNonce((n) => n + 1)}
        />
        </View>
      </ScreenShell>
    );
  }

  const handleCheck = () => {
    if (selected === null || !question) return;
    setChecked(true);
    setSelectedAnswers((prev) => ({ ...prev, [question.id]: selected }));
    if (selected === question.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (isLast) {
      // Record the full attempt (Adaptive Quiz agent + Progress agent):
      // score, percentage and the missed questions drive next run's
      // order, the weakest-set retry and the lesson recommendation.
      if (setId && total > 0) {
        const missed = missedQuestions(questions, selectedAnswers);
        recordQuizAttempt({
        questionIds: questions.map((q) => q.id),
          setId,
          score,
          total,
          pct: Math.round((score / total) * 100),
          dateISO: new Date().toISOString(),
          wrongQuestionIds: missed.map((q) => q.id),
        });
        // A finished quiz is demonstrated performance, so it is evidence: the
        // competency engine and the instructor sync both read from that store.
        // Only a completed attempt counts, and the score is the real percentage
        // of this run, not a mark for opening the set.
        const pct = Math.round((score / total) * 100);
        void recordEvidence(
          competenciesForSet(setId).map((competencyId) => ({
            competencyId,
            source: 'question' as const,
            sourceId: setId,
            score: pct,
            note: `quiz set, ${score}/${total} correct`,
          })),
        );
      }
      setFinished(true);
    } else {
      setIndex((prev) => prev + 1);
      setSelected(null);
      setChecked(false);
    }
  };

  const handleRetry = () => {
    setIndex(0);
    setSelected(null);
    setChecked(false);
    setScore(0);
    setSelectedAnswers({});
    setFinished(false);
  };

  if (finished) {
    const xpTotal = totalXp(quizAttempts, completedLessonIds.size);
    const pct = total === 0 ? 0 : Math.round((score / total) * 100);
    const passed = pct >= PASS_MARK;
    const missedCount = total - score;
    return (
      <Screen>
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 28, width: '100%', maxWidth: 760, alignSelf: 'center' }} showsVerticalScrollIndicator={false} style={{ flex: 1 }}>
        <Hero style={{ alignItems: 'center', paddingVertical: 22 }}>
          {passed ? <Confetti /> : null}
          {/* Result: Nura celebrates a pass, encourages a retry otherwise. */}
          <Nura state={passed ? 'celebrating' : 'encouraging'} size={nuraResultSize} decorative />
          <Text style={{ color: COLORS.white, fontSize: 26, fontWeight: '900', lineHeight: 32, marginTop: 8, textAlign: 'center' }} accessibilityRole="header">{passed ? 'Well done!' : 'Keep practising!'}</Text>
          <Text style={{ color: COLORS.white, fontSize: 17, fontWeight: '700', marginTop: 4 }}>
            {score} / {total} correct ({pct}%)
          </Text>
          <View style={{ flexDirection: 'row', gap: 10, marginTop: 14 }}>
            <View style={styles.xpChip}><Text style={styles.xpChipText}>{`+${score * XP_PER_CORRECT} XP`}</Text></View>
            <View style={styles.xpChip}><Text style={styles.xpChipText}>{`Total ${xpTotal} XP`}</Text></View>
          </View>
        </Hero>
        <Glass style={{ padding: 16, marginTop: 14 }}>
          <Text style={{ color: UI.text, fontSize: 14.5, lineHeight: 22 }}>
            {passed
              ? `You passed with ${pct}%. Review the questions you missed and keep the streak going.`
              : `You need ${PASS_MARK}% to pass. Review the explanations and try again — you will get there.`}
          </Text>
          <Text style={styles.resultTextAr}>
            {passed
              ? 'أحسنت! لقد اجتزت الاختبار. راجع الأسئلة التي أخطأت فيها وواصل التقدم.'
              : 'تحتاج إلى 70% للنجاح. راجع الشروحات وحاول مرة أخرى.'}
          </Text>
          <Text style={{ color: UI.muted, fontSize: 12, marginTop: 8 }}>XP: 10 per correct answer in each quiz's latest attempt, plus 20 per completed lesson.</Text>
          <View style={{ marginTop: 14 }}>
            <CTA label="Retry quiz" onPress={handleRetry} />
          </View>
          <View style={{ marginTop: 10 }}>
            <CTA ghost label="Back to quizzes" onPress={() => navigation?.goBack()} />
          </View>
        </Glass>
        {recommendedLesson && missedCount > 0 ? (
          <Card style={styles.recommendCard}>
            <Text style={styles.recommendTitle}>Review this lesson next</Text>
            <Text style={styles.recommendText}>
              {missedCount} question{missedCount === 1 ? '' : 's'} missed — this lesson
              teaches exactly that material: {recommendedLesson.title}.
            </Text>
            <Text style={styles.recommendTextAr}>
              راجع هذا الدرس — فهو يشرح نفس الموضوعات التي أخطأت فيها.
            </Text>
            <TouchableOpacity activeOpacity={0.85}
              style={[sharedStyles.primaryButton, styles.backButton]}
              onPress={() =>
                navigation?.navigate('LessonDetail', { lessonId: recommendedLesson.id })
              } accessibilityRole="button">
              <Text style={sharedStyles.primaryButtonText}>Open lesson</Text>
            </TouchableOpacity>
          </Card>
        ) : null}
        {missedCount > 0 ? (
          <Card style={styles.recommendCard}>
            <Text style={styles.recommendTitle}>Smart Review</Text>
            <Text style={styles.recommendText}>
              {`The ${missedCount} question${
                missedCount === 1 ? '' : 's'
              } you missed ${missedCount === 1 ? 'is' : 'are'} now in your review queue, with the explanation and a schedule that brings each one back until it sticks.`}
            </Text>
            <TouchableOpacity activeOpacity={0.85}
              style={[sharedStyles.primaryButton, styles.backButton]}
              onPress={() => navigation?.navigate('Review')} accessibilityRole="button">
              <Text style={sharedStyles.primaryButtonText}>Open Smart Review</Text>
            </TouchableOpacity>
          </Card>
        ) : null}
      </ScrollView>
      </Screen>
    );
  }

  const ok = selected === question.correctIndex;
  return (
    <Screen>
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 24, width: '100%', maxWidth: 760, alignSelf: 'center' }} showsVerticalScrollIndicator={false} style={{ flex: 1 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Pressable onPress={() => navigation?.goBack()} accessibilityRole="button" accessibilityLabel="Close" style={({ pressed }) => ({ width: 44, height: 44, borderRadius: 14, backgroundColor: COLORS.glass2, borderWidth: 1, borderColor: pressed ? COLORS.cyan : UI.line, alignItems: 'center', justifyContent: 'center', opacity: pressed ? 0.8 : 1 })}>
            <Ionicons name="close" size={22} color={UI.text} />
          </Pressable>
          <View accessible accessibilityRole="progressbar" accessibilityLabel="Quiz progress" accessibilityValue={{ min: 0, max: total, now: index + (checked ? 1 : 0), text: `Question ${index + 1} of ${total}` }} style={{ flex: 1, height: 12, borderRadius: 6, backgroundColor: COLORS.glass3, overflow: 'hidden' }}>
            <View style={{ width: `${((index + (checked ? 1 : 0)) / total) * 100}%`, height: '100%', borderRadius: 6, backgroundColor: UI.cyan }} />
          </View>
        </View>
        <Text style={{ color: UI.muted, fontSize: 12.5, marginTop: 10 }}>{`${quiz.title} · Question ${index + 1} of ${total} · Score so far: ${score}`}</Text>
        {question.draft ? (
          <View style={{ flexDirection: 'row', marginTop: 6 }}>
            <View style={{ backgroundColor: COLORS.warningDim, borderColor: COLORS.warningBorder, borderWidth: 1, borderRadius: 8, paddingHorizontal: 8, paddingVertical: 3 }}>
              <Text style={{ color: COLORS.warning, fontSize: 11, fontWeight: '800' }}>DRAFT — needs clinician review</Text>
            </View>
          </View>
        ) : null}

        <Text style={{ color: UI.text, fontSize: 21, fontWeight: '800', lineHeight: 29, marginTop: 14 }}>{question.question}</Text>
        {question.questionAr ? <Text style={{ color: UI.muted, fontSize: 15, lineHeight: 24, textAlign: 'right', marginTop: 8 }}>{question.questionAr}</Text> : null}

        <View style={{ marginTop: 16 }}>
          {question.options.map((option, optionIndex) => (
            <QuizOption
              key={optionIndex}
              letter={LETTERS[optionIndex] ?? String(optionIndex + 1)}
              text={option}
              state={optionState(optionIndex)}
              disabled={checked}
              onPress={() => setSelected(optionIndex)}
            />
          ))}
        </View>
        {question.optionsAr && !checked ? (
          <Text style={styles.optionsArHint}>Arabic options appear after you check your answer.</Text>
        ) : null}

        {checked ? (
          <View style={{ marginTop: 10, borderRadius: 20, padding: 16, borderWidth: 1, borderColor: ok ? COLORS.success : COLORS.danger, backgroundColor: ok ? COLORS.successDim : COLORS.dangerDim }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              {/* Feedback: happy on correct, encouraging on wrong; the live-region
                  text beside her carries the result for assistive tech. */}
              <Nura state={ok ? 'happy' : 'encouraging'} size={nuraFeedbackSize} decorative />
              <Text style={{ flex: 1, color: ok ? COLORS.success : COLORS.dangerText, fontSize: 17, fontWeight: '800' }} accessibilityLiveRegion="polite">
                {ok ? 'Correct!' : 'Not quite — the correct answer is highlighted above.'}
              </Text>
            </View>
            <Text style={{ color: UI.text, fontSize: 14.5, lineHeight: 22, marginTop: 8 }}>{question.explanation}</Text>
            <Text style={styles.explanationAr}>{question.explanationAr}</Text>
            {(() => {
              const src = questionIndex.get(question.id);
              if (!src?.sourceQuote) return null;
              return (
                <View style={{ marginTop: 10, borderLeftWidth: 3, borderLeftColor: UI.cyan, paddingLeft: 10 }}>
                  <Text style={{ color: UI.cyan, fontSize: 11, fontWeight: '800' }}>
                    {`FROM THE LESSON${src.sectionTitle ? ` — ${src.sectionTitle.toUpperCase()}` : ''}`}
                  </Text>
                  <Text style={{ color: UI.text, fontSize: 13.5, lineHeight: 20, marginTop: 4 }}>{`"${src.sourceQuote}"`}</Text>
                  <Text style={{ color: UI.muted, fontSize: 11, marginTop: 4 }}>Auto-matched to the lesson text · pending clinician review</Text>
                </View>
              );
            })()}
            {question.optionsAr ? (
              <Text style={styles.optionsAr}>
                {question.optionsAr.map((opt, i) => `${LETTERS[i] ?? i + 1}. ${opt}`).join('\n')}
              </Text>
            ) : null}
          </View>
        ) : null}

        <View style={{ marginTop: 16 }}>
          <CTA
            label={checked ? (isLast ? 'See results' : 'Next question') : 'Check answer'}
            onPress={checked ? handleNext : handleCheck}
            disabled={selected === null}
          />
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  column: { width: '100%', maxWidth: 760, alignSelf: 'center' },
  xpChip: { backgroundColor: whiteAlpha(0.16), borderRadius: RADIUS.pill, paddingHorizontal: SPACING.md, paddingVertical: SPACING.sm },
  xpChipText: { color: COLORS.white, fontWeight: '800', fontSize: 13 },
  progressTrack: {
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.surface3,
    overflow: 'hidden',
    marginBottom: SPACING.md,
  },
  progressFill: {
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.cyan,
  },
  questionCard: {
    marginBottom: SPACING.md,
  },
  question: {
    color: COLORS.text,
    fontSize: FONT_SIZE.lg,
    fontWeight: '700',
    lineHeight: 26,
  },
  questionAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.md,
    lineHeight: 24,
    textAlign: 'right',
    marginTop: SPACING.sm,
  },
  optionsArHint: {
    color: COLORS.mutedDark,
    fontSize: FONT_SIZE.sm,
    textAlign: 'center',
    marginBottom: SPACING.sm,
  },
  optionsAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    textAlign: 'right',
    marginTop: SPACING.md,
    paddingTop: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderSoft,
  },
  explanationCard: {
    marginTop: SPACING.sm,
    borderColor: COLORS.cyan,
  },
  explanationTitle: {
    fontSize: FONT_SIZE.md,
    fontWeight: '800',
    marginBottom: SPACING.sm,
  },
  explanationText: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    lineHeight: 22,
  },
  explanationAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    textAlign: 'right',
    marginTop: SPACING.sm,
  },
  actionButton: {
    marginTop: SPACING.lg,
  },
  disabledButton: {
    opacity: 0.45,
  },
  resultCard: {
    alignItems: 'center',
    paddingVertical: SPACING.xxl,
  },
  resultTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.xl,
    fontWeight: '800',
  },
  resultScore: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.xxl,
    fontWeight: '800',
    marginTop: SPACING.sm,
  },
  resultText: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.md,
    lineHeight: 22,
    textAlign: 'center',
    marginVertical: SPACING.md,
  },
  resultTextAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    textAlign: 'right',
    marginBottom: SPACING.lg,
  },
  backButton: {
    marginTop: SPACING.sm,
  },
  recommendCard: {
    marginTop: SPACING.md,
    borderColor: COLORS.cyan,
  },
  recommendTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '800',
  },
  recommendText: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.md,
    lineHeight: 22,
    marginTop: SPACING.sm,
  },
  recommendTextAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    textAlign: 'right',
    marginTop: SPACING.sm,
  },
});
