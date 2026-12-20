/**
 * NurseVerse V4 — Skills lab.
 *
 * Procedures as checklists: practice mode shows the reason behind every step,
 * exam mode hides the notes and scores the sequence. A missed critical step fails
 * the run however high the percentage is, which is the only honest way to score a
 * checklist.
 *
 * Every skill is new clinical text, so it is marked DRAFT until a clinician
 * reviews it, and it never replaces local policy or a supervised competency
 * assessment.
 */

import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import Ionicons from '@expo/vector-icons/Ionicons';
import type { RootStackParamList } from '../navigation/types';
import ScreenShell from '../components/ScreenShell';
import Button from '../components/Button';
import { Glass, Pill, UI } from '../ui/kit2';
import { COLORS, FONT_SIZE, RADIUS, SPACING, whiteAlpha } from '../theme';
import { SKILLS, skillById } from '../data/skills';
import type { Skill } from '../data/skills';
import { createSkillRun, evaluateSkill, skillEvidence, toggleStep } from '../engine/skills';
import { recordEvidence } from '../state/evidence';
import { governanceBadge } from '../data/governance';
import type { SkillMode, SkillResult, SkillRun } from '../engine/skills';
import { competencyTitle } from '../engine/competency';
import type { CompetencyId } from '../engine/competency';
import { useProgressOptional } from '../state/ProgressContext';

type SkillsLabScreenProps = {
  navigation?: NativeStackScreenProps<RootStackParamList, 'SkillsLab'>['navigation'];
  route?: NativeStackScreenProps<RootStackParamList, 'SkillsLab'>['route'];
};

