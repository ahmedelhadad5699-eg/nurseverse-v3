/**
 * NurseVerse V3 — simulation debrief reflection prompts.
 *
 * Rendered inside each simulation screen's debrief, after the scored
 * decisions: when the screen passes `decisions` + `navigation`, a
 * weak-decision study plan (real lesson/quiz links from
 * debriefRemediation, strengths, disclaimer) renders first, then
 * three short prompts (what went well / hardest moment /
 * first action next time), English first with Arabic underneath.
 * Answers save into learner progress (synced to the signed-in account)
 * (ProgressContext.simulationReflections) — private study notes,
 * never scored. The learner's previous reflection for the scenario
 * is shown so the next run starts from their own plan.
 *
 * Identity tokens only (navy #030D19 / cyan #00F2FE via src/theme),
 * full-width responsive layout, labelled inputs for accessibility.
 */

import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { COLORS, FONT_SIZE, RADIUS, SPACING, TOUCH, sharedStyles } from '../theme';
import { useProgressOptional } from '../state/ProgressContext';
import {
  debriefRemediation,
  type RemediationSeverity,
  type SimDecisionInput,
} from '../engine/simLearning';
import type { SimulationScenarioId } from './progress';
import {
  MAX_ANSWER_CHARS,
  REFLECTION_PROMPTS,
  cleanReflectionAnswers,
  latestReflection,
} from './reflection';
import type { ReflectionAnswers } from './reflection';

export interface DebriefReflectionProps {
  scenarioId: SimulationScenarioId;
  /** Educational score of the run being reflected on. */
  score: number;
  maxScore: number;
  outcome: string;
  /**
   * Per-decision scores from the simulation engine (`score.decisions`).
   * When supplied, weak decisions become a study plan (real lesson +
   * quiz links via debriefRemediation) above the reflection prompts.
   */
  decisions?: readonly SimDecisionInput[];
  /** Navigation for the study-plan lesson/quiz buttons, when available. */
  navigation?: {
    navigate?: (route: string, params?: Record<string, unknown>) => void;
  };
}

const SEVERITY_LABEL: Record<RemediationSeverity, { en: string; ar: string }> = {
  missed: { en: 'Missed', ar: 'فاتك' },
  weak: { en: 'Weak', ar: 'ضعيف' },
  partial: { en: 'Partial', ar: 'جزئي' },
};

