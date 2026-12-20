/**
 * NurseVerse V3 — Status epilepticus simulation panel
 * (eleventh playable scenario, Phase 24).
 *
 * Self-contained panel in the same pattern as MiSimScreen:
 * hosted by the scenario picker in CodeBlueSimScreen (no new route,
 * navigation structure unchanged) behind the statusEpilepticusSimulation flag. A
 * playable 2D educational study simulation: live simulated vitals +
 * seizure picture, a free action palette judged by
 * src/simulation/statusEpilepticusEngine.ts, a 10x simulation clock (labelled on
 * screen), and a debrief with per-decision scoring (English first,
 * Arabic underneath), reflection, and links to real related lessons
 * from the catalog. The completed run is recorded once into learner
 * progress via the same recordSimulationResult mechanism as upper GI bleed,
 * under scenario id 'status-epilepticus'.
 *
 * Honest labelling: educational study simulation only — not
 * VR/AR, not a certification, not clinically approved, not a
 * clinical protocol.
 */

import React, { useEffect, useMemo, useRef, useState } from 'react';
import ReferenceNote from '../components/ReferenceNote';
import Button from '../components/Button';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { lessonMeta } from '../data/lessonIndex';
import { useProgressOptional } from '../state/ProgressContext';
import DebriefReflection from '../simulation/DebriefReflection';
import type { SimulationProgressEntry, SimulationScenarioId } from '../simulation/progress';
import {
  STATUS_EPILEPTICUS_ACTIONS,
  STATUS_EPILEPTICUS_DISCLAIMER,
  STATUS_EPILEPTICUS_RELATED_LESSON_IDS,
  STATUS_EPILEPTICUS_STEM,
  type StatusEpilepticusActionId,
} from '../simulation/statusEpilepticusScenario';
import {
  STATUS_EPILEPTICUS_RECOGNITION_WINDOW_SECONDS,
  applyStatusEpilepticusAction,
  createStatusEpilepticusScenario,
  endStatusEpilepticusScenario,
  nextStatusEpilepticusPrompt,
  scoreStatusEpilepticusScenario,
  statusEpilepticusVitals,
  tickStatusEpilepticus,
  type StatusEpilepticusState,
} from '../simulation/statusEpilepticusEngine';
import { COLORS, FONT_SIZE, RADIUS, SPACING, sharedStyles } from '../theme';

/** Simulation-seconds per real second. Labelled on screen. */
const SIM_SPEED = 10;
const TICK_MS = 250;

/** Persisted under 'status-epilepticus' in progress.ts / analytics.ts. */
const STATUS_EPILEPTICUS_SCENARIO_ID: SimulationScenarioId = 'status-epilepticus';

type Nav = {
  goBack?: () => void;
  navigate?: (route: string, params?: Record<string, unknown>) => void;
};

function formatClock(simSeconds: number): string {
  const total = Math.max(0, Math.floor(simSeconds));
  const mm = String(Math.floor(total / 60)).padStart(2, '0');
  const ss = String(total % 60).padStart(2, '0');
  return `${mm}:${ss}`;
}

