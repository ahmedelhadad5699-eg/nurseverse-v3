import React, { useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Screen, CTA, Hero, Glass, Confetti, UI } from '../ui/kit2';
import { Nura } from '../ui/Nura';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import {
  CONTENT_WIDTH,
  COLORS,
  FONT_SIZE,
  RADIUS,
  SPACING,
  TYPE,
  cyanAlpha,
  useResponsive,
} from '../theme';
import Card from '../components/Card';
import Button from '../components/Button';
import EmptyState from '../components/EmptyState';
import QuizOption from '../components/QuizOption';
import type { QuizOptionState } from '../components/QuizOption';
import { totalXp, XP_PER_CORRECT } from '../data/xp';
import ScreenShell from '../components/ScreenShell';
import { LESSON_INDEX } from '../data/lessonIndex';
import { loadQuizSet } from '../content/repository';
import type { QuizSet } from '../data/types';
import { useProgress } from '../state/ProgressContext';
import { missedQuestions, recommendLessonForSet } from '../agents/adaptiveQuiz';
import {
  abilityBand,
  chooseNextQuestion,
  estimateDifficulty,
  initialAbility,
  questionType,
  updateAbility,
} from '../engine/smartQuestionEngine';
import type { SmartChoice } from '../engine/smartQuestionEngine';
import { questionIndexFrom } from '../engine/appIndex';
import { competenciesForSet } from '../engine/competency';
import { recordEvidence } from '../state/evidence';
import { loadAuthoredQuestionDepth, questionDepthRuntime } from '../data/questionDepth/runtime';
import type { AuthoredDepthMap } from '../data/questionDepth/runtime';
import {
  CONFIDENCE_LABELS,
  CONFIDENCE_LEVELS,
  calibrationSummary,
  confidenceFeedback,
  fragileQuestionIds,
} from '../engine/confidence';
import type { AnswerConfidence, RatedAnswer } from '../engine/confidence';

type QuizRunnerScreenProps = {
  navigation?: NativeStackScreenProps<RootStackParamList, 'QuizRunner'>['navigation'];
  route?: NativeStackScreenProps<RootStackParamList, 'QuizRunner'>['route'];
};

const LETTERS = ['A', 'B', 'C', 'D'];
const PASS_MARK = 70;

