/**
 * NurseVerse V3 — Acute stroke simulation panel (fourth playable
 * scenario).
 *
 * Self-contained panel in the same pattern as SepsisSimScreen:
 * hosted by a scenario picker (parent integrates navigation/lab —
 * no navigation-structure change in this file). A playable 2D
 * educational study simulation: live simulated vitals + neuro
 * picture, a free action palette judged by
 * src/simulation/strokeEngine.ts, a 10x simulation clock
 * (labelled on screen), and a debrief with per-decision scoring
 * (English first, Arabic underneath), reflection, and links to
 * real related lessons from the catalog. The completed run is
 * recorded once into learner progress via the same
 * recordSimulationResult mechanism as sepsis.
 *
 * Integration note for the parent: progress.ts must add 'stroke'
 * to SimulationScenarioId + SIMULATION_SCENARIO_IDS (one line
 * each) for persistence/reflection to retain this scenario; until
 * then the typed cast below keeps this file compiling and the
 * progress layer safely ignores the unknown id. Register in the
 * CodeBlueSimScreen picker (or SimulationLab) behind a
 * strokeSimulation feature flag, mirroring sepsisSimulation.
 *
 * Honest labelling: educational study simulation only — not
 * VR/AR, not a certification, not clinically approved, not a
 * clinical protocol.
 */

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { lessonMeta } from '../data/catalog-index';
import { useProgressOptional } from '../state/ProgressContext';
import DebriefReflection from '../simulation/DebriefReflection';
import type {
  SimulationProgressEntry,
  SimulationScenarioId,
} from '../simulation/progress';
import {
  STROKE_ACTIONS,
  STROKE_DISCLAIMER,
  STROKE_RELATED_LESSON_IDS,
  STROKE_STEM,
  type StrokeActionId,
} from '../simulation/strokeScenario';
import {
  STROKE_IMAGING_WINDOW_SECONDS,
  applyStrokeAction,
  createStrokeScenario,
  endStrokeScenario,
  nextStrokePrompt,
  scoreStrokeScenario,
  strokeVitals,
  tickStroke,
  type StrokeState,
} from '../simulation/strokeEngine';
import { COLORS, FONT_SIZE, RADIUS, SPACING, sharedStyles } from '../theme';

/** Simulation-seconds per real second. Labelled on screen. */
const SIM_SPEED = 10;
const TICK_MS = 250;

/** See integration note above: parent adds 'stroke' to progress.ts. */
const STROKE_SCENARIO_ID = 'stroke' as SimulationScenarioId;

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

