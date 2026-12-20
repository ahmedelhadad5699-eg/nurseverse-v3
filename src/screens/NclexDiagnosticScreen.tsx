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
 *
 * Phase 4 (goal 7): a finished diagnostic also generates a structured
 * multi-week study pathway from the real weakness categories, with
 * tickable lesson tasks, on-device progress and a scheduled re-test
 * (src/diagnostic/pathway.ts), plus honest informational Gulf exam
 * tracks — SCFHS, DHA, DOH (src/diagnostic/gulfTracks.ts). The tracks
 * promise nothing and invent no fees, dates or pass rates.
 */

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Animated, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import PageShell from '../ui/PageShell';
import Button from '../components/Button';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { CTA, Glass, Hero, Pill, Ring, UI } from '../ui/kit2';
import { COLORS, FONT_SIZE, SPACING, TYPE, sharedStyles, RADIUS, TOUCH } from '../theme';
import type { QuizOptionState } from '../components/QuizOption';
import { lessonMeta } from '../data/lessonIndex';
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
import {
  adaptPathwayPlan,
  loadPathwayPlan,
  pathwayCatchUp,
  pathwayProgress,
  retestStatus,
  savePathwayPlan,
  togglePathwayTask,
} from '../diagnostic/pathway';
import type { PathwayPlan } from '../diagnostic/pathway';
import { GULF_EXAM_TRACKS, GULF_TRACKS_DISCLAIMER } from '../diagnostic/gulfTracks';
import type { GulfExamTrack } from '../diagnostic/gulfTracks';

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

// Reduced motion comes from the canonical hook (seeded synchronously
// from prefers-reduced-motion on web, so the first frame never animates
// for a learner who asked it not to; the old local copy started false).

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
    <View
      style={styles.progressTrack}
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel="Progress"
      accessibilityValue={{ min: 0, max: 100, now: Math.round(pct), text: `${Math.round(pct)}%` }}
    >
      <Animated.View style={[styles.progressFill, { width, backgroundColor: color }]} />
    </View>
  );
}

const OPTION_STATE_STYLE: Record<
  QuizOptionState,
  { border: string; background: string; text: string }
> = {
  default: { border: COLORS.border, background: COLORS.surface, text: COLORS.text },
  selected: { border: COLORS.cyan, background: COLORS.cyanDim, text: COLORS.text },
  correct: { border: COLORS.success, background: COLORS.successDim, text: COLORS.text },
  incorrect: { border: COLORS.danger, background: COLORS.dangerDim, text: COLORS.text },
  dimmed: { border: COLORS.borderSoft, background: COLORS.surface, text: COLORS.muted },
};

function BilingualQuizOption({
  letter,
  text,
  textAr,
  state,
  selected,
  disabled,
  onPress,
}: {
  letter: string;
  text: string;
  textAr: string;
  state: QuizOptionState;
  selected: boolean;
  disabled: boolean;
  onPress: () => void;
}) {
  const style = OPTION_STATE_STYLE[state];
  const verdict =
    state === 'correct'
      ? selected
        ? ', your answer, correct'
        : ', correct answer'
      : state === 'incorrect'
        ? ', your answer, incorrect'
        : '';
  const marker = state === 'correct' ? '✓' : state === 'incorrect' ? '✗' : null;
  return (
    <Pressable
      style={[styles.option, { borderColor: style.border, backgroundColor: style.background }]}
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="radio"
      accessibilityLabel={`Option ${letter}: ${text}. ${textAr}${verdict}`}
      accessibilityState={{ selected, disabled }}
    >
      <View style={[styles.optionBadge, { borderColor: style.border }]}>
        <Text style={[styles.optionLetter, { color: style.text }]}>{letter}</Text>
      </View>
      <View style={styles.flex}>
        <Text style={[styles.optionText, { color: style.text }]}>{text}</Text>
        <Text style={[styles.optionTextAr, { color: style.text }]}>{textAr}</Text>
      </View>
      {marker ? (
        <Text
          accessible={false}
          importantForAccessibility="no-hide-descendants"
          style={[
            styles.optionMarker,
            { color: state === 'correct' ? COLORS.successBright : COLORS.dangerText },
          ]}
        >
          {marker}
        </Text>
      ) : null}
    </Pressable>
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
        This 30-question diagnostic estimates where to focus your study. It is not an official NCLEX
        predictor, is not affiliated with NCSBN, and does not guarantee any exam, licensing,
        immigration or employment outcome.
      </Text>
      <Text style={styles.arabic}>
        هذا الاختبار تقدير تعليمي للجاهزية فقط، وليس متنبئاً رسمياً بنتيجة NCLEX ولا تابعاً لـ NCSBN،
        ولا يضمن أي نتيجة في الامتحان أو الترخيص أو الهجرة أو التوظيف.
      </Text>
    </Glass>
  );
}

