/**
 * NurseVerse V3 — simulation debrief reflection prompts.
 *
 * Rendered inside each simulation screen's debrief, after the scored
 * decisions: three short prompts (what went well / hardest moment /
 * first action next time), English first with Arabic underneath.
 * Answers save into learner progress on this device
 * (ProgressContext.simulationReflections) — private study notes,
 * never scored. The learner's previous reflection for the scenario
 * is shown so the next run starts from their own plan.
 *
 * Identity tokens only (navy #04101F / cyan #00E5FF via src/theme),
 * full-width responsive layout, labelled inputs for accessibility.
 */

import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { COLORS, FONT_SIZE, RADIUS, SPACING, sharedStyles } from '../theme';
import { useProgressOptional } from '../state/ProgressContext';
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
}

export default function DebriefReflection({
  scenarioId,
  score,
  maxScore,
  outcome,
}: DebriefReflectionProps) {
  const { simulationReflections, recordSimulationReflection } = useProgressOptional();
  const previous = useMemo(
    () => latestReflection(simulationReflections, scenarioId),
    [simulationReflections, scenarioId],
  );
  const [answers, setAnswers] = useState<ReflectionAnswers>({});
  const [savedAt, setSavedAt] = useState<string | null>(null);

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
        Writing your own debrief turns this score into a plan. Saved on this device only, never
        scored.
      </Text>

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
          Reflection saved to your learner progress on this device.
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