export function StrokeSimPanel({ navigation }: { navigation?: Nav }) {
  const { simulationProgress, recordSimulationResult } = useProgressOptional();
  const [state, setState] = useState<StrokeState>(() => createStrokeScenario());
  const [started, setStarted] = useState(false);
  const [paused, setPaused] = useState(false);
  const recordedRef = useRef(false);

  const running = started && !paused && state.phase !== 'ended';

  useEffect(() => {
    if (!running) return undefined;
    const id = setInterval(() => {
      setState((prev) => tickStroke(prev, (TICK_MS / 1000) * SIM_SPEED));
    }, TICK_MS);
    return () => clearInterval(id);
  }, [running]);

  const vitals = strokeVitals(state);
  const prompt = nextStrokePrompt(state);
  const score = useMemo(
    () => (state.phase === 'ended' ? scoreStrokeScenario(state) : null),
    [state],
  );
  const lessons = useMemo(
    () =>
      STROKE_RELATED_LESSON_IDS.map((id) => lessonMeta(id)).filter(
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
      scenarioId: STROKE_SCENARIO_ID,
      score: score.total,
      maxScore: score.maxTotal,
      outcome: score.outcome,
      completedAtISO: new Date().toISOString(),
      durationSeconds: Math.round(state.t),
    });
  }, [score, recordSimulationResult, state.t]);

  const act = (action: StrokeActionId) => {
    setState((prev) => applyStrokeAction(prev, action));
  };

  const restart = () => {
    recordedRef.current = false;
    setState(createStrokeScenario());
    setStarted(false);
    setPaused(false);
  };

  const saved = (
    simulationProgress as Partial<Record<string, SimulationProgressEntry>>
  ).stroke;
  const imagingMinutesLeft = Math.max(
    0,
    Math.ceil((STROKE_IMAGING_WINDOW_SECONDS - state.t) / 60),
  );

  return (
    <>
      <View style={[sharedStyles.card, styles.disclaimer]}>
        <Text style={styles.disclaimerEn}>{STROKE_DISCLAIMER.en}</Text>
        <Text style={sharedStyles.arabicText}>{STROKE_DISCLAIMER.ar}</Text>
      </View>

      <View style={[sharedStyles.card, styles.block]}>
        <Text style={styles.stemEn}>{STROKE_STEM.en}</Text>
        <Text style={sharedStyles.arabicText}>{STROKE_STEM.ar}</Text>
      </View>

      {/* Simulated vitals + neuro monitor */}
      <View style={[sharedStyles.card, styles.block]} accessibilityLabel="Simulated vitals and neuro monitor">
        <View style={styles.monitorHeader}>
          <Text style={styles.phaseLabel}>
            {state.phase === 'imaging'
              ? 'Simulated pathway: urgent imaging under way'
              : state.phase === 'ended'
                ? 'Scenario ended'
                : 'Suspected acute stroke — recognise, escalate, image'}
          </Text>
          <Text style={styles.clock}>{formatClock(state.t)}</Text>
        </View>
        <Text style={[sharedStyles.arabicText, styles.phaseAr]}>
          {state.phase === 'imaging'
            ? 'مسار المحاكاة: التصوير العاجل جارٍ'
            : state.phase === 'ended'
              ? 'انتهى السيناريو'
              : 'اشتباه سكتة حادة — تعرّف، صعّد، صوّر'}
        </Text>
        <View style={styles.vitalsRow}>
          <VitalTile label="HR" value={String(vitals.heartRate)} unit="/min" />
          <VitalTile label="RR" value={String(vitals.respiratoryRate)} unit="/min" />
          <VitalTile label="BP" value={`${vitals.systolicBp}/${vitals.diastolicBp}`} unit="mmHg sim." />
          <VitalTile label="SpO₂" value={String(vitals.spo2)} unit="%" />
        </View>
        <View style={styles.vitalsRow}>
          <VitalTile label="Temp" value={vitals.temperatureC.toFixed(1)} unit="°C" />
          <VitalTile
            label="Glucose"
            value={vitals.glucose === null ? '—' : 'Not low'}
            unit={vitals.glucose === null ? 'not checked' : 'simulated'}
          />
          <VitalTile
            label="NPO"
            value={state.nilByMouthAt === null ? '—' : 'NPO'}
            unit={state.nilByMouthAt === null ? 'not set' : 'nil by mouth'}
          />
        </View>
        <Text style={styles.neuroLine}>{`Neuro: ${vitals.neuroStatus.en}`}</Text>
        <Text style={sharedStyles.arabicText}>{vitals.neuroStatus.ar}</Text>
        <Text style={styles.monitorNote}>
          {`Simulation clock ${SIM_SPEED}× real time · simulated values · ${
            state.imagingAt !== null
              ? 'imaging transfer started'
              : state.t < STROKE_IMAGING_WINDOW_SECONDS
                ? `${imagingMinutesLeft} simulation-minutes left in the imaging teaching window`
                : 'imaging teaching window has passed'
          }`}
        </Text>
      </View>

      {!started ? (
        <Pressable
          onPress={() => setStarted(true)}
          accessibilityRole="button"
          accessibilityLabel="Start acute stroke scenario"
          style={[sharedStyles.primaryButton, styles.block]}
        >
          <Text style={sharedStyles.primaryButtonText}>Start scenario</Text>
          <Text style={styles.buttonAr}>ابدأ السيناريو</Text>
        </Pressable>
      ) : state.phase !== 'ended' ? (
        <>
          <View style={[sharedStyles.card, styles.block, styles.promptCard]}>
            <Text style={styles.promptEn}>{prompt.en}</Text>
            <Text style={sharedStyles.arabicText}>{prompt.ar}</Text>
          </View>

          <View style={styles.actionGrid}>
            {STROKE_ACTIONS.map((action) => (
              <Pressable
                key={action.id}
                onPress={() => act(action.id)}
                accessibilityRole="button"
                accessibilityLabel={action.label.en}
                style={styles.actionButton}
              >
                <Text style={styles.actionEn}>{action.label.en}</Text>
                <Text style={styles.actionAr}>{action.label.ar}</Text>
                <Text style={styles.actionHint}>{action.hint.en}</Text>
              </Pressable>
            ))}
          </View>

          <View style={styles.controlsRow}>
            <Pressable
              onPress={() => setPaused((p) => !p)}
              accessibilityRole="button"
              accessibilityLabel={paused ? 'Resume clock' : 'Pause clock'}
              style={[sharedStyles.outlineButton, styles.controlButton]}
            >
              <Text style={sharedStyles.outlineButtonText}>{paused ? 'Resume' : 'Pause'}</Text>
            </Pressable>
            <Pressable
              onPress={() => setState((prev) => endStrokeScenario(prev))}
              accessibilityRole="button"
              accessibilityLabel={
                state.phase === 'imaging'
                  ? 'Finish and see debrief'
                  : 'End scenario and see debrief'
              }
              style={[sharedStyles.primaryButton, styles.controlButton]}
            >
              <Text style={sharedStyles.primaryButtonText}>
                {state.phase === 'imaging' ? 'Finish & debrief' : 'End & debrief'}
              </Text>
            </Pressable>
          </View>
        </>
      ) : null}

      {/* Feedback log */}
      <View style={[sharedStyles.card, styles.block]}>
        <Text style={sharedStyles.sectionTitle} accessibilityRole="header">Team feedback</Text>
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
              ]} accessibilityLiveRegion="polite">
              {formatClock(entry.t)}
            </Text>
            <View style={styles.feedbackText}>
              <Text style={styles.feedbackEn} accessibilityLiveRegion={index === Math.min(4, state.feedback.length - 1) ? 'polite' : 'none'}>{entry.text.en}</Text>
              <Text style={sharedStyles.arabicText}>{entry.text.ar}</Text>
            </View>
          </View>
        ))}
      </View>

      {/* Debrief */}
      {score ? (
        <View style={[sharedStyles.card, styles.block]}>
          <Text style={sharedStyles.sectionTitle} accessibilityRole="header">
            {score.outcome === 'transferred-for-imaging'
              ? 'Debrief — transferred for urgent imaging in this run'
              : 'Debrief — imaging pathway not reached in this run'}
          </Text>
          <Text style={sharedStyles.arabicText}>
            {score.outcome === 'transferred-for-imaging'
              ? 'التقييم — نُقل للتصوير العاجل في هذه المحاولة'
              : 'التقييم — لم يُبلغ مسار التصوير في هذه المحاولة'}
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
                ]} accessibilityLiveRegion="polite">
                {decision.points}/{decision.maxPoints}
              </Text>
            </View>
          ))}

          <DebriefReflection
            scenarioId={STROKE_SCENARIO_ID}
            score={score.total}
            maxScore={score.maxTotal}
            outcome={score.outcome}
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

          <Pressable
            onPress={restart}
            accessibilityRole="button"
            accessibilityLabel="Run the acute stroke scenario again"
            style={[sharedStyles.primaryButton, styles.block]}
          >
            <Text style={sharedStyles.primaryButtonText}>Run it again</Text>
            <Text style={styles.buttonAr}>أعد المحاولة</Text>
          </Pressable>
        </View>
      ) : null}
    </>
  );
}