/** "7 Dec" style label for a date-only ISO string (yyyy-mm-dd). */
function formatDateOnly(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return Number.isNaN(date.getTime())
    ? iso
    : date.toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
}

function TaskCheckbox({
  done,
  label,
  onToggle,
}: {
  done: boolean;
  label: string;
  onToggle: () => void;
}) {
  return (
    <Pressable
      onPress={onToggle}
      accessibilityRole="checkbox"
      accessibilityLabel={label}
      accessibilityState={{ checked: done }}
      style={styles.checkbox}
    >
      <Ionicons
        name={done ? 'checkmark-circle' : 'ellipse-outline'}
        size={26}
        color={done ? COLORS.success : COLORS.muted}
      />
    </Pressable>
  );
}

/**
 * The multi-week study pathway: tickable real-lesson tasks per week,
 * overall progress, and the scheduled diagnostic re-test. Progress is
 * saved on this device only.
 */
function PathwaySection({
  plan,
  reducedMotion,
  onToggleTask,
  onOpenLesson,
  onRetake,
}: {
  plan: PathwayPlan;
  reducedMotion: boolean;
  onToggleTask: (taskId: string, done: boolean) => void;
  onOpenLesson: (lessonId: string) => void;
  onRetake: () => void;
}) {
  const progress = pathwayProgress(plan);
  const retest = retestStatus(plan);
  const catchUp = pathwayCatchUp(plan);
  const retestDone = plan.completedTaskIds.includes('retest');
  return (
    <>
      <Text style={[styles.sectionTitle, styles.planHeading]} accessibilityRole="header">
        {`Your ${plan.weeks.length}-week study pathway`}
      </Text>
      <Text style={styles.arabicInline}>
        {`خطة مذاكرتك لمدة ${plan.weeks.length} أسابيع — مبنية على نقاط ضعفك الحقيقية`}
      </Text>
      <Glass style={styles.block} glow>
        <View style={styles.rowBetween}>
          <Text style={[styles.body, styles.flex]}>
            {`${progress.done}/${progress.total} tasks done · ${progress.pct}%`}
          </Text>
          <Pill
            label={`Re-test ${formatDateOnly(plan.retestDate)}`}
            on={retest.state !== 'scheduled'}
          />
        </View>
        <AnimatedBar pct={progress.pct} color={COLORS.cyan} reducedMotion={reducedMotion} />
        <Text style={styles.body}>{catchUp.headline}</Text>
        <Text style={styles.arabic}>{catchUp.headlineAr}</Text>
        <Text style={styles.muted}>
          {`Built from your diagnostic (${plan.basedOnCorrect}/${plan.basedOnTotal}, ${plan.basedOnPct}%). ` +
            'Tick each lesson after studying it and finishing its quiz. Progress is saved ' +
            'on this device only. Retaking the diagnostic adapts this pathway and keeps finished lessons.'}
        </Text>
        <Text style={styles.arabic}>
          مبنية على نتيجتك في الاختبار التشخيصي. علّم على كل درس بعد مذاكرته وإنهاء اختباره. يُحفظ
          التقدم على هذا الجهاز فقط، وإعادة الاختبار التشخيصي تبني خطة جديدة.
        </Text>
      </Glass>

      {plan.weeks.map((week) => {
        const category = categoryOf(week.category);
        return (
          <Glass key={week.week} style={styles.block}>
            <View style={styles.rowBetween}>
              <View style={styles.stepBadge}>
                <Text style={styles.stepBadgeText}>{week.week}</Text>
              </View>
              <Text style={[styles.body, styles.flex]}>
                {`Week ${week.week} · ${category?.title}`}
              </Text>
              <Pill label={`${formatDateOnly(week.startDate)} – ${formatDateOnly(week.endDate)}`} />
            </View>
            <Text style={styles.arabicInline}>{category?.titleAr}</Text>
            <Text style={styles.muted}>{week.goal}</Text>
            <Text style={styles.arabic}>{week.goalAr}</Text>
            {week.tasks.map((task) => {
              const lesson = task.lessonId ? lessonMeta(task.lessonId) : null;
              if (!lesson || !task.lessonId) return null;
              const done = plan.completedTaskIds.includes(task.id);
              return (
                <View key={task.id} style={styles.taskRow}>
                  <TaskCheckbox
                    done={done}
                    label={`${done ? 'Mark not done' : 'Mark done'}: ${lesson.title}`}
                    onToggle={() => onToggleTask(task.id, !done)}
                  />
                  <Pressable
                    onPress={() => onOpenLesson(task.lessonId as string)}
                    accessibilityRole="button"
                    accessibilityLabel={`Open lesson: ${lesson.title}`}
                    style={[styles.lessonRow, styles.taskLesson]}
                  >
                    <View style={styles.lessonIcon}>
                      <Ionicons name="book-outline" size={19} color={COLORS.cyan} />
                    </View>
                    <View style={styles.flex}>
                      <Text style={[styles.body, done ? styles.doneText : null]}>
                        {lesson.title}
                      </Text>
                      <Text style={styles.muted}>
                        {`Level ${lesson.level} · ${lesson.levelName} · ${lesson.durationMin} min` +
                          (task.kind === 'review-lesson' ? ' · review again' : '')}
                      </Text>
                    </View>
                    <Ionicons name="chevron-forward" size={18} color={COLORS.muted} />
                  </Pressable>
                </View>
              );
            })}
          </Glass>
        );
      })}

      <Glass style={styles.block}>
        <View style={styles.taskRow}>
          <TaskCheckbox
            done={retestDone}
            label={retestDone ? 'Mark re-test not done' : 'Mark re-test done'}
            onToggle={() => onToggleTask('retest', !retestDone)}
          />
          <View style={styles.flex}>
            <Text style={styles.body}>
              {`Re-test: retake the diagnostic on ${formatDateOnly(plan.retestDate)}`}
            </Text>
            <Text style={styles.muted}>
              {retest.state === 'done'
                ? 'Done — compare your new weakness breakdown with this plan.'
                : retest.state === 'due'
                  ? 'Your re-test is due. Retake the diagnostic to measure movement — it is a progress check, not an official predictor.'
                  : `In ${retest.daysUntil} ${retest.daysUntil === 1 ? 'day' : 'days'}. Finish the weeks above first, then retake the diagnostic to measure movement.`}
            </Text>
            <Text style={styles.arabic}>
              إعادة الاختبار التشخيصي لقياس تقدمك — فحص للتقدم فقط وليس متنبئاً رسمياً.
            </Text>
          </View>
        </View>
        {retest.state === 'due' ? (
          <View style={styles.buttonGap}>
            <CTA label="Retake the diagnostic now" icon="refresh-outline" onPress={onRetake} />
          </View>
        ) : null}
      </Glass>
    </>
  );
}

