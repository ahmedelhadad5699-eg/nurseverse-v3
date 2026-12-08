/**
 * NurseVerse V3 — Acute asthma exacerbation simulation panel
 * (seventh playable scenario, Phase 17).
 *
 * Self-contained panel in the same pattern as MiSimScreen:
 * hosted by the scenario picker in CodeBlueSimScreen (no new route,
 * navigation structure unchanged) behind the asthmaSimulation flag. A
 * playable 2D educational study simulation: live simulated vitals +
 * SpO2/peak-flow/speech picture, a free action palette judged by
 * src/simulation/asthmaEngine.ts, a 10x simulation clock (labelled on
 * screen), and a debrief with per-decision scoring (English first,
 * Arabic underneath), reflection, and links to real related lessons
 * from the catalog. The completed run is recorded once into learner
 * progress via the same recordSimulationResult mechanism as MI,
 * under scenario id 'asthma'.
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
  ASTHMA_ACTIONS,
  ASTHMA_DISCLAIMER,
  ASTHMA_RELATED_LESSON_IDS,
  ASTHMA_STEM,
  type AsthmaActionId,
} from '../simulation/asthmaScenario';
import {
  ASTHMA_RECOGNITION_WINDOW_SECONDS,
  applyAsthmaAction,
  createAsthmaScenario,
  endAsthmaScenario,
  nextAsthmaPrompt,
  scoreAsthmaScenario,
  asthmaVitals,
  tickAsthma,
  type AsthmaState,
} from '../simulation/asthmaEngine';
import { COLORS, FONT_SIZE, RADIUS, SPACING, sharedStyles } from '../theme';

/** Simulation-seconds per real second. Labelled on screen. */
const SIM_SPEED = 10;
const TICK_MS = 250;

/** Persisted under 'asthma' in progress.ts / analytics.ts. */
const ASTHMA_SCENARIO_ID: SimulationScenarioId = 'asthma';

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