export default function DebriefReflection({
  scenarioId,
  score,
  maxScore,
  outcome,
  decisions,
  navigation,
}: DebriefReflectionProps) {
  const { simulationReflections, recordSimulationReflection } = useProgressOptional();
  const previous = useMemo(
    () => latestReflection(simulationReflections, scenarioId),
    [simulationReflections, scenarioId],
  );
  const [answers, setAnswers] = useState<ReflectionAnswers>({});
  const [savedAt, setSavedAt] = useState<string | null>(null);

  const remediation = useMemo(
    () => (decisions && decisions.length > 0 ? debriefRemediation(scenarioId, decisions) : null),
    [scenarioId, decisions],
  );
  const canNavigate = typeof navigation?.navigate === 'function';

  const hasAnswer = cleanReflectionAnswers(answers) !== null;
  // The reflection just saved becomes "previous" in the store; only
  // show the previous-plan block for one saved before this debrief.
  const showPrevious = previous !== null && previous.savedAtISO !== savedAt;

  const save = () => {
    const cleaned = cleanReflectionAnswers(answers);
    if (!cleaned) return;
    const savedAtISO = new Date().toISOString();
    recordSimulationReflection({
      scenarioId,
      answers: cleaned,
      score,
      maxScore,
      outcome,
      savedAtISO,
    });
    setSavedAt(savedAtISO);
  };

  return (
    <View style={styles.block}>
      <Text style={sharedStyles.sectionTitle} accessibilityRole="header">
        Reflect before you retry
      </Text>
      <Text style={sharedStyles.arabicText}>تأمل قبل إعادة المحاولة</Text>
      <Text style={styles.intro}>
        Writing your own debrief turns this score into a plan. Private to your account, never
        scored.
      </Text>

      {remediation ? (
        <View style={styles.planBlock}>
          <Text style={styles.planTitle} accessibilityRole="header">
            Your study plan from this run
          </Text>
          <Text style={sharedStyles.arabicText}>خطة مذاكرتك من هذه المحاولة</Text>

          {remediation.strengths.length > 0 ? (
            <>
              <Text style={styles.strengthsLine}>
                {`Strengths: ${remediation.strengths
                  .map((s) => `${s.label.en} (${Math.round(s.ratio * 100)}%)`)
                  .join(' · ')}`}
              </Text>
              <Text style={sharedStyles.arabicText}>
                {`نقاط القوة: ${remediation.strengths.map((s) => s.label.ar).join(' · ')}`}
              </Text>
            </>
          ) : null}

          {remediation.recommendations.length === 0 ? (
            <>
              <Text style={styles.planText}>
                No weak decisions in this run — re-run later to keep it sharp.
              </Text>
              <Text style={sharedStyles.arabicText}>
                لا قرارات ضعيفة في هذه المحاولة — أعد التشغيل لاحقاً للحفاظ على مستواك.
              </Text>
            </>
          ) : (
            remediation.recommendations.map((rec) => (
              <View key={rec.decisionId} style={styles.planCard}>
                <Text style={styles.planDecision}>{rec.label.en}</Text>
                <Text style={sharedStyles.arabicText}>{rec.label.ar}</Text>
                <Text style={styles.planMeta}>
                  {`${SEVERITY_LABEL[rec.severity].en} · ${rec.points}/${rec.maxPoints} points · ${rec.competencyTitle}`}
                </Text>
                <Text style={sharedStyles.arabicText}>
                  {`${SEVERITY_LABEL[rec.severity].ar} · ${rec.points}/${rec.maxPoints} نقطة`}
                </Text>
                {rec.lesson ? (
                  <>
                    <Text style={styles.planLesson}>{rec.lesson.title}</Text>
                    {rec.lesson.subtitleAr ? (
                      <Text style={sharedStyles.arabicText}>{rec.lesson.subtitleAr}</Text>
                    ) : null}
                  </>
                ) : null}
                <Text style={styles.planText}>{rec.reason.en}</Text>
                <Text style={sharedStyles.arabicText}>{rec.reason.ar}</Text>
                {canNavigate && rec.lesson ? (
                  <View style={styles.planActions}>
                    <Pressable
                      onPress={() =>
                        navigation?.navigate?.('LessonDetail', {
                          lessonId: rec.lesson?.lessonId,
                        })
                      }
                      accessibilityRole="button"
                      accessibilityLabel={`Open lesson: ${rec.lesson.title}`}
                      style={styles.planButton}
                    >
                      <Text style={styles.planButtonText}>Open lesson</Text>
                      <Text style={styles.planButtonAr}>افتح الدرس</Text>
                    </Pressable>
                    {rec.lesson.quizSetId ? (
                      <Pressable
                        onPress={() =>
                          navigation?.navigate?.('QuizRunner', {
                            setId: rec.lesson?.quizSetId,
                          })
                        }
                        accessibilityRole="button"
                        accessibilityLabel={`Take quiz: ${rec.lesson.quizTitle ?? rec.lesson.title}`}
                        style={styles.planButton}
                      >
                        <Text style={styles.planButtonText}>Take quiz</Text>
                        <Text style={styles.planButtonAr}>حلّ الاختبار</Text>
                      </Pressable>
                    ) : null}
                  </View>
                ) : null}
              </View>
            ))
          )}

          <Text style={styles.disclaimer}>{remediation.disclaimer.en}</Text>
          <Text style={sharedStyles.arabicText}>{remediation.disclaimer.ar}</Text>
        </View>
      ) : null}

      {showPrevious ? (
        <View style={styles.previousBox}>
          <Text style={styles.previousTitle}>
            {`Your last reflection · ${previous.score}/${previous.maxScore} · ${previous.savedAtISO.slice(0, 10)}`}
          </Text>
          {REFLECTION_PROMPTS.map((prompt) =>
            previous.answers[prompt.id] ? (
              <Text key={prompt.id} style={styles.previousText}>
                {`${prompt.en} ${previous.answers[prompt.id]}`}
              </Text>
            ) : null,
          )}
        </View>
      ) : null}

      {REFLECTION_PROMPTS.map((prompt) => (
        <View key={prompt.id} style={styles.promptBlock}>
          <Text style={styles.promptEn}>{prompt.en}</Text>
          <Text style={sharedStyles.arabicText}>{prompt.ar}</Text>
          <TextInput
            style={styles.input}
            value={answers[prompt.id] ?? ''}
            onChangeText={(text) => {
              setAnswers((prev) => ({ ...prev, [prompt.id]: text }));
              setSavedAt(null);
            }}
            placeholder="Write a sentence or two…"
            placeholderTextColor={COLORS.muted}
            multiline
            maxLength={MAX_ANSWER_CHARS}
            accessibilityLabel={prompt.en}
          />
        </View>
      ))}

      <Pressable
        onPress={save}
        disabled={!hasAnswer}
        accessibilityRole="button"
        accessibilityLabel="Save reflection"
        accessibilityState={{ disabled: !hasAnswer }}
        style={[sharedStyles.primaryButton, !hasAnswer && styles.disabledButton]}
      >
        <Text style={sharedStyles.primaryButtonText}>Save reflection</Text>
        <Text style={styles.buttonAr}>حفظ التأمل</Text>
      </Pressable>
      {savedAt ? (
        <Text style={styles.savedLine} accessibilityLiveRegion="polite">
          Reflection saved to your learner progress (syncs when signed in).
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  block: { marginTop: SPACING.lg },
  intro: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    marginTop: SPACING.xs,
    marginBottom: SPACING.sm,
  },
  planBlock: { marginBottom: SPACING.md },
  planTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '800',
    lineHeight: 21,
    marginBottom: SPACING.xs,
  },
  strengthsLine: {
    color: COLORS.success,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    lineHeight: 20,
    marginTop: SPACING.sm,
  },
  planCard: {
    backgroundColor: COLORS.surface2,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginTop: SPACING.sm,
  },
  planDecision: {
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    lineHeight: 20,
  },
  planMeta: {
    color: COLORS.warning,
    fontSize: FONT_SIZE.xs,
    fontWeight: '800',
    lineHeight: 16,
    marginTop: SPACING.xs,
  },
  planLesson: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    lineHeight: 20,
    marginTop: SPACING.sm,
  },
  planText: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    marginTop: SPACING.xs,
  },
  planActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginTop: SPACING.sm,
  },
  planButton: {
    minHeight: TOUCH.min,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.pill,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.surface,
  },
  planButtonText: { color: COLORS.cyan, fontSize: FONT_SIZE.sm, fontWeight: '700' },
  planButtonAr: { color: COLORS.muted, fontSize: FONT_SIZE.xs, marginTop: 2 },
  disclaimer: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.xs,
    lineHeight: 16,
    marginTop: SPACING.sm,
  },
  previousBox: {
    backgroundColor: COLORS.surface2,
    borderColor: COLORS.borderSoft,
    borderWidth: 1,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.md,
  },
  previousTitle: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.xs,
    fontWeight: '800',
    marginBottom: SPACING.xs,
  },
  previousText: {
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    marginTop: 2,
  },
  promptBlock: { marginBottom: SPACING.md },
  promptEn: {
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    lineHeight: 20,
  },
  input: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: RADIUS.md,
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    minHeight: 52,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    marginTop: SPACING.xs,
    textAlignVertical: 'top',
    width: '100%',
  },
  disabledButton: { opacity: 0.5 },
  buttonAr: { color: COLORS.onCyan, fontSize: FONT_SIZE.xs, marginTop: 2 },
  savedLine: {
    color: COLORS.success,
    fontSize: FONT_SIZE.sm,
    marginTop: SPACING.sm,
  },
});
