/**
 * NurseVerse V4 — Virtual patient.
 *
 * The learner works a live case: assess, act, escalate, document. The patient
 * state moves with the actions and the clock, and the debrief scores the run on
 * assessment, safety, prioritisation, communication, clinical reasoning,
 * intervention quality, documentation and time.
 *
 * Numbers the case source never states are shown as "not given" instead of a
 * plausible value, and the case is labelled DRAFT because it is new simulation
 * content awaiting clinician review.
 */

import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import Ionicons from '@expo/vector-icons/Ionicons';
import type { RootStackParamList } from '../navigation/types';
import ScreenShell from '../components/ScreenShell';
import Button from '../components/Button';
import { Glass, Pill, UI } from '../ui/kit2';
import { COLORS, FONT_SIZE, RADIUS, SPACING, cyanAlpha, whiteAlpha } from '../theme';
import { applyAction, createRun, debriefLines, endRun, finishRun } from '../engine/simulation';
import type { SimResult, SimRun, Scenario } from '../engine/simulation';
import {
  getScenario as scenarioById,
  SCENARIOS as VIRTUAL_SCENARIOS,
  scenarioCompetencies,
} from '../data/scenarios';
import { useProgressOptional } from '../state/ProgressContext';
import { recordEvidence } from '../state/evidence';
import { governanceBadge } from '../data/governance';

type VirtualPatientScreenProps = {
  navigation?: NativeStackScreenProps<RootStackParamList, 'VirtualPatient'>['navigation'];
  route?: NativeStackScreenProps<RootStackParamList, 'VirtualPatient'>['route'];
};

const NUMBER_LABELS: Record<string, string> = {
  glucoseMgDl: 'Glucose (mg/dL)',
  ph: 'pH',
  bicarbonateMeqL: 'HCO3 (mEq/L)',
  potassiumMeqL: 'K+ (mEq/L)',
  gcs: 'GCS',
};

const STATUS_COLOR: Record<string, string> = {
  critical: COLORS.danger,
  deteriorating: COLORS.warning,
  stable: COLORS.cyan,
  improving: COLORS.success,
};

const CATEGORY_ORDER = [
  'assessment',
  'monitoring',
  'intervention',
  'medication-review',
  'escalation',
  'communication',
  'documentation',
] as const;