export default function QuizRunnerScreen({ navigation, route }: QuizRunnerScreenProps) {
  const setId = route?.params?.setId;
  const { width: winW, height: winH, gutter: themeGutter } = useResponsive(CONTENT_WIDTH.reading);
  const isSmall = winW < 380;
  const isShort = winH < 500;
  const gutter = isSmall ? SPACING.md : themeGutter;
  const nuraResultSize = isShort ? 92 : winW >= 768 ? 140 : winW < 380 ? 104 : 120;
  const nuraFeedbackSize = isShort ? 44 : winW >= 768 ? 68 : winW < 380 ? 52 : 60;
  // The questions for this set live in a lazily loaded content chunk.
  const [quiz, setQuiz] = useState<QuizSet | undefined>(undefined);
  const [quizLoading, setQuizLoading] = useState(Boolean(setId));
  const [retryNonce, setRetryNonce] = useState(0);
  // Hand-authored per-option rationales load as small dynamic chunks;
  // derived explanations render instantly until they arrive (Phase 65).
  const [authoredDepth, setAuthoredDepth] = useState<AuthoredDepthMap | undefined>(undefined);
  useEffect(() => {
    let alive = true;
    loadAuthoredQuestionDepth().then((map) => {
      if (alive) setAuthoredDepth(map);
    });
    return () => {
      alive = false;
    };
  }, []);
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
  const { quizAttempts, recordQuizAttempt, completedLessonIds, reviewItems } = useProgress();

  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  // Confidence calibration: rated before checking, always optional —
  // it never blocks "Check answer". See src/engine/confidence.ts.
  const [confidence, setConfidence] = useState<AnswerConfidence | null>(null);
  const [confidenceByQuestionId, setConfidenceByQuestionId] = useState<
    Record<string, AnswerConfidence>
  >({});

  // Smart adaptive engine: the next question is chosen live after
  // every answer from the learner's real ability estimate, missed /
  // fragile / due questions first, then the most informative
  // difficulty near their current level (see smartQuestionEngine).
  const lastAttempt = setId ? quizAttempts[setId] : undefined;
  const [orderedIds, setOrderedIds] = useState<string[]>([]);
  const [ability, setAbility] = useState(0);
  const [smartChoice, setSmartChoice] = useState<SmartChoice | undefined>(undefined);
  const dueIds = useMemo(
    () =>
      Object.values(reviewItems ?? {})
        .filter(
          (item) => item.setId === setId && item.dueDay <= new Date().toISOString().slice(0, 10),
        )
        .map((item) => item.questionId),
    [reviewItems, setId],
  );
  useEffect(() => {
    if (!quiz) return;
    const startAbility = initialAbility(Object.values(quizAttempts));
    const first = chooseNextQuestion(quiz.questions, {
      ability: startAbility,
      level: quiz.level,
      wrongIds: lastAttempt?.wrongQuestionIds ?? [],
      fragileIds: lastAttempt?.fragileQuestionIds ?? [],
      dueIds,
      seenIds: lastAttempt?.questionIds ?? [],
      seed: quiz.questions.length,
    });
    setAbility(startAbility);
    setSmartChoice(first);
    setOrderedIds(first ? [first.question.id] : []);
    setIndex(0);
    setSelected(null);
    setChecked(false);
    setScore(0);
    setSelectedAnswers({});
    setConfidence(null);
    setConfidenceByQuestionId({});
    setFinished(false);
    // Start once per loaded set; later picks use live session state.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [quiz?.id]);
  const questions = useMemo(() => {
    if (!quiz) return [];
    const byId = new Map(quiz.questions.map((q) => [q.id, q]));
    return orderedIds.map((id) => byId.get(id)).filter(Boolean) as typeof quiz.questions;
  }, [quiz, orderedIds]);
  const total = quiz?.questions.length ?? 0;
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
      <ScreenShell
        title="Quiz"
        showBack
        onBack={() => navigation?.goBack()}
        maxContentWidth={CONTENT_WIDTH.reading}
      >
        <View style={styles.column}>
          <EmptyState
            variant="loading"
            showSkeleton
            title="Loading quiz…"
            messageAr="جارٍ تحميل الاختبار…"
          />
        </View>
      </ScreenShell>
    );
  }

  if (!quiz || !question) {
    return (
      <ScreenShell
        title="Quiz"
        showBack
        onBack={() => navigation?.goBack()}
        maxContentWidth={CONTENT_WIDTH.reading}
      >
        <View style={styles.column}>
          <EmptyState
            variant="error"
            title="Quiz not available yet"
            message="This quiz could not be loaded. If you are offline, reconnect once — or download all lessons for offline use in Settings — then try again."
            messageAr="تعذر تحميل هذا الاختبار. اتصل بالإنترنت مرة واحدة — أو نزّل الدروس للاستخدام دون اتصال من الإعدادات — ثم حاول مجدداً."
            actionLabel="Try again"
            onAction={() => setRetryNonce((n) => n + 1)}
            secondaryActionLabel="Back"
            onSecondaryAction={() => navigation?.goBack()}
          />
        </View>
      </ScreenShell>
    );
  }

  const handleCheck = () => {
    if (selected === null || !question) return;
    setChecked(true);
    setSelectedAnswers((prev) => ({ ...prev, [question.id]: selected }));
    if (confidence) {
      setConfidenceByQuestionId((prev) => ({ ...prev, [question.id]: confidence }));
    }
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
        const rated: RatedAnswer[] = questions
          .filter((q) => confidenceByQuestionId[q.id])
          .map((q) => ({
            questionId: q.id,
            confidence: confidenceByQuestionId[q.id],
            correct: selectedAnswers[q.id] === q.correctIndex,
          }));
        recordQuizAttempt({
          questionIds: questions.map((q) => q.id),
          setId,
          score,
          total,
          pct: Math.round((score / total) * 100),
          dateISO: new Date().toISOString(),
          wrongQuestionIds: missed.map((q) => q.id),
          confidenceByQuestionId,
          fragileQuestionIds: fragileQuestionIds(rated),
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
    } else if (quiz && question) {
      const nextAbility = updateAbility(
        ability,
        estimateDifficulty(question, quiz.level),
        selectedAnswers[question.id] === question.correctIndex,
        confidenceByQuestionId[question.id] ?? null,
      );
      const remaining = quiz.questions.filter((q) => !orderedIds.includes(q.id));
      const next = chooseNextQuestion(remaining, {
        ability: nextAbility,
        level: quiz.level,
        wrongIds: lastAttempt?.wrongQuestionIds ?? [],
        fragileIds: lastAttempt?.fragileQuestionIds ?? [],
        dueIds,
        seenIds: lastAttempt?.questionIds ?? [],
        usedTypes: questions.map((q) => questionType(q)),
        seed: quiz.questions.length + index + 1,
      });
      setAbility(nextAbility);
      setSmartChoice(next);
      if (next) setOrderedIds((prev) => [...prev, next.question.id]);
      setIndex((prev) => prev + 1);
      setSelected(null);
      setChecked(false);
      setConfidence(null);
    }
  };

  const handleRetry = () => {
    if (quiz) {
      const startAbility = initialAbility(Object.values(quizAttempts));
      const first = chooseNextQuestion(quiz.questions, {
        ability: startAbility,
        level: quiz.level,
        wrongIds: lastAttempt?.wrongQuestionIds ?? [],
        fragileIds: lastAttempt?.fragileQuestionIds ?? [],
        dueIds,
        seenIds: lastAttempt?.questionIds ?? [],
        seed: quiz.questions.length + 99,
      });
      setAbility(startAbility);
      setSmartChoice(first);
      setOrderedIds(first ? [first.question.id] : []);
    }
    setIndex(0);
    setSelected(null);
    setChecked(false);
    setScore(0);
    setSelectedAnswers({});
    setConfidence(null);
    setConfidenceByQuestionId({});
    setFinished(false);
  };

  if (finished) {
    const xpTotal = totalXp(quizAttempts, completedLessonIds.size);
    const pct = total === 0 ? 0 : Math.round((score / total) * 100);
    const passed = pct >= PASS_MARK;
    const missedCount = total - score;
    const ratedAnswers: RatedAnswer[] = questions
      .filter((q) => confidenceByQuestionId[q.id])
      .map((q) => ({
        questionId: q.id,
        confidence: confidenceByQuestionId[q.id],
        correct: selectedAnswers[q.id] === q.correctIndex,
      }));
    const calibration = calibrationSummary(ratedAnswers);
    const fragileCount = calibration.fragileCorrect;
    const reviewQueueCount = missedCount + fragileCount;
    return (
      <Screen>
        <ScrollView
          contentContainerStyle={{
            padding: gutter,
            paddingBottom: isShort ? SPACING.xxl : SPACING.xxxl,
            width: '100%',
            maxWidth: CONTENT_WIDTH.reading,
            alignSelf: 'center',
          }}
          showsVerticalScrollIndicator={false}
          style={{ flex: 1 }}
        >
          <Hero
            style={{ alignItems: 'center', paddingVertical: isShort ? SPACING.lg : SPACING.xxl }}
          >
            {passed ? <Confetti /> : null}
            {/* Result: Nura celebrates a pass, encourages a retry otherwise. */}
            <Nura state={passed ? 'celebrating' : 'encouraging'} size={nuraResultSize} decorative />
            <Text
              style={{
                ...TYPE.h1,
                color: COLORS.white,
                marginTop: SPACING.sm,
                textAlign: 'center',
              }}
              accessibilityRole="header"
            >
              {passed ? 'Well done!' : 'Keep practising!'}
            </Text>
            <Text style={{ ...TYPE.h3, color: COLORS.white, marginTop: SPACING.xs }}>
              {score} / {total} correct ({pct}%)
            </Text>
            <View
              style={{
                flexDirection: 'row',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: SPACING.md,
                marginTop: SPACING.lg,
              }}
            >
              <View style={styles.xpChip}>
                <Text style={styles.xpChipText}>{`+${score * XP_PER_CORRECT} XP`}</Text>
              </View>
              <View style={styles.xpChip}>
                <Text style={styles.xpChipText}>{`Total ${xpTotal} XP`}</Text>
              </View>
            </View>
          </Hero>
          <Glass style={{ padding: isSmall ? SPACING.md : SPACING.lg, marginTop: SPACING.lg }}>
            <Text style={{ color: UI.text, fontSize: FONT_SIZE.md, lineHeight: 22 }}>
              {passed
                ? `You passed with ${pct}%. Review the questions you missed and keep the streak going.`
                : `You need ${PASS_MARK}% to pass. Review the explanations and try again — you will get there.`}
            </Text>
            <Text style={styles.resultTextAr}>
              {passed
                ? 'أحسنت! لقد اجتزت الاختبار. راجع الأسئلة التي أخطأت فيها وواصل التقدم.'
                : 'تحتاج إلى 70% للنجاح. راجع الشروحات وحاول مرة أخرى.'}
            </Text>
            <Text style={{ color: UI.muted, fontSize: FONT_SIZE.sm, marginTop: SPACING.sm }}>
              XP: 10 per correct answer in each quiz's latest attempt, plus 20 per completed lesson.
            </Text>
            <View
              style={{
                marginTop: SPACING.lg,
                width: '100%',
                maxWidth: CONTENT_WIDTH.narrow,
                alignSelf: 'center',
              }}
            >
              <CTA label="Retry quiz" onPress={handleRetry} />
            </View>
            <View
              style={{
                marginTop: SPACING.md,
                width: '100%',
                maxWidth: CONTENT_WIDTH.narrow,
                alignSelf: 'center',
              }}
            >
              <CTA ghost label="Back to quizzes" onPress={() => navigation?.goBack()} />
            </View>
          </Glass>
          {calibration.rated > 0 ? (
            <Card style={styles.recommendCard}>
              <Text style={styles.recommendTitle}>Confidence check</Text>
              <Text style={styles.recommendTextAr}>فحص الثقة</Text>
              <Text style={styles.recommendText}>
                {`You rated ${calibration.rated} of ${total} answers: ${calibration.solid} solid, ${calibration.building} building, ${calibration.fragileCorrect} guessed right, ${calibration.awareGaps} known gaps, ${calibration.confidentErrors} confident errors.`}
                {calibration.sureAccuracyPct !== null
                  ? ` When you said "sure", you were right ${calibration.sureAccuracyPct}% of the time in this run.`
                  : ''}
              </Text>
              {calibration.guidanceEn ? (
                <Text style={styles.recommendText}>{calibration.guidanceEn}</Text>
              ) : null}
              {calibration.guidanceAr ? (
                <Text style={styles.recommendTextAr}>{calibration.guidanceAr}</Text>
              ) : null}
            </Card>
          ) : null}
          {recommendedLesson && missedCount > 0 ? (
            <Card style={styles.recommendCard}>
              <Text style={styles.recommendTitle}>Review this lesson next</Text>
              <Text style={styles.recommendText}>
                {missedCount} question{missedCount === 1 ? '' : 's'} missed — this lesson teaches
                exactly that material: {recommendedLesson.title}.
              </Text>
              <Text style={styles.recommendTextAr}>
                راجع هذا الدرس — فهو يشرح نفس الموضوعات التي أخطأت فيها.
              </Text>
              <Button
                label="Open lesson"
                fullWidth
                style={styles.backButton}
                onPress={() =>
                  navigation?.navigate('LessonDetail', { lessonId: recommendedLesson.id })
                }
              />
            </Card>
          ) : null}
          {reviewQueueCount > 0 ? (
            <Card style={styles.recommendCard}>
              <Text style={styles.recommendTitle}>Smart Review</Text>
              <Text style={styles.recommendText}>
                {`${reviewQueueCount} question${reviewQueueCount === 1 ? ' is' : 's are'} now in your review queue${
                  fragileCount > 0 ? ` (${missedCount} missed, ${fragileCount} guessed right)` : ''
                }, with the explanation and a schedule that brings each one back until it sticks.`}
              </Text>
              <Text style={styles.recommendTextAr}>
                الأسئلة التي أخطأت فيها أو خمّنت إجابتها الآن في قائمة المراجعة الذكية، وستعود حتى
                تثبت.
              </Text>
              <Button
                label="Open Smart Review"
                fullWidth
                style={styles.backButton}
                onPress={() => navigation?.navigate('Review')}
              />
            </Card>
          ) : null}
        </ScrollView>
      </Screen>
    );
  }

  const ok = selected === question.correctIndex;
  return (
    <Screen>
      <ScrollView
        contentContainerStyle={{
          padding: gutter,
          paddingBottom: isShort ? SPACING.lg : SPACING.xxl,
          width: '100%',
          maxWidth: CONTENT_WIDTH.reading,
          alignSelf: 'center',
        }}
        showsVerticalScrollIndicator={false}
        style={{ flex: 1 }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: SPACING.md }}>
          <Pressable
            onPress={() => navigation?.goBack()}
            accessibilityRole="button"
            accessibilityLabel="Close"
            style={({ pressed }) => ({
              width: 44,
              height: 44,
              borderRadius: 14,
              backgroundColor: COLORS.glass2,
              borderWidth: 1,
              borderColor: pressed ? COLORS.cyan : UI.line,
              alignItems: 'center',
              justifyContent: 'center',
              opacity: pressed ? 0.8 : 1,
            })}
          >
            <Ionicons name="close" size={22} color={UI.text} />
          </Pressable>
          <View
            accessible
            accessibilityRole="progressbar"
            accessibilityLabel="Quiz progress"
            accessibilityValue={{
              min: 0,
              max: total,
              now: index + (checked ? 1 : 0),
              text: `Question ${index + 1} of ${total}`,
            }}
            style={{
              flex: 1,
              height: 12,
              borderRadius: RADIUS.xs,
              backgroundColor: COLORS.glass3,
              overflow: 'hidden',
            }}
          >
            <View
              style={{
                width: `${((index + (checked ? 1 : 0)) / total) * 100}%`,
                height: '100%',
                borderRadius: RADIUS.xs,
                backgroundColor: UI.cyan,
              }}
            />
          </View>
        </View>
        <Text
          style={{ color: UI.muted, fontSize: FONT_SIZE.sm, marginTop: SPACING.md }}
        >{`${quiz.title} · Question ${index + 1} of ${total} · Score so far: ${score}`}</Text>
        <View
          style={{
            marginTop: SPACING.md,
            borderRadius: RADIUS.lg,
            padding: isSmall ? SPACING.md : SPACING.lg,
            borderWidth: 1,
            borderColor: cyanAlpha(0.45),
            backgroundColor: COLORS.surface,
          }}
        >
          <Text
            style={{ color: UI.cyan, fontSize: FONT_SIZE.xs, fontWeight: '800' }}
          >{`SMART ADAPTIVE ENGINE · ${abilityBand(ability).en.toUpperCase()}`}</Text>
          <Text style={styles.explanationAr}>{`محرك ذكي تكيفي · ${abilityBand(ability).ar}`}</Text>
          {smartChoice ? (
            <Text
              style={{
                color: UI.text,
                fontSize: FONT_SIZE.sm,
                lineHeight: 20,
                marginTop: SPACING.xs,
              }}
            >
              {smartChoice.reasonEn}
            </Text>
          ) : null}
          {smartChoice ? <Text style={styles.explanationAr}>{smartChoice.reasonAr}</Text> : null}
        </View>
        {question.draft ? (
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

        {(() => {
          const depth = questionDepthRuntime(question, authoredDepth);
          if (!depth.vignette.en) return null;
          return (
            <View
              style={{
                marginTop: isShort ? SPACING.md : SPACING.lg,
                borderRadius: RADIUS.lg,
                padding: isSmall ? SPACING.md : SPACING.lg,
                borderWidth: 1,
                borderColor: COLORS.border,
                backgroundColor: COLORS.surface,
              }}
            >
              <Text style={{ color: UI.cyan, fontSize: FONT_SIZE.xs, fontWeight: '800' }}>
                CLINICAL VIGNETTE (FICTIONAL)
              </Text>
              <Text
                style={{
                  color: UI.text,
                  fontSize: FONT_SIZE.md,
                  lineHeight: 22,
                  marginTop: SPACING.sm,
                }}
              >
                {depth.vignette.en}
              </Text>
              <Text style={styles.explanationAr}>{depth.vignette.ar}</Text>
            </View>
          );
        })()}
        <Text
          style={{
            color: UI.text,
            fontSize: isSmall ? FONT_SIZE.lg : FONT_SIZE.xl,
            fontWeight: '800',
            lineHeight: isSmall ? 25 : 29,
            marginTop: isShort ? SPACING.md : SPACING.lg,
          }}
        >
          {question.question}
        </Text>
        {question.questionAr ? (
          <Text
            style={{
              color: UI.muted,
              fontSize: FONT_SIZE.md,
              lineHeight: 24,
              textAlign: 'right',
              writingDirection: 'rtl',
              marginTop: SPACING.sm,
            }}
          >
            {question.questionAr}
          </Text>
        ) : null}

        <View style={{ marginTop: SPACING.lg }}>
          {question.options.map((option, optionIndex) => (
            <QuizOption
              key={optionIndex}
              letter={LETTERS[optionIndex] ?? String(optionIndex + 1)}
              text={option}
              state={optionState(optionIndex)}
              selected={selected === optionIndex}
              disabled={checked}
              onPress={() => setSelected(optionIndex)}
            />
          ))}
        </View>
        {question.optionsAr && !checked ? (
          <Text style={styles.optionsArHint}>
            Arabic options appear after you check your answer.
          </Text>
        ) : null}

        {!checked ? (
          <View style={{ marginTop: SPACING.lg }}>
            <Text style={{ color: UI.muted, fontSize: FONT_SIZE.sm, fontWeight: '700' }}>
              How sure are you? (optional)
            </Text>
            <Text style={styles.explanationAr}>ما مدى ثقتك؟ (اختياري)</Text>
            <View style={{ flexDirection: 'row', gap: SPACING.sm, marginTop: SPACING.sm }}>
              {CONFIDENCE_LEVELS.map((level) => {
                const active = confidence === level;
                return (
                  <Button
                    key={level}
                    size="sm"
                    variant="secondary"
                    selected={active}
                    label={CONFIDENCE_LABELS[level].en}
                    labelAr={CONFIDENCE_LABELS[level].ar}
                    onPress={() => setConfidence(active ? null : level)}
                    style={{ flex: 1, minHeight: 48, borderRadius: RADIUS.md }}
                  />
                );
              })}
            </View>
          </View>
        ) : null}

        {checked ? (
          <View
            style={{
              marginTop: SPACING.md,
              borderRadius: RADIUS.xl,
              padding: isSmall ? SPACING.md : SPACING.lg,
              borderWidth: 1,
              borderColor: ok ? COLORS.success : COLORS.danger,
              backgroundColor: ok ? COLORS.successDim : COLORS.dangerDim,
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: SPACING.md }}>
              {/* Feedback: happy on correct, encouraging on wrong; the live-region
                  text beside her carries the result for assistive tech. */}
              <Nura state={ok ? 'happy' : 'encouraging'} size={nuraFeedbackSize} decorative />
              <Text
                style={{
                  flex: 1,
                  minWidth: 0,
                  color: ok ? COLORS.success : COLORS.dangerText,
                  fontSize: FONT_SIZE.lg,
                  fontWeight: '800',
                }}
                accessibilityLiveRegion="polite"
              >
                {ok ? 'Correct!' : 'Not quite — the correct answer is highlighted above.'}
              </Text>
            </View>
            <Text
              style={{
                color: UI.text,
                fontSize: FONT_SIZE.md,
                lineHeight: 22,
                marginTop: SPACING.sm,
              }}
            >
              {question.explanation}
            </Text>
            <Text style={styles.explanationAr}>{question.explanationAr}</Text>
            {confidence ? (
              <View
                style={{
                  marginTop: SPACING.md,
                  borderTopWidth: 1,
                  borderTopColor: COLORS.borderSoft,
                  paddingTop: SPACING.md,
                }}
              >
                <Text style={{ color: UI.cyan, fontSize: FONT_SIZE.xs, fontWeight: '800' }}>
                  CONFIDENCE CHECK
                </Text>
                <Text
                  style={{
                    color: UI.text,
                    fontSize: FONT_SIZE.sm,
                    lineHeight: 20,
                    marginTop: SPACING.xs,
                  }}
                >
                  {confidenceFeedback(confidence, ok).en}
                </Text>
                <Text style={styles.explanationAr}>{confidenceFeedback(confidence, ok).ar}</Text>
              </View>
            ) : null}
            {(() => {
              const depth = questionDepthRuntime(question, authoredDepth);
              return (
                <View
                  style={{
                    marginTop: SPACING.md,
                    borderTopWidth: 1,
                    borderTopColor: COLORS.borderSoft,
                    paddingTop: SPACING.md,
                  }}
                >
                  <Text style={{ color: UI.cyan, fontSize: FONT_SIZE.xs, fontWeight: '800' }}>
                    WHY EACH OPTION?
                  </Text>
                  <Text style={styles.explanationAr}>لماذا كل اختيار؟</Text>
                  {depth.optionRationales.map((r, i) => (
                    <View key={i} style={{ marginTop: SPACING.md }}>
                      <Text
                        style={{
                          color: i === question.correctIndex ? COLORS.success : UI.muted,
                          fontSize: FONT_SIZE.sm,
                          fontWeight: '800',
                          lineHeight: 20,
                        }}
                      >
                        {`${LETTERS[i] ?? i + 1}. ${question.options[i]} ${i === question.correctIndex ? '✓' : '✗'}`}
                      </Text>
                      <Text
                        style={{
                          color: UI.text,
                          fontSize: FONT_SIZE.sm,
                          lineHeight: 20,
                          marginTop: SPACING.xxs,
                        }}
                      >
                        {r.en}
                      </Text>
                      <Text style={styles.explanationAr}>{r.ar}</Text>
                    </View>
                  ))}
                  <Text style={{ color: UI.muted, fontSize: FONT_SIZE.xs, marginTop: SPACING.md }}>
                    {depth.source === 'derived'
                      ? 'Built from this question’s own explanation · pending clinician review'
                      : 'Draft study explanation · pending clinician review'}
                  </Text>
                  {depth.source === 'derived' ? (
                    <Text style={styles.explanationAr}>
                      مبني من شرح هذا السؤال نفسه · بانتظار مراجعة سريرية
                    </Text>
                  ) : null}
                </View>
              );
            })()}
            {(() => {
              const src = questionIndex.get(question.id);
              if (!src?.sourceQuote) return null;
              return (
                <View
                  style={{
                    marginTop: SPACING.md,
                    borderLeftWidth: 3,
                    borderLeftColor: UI.cyan,
                    paddingLeft: SPACING.md,
                  }}
                >
                  <Text style={{ color: UI.cyan, fontSize: FONT_SIZE.xs, fontWeight: '800' }}>
                    {`FROM THE LESSON${src.sectionTitle ? ` — ${src.sectionTitle.toUpperCase()}` : ''}`}
                  </Text>
                  <Text
                    style={{
                      color: UI.text,
                      fontSize: FONT_SIZE.sm,
                      lineHeight: 20,
                      marginTop: SPACING.xs,
                    }}
                  >{`"${src.sourceQuote}"`}</Text>
                  <Text style={{ color: UI.muted, fontSize: FONT_SIZE.xs, marginTop: SPACING.xs }}>
                    Auto-matched to the lesson text · pending clinician review
                  </Text>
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

        <View
          style={{
            marginTop: SPACING.lg,
            width: '100%',
            maxWidth: CONTENT_WIDTH.narrow,
            alignSelf: 'center',
          }}
        >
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
  column: { width: '100%', maxWidth: CONTENT_WIDTH.reading, alignSelf: 'center' },
  xpChip: {
    backgroundColor: COLORS.surfaceArtwork,
    borderWidth: 1,
    borderColor: cyanAlpha(0.35),
    borderRadius: RADIUS.pill,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  xpChipText: { ...TYPE.label, color: COLORS.white, fontWeight: '800' },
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
    writingDirection: 'rtl',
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
    writingDirection: 'rtl',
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
    writingDirection: 'rtl',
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
    writingDirection: 'rtl',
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
    writingDirection: 'rtl',
    marginTop: SPACING.sm,
  },
});
