import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import { COLORS, FONT_SIZE, SPACING, sharedStyles } from '../theme';
import Card from '../components/Card';
import EmptyState from '../components/EmptyState';
import QuizOption from '../components/QuizOption';
import type { QuizOptionState } from '../components/QuizOption';
import ScreenShell from '../components/ScreenShell';
import { getDeckById, getQuizSetById } from '../data/catalog';
import { ALL_LESSONS } from '../data/catalog';
import { useProgress } from '../state/ProgressContext';
import {
  missedQuestions,
  orderQuestions,
  recommendLessonForSet,
} from '../agents/adaptiveQuiz';

type QuizRunnerScreenProps = {
  navigation?: NativeStackScreenProps<RootStackParamList, 'QuizRunner'>['navigation'];
  route?: NativeStackScreenProps<RootStackParamList, 'QuizRunner'>['route'];
};

const LETTERS = ['A', 'B', 'C', 'D'];
const PASS_MARK = 70;

export default function QuizRunnerScreen({ navigation, route }: QuizRunnerScreenProps) {
  const setId = route?.params?.setId;
  const quiz = setId ? getQuizSetById(setId) : undefined;
  const { quizAttempts, recordQuizAttempt } = useProgress();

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
  const recommendedLesson = setId ? recommendLessonForSet(setId, ALL_LESSONS) : undefined;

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

  if (!quiz || !question) {
    return (
      <ScreenShell title="Quiz" showBack onBack={() => navigation?.goBack()}>
        <EmptyState
          title="Quiz not found"
          message="This quiz set is not available. Go back and pick another quiz."
          actionLabel="Back to quizzes"
          onAction={() => navigation?.goBack()}
        />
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
          setId,
          score,
          total,
          pct: Math.round((score / total) * 100),
          dateISO: new Date().toISOString(),
          wrongQuestionIds: missed.map((q) => q.id),
        });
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
    const pct = total === 0 ? 0 : Math.round((score / total) * 100);
    const passed = pct >= PASS_MARK;
    const missedCount = total - score;
    return (
      <ScreenShell title={quiz.title} showBack onBack={() => navigation?.goBack()}>
        <Card style={styles.resultCard}>
          <Text style={styles.resultTitle}>{passed ? 'Well done!' : 'Keep practising!'}</Text>
          <Text style={styles.resultScore}>
            {score} / {total} correct ({pct}%)
          </Text>
          <Text style={styles.resultText}>
            {passed
              ? `You passed with ${pct}%. Review the questions you missed and keep the streak going.`
              : `You need ${PASS_MARK}% to pass. Review the explanations and try again — you will get there.`}
          </Text>
          <Text style={styles.resultTextAr}>
            {passed
              ? 'أحسنت! لقد اجتزت الاختبار. راجع الأسئلة التي أخطأت فيها وواصل التقدم.'
              : 'تحتاج إلى 70% للنجاح. راجع الشروحات وحاول مرة أخرى.'}
          </Text>
          <TouchableOpacity style={sharedStyles.primaryButton} onPress={handleRetry}>
            <Text style={sharedStyles.primaryButtonText}>Retry quiz</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[sharedStyles.outlineButton, styles.backButton]}
            onPress={() => navigation?.goBack()}
          >
            <Text style={sharedStyles.outlineButtonText}>Back to quizzes</Text>
          </TouchableOpacity>
        </Card>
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
            <TouchableOpacity
              style={[sharedStyles.primaryButton, styles.backButton]}
              onPress={() =>
                navigation?.navigate('LessonDetail', { lessonId: recommendedLesson.id })
              }
            >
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
            <TouchableOpacity
              style={[sharedStyles.primaryButton, styles.backButton]}
              onPress={() => navigation?.navigate('Review')}
            >
              <Text style={sharedStyles.primaryButtonText}>Open Smart Review</Text>
            </TouchableOpacity>
          </Card>
        ) : null}
      </ScreenShell>
    );
  }

  return (
    <ScreenShell
      title={quiz.title}
      subtitle={`Question ${index + 1} of ${total} · Score so far: ${score}`}
      showBack
      onBack={() => navigation?.goBack()}
    >
      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, { width: `${((index + (checked ? 1 : 0)) / total) * 100}%` }]} />
      </View>

      <Card style={styles.questionCard}>
        <Text style={styles.question}>{question.question}</Text>
        {question.questionAr ? <Text style={styles.questionAr}>{question.questionAr}</Text> : null}
      </Card>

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
      {question.optionsAr && !checked ? (
        <Text style={styles.optionsArHint}>Arabic options appear after you check your answer.</Text>
      ) : null}

      {checked ? (
        <Card style={styles.explanationCard}>
          <Text style={[styles.explanationTitle, { color: selected === question.correctIndex ? COLORS.success : COLORS.danger }]}>
            {selected === question.correctIndex ? 'Correct!' : 'Not quite — the correct answer is highlighted above.'}
          </Text>
          <Text style={styles.explanationText}>{question.explanation}</Text>
          <Text style={styles.explanationAr}>{question.explanationAr}</Text>
          {question.optionsAr ? (
            <Text style={styles.optionsAr}>
              {question.optionsAr.map((opt, i) => `${LETTERS[i] ?? i + 1}. ${opt}`).join('\n')}
            </Text>
          ) : null}
        </Card>
      ) : null}

      <TouchableOpacity
        style={[sharedStyles.primaryButton, styles.actionButton, selected === null ? styles.disabledButton : null]}
        onPress={checked ? handleNext : handleCheck}
        disabled={selected === null}
      >
        <Text style={sharedStyles.primaryButtonText}>
          {checked ? (isLast ? 'See results' : 'Next question') : 'Check answer'}
        </Text>
      </TouchableOpacity>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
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
    textAlign: 'center',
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
