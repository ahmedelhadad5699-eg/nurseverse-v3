/**
 * NurseVerse V3 — Anaphylaxis simulation panel (goal 10
 * foundation, third playable scenario, Phase 7).
 *
 * Hosted inside the existing CodeBlueSim route by the scenario
 * picker in CodeBlueSimScreen — no navigation-structure change.
 * A playable 2D educational simulation: live simulated vitals, a
 * free action palette judged by src/simulation/anaphylaxisEngine.ts,
 * a 6× simulation clock (labelled on screen), and a debrief with
 * per-decision scoring (English first, Arabic underneath) and
 * links to real related lessons from the catalog. The completed
 * run is recorded once into learner progress.
 *
 * Honest labelling: educational simulation only — not VR/AR, not a
 * certification, not clinically approved. Gated by the
 * anaphylaxisSimulation flag in the picker.
 */

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { lessonMeta } from '../data/catalog-index';
import { useProgressOptional } from '../state/ProgressContext';
import DebriefReflection from '../simulation/DebriefReflection';
import {
  ANAPHYLAXIS_ACTIONS,
  ANAPHYLAXIS_DISCLAIMER,
  ANAPHYLAXIS_RELATED_LESSON_IDS,
  ANAPHYLAXIS_STEM,
  TRIGGER_OPTIONS,
  anaphylaxisVitals,
  applyAnaphylaxisAction,
  createAnaphylaxisScenario,
  endAnaphylaxisScenario,
  nextAnaphylaxisPrompt,
  scoreAnaphylaxisScenario,
  tickAnaphylaxis,
  type AnaphylaxisActionId,
  type AnaphylaxisState,
} from '../simulation';
import { COLORS, FONT_SIZE, RADIUS, SPACING, sharedStyles } from '../theme';

/** Simulation-seconds per real second. Labelled on screen. */
const SIM_SPEED = 6;
const TICK_MS = 250;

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

const AIRWAY_LABEL: Record<string, { en: string; ar: string }> = {
  'swelling-and-wheeze': { en: 'Swelling + wheeze', ar: 'تورم + صفير' },
  improving: { en: 'Improving', ar: 'يتحسن' },
  settling: { en: 'Settling', ar: 'يستقر' },
};