function GulfTrackCard({
  track,
  onOpenLesson,
}: {
  track: GulfExamTrack;
  onOpenLesson: (lessonId: string) => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <Glass style={styles.block}>
      <Pressable
        onPress={() => setOpen((value) => !value)}
        accessibilityRole="button"
        accessibilityLabel={`${open ? 'Hide' : 'Show'} ${track.name} track details`}
        accessibilityState={{ expanded: open }}
        style={styles.rowBetween}
      >
        <View style={styles.lessonIcon}>
          <Ionicons name="globe-outline" size={20} color={COLORS.cyan} />
        </View>
        <View style={styles.flex}>
          <Text style={styles.body}>{track.name}</Text>
          <Text style={styles.arabicInline}>{track.nameAr}</Text>
          <Text style={styles.muted}>{`${track.regulator} · via ${track.officialSystem}`}</Text>
        </View>
        <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={20} color={COLORS.muted} />
      </Pressable>

      {open ? (
        <>
          <Text style={[styles.label, styles.topGap]}>What this exam is</Text>
          <Text style={styles.muted}>{track.whatItIs}</Text>
          <Text style={styles.arabic}>{track.whatItIsAr}</Text>

          <Text style={[styles.label, styles.topGap]}>Who requires it</Text>
          <Text style={styles.muted}>{track.whoRequiresIt}</Text>
          <Text style={styles.arabic}>{track.whoRequiresItAr}</Text>

          <Text style={[styles.label, styles.topGap]}>Typical process steps</Text>
          {track.steps.map((step, stepIndex) => (
            <View key={step.title} style={styles.topGap}>
              <Text style={styles.body}>{`${stepIndex + 1}. ${step.title}`}</Text>
              <Text style={styles.arabicInline}>{step.titleAr}</Text>
              <Text style={styles.muted}>{step.detail}</Text>
              <Text style={styles.arabic}>{step.detailAr}</Text>
            </View>
          ))}

          <Text style={[styles.label, styles.topGap]}>Prepare with NurseVerse</Text>
          <Text style={styles.muted}>{track.mappingNote}</Text>
          <Text style={styles.arabic}>{track.mappingNoteAr}</Text>
          <View style={[styles.chipWrap, styles.topGap]}>
            {track.focusCategories.map((categoryId) => (
              <Pill key={categoryId} label={categoryOf(categoryId)?.title ?? categoryId} />
            ))}
          </View>
          {track.lessonIds.map((lessonId) => {
            const lesson = lessonMeta(lessonId);
            if (!lesson) return null;
            return (
              <Pressable
                key={lessonId}
                onPress={() => onOpenLesson(lessonId)}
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
        </>
      ) : null}
    </Glass>
  );
}

/** Informational Gulf tracks (SCFHS / DHA / DOH) with the honesty disclaimer. */
function GulfTracksSection({ onOpenLesson }: { onOpenLesson: (lessonId: string) => void }) {
  return (
    <>
      <Text style={[styles.sectionTitle, styles.planHeading]} accessibilityRole="header">
        {GULF_TRACKS_DISCLAIMER.title}
      </Text>
      <Text style={styles.arabicInline}>{GULF_TRACKS_DISCLAIMER.titleAr}</Text>
      <Glass style={styles.block}>
        <View style={styles.rowTop}>
          <Ionicons name="information-circle-outline" size={20} color={COLORS.cyan} />
          <Text style={[styles.body, styles.flex]}>No promises — check the official regulator</Text>
        </View>
        <Text style={styles.muted}>{GULF_TRACKS_DISCLAIMER.body}</Text>
        <Text style={styles.arabic}>{GULF_TRACKS_DISCLAIMER.bodyAr}</Text>
      </Glass>
      {GULF_EXAM_TRACKS.map((track) => (
        <GulfTrackCard key={track.id} track={track} onOpenLesson={onOpenLesson} />
      ))}
    </>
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
            style={{ minHeight: TOUCH.min, justifyContent: 'center' }}
          >
            <Pill label={option} on={value === option} />
          </Pressable>
        ))}
      </View>
      {error ? (
        <Text style={styles.error} accessibilityLiveRegion="assertive">
          {error}
        </Text>
      ) : null}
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
      <Text style={styles.sectionTitle} accessibilityRole="header">
        NCLEX pathway waitlist
      </Text>
      <Text style={styles.muted}>
        Tell us where you are starting from — the advanced NCLEX prep pathway for nurses aiming at
        global markets is being built now, and this waitlist shapes it. For now this is saved only
        on this device — NurseVerse cannot see it or contact you from this form yet. Joining is free
        and promises nothing about jobs, visas, licences or exam results.
      </Text>
      <Text style={styles.arabic}>
        أخبرنا من أين تبدأ حتى يُبنى المسار لممرضين مثلك. حالياً تُحفظ هذه البيانات على جهازك فقط، ولا
        تستطيع NurseVerse رؤيتها أو التواصل معك من هذا النموذج بعد. الانضمام مجاني ولا يَعِد بوظيفة أو
        تأشيرة أو ترخيص أو نتيجة امتحان.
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
        {errors.country ? (
          <Text style={styles.error} accessibilityLiveRegion="assertive">
            {errors.country}
          </Text>
        ) : null}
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
          <Text style={styles.error} accessibilityLiveRegion="assertive">
            {errors.yearsExperience}
          </Text>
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

      {saveError ? (
        <Text style={styles.error} accessibilityLiveRegion="assertive">
          {saveError}
        </Text>
      ) : null}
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
  const [pathway, setPathway] = useState<PathwayPlan | null>(null);
  const [pathwayNote, setPathwayNote] = useState<{ en: string; ar: string } | null>(null);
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
    loadPathwayPlan()
      .then((plan) => {
        if (alive) setPathway(plan);
      })
      .catch(() => undefined);
    return () => {
      alive = false;
    };
  }, []);

  const createPathway = (fromResult: DiagnosticResult) => {
    // Re-test adapts the previous plan instead of wiping ticked lessons.
    const adapted = adaptPathwayPlan(pathway, fromResult);
    setPathway(adapted.plan);
    setPathwayNote({ en: adapted.explanation, ar: adapted.explanationAr });
    savePathwayPlan(adapted.plan).catch(() => undefined);
  };

  const toggleTask = (taskId: string, done: boolean) => {
    setPathway((prev) => {
      if (!prev) return prev;
      const next = togglePathwayTask(prev, taskId, done);
      savePathwayPlan(next).catch(() => undefined);
      return next;
    });
  };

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
    // Fresh diagnostic -> fresh multi-week pathway from its weaknesses.
    createPathway(finalResult);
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
            <Pill tone="hero" label="Arabic-first NCLEX pathway · Step 1" icon="compass-outline" />
            <Text style={styles.heroTitle}>Where does your NCLEX preparation really stand?</Text>
            <Text style={styles.heroBody}>
              Answer 30 NCLEX-style questions across six categories, each in English with Arabic
              underneath. Every answer gets an instant bilingual explanation, then a weakness
              breakdown and a study plan that opens the exact NurseVerse lessons you need.
            </Text>
            <Text style={styles.heroArabic}>
              أجب عن 30 سؤالاً بأسلوب NCLEX في ست فئات. كل إجابة لها شرح فوري بالإنجليزية وتحته شرح
              بالعربية، ثم تحليل لنقاط الضعف وخطة مذاكرة تفتح دروس NurseVerse التي تحتاجها بالضبط.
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
              <Text style={styles.sectionTitle} accessibilityRole="header">
                Your last result
              </Text>
              <Text style={styles.muted}>
                {`${lastStored.correct}/${lastStored.total} correct (${lastStored.pct}%)${formatDate(lastStored.completedAt) ? ` · ${formatDate(lastStored.completedAt)}` : ''} · saved on this device`}
              </Text>
              {pathway ? (
                <Text style={styles.muted}>
                  {(() => {
                    const progress = pathwayProgress(pathway);
                    const retest = retestStatus(pathway);
                    return (
                      `${pathway.weeks.length}-week pathway: ${progress.done}/${progress.total} tasks done (${progress.pct}%) · ` +
                      (retest.state === 'done'
                        ? 're-test done'
                        : retest.state === 'due'
                          ? `re-test due (${formatDateOnly(pathway.retestDate)})`
                          : `re-test on ${formatDateOnly(pathway.retestDate)}`)
                    );
                  })()}
                </Text>
              ) : null}
              <View style={styles.buttonGap}>
                <CTA
                  label="Review last result & study pathway"
                  icon="eye-outline"
                  ghost
                  onPress={reviewLast}
                />
              </View>
            </Glass>
          ) : null}

          <Glass style={styles.block}>
            <Text style={styles.sectionTitle} accessibilityRole="header">
              What the 30 questions cover
            </Text>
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
          <CTA
            label="Open the full exam courses — NCLEX & Gulf"
            icon="school-outline"
            trailing="arrow-forward"
            onPress={() => navigation?.navigate('ExamCourses')}
          />
          <Text style={[styles.muted, styles.center, styles.topGap]}>
            NCLEX-RN/PN · SCFHS · DHA · DOH · MOHAP · Gulf Prometric — week-by-week modules, real
            lessons & questions · كورسات كاملة أسبوع بأسبوع
          </Text>

          <GulfTracksSection onOpenLesson={openLesson} />

          <WaitlistForm />
        </>
      ) : null}

      {phase === 'quiz' && question ? (
        <>
          <View style={styles.rowBetween}>
            <Text style={styles.body}>{`Question ${index + 1} of ${total}`}</Text>
            <Text
              style={styles.muted}
            >{`${Math.round(((index + (checked ? 1 : 0)) / total) * 100)}%`}</Text>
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
            <Text style={styles.arabic}>{question.stemAr}</Text>
          </Glass>

          {question.options.map((option, optionIndex) => (
            <BilingualQuizOption
              key={`${question.id}-${optionIndex}`}
              letter={LETTERS[optionIndex]}
              text={option}
              textAr={question.optionsAr[optionIndex]}
              state={optionState(optionIndex)}
              selected={selected === optionIndex}
              disabled={checked}
              onPress={() => setSelected(optionIndex)}
            />
          ))}

          {checked ? (
            <Animated.View style={{ transform: [{ scale: feedbackScale }] }}>
              <Glass
                style={{
                  ...styles.block,
                  borderColor: selected === question.correctIndex ? COLORS.success : COLORS.danger,
                }}
              >
                <View style={styles.rowTop}>
                  <Ionicons
                    name={selected === question.correctIndex ? 'checkmark-circle' : 'close-circle'}
                    size={21}
                    color={selected === question.correctIndex ? COLORS.success : COLORS.danger}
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
            <Text style={styles.sectionTitle} accessibilityRole="header">
              Weakness breakdown — weakest first
            </Text>
            <Text style={styles.arabicInline}>تحليل نقاط الضعف — الأضعف أولاً</Text>
            {result.weakestFirst.map((score) => {
              const category = categoryOf(score.category);
              return (
                <View key={score.category} style={styles.breakdownRow}>
                  <View style={styles.rowBetween}>
                    <Text style={[styles.body, styles.flex]}>{category?.title}</Text>
                    <Text
                      style={styles.muted}
                    >{`${score.correct}/${score.total} · ${score.pct}%`}</Text>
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

          <Text style={[styles.sectionTitle, styles.planHeading]} accessibilityRole="header">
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

          {pathwayNote ? (
            <Glass style={styles.block}>
              <Text style={styles.body}>{pathwayNote.en}</Text>
              <Text style={styles.arabic}>{pathwayNote.ar}</Text>
            </Glass>
          ) : null}
          {pathway ? (
            <PathwaySection
              plan={pathway}
              reducedMotion={reducedMotion}
              onToggleTask={toggleTask}
              onOpenLesson={openLesson}
              onRetake={start}
            />
          ) : (
            <Glass style={styles.block} glow>
              <Text style={styles.sectionTitle} accessibilityRole="header">
                Turn this into a multi-week pathway
              </Text>
              <Text style={styles.muted}>
                Generate a structured week-by-week study pathway from your weakness categories, with
                tickable lesson tasks, progress saved on this device and a scheduled re-test date.
              </Text>
              <Text style={styles.arabic}>
                حوّل نتيجتك إلى خطة مذاكرة أسبوعية منظمة من نقاط ضعفك، بمهام دروس قابلة للتعليم وتقدم
                محفوظ على جهازك وموعد محدد لإعادة الاختبار.
              </Text>
              <View style={styles.buttonGap}>
                <CTA
                  label="Create my study pathway"
                  icon="calendar-outline"
                  onPress={() => createPathway(result)}
                />
              </View>
            </Glass>
          )}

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
                    <Text style={styles.arabic}>{q.stemAr}</Text>
                    <Text
                      style={[
                        styles.topGap,
                        { color: correct ? COLORS.success : COLORS.dangerText },
                      ]}
                      accessibilityLiveRegion="polite"
                    >
                      {chosen === undefined
                        ? 'Your answer: not answered'
                        : `Your answer: ${LETTERS[chosen]}. ${q.options[chosen]}`}
                    </Text>
                    {chosen !== undefined ? (
                      <Text style={styles.arabic}>{q.optionsAr[chosen]}</Text>
                    ) : null}
                    {!correct ? (
                      <>
                        <Text style={{ color: COLORS.success }} accessibilityLiveRegion="polite">
                          {`Best answer: ${LETTERS[q.correctIndex]}. ${q.options[q.correctIndex]}`}
                        </Text>
                        <Text style={styles.arabic}>{q.optionsAr[q.correctIndex]}</Text>
                      </>
                    ) : null}
                    <Text style={[styles.muted, styles.topGap]}>{q.rationale}</Text>
                    <Text style={styles.arabic}>{q.rationaleAr}</Text>
                    {lesson ? (
                      <Button
                        variant="ghost"
                        size="sm"
                        label={`Study: ${lesson.title}`}
                        accessibilityLabel={`Study this lesson: ${lesson.title}`}
                        icon={<Ionicons name="book-outline" size={16} color={COLORS.cyan} />}
                        onPress={() => openLesson(q.lessonId)}
                        style={{
                          alignSelf: 'flex-start',
                          marginTop: SPACING.md,
                          paddingHorizontal: SPACING.xs,
                          justifyContent: 'flex-start',
                        }}
                      />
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
  heroTitle: { ...TYPE.heroTitle, marginTop: SPACING.sm },
  heroBody: { ...TYPE.heroBody, marginTop: SPACING.sm },
  heroArabic: { ...TYPE.heroArabic, color: COLORS.text, marginTop: SPACING.sm },
  block: { marginBottom: SPACING.md },
  sectionTitle: { color: UI.text, fontSize: FONT_SIZE.lg, fontWeight: '800' },
  body: { color: UI.text, fontSize: FONT_SIZE.md, fontWeight: '700', lineHeight: 21 },
  muted: { color: UI.muted, fontSize: FONT_SIZE.sm, lineHeight: 20, marginTop: SPACING.xs },
  arabic: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: SPACING.sm,
  },
  arabicInline: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  flex: { flex: 1 },
  center: { textAlign: 'center' },
  topGap: { marginTop: SPACING.sm },
  buttonGap: { marginTop: SPACING.md },
  rowTop: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm },
  rowBetween: {
    minHeight: TOUCH.min,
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
  stem: {
    color: UI.text,
    fontSize: FONT_SIZE.lg,
    fontWeight: '700',
    lineHeight: 25,
    marginTop: SPACING.md,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: RADIUS.md,
    minHeight: 56,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
  },
  optionBadge: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  optionLetter: { fontSize: FONT_SIZE.md, fontWeight: '800' },
  optionText: { fontSize: FONT_SIZE.md, lineHeight: 21 },
  optionTextAr: {
    fontSize: FONT_SIZE.sm,
    lineHeight: 21,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: SPACING.xxs,
  },
  optionMarker: { fontSize: FONT_SIZE.lg, fontWeight: '800', marginLeft: SPACING.sm },
  breakdownRow: { marginTop: SPACING.md },
  planHeading: { marginTop: SPACING.sm },
  lessonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    marginTop: SPACING.md,
    padding: SPACING.md,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.borderSoft,
    backgroundColor: COLORS.surface,
  },
  lessonIcon: {
    width: 38,
    height: 38,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.cyanDim,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resultTop: { flexDirection: 'row', alignItems: 'center', gap: SPACING.lg },
  heroStats: { flexDirection: 'row', gap: SPACING.sm, marginTop: SPACING.lg },
  heroStat: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: SPACING.md,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surfaceArtwork,
  },
  heroStatValue: { ...TYPE.h3, color: COLORS.white },
  heroStatLabel: { ...TYPE.caption, color: COLORS.textSoft, marginTop: SPACING.xxs },
  stepBadge: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: COLORS.cyan,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepBadgeText: { color: COLORS.background, fontSize: FONT_SIZE.md, fontWeight: '800' },
  taskRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginTop: SPACING.md,
  },
  taskLesson: { flex: 1, marginTop: 0 },
  checkbox: {
    minHeight: TOUCH.min,
    minWidth: TOUCH.min,
    justifyContent: 'center',
    padding: SPACING.xs,
  },
  doneText: { color: COLORS.muted, textDecorationLine: 'line-through' },
  field: { marginTop: SPACING.md },
  label: { color: UI.text, fontSize: FONT_SIZE.sm, fontWeight: '700', marginBottom: SPACING.sm },
  chipWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
  error: {
    color: COLORS.dangerText,
    fontSize: FONT_SIZE.sm,
    marginTop: SPACING.sm,
    lineHeight: 19,
  },
  savedRow: { marginTop: SPACING.md },
});