export default function VirtualPatientScreen({ navigation, route }: VirtualPatientScreenProps) {
  const { recordQuizAttempt } = useProgressOptional();
  const [scenario, setScenario] = useState<Scenario>(
    () => scenarioById(route?.params?.scenarioId ?? '') ?? VIRTUAL_SCENARIOS[0],
  );
  const [run, setRun] = useState<SimRun | null>(null);
  const [result, setResult] = useState<SimResult | null>(null);

  const debrief = useMemo(
    () => (run && result ? debriefLines(run, scenario, result) : []),
    [run, result, scenario],
  );

  const act = (actionId: string) => {
    if (!run) return;
    setRun(applyAction(run, scenario, actionId));
  };

  const finish = () => {
    if (!run) return;
    const closed = endRun(run);
    const scored = finishRun(closed, scenario);
    setRun(closed);
    setResult(scored);
    // A completed simulation is a real attempt: it feeds the same progress store
    // as a quiz set, under the scenario's own id.
    recordQuizAttempt({
      setId: scenario.id,
      score: scored.categories.reduce((sum, entry) => sum + entry.passed, 0),
      total: scored.categories.reduce((sum, entry) => sum + entry.total, 0),
      pct: scored.score,
      dateISO: new Date().toISOString(),
      wrongQuestionIds: [],
    });
    void recordEvidence(
      scenarioCompetencies(scenario).map((competencyId) => ({
        competencyId,
        source: 'simulation' as const,
        sourceId: scenario.id,
        score: scored.score,
        note: `virtual patient ${scenario.id}`,
      })),
    );
  };

  // --------------------------------------------------------------- debrief
  if (run && result) {
    return (
      <ScreenShell title="Clinical debrief" showBack onBack={() => navigation?.goBack()}>
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          <Glass glow style={styles.card}>
            <Text style={styles.cardTitle}>{scenario.title}</Text>
            <Text style={styles.score}>{`${result.score}%`}</Text>
            <Text style={styles.cardSub}>
              {`${result.minutes} simulated minutes · ${result.inTime ? 'within the time allowed' : 'over the time allowed'}`}
            </Text>
          </Glass>

          <Glass style={styles.card}>
            <Text style={styles.cardTitle}>Performance by domain</Text>
            {result.categories.map((entry) => (
              <View key={entry.id} style={styles.catRow}>
                <Text style={styles.catLabel}>{entry.label}</Text>
                <View
                  style={styles.barTrack}
                  accessible
                  accessibilityRole="progressbar"
                  accessibilityLabel={`${entry.label} performance`}
                  accessibilityValue={{ min: 0, max: 100, now: entry.pct, text: `${entry.pct}%` }}
                >
                  <View style={[styles.barFill, { width: `${entry.pct}%` }]} />
                </View>
                <Text style={styles.catPct}>{`${entry.passed}/${entry.total}`}</Text>
              </View>
            ))}
          </Glass>

          {result.errors.length > 0 ? (
            <Glass style={styles.card}>
              <Text style={styles.cardTitle}>Safety</Text>
              {result.errors.map((line) => (
                <Text key={line} style={styles.errorLine}>{`• ${line}`}</Text>
              ))}
            </Glass>
          ) : null}

          {result.missedPriorities.length > 0 ? (
            <Glass style={styles.card}>
              <Text style={styles.cardTitle}>What was missed</Text>
              {result.missedPriorities.map((line) => (
                <Text key={line} style={styles.cardSub}>{`• ${line}`}</Text>
              ))}
            </Glass>
          ) : null}

          <Glass style={styles.card}>
            <Text style={styles.cardTitle}>Debrief</Text>
            {debrief.map((line) => (
              <Text key={line} style={styles.cardSub}>
                {line}
              </Text>
            ))}
          </Glass>

          <View style={styles.actions}>
            <Button
              size="lg"
              fullWidth
              label="Run it again"
              onPress={() => {
                setRun(createRun(scenario));
                setResult(null);
              }}
            />
            <Button
              variant="secondary"
              size="md"
              fullWidth
              label="Back to the case"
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
  if (run) {
    const used = new Set(run.trace.map((step) => step.actionId));
    return (
      <ScreenShell title={scenario.title} showBack onBack={() => navigation?.goBack()}>
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          <Glass glow style={styles.card}>
            <View style={styles.statusRow}>
              <View
                style={[styles.statusDot, { backgroundColor: STATUS_COLOR[run.snapshot.status] }]}
              />
              <Text style={styles.statusText}>{run.snapshot.status}</Text>
              <Text style={styles.clock}>{`${run.snapshot.timeMin} min`}</Text>
            </View>
            <Text style={styles.cardSub}>{scenario.summary}</Text>
            <View style={styles.numbers}>
              {Object.keys(scenario.initial.numbers).map((key) => {
                const value = run.snapshot.numbers[key];
                return (
                  <View key={key} style={styles.numberCell}>
                    <Text style={styles.numberLabel}>{NUMBER_LABELS[key] ?? key}</Text>
                    <Text style={styles.numberValue}>
                      {value === null || value === undefined ? 'not given' : String(value)}
                    </Text>
                  </View>
                );
              })}
            </View>
            <View style={styles.findings}>
              {run.snapshot.findings.map((finding) => (
                <Text key={finding} style={styles.finding}>{`• ${finding}`}</Text>
              ))}
            </View>
          </Glass>

          {CATEGORY_ORDER.map((category) => {
            const actions = scenario.actions.filter((action) => action.category === category);
            if (actions.length === 0) return null;
            return (
              <Glass key={category} style={styles.card}>
                <Text style={styles.groupTitle}>{category.replace('-', ' ')}</Text>
                {actions.map((action) => {
                  const done = used.has(action.id);
                  return (
                    <Pressable
                      key={action.id}
                      onPress={() => act(action.id)}
                      disabled={done}
                      accessibilityRole="button"
                      accessibilityLabel={action.label}
                      style={[styles.actionRow, done && styles.actionDone]}
                      accessibilityState={{ disabled: !!done }}
                    >
                      <Ionicons
                        name={done ? 'checkmark-circle' : 'ellipse-outline'}
                        size={18}
                        color={done ? COLORS.success : COLORS.cyan}
                      />
                      <View style={{ flex: 1 }}>
                        <Text style={styles.actionLabel}>{action.label}</Text>
                        <Text style={styles.actionAr}>{action.labelAr}</Text>
                      </View>
                      <Text style={styles.actionMin}>{`${action.minutes}′`}</Text>
                    </Pressable>
                  );
                })}
              </Glass>
            );
          })}

          <Glass style={styles.card}>
            <Text style={styles.cardTitle}>Run log</Text>
            {run.trace.length === 0 ? (
              <Text style={styles.cardSub}>Nothing done yet.</Text>
            ) : (
              run.trace.map((step, index) => (
                <Text key={`${step.actionId}-${index}`} style={styles.logLine}>
                  {`${String(step.atMin).padStart(3, ' ')}′ · ${step.event}`}
                </Text>
              ))
            )}
          </Glass>

          <Button size="lg" fullWidth label="End the case and get the debrief" onPress={finish} />
        </ScrollView>
      </ScreenShell>
    );
  }

  // ---------------------------------------------------------------- picker
  return (
    <ScreenShell title="Virtual patient" showBack onBack={() => navigation?.goBack()}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Glass glow style={styles.card}>
          <Text style={styles.cardTitle}>A patient who changes as you act</Text>
          <Text style={styles.cardSub}>
            Work the case in order: assess, act, escalate, document. The clock runs, the patient
            responds, and the debrief scores what you did rather than how fast you tapped.
          </Text>
        </Glass>

        <Pressable
          onPress={() => navigation?.navigate('GeneratedCase')}
          accessibilityRole="button"
          accessibilityLabel="Generated cases"
          style={styles.modeRow}
        >
          <Ionicons name="git-branch" size={22} color={COLORS.cyan} />
          <View style={{ flex: 1 }}>
            <Text style={styles.modeTitle}>{'Generated cases'}</Text>
            <Text style={styles.modeSub}>
              {
                'Cases built from templates: pick a difficulty and a patient, then play the consequences'
              }
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color={UI.muted} />
        </Pressable>

        {VIRTUAL_SCENARIOS.map((item) => (
          <Pressable
            key={item.id}
            onPress={() => setScenario(item)}
            accessibilityRole="button"
            accessibilityLabel={item.title}
            style={[styles.modeRow, scenario.id === item.id && styles.modeRowOn]}
          >
            <Ionicons
              name="pulse"
              size={22}
              color={scenario.id === item.id ? COLORS.cyan : UI.muted}
            />
            <View style={{ flex: 1 }}>
              <Text style={styles.modeTitle}>{item.title}</Text>
              <Text
                style={styles.modeSub}
              >{`${item.actions.length} possible actions · ${item.timeLimitMin} min window`}</Text>
            </View>
            {scenario.id === item.id ? (
              <Ionicons name="checkmark-circle" size={20} color={COLORS.cyan} />
            ) : null}
          </Pressable>
        ))}

        <Glass style={styles.card}>
          {scenario.draft ? <Pill label="DRAFT — needs clinician review" on /> : null}
          <Text style={styles.cardTitle}>{scenario.title}</Text>
          <Text style={styles.cardSub}>{scenario.summary}</Text>
          <Text style={styles.cardSubAr}>{scenario.summaryAr}</Text>
          <Text style={styles.cardNote}>{`Source: ${scenario.sourceNote}`}</Text>
          <Text style={styles.cardNote}>{governanceBadge(scenario.governance)}</Text>
        </Glass>

        <Button
          size="lg"
          fullWidth
          label="Start the case"
          onPress={() => {
            setRun(createRun(scenario));
            setResult(null);
          }}
        />
      </ScrollView>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  scroll: { padding: SPACING.md, paddingBottom: 120, gap: SPACING.md },
  card: { padding: SPACING.lg, gap: SPACING.sm },
  cardTitle: { color: UI.text, fontSize: FONT_SIZE.md, fontWeight: '800' },
  cardSub: { color: UI.muted, fontSize: FONT_SIZE.sm, lineHeight: 18 },
  cardSubAr: {
    color: UI.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  cardNote: { color: UI.muted, fontSize: FONT_SIZE.xs, lineHeight: 16 },
  score: { color: COLORS.cyan, fontSize: 42, fontWeight: '800' },
  statusRow: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm },
  statusDot: { width: 10, height: 10, borderRadius: 5 },
  statusText: {
    color: UI.text,
    fontSize: FONT_SIZE.sm,
    fontWeight: '800',
    textTransform: 'capitalize',
    flex: 1,
  },
  clock: { color: COLORS.cyan, fontSize: FONT_SIZE.sm, fontWeight: '800' },
  numbers: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
  numberCell: {
    minWidth: 96,
    padding: SPACING.sm,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.glass1,
    gap: SPACING.xxs,
  },
  numberLabel: { color: UI.muted, fontSize: FONT_SIZE.xs },
  numberValue: { color: UI.text, fontSize: FONT_SIZE.md, fontWeight: '800' },
  findings: { gap: SPACING.xxs },
  finding: { color: UI.text, fontSize: FONT_SIZE.sm, lineHeight: 18 },
  groupTitle: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.xs,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    paddingVertical: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.dividerGlass,
  },
  actionDone: { opacity: 0.45 },
  actionLabel: { color: UI.text, fontSize: FONT_SIZE.sm, fontWeight: '700' },
  actionAr: { color: UI.muted, fontSize: FONT_SIZE.xs, textAlign: 'left' },
  actionMin: { color: UI.muted, fontSize: FONT_SIZE.xs },
  logLine: { color: UI.muted, fontSize: FONT_SIZE.xs, lineHeight: 17 },
  catRow: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm },
  catLabel: { color: UI.text, fontSize: FONT_SIZE.sm, width: 128 },
  barTrack: { flex: 1, height: 6, borderRadius: RADIUS.pill, backgroundColor: COLORS.track },
  barFill: { height: '100%', borderRadius: RADIUS.pill, backgroundColor: COLORS.cyan },
  catPct: { color: UI.muted, fontSize: FONT_SIZE.xs, width: 34, textAlign: 'right' },
  errorLine: { color: COLORS.dangerText, fontSize: FONT_SIZE.sm, lineHeight: 18 },
  actions: { gap: SPACING.md },
  modeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    padding: SPACING.lg,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: whiteAlpha(0.08),
    backgroundColor: COLORS.glassFaint,
  },
  modeRowOn: { borderColor: COLORS.cyan, backgroundColor: cyanAlpha(0.08) },
  modeTitle: { color: UI.text, fontSize: FONT_SIZE.md, fontWeight: '800' },
  modeSub: { color: UI.muted, fontSize: FONT_SIZE.sm },
});
