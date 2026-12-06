/**
 * Clinical Coach — Phase 7B.
 *
 * What the learner should work on next, and why. Everything on this screen is
 * derived from the evidence store: the patterns, the gap classification, the
 * strengths and the plan. There is no canned advice and no invented content —
 * every step in the plan points at a real lesson, question set, skill or case,
 * and tapping it opens that item.
 */
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import ScreenShell from '../components/ScreenShell';
import { Glass } from '../ui/kit2';
import { COLORS, FONT_SIZE, RADIUS, SPACING } from '../theme';
import { loadEvidence } from '../state/evidence';
import type { EvidenceRecord } from '../engine/evidence';
import { analyseEvidence, coachMessage, GAP_LABELS, remediationPlan, type PlanStep } from '../engine/coach';
import { remediationPath } from '../data/graph';
import { SKILLS } from '../data/skills';
import { SCENARIOS } from '../data/scenarios';

type Props = { navigation?: NativeStackScreenProps<RootStackParamList, 'ClinicalCoach'>['navigation'] };

const KIND_LABEL: Record<PlanStep['kind'], string> = {
  lesson: 'Lesson',
  practice: 'Question practice',
  skill: 'Skills lab',
  simulation: 'Simulation',
  reassess: 'Reassess',
};

export default function ClinicalCoachScreen({ navigation }: Props) {
  const [records, setRecords] = useState<EvidenceRecord[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    setLoading(true);
    setRecords(await loadEvidence());
    setLoading(false);
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const analysis = useMemo(() => analyseEvidence(records), [records]);
  const plan = useMemo(() => remediationPlan(analysis, (competencyId) => remediationPath(competencyId)), [analysis]);
  const mode = coachMessage('study', analysis);

  const open = (step: PlanStep) => {
    if (!step.id) return;
    if (step.kind === 'lesson') navigation?.navigate('LessonDetail', { lessonId: step.id });
    else if (step.kind === 'practice' || step.kind === 'reassess') navigation?.navigate('QuizRunner', { setId: step.id });
    else if (step.kind === 'skill') navigation?.navigate('SkillsLab', { skillId: step.id });
    else if (step.kind === 'simulation') navigation?.navigate('VirtualPatient', { scenarioId: step.id });
  };

  const openSkillOrCase = (id: string) => {
    if (SKILLS.some((skill) => skill.id === id)) navigation?.navigate('SkillsLab', { skillId: id });
    else if (SCENARIOS.some((scenario) => scenario.id === id)) navigation?.navigate('VirtualPatient', { scenarioId: id });
  };

  return (
    <ScreenShell title="Clinical coach" showBack onBack={() => navigation?.goBack()}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Glass style={styles.card}>
          <Text style={styles.cardTitle}>{'What your evidence says'}</Text>
          <Text style={styles.cardSub}>
            {loading ? 'Reading your evidence…' : mode.text}
          </Text>
          <Text style={styles.note}>
            {`${records.length} recorded ${records.length === 1 ? 'result' : 'results'} on this device. The coach reads only what you have actually done: questions, skills, simulations and shifts.`}
          </Text>
          <Pressable onPress={() => void refresh()} style={styles.button} accessibilityRole="button">
            <Text style={styles.buttonText}>{'Refresh'}</Text>
          </Pressable>
        </Glass>

        {analysis.patterns.length > 0 ? (
          <Glass style={styles.card}>
            <Text style={styles.cardTitle}>{`Needs work — ${analysis.patterns.length}`}</Text>
            {analysis.patterns.map((pattern) => (
              <View key={pattern.competencyId} style={styles.row}>
                <Text style={styles.rowTitle}>{pattern.title}</Text>
                <Text style={styles.badge}>{GAP_LABELS[pattern.kind]}</Text>
                <Text style={styles.note}>{pattern.detail}</Text>
                {pattern.recurring ? <Text style={styles.warn}>{'Recurring: the same activity produced this more than once.'}</Text> : null}
              </View>
            ))}
          </Glass>
        ) : null}

        {plan.length > 0 ? (
          <Glass style={styles.card}>
            <Text style={styles.cardTitle}>{'Your plan'}</Text>
            <Text style={styles.cardSub}>
              {'Performance → weakness → lesson → practice → skill → simulation → reassess. Each step opens the real item.'}
            </Text>
            {plan.map((step) => (
              <Pressable key={`${step.kind}-${step.id ?? step.label}`} onPress={() => open(step)} style={styles.step} accessibilityRole="button">
                <Text style={styles.stepKind}>{KIND_LABEL[step.kind]}</Text>
                <Text style={styles.stepLabel}>{step.label}</Text>
                <Text style={styles.note}>{step.why}</Text>
              </Pressable>
            ))}
          </Glass>
        ) : null}

        {analysis.strengths.length > 0 ? (
          <Glass style={styles.card}>
            <Text style={styles.cardTitle}>{'Holding up'}</Text>
            {analysis.strengths.map((strength) => (
              <Text key={strength.competencyId} style={styles.note}>{`• ${strength.title} — ${strength.score}%`}</Text>
            ))}
            <Text style={styles.note}>
              {'A strength is only current while the evidence is: the score fades on a 30-day half-life, so one practice set keeps it honest.'}
            </Text>
          </Glass>
        ) : null}

        <Glass style={styles.card}>
          <Text style={styles.cardTitle}>{'After a run'}</Text>
          <Text style={styles.note}>
            {'A simulation or a shift ends with a five-part debrief: what happened, why the decision mattered, what risk it created, what to improve, and what to practise next. Coaching stays silent during a timed assessment — an answer mid-exam is a leaked answer.'}
          </Text>
          <View style={styles.rowTight}>
            <Pressable onPress={() => navigation?.navigate('VirtualPatient')} style={styles.button} accessibilityRole="button">
              <Text style={styles.buttonText}>{'Open a virtual patient'}</Text>
            </Pressable>
            <Pressable onPress={() => navigation?.navigate('Hospital')} style={styles.button} accessibilityRole="button">
              <Text style={styles.buttonText}>{'Start a shift'}</Text>
            </Pressable>
          </View>
        </Glass>

        {analysis.focus ? (
          <Glass style={styles.card}>
            <Text style={styles.cardTitle}>{'Practice this now'}</Text>
            {remediationPath(analysis.focus.competencyId)
              .filter((node) => node.kind === 'skill' || node.kind === 'scenario')
              .slice(0, 3)
              .map((node) => (
                <Pressable key={node.id} onPress={() => openSkillOrCase(node.id)} style={styles.step} accessibilityRole="button">
                  <Text style={styles.stepKind}>{node.kind === 'skill' ? 'Skills lab' : 'Simulation'}</Text>
                  <Text style={styles.stepLabel}>{node.label}</Text>
                </Pressable>
              ))}
          </Glass>
        ) : null}
      </ScrollView>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  scroll: { padding: SPACING.lg, paddingBottom: SPACING.xxxl, gap: SPACING.md },
  card: { padding: SPACING.lg, gap: 8 },
  cardTitle: { color: COLORS.text, fontSize: FONT_SIZE.md, fontWeight: '700' },
  cardSub: { color: COLORS.muted, fontSize: FONT_SIZE.sm, lineHeight: 19 },
  note: { color: COLORS.mutedDark, fontSize: FONT_SIZE.xs, lineHeight: 16 },
  warn: { color: COLORS.warning, fontSize: FONT_SIZE.xs, fontWeight: '700', lineHeight: 16 },
  row: { gap: 3, paddingVertical: 6 },
  rowTight: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  rowTitle: { color: COLORS.text, fontSize: FONT_SIZE.sm, fontWeight: '700' },
  badge: { color: COLORS.cyan, fontSize: FONT_SIZE.xs, fontWeight: '700' },
  step: {
    gap: 2,
    paddingVertical: 8,
    paddingHorizontal: SPACING.sm,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.glass1,
  },
  stepKind: { color: COLORS.cyan, fontSize: FONT_SIZE.xs, fontWeight: '700' },
  stepLabel: { color: COLORS.text, fontSize: FONT_SIZE.sm },
  button: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: COLORS.cyan,
    borderRadius: RADIUS.sm,
    paddingHorizontal: SPACING.md,
    paddingVertical: 8,
  },
  buttonText: { color: COLORS.cyan, fontSize: FONT_SIZE.sm, fontWeight: '600' },
});