export { StrokeSimPanel as StrokeSimScreen };
export default StrokeSimPanel;

function VitalTile({ label, value, unit }: { label: string; value: string; unit: string }) {
  return (
    <View style={styles.vitalTile}>
      <Text style={styles.vitalLabel}>{label}</Text>
      <Text style={styles.vitalValue}>{value}</Text>
      <Text style={styles.vitalUnit}>{unit}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  block: { marginTop: SPACING.md },
  disclaimer: { borderColor: COLORS.warning },
  disclaimerEn: { color: COLORS.warning, fontSize: FONT_SIZE.sm, lineHeight: 20, fontWeight: '700' },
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
  neuroLine: { color: COLORS.text, fontSize: FONT_SIZE.sm, fontWeight: '700', marginTop: SPACING.sm, lineHeight: 20 },
  monitorNote: { color: COLORS.muted, fontSize: FONT_SIZE.xs, marginTop: SPACING.sm, lineHeight: 17 },
  buttonAr: { color: COLORS.background, fontSize: FONT_SIZE.sm, fontWeight: '600' },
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
  actionAr: { color: COLORS.muted, fontSize: FONT_SIZE.sm, lineHeight: 21, textAlign: 'right' },
  actionHint: { color: COLORS.mutedDark, fontSize: FONT_SIZE.xs, marginTop: 2 },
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
  decisionDetail: { color: COLORS.muted, fontSize: FONT_SIZE.xs, marginTop: 2 },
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