export function AsthmaSimPanel({ navigation }: { navigation?: Nav }) {
  const { simulationProgress, recordSimulationResult } = useProgressOptional();
  const [state, setState] = useState<AsthmaState>(() => createAsthmaScenario());
  const [started, setStarted] = useState(false);
  const [paused, setPaused] = useState(false);
  const recordedRef = useRef(false);

  const running = started && !paused && state.phase !== 'ended';

  useEffect(() => {
    if (!running) return undefined;
    const id = setInterval(() => {
      setState((prev) => tickAsthma(prev, (TICK_MS / 1000) * SIM_SPEED));
    }, TICK_MS);
    return () => clearInterval(id);
  }, [running]);

  const vitals = asthmaVitals(state);
  const prompt = nextAsthmaPrompt(state);
  const score = useMemo(
    () => (state.phase === 'ended' ? scoreAsthmaScenario(state) : null),
    [state],
  );
  const lessons = useMemo(
    () =>
      ASTHMA_RELATED_LESSON_IDS.map((id) => lessonMeta(id)).filter(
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
      scenarioId: ASTHMA_SCENARIO_ID,
      score: score.total,
      maxScore: score.maxTotal,
      outcome: score.outcome,
      completedAtISO: new Date().toISOString(),
      durationSeconds: Math.round(state.t),
    });
  }, [score, recordSimulationResult, state.t]);

  const act = (action: AsthmaActionId) => {
    setState((prev) => applyAsthmaAction(prev, action));
  };

  const restart = () => {
    recordedRef.current = false;
    setState(createAsthmaScenario());
    setStarted(false);
    setPaused(false);
  };

  const saved = (
    simulationProgress as Partial<Record<string, SimulationProgressEntry>>
  ).asthma;
  const recognitionMinutesLeft = Math.max(
    0,
    Math.ceil((ASTHMA_RECOGNITION_WINDOW_SECONDS - state.t) / 60),
  );

  return (
    <>
      <View style={[sharedStyles.card, styles.disclaimer]}>
        <Text style={styles.disclaimerEn}>{ASTHMA_DISCLAIMER.en}</Text>
        <Text style={sharedStyles.arabicText}>{ASTHMA_DISCLAIMER.ar}</Text>
      </View>

      <View style={[sharedStyles.card, styles.block]}>
        <Text style={styles.stemEn}>{ASTHMA_STEM.en}</Text>
        <Text style={sharedStyles.arabicText}>{ASTHMA_STEM.ar}</Text>
      </View>

      {/* Simulated vitals + SpO2/peak-flow/speech monitor */}
      <View style={[sharedStyles.card, styles.block]} accessibilityLabel="Simulated vitals, SpO2, peak flow and speech monitor">
        <View style={styles.monitorHeader}>
          <Text style={styles.phaseLabel}>
            {state.phase === 'stabilising'
              ? 'Simulated pathway: asthma stabilising under monitored care'
              : state.phase === 'ended'
                ? 'Scenario ended'
                : 'Acute asthma exacerbation — sit upright, SpO2, prescribed bronchodilator, reassess, escalate'}
          </Text>
          <Text style={styles.clock}>{formatClock(state.t)}</Text>
        </View>
        <Text style={[sharedStyles.arabicText, styles.phaseAr]}>
          {state.phase === 'stabilising'
            ? 'مسار المحاكاة: الربو يستقر تحت رعاية مراقبة'
            : state.phase === 'ended'
              ? 'انتهى السيناريو'
              : 'نوبة ربو حادة — إجلاس منتصب، تشبع، موسع شعب موصوف، إعادة تقييم، تصعيد'}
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
            label="Peak flow"
            value={vitals.peakFlowPctBest === null ? '—' : String(vitals.peakFlowPctBest)}
            unit={vitals.peakFlowPctBest === null ? 'not measured' : '% best sim.'}
          />
          <VitalTile
            label="Escalation"
            value={state.escalatedAt === null ? '—' : 'SBAR'}
            unit={state.escalatedAt === null ? 'not escalated' : 'senior aware'}
          />
          <VitalTile
            label="Response"
            value={state.reassessedAt === null ? '—' : String(state.reassessmentCount)}
            unit={state.reassessedAt === null ? 'not reassessed' : 'reassessment(s)'}
          />
        </View>
        <Text style={styles.rhythmLine}>{`Speech / work of breathing: ${vitals.speech.en}`}</Text>
        <Text style={sharedStyles.arabicText}>{vitals.speech.ar}</Text>
        <Text style={styles.monitorNote}>
          {`Simulation clock ${SIM_SPEED}× real time · simulated values · ${
            state.bronchodilatorAt !== null
              ? 'Prescribed bronchodilator given'
              : state.t < ASTHMA_RECOGNITION_WINDOW_SECONDS
                ? `${recognitionMinutesLeft} simulation-minutes left in the bronchodilator teaching window`
                : 'Bronchodilator teaching window has passed'
          }`}
        </Text>
      </View>

      {!started ? (
        <Pressable
          onPress={() => setStarted(true)}
          accessibilityRole="button"
          accessibilityLabel="Start acute asthma exacerbation scenario"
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
            {ASTHMA_ACTIONS.map((action) => (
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
              onPress={() => setState((prev) => endAsthmaScenario(prev))}
              accessibilityRole="button"
              accessibilityLabel={
                state.phase === 'stabilising'
                  ? 'Finish and see debrief'
                  : 'End scenario and see debrief'
              }
              style={[sharedStyles.primaryButton, styles.controlButton]}
            >
              <Text style={sharedStyles.primaryButtonText}>
                {state.phase === 'stabilising' ? 'Finish & debrief' : 'End & debrief'}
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
            {score.outcome === 'asthma-stabilising'
              ? 'Debrief — simulated patient stabilising in this run'
              : 'Debrief — simulated patient not stabilised in this run'}
          </Text>
          <Text style={sharedStyles.arabicText}>
            {score.outcome === 'asthma-stabilising'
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
                ]} accessibilityLiveRegion="polite">
                {decision.points}/{decision.maxPoints}
              </Text>
            </View>
          ))}

          <DebriefReflection
            scenarioId={ASTHMA_SCENARIO_ID}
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
            accessibilityLabel="Run the acute asthma exacerbation scenario again"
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

export { AsthmaSimPanel as AsthmaSimScreen };
export default AsthmaSimPanel;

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
  rhythmLine: { color: COLORS.text, fontSize: FONT_SIZE.sm, fontWeight: '700', marginTop: SPACING.sm, lineHeight: 20 },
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