export function StatusEpilepticusSimPanel({ navigation }: { navigation?: Nav }) {
  const { simulationProgress, recordSimulationResult } = useProgressOptional();
  const [state, setState] = useState<StatusEpilepticusState>(() =>
    createStatusEpilepticusScenario(),
  );
  const [started, setStarted] = useState(false);
  const [paused, setPaused] = useState(false);
  const recordedRef = useRef(false);

  const running = started && !paused && state.phase !== 'ended';

  useEffect(() => {
    if (!running) return undefined;
    const id = setInterval(() => {
      setState((prev) => tickStatusEpilepticus(prev, (TICK_MS / 1000) * SIM_SPEED));
    }, TICK_MS);
    return () => clearInterval(id);
  }, [running]);

  const vitals = statusEpilepticusVitals(state);
  const prompt = nextStatusEpilepticusPrompt(state);
  const score = useMemo(
    () => (state.phase === 'ended' ? scoreStatusEpilepticusScenario(state) : null),
    [state],
  );
  const lessons = useMemo(
    () =>
      STATUS_EPILEPTICUS_RELATED_LESSON_IDS.map((id) => lessonMeta(id)).filter(
        (lesson): lesson is NonNullable<typeof lesson> => lesson !== undefined,
      ),
    [],
  );

  // Record the completed run into learner progress exactly once,
  // via the same mechanism as the sepsis scenario.
  useEffect(() => {
    if (!score || recordedRef.current) return;
    recordedRef.current = true;
    recordSimulationResult({
      scenarioId: STATUS_EPILEPTICUS_SCENARIO_ID,
      score: score.total,
      maxScore: score.maxTotal,
      outcome: score.outcome,
      completedAtISO: new Date().toISOString(),
      durationSeconds: Math.round(state.t),
    });
  }, [score, recordSimulationResult, state.t]);

  const act = (action: StatusEpilepticusActionId) => {
    setState((prev) => applyStatusEpilepticusAction(prev, action));
  };

  const restart = () => {
    recordedRef.current = false;
    setState(createStatusEpilepticusScenario());
    setStarted(false);
    setPaused(false);
  };

  const saved = (simulationProgress as Partial<Record<string, SimulationProgressEntry>>)[
    'status-epilepticus'
  ];
  const recognitionMinutesLeft = Math.max(
    0,
    Math.ceil((STATUS_EPILEPTICUS_RECOGNITION_WINDOW_SECONDS - state.t) / 60),
  );

  return (
    <>
      <View style={[sharedStyles.card, styles.disclaimer]}>
        <Text style={styles.disclaimerEn}>{STATUS_EPILEPTICUS_DISCLAIMER.en}</Text>
        <Text style={sharedStyles.arabicText}>{STATUS_EPILEPTICUS_DISCLAIMER.ar}</Text>
        <ReferenceNote simKey="status-epilepticus" />
      </View>

      <View style={[sharedStyles.card, styles.block]}>
        <Text style={styles.stemEn}>{STATUS_EPILEPTICUS_STEM.en}</Text>
        <Text style={sharedStyles.arabicText}>{STATUS_EPILEPTICUS_STEM.ar}</Text>
      </View>

      {/* Simulated vitals + bleeding/shock monitor */}
      <View
        style={[sharedStyles.card, styles.block]}
        accessibilityLabel="Simulated vitals and seizure monitor"
      >
        <View style={styles.monitorHeader}>
          <Text style={styles.phaseLabel}>
            {state.phase === 'stabilising'
              ? 'Simulated pathway: status epilepticus stabilising under monitored care'
              : state.phase === 'ended'
                ? 'Scenario ended'
                : 'Status epilepticus — protect and time, airway, glucose, escalate, prescribed emergency medicine'}
          </Text>
          <Text style={styles.clock}>{formatClock(state.t)}</Text>
        </View>
        <Text style={[sharedStyles.arabicText, styles.phaseAr]}>
          {state.phase === 'stabilising'
            ? 'مسار المحاكاة: الحالة الصرعية المستمرة تستقر تحت رعاية مراقبة'
            : state.phase === 'ended'
              ? 'انتهى السيناريو'
              : 'حالة صرعية مستمرة — حماية وتسجيل وقت، مجرى هواء، سكر، تصعيد، دواء طوارئ موصوف'}
        </Text>
        <View style={styles.vitalsRow}>
          <VitalTile label="HR" value={String(vitals.heartRate)} unit="/min" />
          <VitalTile label="RR" value={String(vitals.respiratoryRate)} unit="/min" />
          <VitalTile
            label="BP"
            value={`${vitals.systolicBp}/${vitals.diastolicBp}`}
            unit="mmHg sim."
          />
          <VitalTile label="SpO₂" value={String(vitals.spo2)} unit="%" />
        </View>
        <View style={styles.vitalsRow}>
          <VitalTile label="Temp" value={vitals.temperatureC.toFixed(1)} unit="°C" />
          <VitalTile
            label="Medicine"
            value={state.firstLineAt === null ? '—' : 'given'}
            unit={state.firstLineAt === null ? 'not given' : 'as prescribed'}
          />
          <VitalTile
            label="Escalation"
            value={state.escalatedAt === null ? '—' : 'SBAR'}
            unit={state.escalatedAt === null ? 'not escalated' : 'senior aware'}
          />
          <VitalTile
            label="Reassess"
            value={state.reassessedAt === null ? '—' : String(state.reassessCount)}
            unit={state.reassessedAt === null ? 'not reassessed' : 'reassessment(s)'}
          />
        </View>
        <Text style={styles.rhythmLine}>{`Seizure picture: ${vitals.picture.en}`}</Text>
        <Text style={sharedStyles.arabicText}>{vitals.picture.ar}</Text>
        <Text style={styles.monitorNote}>
          {`Simulation clock ${SIM_SPEED}× real time · simulated values · ${
            state.firstLineAt !== null
              ? 'Prescribed emergency medicine given — watch breathing and reassess for continuing convulsions'
              : state.t < STATUS_EPILEPTICUS_RECOGNITION_WINDOW_SECONDS
                ? `${recognitionMinutesLeft} simulation-minutes left before the five-minute status-epilepticus point`
                : 'Five-minute status-epilepticus point has passed'
          }`}
        </Text>
      </View>

      {!started ? (
        <Button
          size="lg"
          fullWidth
          label="Start scenario"
          labelAr="ابدأ السيناريو"
          onPress={() => setStarted(true)}
          accessibilityLabel="Start status epilepticus scenario"
          style={styles.block}
        />
      ) : state.phase !== 'ended' ? (
        <>
          <View style={[sharedStyles.card, styles.block, styles.promptCard]}>
            <Text style={styles.promptEn}>{prompt.en}</Text>
            <Text style={sharedStyles.arabicText}>{prompt.ar}</Text>
          </View>

          <View style={styles.actionGrid}>
            {STATUS_EPILEPTICUS_ACTIONS.map((action) => (
              <Pressable
                key={action.id}
                onPress={() => act(action.id)}
                accessibilityRole="button"
                accessibilityLabel={action.label.en}
                accessibilityHint={action.hint.en}
                style={styles.actionButton}
              >
                <Text style={styles.actionEn}>{action.label.en}</Text>
                <Text style={styles.actionAr}>{action.label.ar}</Text>
                <Text style={styles.actionHint}>{action.hint.en}</Text>
              </Pressable>
            ))}
          </View>

          <View style={styles.controlsRow}>
            <Button
              variant="secondary"
              label={paused ? 'Resume' : 'Pause'}
              onPress={() => setPaused((p) => !p)}
              accessibilityLabel={paused ? 'Resume clock' : 'Pause clock'}
              style={styles.controlButton}
            />
            <Button
              label={state.phase === 'stabilising' ? 'Finish & debrief' : 'End & debrief'}
              onPress={() => setState((prev) => endStatusEpilepticusScenario(prev))}
              accessibilityLabel={
                state.phase === 'stabilising'
                  ? 'Finish and see debrief'
                  : 'End scenario and see debrief'
              }
              style={styles.controlButton}
            />
          </View>
        </>
      ) : null}

      {/* Feedback log */}
      <View style={[sharedStyles.card, styles.block]}>
        <Text style={sharedStyles.sectionTitle} accessibilityRole="header">
          Team feedback
        </Text>
        {state.feedback.slice(-5).map((entry, index) => (
          <View key={`${entry.t}-${index}`} style={styles.feedbackRow}>
            <Text
              style={[
                styles.feedbackTime,
                {
                  color:
                    entry.kind === 'good'
                      ? COLORS.success
                      : entry.kind === 'bad'
                        ? COLORS.danger
                        : entry.kind === 'warn'
                          ? COLORS.warning
                          : COLORS.muted,
                },
              ]}
              accessibilityLiveRegion="polite"
            >
              {formatClock(entry.t)}
            </Text>
            <View style={styles.feedbackText}>
              <Text
                style={styles.feedbackEn}
                accessibilityLiveRegion={
                  index === Math.min(4, state.feedback.length - 1) ? 'polite' : 'none'
                }
              >
                {entry.text.en}
              </Text>
              <Text style={sharedStyles.arabicText}>{entry.text.ar}</Text>
            </View>
          </View>
        ))}
      </View>

      {/* Debrief */}
      {score ? (
        <View style={[sharedStyles.card, styles.block]}>
          <Text style={sharedStyles.sectionTitle} accessibilityRole="header">
            {score.outcome === 'status-epilepticus-stabilising'
              ? 'Debrief — simulated patient stabilising in this run'
              : 'Debrief — simulated patient not stabilised in this run'}
          </Text>
          <Text style={sharedStyles.arabicText}>
            {score.outcome === 'status-epilepticus-stabilising'
              ? 'التقييم — المريض في المحاكاة يستقر في هذه المحاولة'
              : 'التقييم — المريض في المحاكاة لم يستقر في هذه المحاولة'}
          </Text>
          <Text style={styles.scoreBig}>
            {score.total} / {score.maxTotal}
          </Text>
          {saved ? (
            <>
              <Text style={styles.savedLine} accessibilityLiveRegion="polite">
                {`Saved to your learner progress on this device · attempts ${saved.attempts} · best ${saved.bestScore}/${saved.bestMaxScore}`}
              </Text>
              <Text style={sharedStyles.arabicText}>
                {`حُفظ في تقدمك على هذا الجهاز · المحاولات ${saved.attempts} · الأفضل ${saved.bestScore}/${saved.bestMaxScore}`}
              </Text>
            </>
          ) : null}
          {score.decisions.map((decision) => (
            <View key={decision.id} style={styles.decisionRow}>
              <View style={styles.decisionText}>
                <Text style={styles.decisionEn}>{decision.label.en}</Text>
                <Text style={sharedStyles.arabicText}>{decision.label.ar}</Text>
                <Text style={styles.decisionDetail}>{decision.detail.en}</Text>
                <Text style={sharedStyles.arabicText}>{decision.detail.ar}</Text>
              </View>
              <Text
                style={[
                  styles.decisionPoints,
                  {
                    color:
                      decision.points === decision.maxPoints
                        ? COLORS.success
                        : decision.points === 0
                          ? COLORS.danger
                          : COLORS.warning,
                  },
                ]}
                accessibilityLiveRegion="polite"
              >
                {decision.points}/{decision.maxPoints}
              </Text>
            </View>
          ))}

          <DebriefReflection
            scenarioId={STATUS_EPILEPTICUS_SCENARIO_ID}
            score={score.total}
            maxScore={score.maxTotal}
            outcome={score.outcome}
            decisions={score.decisions}
            navigation={navigation}
          />

          <Text style={[sharedStyles.sectionTitle, styles.lessonsTitle]} accessibilityRole="header">
            Study the real lessons
          </Text>
          <Text style={sharedStyles.arabicText}>ادرس الدروس الحقيقية المرتبطة</Text>
          {lessons.map((lesson) => (
            <Pressable
              key={lesson.id}
              onPress={() => navigation?.navigate?.('LessonDetail', { lessonId: lesson.id })}
              accessibilityRole="button"
              accessibilityLabel={lesson.title}
              style={styles.lessonButton}
            >
              <Text style={styles.actionEn}>{lesson.title}</Text>
              {lesson.subtitleAr ? <Text style={styles.actionAr}>{lesson.subtitleAr}</Text> : null}
            </Pressable>
          ))}

          <Button
            size="lg"
            fullWidth
            label="Run it again"
            labelAr="أعد المحاولة"
            onPress={restart}
            accessibilityLabel="Run the status epilepticus scenario again"
            style={styles.block}
          />
        </View>
      ) : null}
    </>
  );
}