export default function AnaphylaxisSimPanel({ navigation }: { navigation?: Nav }) {
  const { simulationProgress, recordSimulationResult } = useProgressOptional();
  const [state, setState] = useState<AnaphylaxisState>(() => createAnaphylaxisScenario());
  const [started, setStarted] = useState(false);
  const [paused, setPaused] = useState(false);
  const [triggerOpen, setTriggerOpen] = useState(false);
  const recordedRef = useRef(false);

  const running = started && !paused && state.phase !== 'ended';

  useEffect(() => {
    if (!running) return undefined;
    const id = setInterval(() => {
      setState((prev) => tickAnaphylaxis(prev, (TICK_MS / 1000) * SIM_SPEED));
    }, TICK_MS);
    return () => clearInterval(id);
  }, [running]);

  const vitals = anaphylaxisVitals(state);
  const prompt = nextAnaphylaxisPrompt(state);
  const score = useMemo(
    () => (state.phase === 'ended' ? scoreAnaphylaxisScenario(state) : null),
    [state],
  );
  const lessons = useMemo(
    () =>
      ANAPHYLAXIS_RELATED_LESSON_IDS.map((id) => lessonMeta(id)).filter(
        (lesson): lesson is NonNullable<typeof lesson> => lesson !== undefined,
      ),
    [],
  );

  // Record the completed run into learner progress exactly once.
  useEffect(() => {
    if (!score || recordedRef.current) return;
    recordedRef.current = true;
    recordSimulationResult({
      scenarioId: 'anaphylaxis',
      score: score.total,
      maxScore: score.maxTotal,
      outcome: score.outcome,
      completedAtISO: new Date().toISOString(),
      durationSeconds: Math.round(state.t),
    });
  }, [score, recordSimulationResult, state.t]);

  const act = (action: AnaphylaxisActionId, triggerId?: string) => {
    if (action === 'stopTrigger' && triggerId === undefined) {
      setTriggerOpen((open) => !open);
      return;
    }
    setTriggerOpen(false);
    setState((prev) => applyAnaphylaxisAction(prev, action, triggerId));
  };

  const restart = () => {
    recordedRef.current = false;
    setState(createAnaphylaxisScenario());
    setStarted(false);
    setPaused(false);
    setTriggerOpen(false);
  };

  const saved = simulationProgress.anaphylaxis;
  const adrenalineMinutes = state.adrenalineAt === null ? null : Math.round(state.adrenalineAt / 60);

  return (
    <>
      <View style={[sharedStyles.card, styles.disclaimer]}>
        <Text style={styles.disclaimerEn}>{ANAPHYLAXIS_DISCLAIMER.en}</Text>
        <Text style={sharedStyles.arabicText}>{ANAPHYLAXIS_DISCLAIMER.ar}</Text>
      </View>

      <View style={[sharedStyles.card, styles.block]}>
        <Text style={styles.stemEn}>{ANAPHYLAXIS_STEM.en}</Text>
        <Text style={sharedStyles.arabicText}>{ANAPHYLAXIS_STEM.ar}</Text>
      </View>

      {/* Simulated vitals monitor */}
      <View style={[sharedStyles.card, styles.block]} accessibilityLabel="Simulated vitals monitor">
        <View style={styles.monitorHeader}>
          <Text style={styles.phaseLabel}>
            {state.phase === 'stabilising'
              ? 'Simulated trend: stabilising'
              : state.phase === 'ended'
                ? 'Scenario ended'
                : 'Anaphylaxis — adrenaline first'}
          </Text>
          <Text style={styles.clock}>{formatClock(state.t)}</Text>
        </View>
        <Text style={[sharedStyles.arabicText, styles.phaseAr]}>
          {state.phase === 'stabilising'
            ? 'اتجاه المحاكاة: يستقر'
            : state.phase === 'ended'
              ? 'انتهى السيناريو'
              : 'تأق — الأدرينالين أولاً'}
        </Text>
        <View style={styles.vitalsRow}>
          <VitalTile label="HR" value={String(vitals.heartRate)} unit="/min" />
          <VitalTile label="RR" value={String(vitals.respiratoryRate)} unit="/min" />
          <VitalTile label="BP" value={`${vitals.systolicBp}/${vitals.diastolicBp}`} unit="mmHg sim." />
          <VitalTile label="SpO₂" value={String(vitals.spo2)} unit="%" />
        </View>
        <View style={styles.vitalsRow}>
          <VitalTile
            label="Airway"
            value={AIRWAY_LABEL[vitals.airway].en}
            unit={AIRWAY_LABEL[vitals.airway].ar}
          />
          <VitalTile
            label="IM adrenaline"
            value={adrenalineMinutes === null ? '—' : `${adrenalineMinutes} min`}
            unit={adrenalineMinutes === null ? 'not given yet' : 'first dose (sim.)'}
          />
        </View>
        <Text style={styles.monitorNote}>
          {`Simulation clock ${SIM_SPEED}× real time · simulated values · ${
            state.adrenalineAt === null
              ? 'IM adrenaline not given yet — minutes matter'
              : state.repeatAdrenalineAt !== null
                ? 'repeat IM adrenaline given'
                : 'first IM adrenaline given — reassess for a repeat dose'
          }`}
        </Text>
      </View>

      {!started ? (
        <Pressable
          onPress={() => setStarted(true)}
          accessibilityRole="button"
          accessibilityLabel="Start anaphylaxis scenario"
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
            {ANAPHYLAXIS_ACTIONS.map((action) => (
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

          {triggerOpen ? (
            <View style={[sharedStyles.card, styles.block]}>
              <Text style={sharedStyles.sectionTitle} accessibilityRole="header">Stop which trigger?</Text>
              <Text style={sharedStyles.arabicText}>أوقف أي مسبب؟ — اختر ما تدعمه الأدلة</Text>
              {TRIGGER_OPTIONS.map((option) => (
                <Pressable
                  key={option.id}
                  onPress={() => act('stopTrigger', option.id)}
                  accessibilityRole="button"
                  accessibilityLabel={option.label.en}
                  style={styles.triggerButton}
                >
                  <Text style={styles.actionEn}>{option.label.en}</Text>
                  <Text style={styles.actionAr}>{option.label.ar}</Text>
                </Pressable>
              ))}
            </View>
          ) : null}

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
              onPress={() => setState((prev) => endAnaphylaxisScenario(prev))}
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
            {score.outcome === 'stabilising'
              ? 'Debrief — simulated patient stabilising'
              : 'Debrief — not stabilised in this run'}
          </Text>
          <Text style={sharedStyles.arabicText}>
            {score.outcome === 'stabilising'
              ? 'التقييم — المريضة في المحاكاة تستقر'
              : 'التقييم — لم تستقر في هذه المحاولة'}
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
            scenarioId="anaphylaxis"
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
            accessibilityLabel="Run the anaphylaxis scenario again"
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
  triggerButton: {
    borderWidth: 1,
    borderColor: COLORS.borderSoft,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginTop: SPACING.sm,
    backgroundColor: COLORS.surface2,
  },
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