export default function SkillsLabScreen({ navigation, route }: SkillsLabScreenProps) {
  const { recordQuizAttempt } = useProgressOptional();
  const [skill, setSkill] = useState<Skill | undefined>(() => skillById(route?.params?.skillId));
  const [mode, setMode] = useState<SkillMode>('practice');
  const [run, setRun] = useState<SkillRun | null>(null);
  const [result, setResult] = useState<SkillResult | null>(null);

  const progress = useMemo(() => {
    if (!skill || !run) return 0;
    return Math.round((run.checked.length / skill.steps.length) * 100);
  }, [skill, run]);

  const submit = () => {
    if (!skill || !run) return;
    const scored = evaluateSkill(skill, run);
    setResult(scored);
    recordQuizAttempt({
      setId: `skill:${skill.id}`,
      score: scored.checked,
      total: scored.total,
      pct: scored.pct,
      dateISO: new Date().toISOString(),
      wrongQuestionIds: [],
    });
    // A checklist run is competency evidence, not just a local score: a failed
    // run is capped so a missed critical step can never look like mastery.
    const evidence = skillEvidence(skill, scored);
    void recordEvidence(
      evidence.competencyIds.map((competencyId) => ({
        competencyId,
        source: 'skill' as const,
        sourceId: skill.id,
        score: evidence.score,
        note: evidence.note,
      })),
    );
  };

  // ---------------------------------------------------------------- result
  if (skill && run && result) {
    return (
      <ScreenShell title="Skill result" showBack onBack={() => navigation?.goBack()}>
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          <Glass glow style={styles.card}>
            <Text style={styles.cardTitle}>{skill.title}</Text>
            <Text style={styles.score}>{`${result.pct}%`}</Text>
            <Text
              style={[styles.verdict, { color: result.passed ? COLORS.success : COLORS.warning }]}
              accessibilityLiveRegion="polite"
            >
              {result.passed ? 'Passed' : 'Not passed'}
            </Text>
            <Text style={styles.cardSub}>
              {`${result.checked} of ${result.total} steps · sequence ${result.orderPct}% · ${mode} mode`}
            </Text>
          </Glass>

          {result.criticalMissed.length > 0 ? (
            <Glass style={styles.card}>
              <Text style={styles.cardTitle}>Critical steps missed</Text>
              {result.criticalMissed.map((line) => (
                <Text key={line} style={styles.critical}>{`• ${line}`}</Text>
              ))}
            </Glass>
          ) : null}

          {result.missed.length > 0 ? (
            <Glass style={styles.card}>
              <Text style={styles.cardTitle}>Steps missed</Text>
              {result.missed.map((line) => (
                <Text key={line} style={styles.cardSub}>{`• ${line}`}</Text>
              ))}
            </Glass>
          ) : null}

          {result.outOfOrder.length > 0 ? (
            <Glass style={styles.card}>
              <Text style={styles.cardTitle}>Sequence</Text>
              <Text style={styles.cardSub}>
                {`${result.outOfOrder.length} step(s) were done before an earlier step. Order matters when a later step depends on an earlier one.`}
              </Text>
            </Glass>
          ) : null}

          <Glass style={styles.card}>
            <Text style={styles.cardTitle}>Remember</Text>
            <Text style={styles.cardSub}>{skill.documentation}</Text>
            {skill.warnings.map((line) => (
              <Text key={line} style={styles.cardSub}>{`• ${line}`}</Text>
            ))}
            <Text style={styles.cardNote}>{`Source: ${skill.sourceNote}`}</Text>
            <Text style={styles.cardNote}>{governanceBadge(skill.governance)}</Text>
          </Glass>

          <View style={styles.actions}>
            <Button
              size="lg"
              fullWidth
              label="Run it again"
              onPress={() => {
                setRun(createSkillRun(skill, mode));
                setResult(null);
              }}
            />
            <Button
              variant="secondary"
              fullWidth
              label="Back to the skill"
              onPress={() => {
                setRun(null);
                setResult(null);
              }}
            />
          </View>
        </ScrollView>
      </ScreenShell>
    );
  }

  // ------------------------------------------------------------------- run
  if (skill && run) {
    return (
      <ScreenShell title={skill.title} showBack onBack={() => navigation?.goBack()}>
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          <View style={styles.modeRow}>
            {(['practice', 'exam'] as SkillMode[]).map((item) => (
              <Pressable
                key={item}
                onPress={() => {
                  setMode(item);
                  setRun(createSkillRun(skill, item));
                }}
                accessibilityRole="button"
                accessibilityLabel={`${item} mode`}
                style={[styles.modeChip, mode === item && styles.modeChipOn]}
              >
                <Text style={[styles.modeChipText, mode === item && styles.modeChipTextOn]}>
                  {item === 'practice' ? 'Practice (with reasons)' : 'Exam (no hints)'}
                </Text>
              </Pressable>
            ))}
          </View>

          <View
            style={styles.barTrack}
            accessible
            accessibilityRole="progressbar"
            accessibilityLabel="Skill steps checked"
            accessibilityValue={{ min: 0, max: 100, now: progress, text: `${progress}%` }}
          >
            <View style={[styles.barFill, { width: `${progress}%` }]} />
          </View>
          <Text
            style={styles.cardSub}
          >{`${run.checked.length} of ${skill.steps.length} steps checked`}</Text>
          <View style={styles.schemaBlock}>
            <Text style={styles.schemaTitle}>Objectives</Text>
            {skill.objectives.map((item) => (
              <Text key={item} style={styles.cardNote}>{`• ${item}`}</Text>
            ))}
            <Text style={styles.schemaTitle}>Safety checks</Text>
            {skill.safetyChecks.map((item) => (
              <Text key={item} style={styles.cardNote}>{`• ${item}`}</Text>
            ))}
          </View>

          <Glass style={styles.card}>
            {skill.steps.map((step, index) => {
              const on = run.checked.includes(step.id);
              return (
                <Pressable
                  key={step.id}
                  onPress={() => setRun(toggleStep(run, step.id))}
                  accessibilityRole="checkbox"
                  accessibilityState={{ checked: on }}
                  accessibilityLabel={step.label}
                  style={[styles.step, on && styles.stepOn]}
                >
                  <Ionicons
                    name={on ? 'checkbox' : 'square-outline'}
                    size={20}
                    color={on ? COLORS.success : UI.muted}
                  />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.stepLabel}>{`${index + 1}. ${step.label}`}</Text>
                    <Text style={styles.stepAr}>{step.labelAr}</Text>
                    {step.critical ? <Text style={styles.criticalTag}>Critical step</Text> : null}
                    {mode === 'practice' && step.note ? (
                      <Text style={styles.stepNote}>{step.note}</Text>
                    ) : null}
                  </View>
                </Pressable>
              );
            })}
          </Glass>

          <Button size="lg" fullWidth label="Submit checklist" onPress={submit} />
        </ScrollView>
      </ScreenShell>
    );
  }

  // ---------------------------------------------------------------- picker
  return (
    <ScreenShell title="Skills lab" showBack onBack={() => navigation?.goBack()}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Glass glow style={styles.card}>
          <Text style={styles.cardTitle}>Procedures as competency checklists</Text>
          <Text style={styles.cardSub}>
            Walk the steps in practice with the reason behind each one, then take it in exam mode
            with no hints. Critical steps must all be done: skipping one fails the run.
          </Text>
        </Glass>

        {SKILLS.map((item) => (
          <Pressable
            key={item.id}
            onPress={() => {
              setSkill(item);
              setRun(createSkillRun(item, mode));
              setResult(null);
            }}
            accessibilityRole="button"
            accessibilityLabel={item.title}
            style={styles.skillRow}
          >
            <View style={{ flex: 1 }}>
              <Text style={styles.skillTitle}>{item.title}</Text>
              <Text style={styles.skillSub}>
                {`${item.category} · ${item.steps.length} steps · ${item.steps.filter((step) => step.critical).length} critical`}
              </Text>
              <Text style={styles.skillComp}>
                {item.competencyIds.map((id) => competencyTitle(id as CompetencyId)).join(' · ')}
              </Text>
              <Text style={styles.cardNote}>{governanceBadge(item.governance)}</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={UI.muted} />
          </Pressable>
        ))}

        <Text style={styles.cardNote}>
          Every skill here is new clinical text marked DRAFT for clinician review. It never replaces
          local policy, supervision or a signed-off competency assessment.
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
  cardNote: { color: UI.muted, fontSize: FONT_SIZE.xs, lineHeight: 16 },
  schemaBlock: { gap: SPACING.xs, paddingTop: SPACING.sm },
  schemaTitle: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.xs,
    fontWeight: '700',
    marginTop: SPACING.xs,
  },
  score: { color: COLORS.cyan, fontSize: 42, fontWeight: '800' },
  verdict: { fontSize: FONT_SIZE.md, fontWeight: '800' },
  critical: { color: COLORS.dangerText, fontSize: FONT_SIZE.sm, lineHeight: 18 },
  modeRow: { flexDirection: 'row', gap: SPACING.sm },
  modeChip: {
    flex: 1,
    paddingVertical: SPACING.md,
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    borderColor: COLORS.glass3,
    alignItems: 'center',
  },
  modeChipOn: { borderColor: COLORS.cyan, backgroundColor: COLORS.cyanDim },
  modeChipText: { color: UI.muted, fontSize: FONT_SIZE.xs, fontWeight: '700' },
  modeChipTextOn: { color: COLORS.cyan },
  barTrack: { height: 6, borderRadius: RADIUS.pill, backgroundColor: COLORS.track },
  barFill: { height: '100%', borderRadius: RADIUS.pill, backgroundColor: COLORS.cyan },
  step: {
    flexDirection: 'row',
    gap: SPACING.md,
    paddingVertical: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.dividerGlass,
  },
  stepOn: { opacity: 0.9 },
  stepLabel: { color: UI.text, fontSize: FONT_SIZE.sm, fontWeight: '700', lineHeight: 19 },
  stepAr: { color: UI.muted, fontSize: FONT_SIZE.xs, marginTop: SPACING.xxs },
  criticalTag: {
    color: COLORS.warning,
    fontSize: FONT_SIZE.xs,
    fontWeight: '800',
    marginTop: SPACING.xs,
  },
  stepNote: { color: UI.muted, fontSize: FONT_SIZE.xs, lineHeight: 16, marginTop: SPACING.xs },
  skillRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    padding: SPACING.lg,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: whiteAlpha(0.08),
    backgroundColor: COLORS.glassFaint,
  },
  skillTitle: { color: UI.text, fontSize: FONT_SIZE.md, fontWeight: '800' },
  skillSub: { color: UI.muted, fontSize: FONT_SIZE.sm, marginTop: SPACING.xxs },
  skillComp: { color: COLORS.cyan, fontSize: FONT_SIZE.xs, marginTop: SPACING.xs },
  actions: { gap: SPACING.md },
});