export { StatusEpilepticusSimPanel as StatusEpilepticusSimScreen };
export default StatusEpilepticusSimPanel;

function VitalTile({ label, value, unit }: { label: string; value: string; unit: string }) {
  return (
    <View style={styles.vitalTile} accessible accessibilityLabel={`${label}: ${value} ${unit}`}>
      <Text style={styles.vitalLabel}>{label}</Text>
      <Text style={styles.vitalValue}>{value}</Text>
      <Text style={styles.vitalUnit}>{unit}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  block: { marginTop: SPACING.md },
  disclaimer: { borderColor: COLORS.warning },
  disclaimerEn: {
    color: COLORS.warning,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    fontWeight: '700',
  },
  stemEn: { color: COLORS.text, fontSize: FONT_SIZE.md, lineHeight: 22 },
  monitorHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  phaseLabel: { color: COLORS.text, fontSize: FONT_SIZE.md, fontWeight: '800', flex: 1 },
  phaseAr: { fontSize: FONT_SIZE.xs },
  clock: { color: COLORS.cyan, fontSize: FONT_SIZE.xl, fontWeight: '800' },
  vitalsRow: { flexDirection: 'row', gap: SPACING.sm, marginTop: SPACING.sm },
  vitalTile: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.borderSoft,
    borderRadius: RADIUS.md,
    padding: SPACING.sm,
    alignItems: 'center',
  },
  vitalLabel: { color: COLORS.muted, fontSize: FONT_SIZE.xs, fontWeight: '700' },
  vitalValue: { color: COLORS.cyan, fontSize: FONT_SIZE.xl, fontWeight: '800' },
  vitalUnit: { color: COLORS.mutedDark, fontSize: FONT_SIZE.xs },
  rhythmLine: {
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    marginTop: SPACING.sm,
    lineHeight: 20,
  },
  monitorNote: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.xs,
    marginTop: SPACING.sm,
    lineHeight: 17,
  },
  promptCard: { borderColor: COLORS.cyan },
  promptEn: { color: COLORS.cyan, fontSize: FONT_SIZE.md, fontWeight: '800', lineHeight: 22 },
  actionGrid: { marginTop: SPACING.md, gap: SPACING.sm },
  actionButton: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
  },
  actionEn: { color: COLORS.text, fontSize: FONT_SIZE.md, fontWeight: '700', lineHeight: 21 },
  actionAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 21,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  actionHint: { color: COLORS.mutedDark, fontSize: FONT_SIZE.xs, marginTop: SPACING.xxs },
  controlsRow: { flexDirection: 'row', gap: SPACING.sm, marginTop: SPACING.md },
  controlButton: { flex: 1 },
  feedbackRow: { flexDirection: 'row', gap: SPACING.sm, marginTop: SPACING.sm },
  feedbackTime: { fontSize: FONT_SIZE.sm, fontWeight: '800', width: 44 },
  feedbackText: { flex: 1 },
  feedbackEn: { color: COLORS.text, fontSize: FONT_SIZE.sm, lineHeight: 20 },
  scoreBig: { color: COLORS.cyan, fontSize: 40, fontWeight: '800', marginVertical: SPACING.sm },
  savedLine: { color: COLORS.cyanSoft, fontSize: FONT_SIZE.sm, fontWeight: '700', lineHeight: 20 },
  decisionRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    paddingVertical: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderSoft,
  },
  decisionText: { flex: 1 },
  decisionEn: { color: COLORS.text, fontSize: FONT_SIZE.sm, fontWeight: '700', lineHeight: 20 },
  decisionDetail: { color: COLORS.muted, fontSize: FONT_SIZE.xs, marginTop: SPACING.xxs },
  decisionPoints: { fontSize: FONT_SIZE.md, fontWeight: '800' },
  lessonsTitle: { marginTop: SPACING.lg },
  lessonButton: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginTop: SPACING.sm,
    backgroundColor: COLORS.surface,
  },
});
