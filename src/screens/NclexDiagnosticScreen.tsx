/**
 * NurseVerse V3 — NCLEX readiness diagnostic.
 *
 * Phase 1 of the Arabic-first NCLEX pathway (owner-ordered 2026-12-06):
 * 30 original NCLEX-style questions, instant bilingual rationales, a
 * weakness breakdown by category, a study plan that links into real
 * NurseVerse lessons, and a waitlist form.
 *
 * Honesty rules: this is an educational readiness estimate only — not
 * an official NCLEX predictor, not affiliated with NCSBN, and it
 * promises nothing about exams, licensing, immigration or jobs. The
 * waitlist and last result are stored on this device only
 * (AsyncStorage); nothing is sent anywhere yet, and the screen says so.
 */

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AccessibilityInfo,
  Animated,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import PageShell from '../ui/PageShell';
import { CTA, Glass, Hero, Pill, Ring, UI } from '../ui/kit2';
import { COLORS, FONT_SIZE, SPACING, sharedStyles } from '../theme';
import QuizOption from '../components/QuizOption';
import type { QuizOptionState } from '../components/QuizOption';
import { lessonMeta } from '../data/catalog-index';
import { DIAGNOSTIC_CATEGORIES, DIAGNOSTIC_QUESTIONS } from '../diagnostic/questions';
import type { DiagnosticCategoryId } from '../diagnostic/questions';
import {
  ENGLISH_LEVELS,
  TARGET_DESTINATIONS,
  buildStudyPlan,
  loadDiagnosticResult,
  loadWaitlistEntry,
  saveDiagnosticResult,
  saveWaitlistEntry,
  scoreDiagnostic,
  validateWaitlist,
} from '../diagnostic/logic';
import type {
  DiagnosticAnswers,
  DiagnosticResult,
  StoredDiagnosticResult,
  WaitlistEntry,
  WaitlistErrors,
} from '../diagnostic/logic';

type NclexDiagnosticScreenProps = {
  navigation?: NativeStackScreenProps<RootStackParamList, 'NclexDiagnostic'>['navigation'];
  route?: NativeStackScreenProps<RootStackParamList, 'NclexDiagnostic'>['route'];
};

const LETTERS = ['A', 'B', 'C', 'D'];

const CATEGORY_ICONS: Record<DiagnosticCategoryId, keyof typeof Ionicons.glyphMap> = {
  'safe-effective-care': 'shield-checkmark-outline',
  'health-promotion': 'heart-outline',
  psychosocial: 'people-outline',
  pharmacology: 'medkit-outline',
  'reduction-of-risk': 'warning-outline',
  'physiological-adaptation': 'pulse-outline',
};

/** True when the OS asks for reduced motion; animations then jump to final state. */
function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    let alive = true;
    AccessibilityInfo.isReduceMotionEnabled()
      .then((enabled) => {
        if (alive) setReduced(enabled);
      })
      .catch(() => undefined);
    return () => {
      alive = false;
    };
  }, []);
  return reduced;
}

/** Premium progress/weakness bar: animates to its value unless reduced motion. */
function AnimatedBar({
  pct,
  color,
  reducedMotion,
}: {
  pct: number;
  color: string;
  reducedMotion: boolean;
}) {
  const anim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (reducedMotion) {
      anim.setValue(pct);
      return undefined;
    }
    const animation = Animated.timing(anim, {
      toValue: pct,
      duration: 450,
      useNativeDriver: false,
    });
    animation.start();
    return () => animation.stop();
  }, [anim, pct, reducedMotion]);
  const width = anim.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
  });
  return (
    <View style={styles.progressTrack}>
      <Animated.View style={[styles.progressFill, { width, backgroundColor: color }]} />
    </View>
  );
}

function categoryOf(id: DiagnosticCategoryId) {
  return DIAGNOSTIC_CATEGORIES.find((c) => c.id === id);
}

function formatDate(iso: string): string {
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? '' : date.toLocaleDateString();
}

function barColor(pct: number): string {
  if (pct >= 80) return COLORS.success;
  if (pct >= 60) return COLORS.cyan;
  if (pct >= 40) return COLORS.warning;
  return COLORS.danger;
}

