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
import { Glass, Pill, UI } from '../ui/kit2';
import { COLORS, FONT_SIZE, RADIUS, SPACING, sharedStyles, whiteAlpha } from '../theme';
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
            <Text style={[styles.verdict, { color: result.passed ? COLORS.success : COLORS.warning }]} accessibilityLiveRegion="polite">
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
            <Pressable
              style={sharedStyles.primaryButton}
              onPress={() => {
                setRun(createSkillRun(skill, mode));
                setResult(null);
              }}
              accessibilityRole="button"
            >
              <Text style={sharedStyles.primaryButtonText}>Run it again</Text>
            </Pressable>
            <Pressable
              style={styles.ghost}
              onPress={() => {
                setRun(null);
                setResult(null);
              }}
              accessibilityRole="button"
            >
              <Text style={styles.ghostText}>Back to the skill</Text>
            </Pressable>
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

          <View style={styles.barTrack} accessible accessibilityRole="progressbar" accessibilityLabel="Skill steps checked" accessibilityValue={{ min: 0, max: 100, now: progress, text: `${progress}%` }}>
            <View style={[styles.barFill, { width: `${progress}%` }]} />
          </View>
          <Text style={styles.cardSub}>{`${run.checked.length} of ${skill.steps.length} steps checked`}</Text>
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

          <Pressable style={sharedStyles.primaryButton} onPress={submit} accessibilityRole="button">
            <Text style={sharedStyles.primaryButtonText}>Submit checklist</Text>
          </Pressable>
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
                {item.competencyIds
                  .map((id) => competencyTitle(id as CompetencyId))
                  .join(' · ')}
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
  scroll: { padding: SPACING.md, paddingBottom: 120, gap: 12 },
  card: { padding: 14, gap: 8 },
  cardTitle: { color: UI.text, fontSize: FONT_SIZE.md, fontWeight: '800' },
  cardSub: { color: UI.muted, fontSize: 12.5, lineHeight: 18 },
  cardNote: { color: UI.muted, fontSize: 11, lineHeight: 16 },
  schemaBlock: { gap: 3, paddingTop: 6 },
  schemaTitle: { color: COLORS.cyan, fontSize: 11, fontWeight: '700', marginTop: 4 },
  score: { color: COLORS.cyan, fontSize: 42, fontWeight: '900' },
  verdict: { fontSize: 14, fontWeight: '800' },
  critical: { color: COLORS.dangerText, fontSize: 12.5, lineHeight: 18 },
  modeRow: { flexDirection: 'row', gap: 8 },
  modeChip: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: 99,
    borderWidth: 1,
    borderColor: COLORS.glass3,
    alignItems: 'center',
  },
  modeChipOn: { borderColor: COLORS.cyan, backgroundColor: COLORS.cyanDim },
  modeChipText: { color: UI.muted, fontSize: 11.5, fontWeight: '700' },
  modeChipTextOn: { color: COLORS.cyan },
  barTrack: { height: 6, borderRadius: 99, backgroundColor: COLORS.track },
  barFill: { height: '100%', borderRadius: 99, backgroundColor: COLORS.cyan },
  step: {
    flexDirection: 'row',
    gap: 10,
    paddingVertical: 9,
    borderTopWidth: 1,
    borderTopColor: COLORS.dividerGlass,
  },
  stepOn: { opacity: 0.9 },
  stepLabel: { color: UI.text, fontSize: 13.5, fontWeight: '700', lineHeight: 19 },
  stepAr: { color: UI.muted, fontSize: 11.5, marginTop: 2 },
  criticalTag: { color: COLORS.warning, fontSize: 10.5, fontWeight: '800', marginTop: 3 },
  stepNote: { color: UI.muted, fontSize: 11.5, lineHeight: 16, marginTop: 3 },
  skillRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 14,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: whiteAlpha(0.08),
    backgroundColor: COLORS.glassFaint,
  },
  skillTitle: { color: UI.text, fontSize: 14, fontWeight: '800' },
  skillSub: { color: UI.muted, fontSize: 12, marginTop: 2 },
  skillComp: { color: COLORS.cyan, fontSize: 11, marginTop: 3 },
  actions: { gap: 10 },
  ghost: {
    paddingVertical: 12,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: whiteAlpha(0.14),
    alignItems: 'center',
  },
  ghostText: { color: UI.muted, fontSize: 13.5, fontWeight: '700' },
});