function Disclaimer() {
  return (
    <Glass style={styles.block}>
      <View style={styles.rowTop}>
        <Ionicons name="information-circle-outline" size={20} color={COLORS.cyan} />
        <Text style={[styles.body, styles.flex]}>Educational readiness estimate only</Text>
      </View>
      <Text style={styles.muted}>
        This 30-question diagnostic estimates where to focus your study. It is not an
        official NCLEX predictor, is not affiliated with NCSBN, and does not guarantee
        any exam, licensing, immigration or employment outcome.
      </Text>
      <Text style={styles.arabic}>
        هذا الاختبار تقدير تعليمي للجاهزية فقط، وليس متنبئاً رسمياً بنتيجة NCLEX ولا
        تابعاً لـ NCSBN، ولا يضمن أي نتيجة في الامتحان أو الترخيص أو الهجرة أو التوظيف.
      </Text>
    </Glass>
  );
}

function ChipChoices({
  label,
  options,
  value,
  onChange,
  error,
}: {
  label: string;
  options: readonly string[];
  value: string;
  onChange: (next: string) => void;
  error?: string;
}) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.chipWrap}>
        {options.map((option) => (
          <Pressable
            key={option}
            onPress={() => onChange(option)}
            accessibilityRole="button"
            accessibilityLabel={`${label}: ${option}`}
            accessibilityState={{ selected: value === option }}
          >
            <Pill label={option} on={value === option} />
          </Pressable>
        ))}
      </View>
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

function WaitlistForm() {
  const [country, setCountry] = useState('');
  const [yearsExperience, setYearsExperience] = useState('');
  const [englishLevel, setEnglishLevel] = useState('');
  const [targetDestination, setTargetDestination] = useState('');
  const [errors, setErrors] = useState<WaitlistErrors>({});
  const [saved, setSaved] = useState<WaitlistEntry | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let alive = true;
    loadWaitlistEntry()
      .then((entry) => {
        if (!alive || !entry) return;
        setSaved(entry);
        setCountry(entry.country);
        setYearsExperience(String(entry.yearsExperience));
        setEnglishLevel(entry.englishLevel);
        setTargetDestination(entry.targetDestination);
      })
      .catch(() => undefined);
    return () => {
      alive = false;
    };
  }, []);

  const submit = async () => {
    const check = validateWaitlist({ country, yearsExperience, englishLevel, targetDestination });
    setErrors(check.errors);
    setSaveError(null);
    if (!check.valid || !check.entry) return;
    setSaving(true);
    try {
      const entry = await saveWaitlistEntry(check.entry);
      setSaved(entry);
    } catch {
      setSaveError('Could not save on this device. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Glass style={styles.block} glow>
      <Text style={styles.sectionTitle}>NCLEX pathway waitlist</Text>
      <Text style={styles.muted}>
        Tell us where you are starting from — the advanced NCLEX prep pathway for nurses
        aiming at global markets is being built now, and this waitlist shapes it. For
        now this is saved only on this device — NurseVerse cannot see it or
        contact you from this form yet. Joining is free and promises nothing about jobs,
        visas, licences or exam results.
      </Text>
      <Text style={styles.arabic}>
        أخبرنا من أين تبدأ حتى يُبنى المسار لممرضين مثلك. حالياً تُحفظ هذه البيانات على
        جهازك فقط، ولا تستطيع NurseVerse رؤيتها أو التواصل معك من هذا النموذج بعد.
        الانضمام مجاني ولا يَعِد بوظيفة أو تأشيرة أو ترخيص أو نتيجة امتحان.
      </Text>

      <View style={styles.field}>
        <Text style={styles.label}>Current country</Text>
        <TextInput
          value={country}
          onChangeText={(text) => {
            setCountry(text);
            setErrors((prev) => ({ ...prev, country: undefined }));
          }}
          placeholder="e.g. Egypt"
          placeholderTextColor={COLORS.mutedDark}
          accessibilityLabel="Current country"
          autoCapitalize="words"
          style={sharedStyles.input}
        />
        {errors.country ? <Text style={styles.error}>{errors.country}</Text> : null}
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>Years of nursing experience</Text>
        <TextInput
          value={yearsExperience}
          onChangeText={(text) => {
            setYearsExperience(text.replace(/[^0-9]/g, ''));
            setErrors((prev) => ({ ...prev, yearsExperience: undefined }));
          }}
          placeholder="e.g. 3 (0 if still a student)"
          placeholderTextColor={COLORS.mutedDark}
          accessibilityLabel="Years of nursing experience"
          keyboardType="numeric"
          style={sharedStyles.input}
        />
        {errors.yearsExperience ? (
          <Text style={styles.error}>{errors.yearsExperience}</Text>
        ) : null}
      </View>

      <ChipChoices
        label="English level"
        options={ENGLISH_LEVELS}
        value={englishLevel}
        onChange={(next) => {
          setEnglishLevel(next);
          setErrors((prev) => ({ ...prev, englishLevel: undefined }));
        }}
        error={errors.englishLevel}
      />
      <ChipChoices
        label="Target destination"
        options={TARGET_DESTINATIONS}
        value={targetDestination}
        onChange={(next) => {
          setTargetDestination(next);
          setErrors((prev) => ({ ...prev, targetDestination: undefined }));
        }}
        error={errors.targetDestination}
      />

      {saveError ? <Text style={styles.error}>{saveError}</Text> : null}
      <CTA
        label={
          saving
            ? 'Saving…'
            : saved
              ? 'Update waitlist details (on this device)'
              : 'Save to waitlist (on this device)'
        }
        icon="bookmark-outline"
        disabled={saving}
        onPress={() => void submit()}
      />
      {saved ? (
        <View style={[styles.rowTop, styles.savedRow]}>
          <Ionicons name="checkmark-circle" size={19} color={COLORS.success} />
          <Text style={[styles.muted, styles.flex]}>
            {`Saved on this device${formatDate(saved.savedAt) ? ` on ${formatDate(saved.savedAt)}` : ''}: ${saved.country} · ${saved.yearsExperience} yrs experience · ${saved.englishLevel} · aiming for ${saved.targetDestination}.`}
          </Text>
        </View>
      ) : null}
    </Glass>
  );
}

export default function NclexDiagnosticScreen({ navigation }: NclexDiagnosticScreenProps) {
  const [phase, setPhase] = useState<'intro' | 'quiz' | 'results'>('intro');
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<DiagnosticAnswers>({});
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [result, setResult] = useState<DiagnosticResult | null>(null);
  const [lastStored, setLastStored] = useState<StoredDiagnosticResult | null>(null);
  const [showReview, setShowReview] = useState(false);
  const reducedMotion = useReducedMotion();
  const feedbackScale = useRef(new Animated.Value(1)).current;

  // Instant-feedback pop when an answer is checked (skipped for reduced motion).
  useEffect(() => {
    if (!checked || reducedMotion) return undefined;
    feedbackScale.setValue(0.97);
    const animation = Animated.spring(feedbackScale, {
      toValue: 1,
      friction: 6,
      tension: 140,
      useNativeDriver: true,
    });
    animation.start();
    return () => animation.stop();
  }, [checked, feedbackScale, reducedMotion]);

  const total = DIAGNOSTIC_QUESTIONS.length;
  const question = DIAGNOSTIC_QUESTIONS[index];
  const isLast = index === total - 1;
  const studyPlan = useMemo(() => (result ? buildStudyPlan(result) : []), [result]);

  useEffect(() => {
    let alive = true;
    loadDiagnosticResult()
      .then((stored) => {
        if (alive) setLastStored(stored);
      })
      .catch(() => undefined);
    return () => {
      alive = false;
    };
  }, []);

  const start = () => {
    setAnswers({});
    setIndex(0);
    setSelected(null);
    setChecked(false);
    setResult(null);
    setShowReview(false);
    setPhase('quiz');
  };

  const checkAnswer = () => {
    if (selected === null || !question) return;
    setAnswers((prev) => ({ ...prev, [question.id]: selected }));
    setChecked(true);
  };

  const next = () => {
    if (!isLast) {
      setIndex((prev) => prev + 1);
      setSelected(null);
      setChecked(false);
      return;
    }
    const finalResult = scoreDiagnostic(answers);
    setResult(finalResult);
    setPhase('results');
    saveDiagnosticResult(finalResult, answers)
      .then((stored) => setLastStored(stored))
      .catch(() => undefined);
  };

  const reviewLast = () => {
    if (!lastStored) return;
    setAnswers(lastStored.answers);
    setResult(scoreDiagnostic(lastStored.answers));
    setShowReview(false);
    setPhase('results');
  };

  const openLesson = (lessonId: string) => {
    navigation?.navigate('LessonDetail', { lessonId });
  };

  const optionState = (optionIndex: number): QuizOptionState => {
    if (!question) return 'default';
    if (!checked) return selected === optionIndex ? 'selected' : 'default';
    if (optionIndex === question.correctIndex) return 'correct';
    if (optionIndex === selected) return 'incorrect';
    return 'dimmed';
  };

  return (
    <PageShell
      title="NCLEX Readiness Diagnostic"
      subtitle="30 questions · weakness breakdown · study plan into real NurseVerse lessons"
      navigation={navigation}
      current="More"
      back
    >
      {phase === 'intro' ? (
        <>
          <Hero style={styles.hero}>
            <Pill label="Arabic-first NCLEX pathway · Step 1" icon="compass-outline" />
            <Text style={styles.heroTitle}>Where does your NCLEX preparation really stand?</Text>
            <Text style={styles.heroBody}>
              Answer 30 NCLEX-style questions across six categories. Every answer gets an
              instant explanation in English with Arabic underneath, then a weakness
              breakdown and a study plan that opens the exact NurseVerse lessons you need.
            </Text>
            <Text style={styles.heroArabic}>
              أجب عن 30 سؤالاً بأسلوب NCLEX في ست فئات. كل إجابة لها شرح فوري بالإنجليزية
              وتحته شرح بالعربية، ثم تحليل لنقاط الضعف وخطة مذاكرة تفتح دروس NurseVerse
              التي تحتاجها بالضبط.
            </Text>
            <View style={styles.heroStats}>
              {[
                [`${total}`, 'questions'],
                [`${DIAGNOSTIC_CATEGORIES.length}`, 'categories'],
                ['~25 min', 'at your pace'],
              ].map(([value, label]) => (
                <View key={label} style={styles.heroStat}>
                  <Text style={styles.heroStatValue}>{value}</Text>
                  <Text style={styles.heroStatLabel}>{label}</Text>
                </View>
              ))}
            </View>
          </Hero>

          <Disclaimer />

          {lastStored ? (
            <Glass style={styles.block}>
              <Text style={styles.sectionTitle}>Your last result</Text>
              <Text style={styles.muted}>
                {`${lastStored.correct}/${lastStored.total} correct (${lastStored.pct}%)${formatDate(lastStored.completedAt) ? ` · ${formatDate(lastStored.completedAt)}` : ''} · saved on this device`}
              </Text>
              <View style={styles.buttonGap}>
                <CTA label="Review last result & study plan" icon="eye-outline" ghost onPress={reviewLast} />
              </View>
            </Glass>
          ) : null}

          <Glass style={styles.block}>
            <Text style={styles.sectionTitle}>What the 30 questions cover</Text>
            {DIAGNOSTIC_CATEGORIES.map((category) => (
              <View key={category.id} style={styles.categoryRow}>
                <View style={styles.lessonIcon}>
                  <Ionicons name={CATEGORY_ICONS[category.id]} size={20} color={COLORS.cyan} />
                </View>
                <View style={styles.flex}>
                  <Text style={styles.body}>{category.title}</Text>
                  <Text style={styles.arabicInline}>{category.titleAr}</Text>
                  <Text style={styles.muted}>{category.blurb}</Text>
                </View>
                <Pill label="5 Qs" />
              </View>
            ))}
          </Glass>

          <CTA
            label={lastStored ? 'Retake the diagnostic' : 'Start the diagnostic'}
            icon="play-outline"
            trailing="arrow-forward"
            onPress={start}
          />
          <Text style={[styles.muted, styles.center, styles.topGap]}>
            About 20–30 minutes · one best answer per question · free
          </Text>

          <WaitlistForm />
        </>
      ) : null}

      {phase === 'quiz' && question ? (
        <>
          <View style={styles.rowBetween}>
            <Text style={styles.body}>{`Question ${index + 1} of ${total}`}</Text>
            <Text style={styles.muted}>{`${Math.round(((index + (checked ? 1 : 0)) / total) * 100)}%`}</Text>
          </View>
          <AnimatedBar
            pct={((index + (checked ? 1 : 0)) / total) * 100}
            color={COLORS.cyan}
            reducedMotion={reducedMotion}
          />

          <Glass style={styles.block}>
            <View style={styles.chipWrap}>
              <Pill label={categoryOf(question.category)?.title ?? question.category} />
              <Pill label={question.topic} />
            </View>
            <Text style={styles.stem}>{question.stem}</Text>
          </Glass>

          {question.options.map((option, optionIndex) => (
            <QuizOption
              key={`${question.id}-${optionIndex}`}
              letter={LETTERS[optionIndex]}
              text={option}
              state={optionState(optionIndex)}
              disabled={checked}
              onPress={() => setSelected(optionIndex)}
            />
          ))}

          {checked ? (
            <Animated.View style={{ transform: [{ scale: feedbackScale }] }}>
            <Glass
              style={{
                ...styles.block,
                borderColor:
                  selected === question.correctIndex ? COLORS.success : COLORS.danger,
              }}
            >
              <View style={styles.rowTop}>
                <Ionicons
                  name={
                    selected === question.correctIndex
                      ? 'checkmark-circle'
                      : 'close-circle'
                  }
                  size={21}
                  color={
                    selected === question.correctIndex ? COLORS.success : COLORS.danger
                  }
                />
                <Text style={[styles.body, styles.flex]}>
                  {selected === question.correctIndex
                    ? 'Correct'
                    : `Not quite — the best answer is ${LETTERS[question.correctIndex]}`}
                </Text>
              </View>
              <Text style={styles.muted}>{question.rationale}</Text>
              <Text style={styles.arabic}>{question.rationaleAr}</Text>
            </Glass>
            </Animated.View>
          ) : selected === null ? (
            <Text style={[styles.muted, styles.center]}>Choose one answer to continue.</Text>
          ) : null}

          <View style={styles.buttonGap}>
            {checked ? (
              <CTA
                label={isLast ? 'See my results' : 'Next question'}
                trailing="arrow-forward"
                onPress={next}
              />
            ) : (
              <CTA label="Check answer" disabled={selected === null} onPress={checkAnswer} />
            )}
          </View>
          <View style={styles.buttonGap}>
            <CTA label="Exit diagnostic" ghost onPress={() => setPhase('intro')} />
          </View>
        </>
      ) : null}

      {phase === 'results' && result ? (
        <>
          <Hero style={styles.hero}>
            <View style={styles.resultTop}>
              <Ring pct={result.pct} size={92} />
              <View style={styles.flex}>
                <Text style={styles.heroTitle}>{`${result.correct}/${result.total} correct`}</Text>
                <Text style={styles.heroBody}>{result.band.title}</Text>
                <Text style={styles.heroArabic}>{result.band.titleAr}</Text>
              </View>
            </View>
            <Text style={styles.heroBody}>{result.band.guidance}</Text>
            <Text style={styles.heroArabic}>{result.band.guidanceAr}</Text>
          </Hero>

          <Disclaimer />

          <Glass style={styles.block}>
            <Text style={styles.sectionTitle}>Weakness breakdown — weakest first</Text>
            <Text style={styles.arabicInline}>تحليل نقاط الضعف — الأضعف أولاً</Text>
            {result.weakestFirst.map((score) => {
              const category = categoryOf(score.category);
              return (
                <View key={score.category} style={styles.breakdownRow}>
                  <View style={styles.rowBetween}>
                    <Text style={[styles.body, styles.flex]}>{category?.title}</Text>
                    <Text style={styles.muted}>{`${score.correct}/${score.total} · ${score.pct}%`}</Text>
                  </View>
                  <Text style={styles.arabicInline}>{category?.titleAr}</Text>
                  <AnimatedBar
                    pct={score.pct}
                    color={barColor(score.pct)}
                    reducedMotion={reducedMotion}
                  />
                </View>
              );
            })}
          </Glass>

          <Text style={[styles.sectionTitle, styles.planHeading]}>
            Your study plan — start with Step 1
          </Text>
          <Text style={styles.arabicInline}>خطة مذاكرتك — ابدأ بالخطوة الأولى</Text>
          {studyPlan.map((step, stepIndex) => {
            const category = categoryOf(step.category);
            return (
              <Glass key={step.category} style={styles.block}>
                <View style={styles.rowBetween}>
                  <View style={styles.stepBadge}>
                    <Text style={styles.stepBadgeText}>{stepIndex + 1}</Text>
                  </View>
                  <Text style={[styles.body, styles.flex]}>
                    {`Step ${stepIndex + 1} · ${category?.title}`}
                  </Text>
                  <Pill label={`${step.pct}%`} on={step.pct >= 60} />
                </View>
                <Text style={styles.muted}>{step.focus}</Text>
                <Text style={styles.arabic}>{step.focusAr}</Text>
                {step.lessonIds.map((lessonId) => {
                  const lesson = lessonMeta(lessonId);
                  if (!lesson) return null;
                  return (
                    <Pressable
                      key={lessonId}
                      onPress={() => openLesson(lessonId)}
                      accessibilityRole="button"
                      accessibilityLabel={`Open lesson: ${lesson.title}`}
                      style={styles.lessonRow}
                    >
                      <View style={styles.lessonIcon}>
                        <Ionicons name="book-outline" size={19} color={COLORS.cyan} />
                      </View>
                      <View style={styles.flex}>
                        <Text style={styles.body}>{lesson.title}</Text>
                        <Text style={styles.muted}>
                          {`Level ${lesson.level} · ${lesson.levelName} · ${lesson.durationMin} min`}
                        </Text>
                      </View>
                      <Ionicons name="chevron-forward" size={18} color={COLORS.muted} />
                    </Pressable>
                  );
                })}
              </Glass>
            );
          })}

          <CTA
            label={showReview ? 'Hide answer review' : 'Review all 30 answers'}
            icon="list-outline"
            ghost
            onPress={() => setShowReview((value) => !value)}
          />
          {showReview
            ? DIAGNOSTIC_QUESTIONS.map((q, qIndex) => {
                const chosen = answers[q.id];
                const correct = chosen === q.correctIndex;
                const lesson = lessonMeta(q.lessonId);
                return (
                  <Glass key={q.id} style={styles.block}>
                    <Text style={styles.muted}>
                      {`Q${qIndex + 1} · ${categoryOf(q.category)?.title} · ${q.topic}`}
                    </Text>
                    <Text style={[styles.body, styles.topGap]}>{q.stem}</Text>
                    <Text
                      style={[
                        styles.topGap,
                        { color: correct ? COLORS.success : COLORS.danger },
                      ]}
                    >
                      {chosen === undefined
                        ? 'Your answer: not answered'
                        : `Your answer: ${LETTERS[chosen]}. ${q.options[chosen]}`}
                    </Text>
                    {!correct ? (
                      <Text style={{ color: COLORS.success }}>
                        {`Best answer: ${LETTERS[q.correctIndex]}. ${q.options[q.correctIndex]}`}
                      </Text>
                    ) : null}
                    <Text style={[styles.muted, styles.topGap]}>{q.rationale}</Text>
                    <Text style={styles.arabic}>{q.rationaleAr}</Text>
                    {lesson ? (
                      <Pressable
                        onPress={() => openLesson(q.lessonId)}
                        accessibilityRole="button"
                        accessibilityLabel={`Study this lesson: ${lesson.title}`}
                        style={styles.studyLink}
                      >
                        <Ionicons name="book-outline" size={16} color={COLORS.cyan} />
                        <Text style={styles.studyLinkText}>{`Study: ${lesson.title}`}</Text>
                      </Pressable>
                    ) : null}
                  </Glass>
                );
              })
            : null}

          <View style={styles.buttonGap}>
            <CTA label="Retake the diagnostic" icon="refresh-outline" onPress={start} />
          </View>
          <View style={styles.buttonGap}>
            <CTA label="Back" ghost onPress={() => navigation?.goBack()} />
          </View>

          <WaitlistForm />
        </>
      ) : null}
    </PageShell>
  );
}

const styles = StyleSheet.create({
  hero: { marginBottom: SPACING.md },
  heroTitle: {
    color: COLORS.white,
    fontSize: FONT_SIZE.xl,
    fontWeight: '800',
    marginTop: SPACING.sm,
    lineHeight: 28,
  },
  heroBody: { color: COLORS.text, fontSize: FONT_SIZE.md, lineHeight: 22, marginTop: SPACING.sm },
  heroArabic: {
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    textAlign: 'right',
    marginTop: SPACING.sm,
  },
  block: { marginBottom: SPACING.md },
  sectionTitle: { color: UI.text, fontSize: FONT_SIZE.lg, fontWeight: '800' },
  body: { color: UI.text, fontSize: FONT_SIZE.md, fontWeight: '700', lineHeight: 21 },
  muted: { color: UI.muted, fontSize: FONT_SIZE.sm, lineHeight: 20, marginTop: SPACING.xs },
  arabic: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    textAlign: 'right',
    marginTop: SPACING.sm,
  },
  arabicInline: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    textAlign: 'right',
  },
  flex: { flex: 1 },
  center: { textAlign: 'center' },
  topGap: { marginTop: SPACING.sm },
  buttonGap: { marginTop: SPACING.md },
  rowTop: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
  },
  categoryRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SPACING.md,
    marginTop: SPACING.md,
  },
  progressTrack: {
    height: 7,
    borderRadius: 4,
    backgroundColor: COLORS.surface3,
    overflow: 'hidden',
    marginTop: SPACING.sm,
    marginBottom: SPACING.md,
  },
  progressFill: { height: '100%', backgroundColor: COLORS.cyan, borderRadius: 4 },
  stem: { color: UI.text, fontSize: FONT_SIZE.lg, fontWeight: '700', lineHeight: 25, marginTop: SPACING.md },
  breakdownRow: { marginTop: SPACING.md },
  planHeading: { marginTop: SPACING.sm },
  lessonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    marginTop: SPACING.md,
    padding: SPACING.md,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.borderSoft,
    backgroundColor: COLORS.surface,
  },
  lessonIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: COLORS.cyanDim,
    alignItems: 'center',
    justifyContent: 'center',
  },
  studyLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginTop: SPACING.md,
  },
  studyLinkText: { color: COLORS.cyan, fontSize: FONT_SIZE.sm, fontWeight: '700', flex: 1 },
  resultTop: { flexDirection: 'row', alignItems: 'center', gap: SPACING.lg },
  heroStats: { flexDirection: 'row', gap: SPACING.sm, marginTop: SPACING.lg },
  heroStat: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: SPACING.md,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.cyanDim,
  },
  heroStatValue: { color: COLORS.white, fontSize: FONT_SIZE.lg, fontWeight: '800' },
  heroStatLabel: { color: COLORS.text, fontSize: FONT_SIZE.xs, marginTop: 2 },
  stepBadge: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: COLORS.cyan,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepBadgeText: { color: COLORS.background, fontSize: FONT_SIZE.md, fontWeight: '800' },
  field: { marginTop: SPACING.md },
  label: { color: UI.text, fontSize: FONT_SIZE.sm, fontWeight: '700', marginBottom: SPACING.sm },
  chipWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
  error: { color: COLORS.danger, fontSize: FONT_SIZE.sm, marginTop: SPACING.sm, lineHeight: 19 },
  savedRow: { marginTop: SPACING.md },
});
