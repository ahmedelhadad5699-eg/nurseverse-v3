/**
 * NurseVerse V3 — Code Blue simulation screen (goal 10 foundation).
 *
 * A playable 2D educational simulation: live vitals monitor with an
 * ECG trace drawn from the rhythm model (react-native-svg, same
 * convention as BodyMapScreen), a free action palette judged by
 * src/simulation/engine.ts, a 3× simulation clock, and a debrief
 * with per-decision scoring (English first, Arabic underneath) and
 * links to real related lessons from the catalog.
 *
 * Honest labelling: educational simulation only — not VR/AR, not a
 * certification, not clinically approved. The vrSimulation flag
 * stays off; this screen is gated by codeBlueSimulation.
 *
 * This route also hosts the other playable scenarios
 * (Sepsis, Anaphylaxis, Stroke, Chest Pain / MI, DKA, Asthma and Hypoglycaemia panels) behind a scenario picker —
 * deliberately no new route, so navigation structure is unchanged.
 * Completed runs of all scenarios are recorded once into learner
 * progress and surfaced in learner analytics.
 * Reduced motion: the ECG trace freezes (values and clock still
 * update — they are content, not decoration).
 */

import React, { useEffect, useMemo, useRef, useState } from 'react';
import ReferenceNote from '../components/ReferenceNote';
import Button from '../components/Button';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import PageShell from '../ui/PageShell';
import { useReducedMotion } from '../components/phase2/LivePulse';
import { lessonMeta } from '../data/lessonIndex';
import {
  ACTIONS,
  CAUSE_OPTIONS,
  RELATED_LESSON_IDS,
  SCENARIO_STEM,
  SIM_DISCLAIMER,
  applyAction,
  compressionFraction,
  createScenario,
  displayRhythm,
  ecgPath,
  endScenario,
  nextPrompt,
  scoreScenario,
  secondsToRhythmCheck,
  tick,
  type ActionId,
  type SimState,
} from '../simulation';
import { COLORS, FONT_SIZE, RADIUS, SPACING, sharedStyles } from '../theme';
import { isFeatureEnabled } from '../config/featureFlags';
import { useProgressOptional } from '../state/ProgressContext';
import DebriefReflection from '../simulation/DebriefReflection';
import SepsisSimPanel from './SepsisSimScreen';
import AnaphylaxisSimPanel from './AnaphylaxisSimScreen';
import StrokeSimPanel from './StrokeSimScreen';
import MiSimPanel from './MiSimScreen';
import DkaSimPanel from './DkaSimScreen';
import AsthmaSimPanel from './AsthmaSimScreen';
import HypoglycemiaSimPanel from './HypoglycemiaSimScreen';
import OpioidSimPanel from './OpioidSimScreen';
import GiBleedSimPanel from './GiBleedSimScreen';
import StatusEpilepticusSimPanel from './StatusEpilepticusSimScreen';

/** Simulation-seconds per real second. Labelled on screen. */
const SIM_SPEED = 3;
const TICK_MS = 250;
const ECG_WIDTH = 320;
const ECG_HEIGHT = 84;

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

const RHYTHM_LABEL: Record<string, { en: string; ar: string }> = {
  'no-monitor': { en: 'No monitor attached', ar: 'لا توجد مراقبة مركّبة' },
  vf: { en: 'Ventricular fibrillation — shockable', ar: 'رجفان بطيني — قابل للصدمة' },
  artifact: { en: 'Compression artifact — check at 2 min', ar: 'تشويش الضغطات — افحص عند دقيقتين' },
  pea: {
    en: 'PEA — organised rhythm, no pulse, do not shock',
    ar: 'PEA — نظم منظّم بلا نبض، لا تصدم',
  },
  sinus: { en: 'Sinus rhythm with pulse — ROSC', ar: 'نظم جيبي مع نبض — عاد النبض' },
};

type SimScenarioId =
  | 'code-blue'
  | 'sepsis'
  | 'anaphylaxis'
  | 'stroke'
  | 'mi'
  | 'dka'
  | 'asthma'
  | 'hypoglycemia'
  | 'opioid'
  | 'gi-bleed'
  | 'status-epilepticus';

const SCENARIO_PICKER: {
  id: SimScenarioId;
  flag:
    | 'codeBlueSimulation'
    | 'sepsisSimulation'
    | 'anaphylaxisSimulation'
    | 'strokeSimulation'
    | 'miSimulation'
    | 'dkaSimulation'
    | 'asthmaSimulation'
    | 'hypoglycemiaSimulation'
    | 'opioidSimulation'
    | 'giBleedSimulation'
    | 'statusEpilepticusSimulation';
  en: string;
  ar: string;
  title: string;
  subtitle: string;
}[] = [
  {
    id: 'code-blue',
    flag: 'codeBlueSimulation',
    en: 'Code Blue',
    ar: 'توقف القلب',
    title: 'Code Blue Simulation',
    subtitle:
      'Timed adult cardiac-arrest scenario — recognise, call, compress, shock VF, epinephrine, reversible causes.',
  },
  {
    id: 'sepsis',
    flag: 'sepsisSimulation',
    en: 'Sepsis',
    ar: 'الإنتان',
    title: 'Sepsis Simulation',
    subtitle:
      'First-hour sepsis bundle scenario — recognise, escalate, oxygen, cultures + lactate, antibiotics, fluids, reassess.',
  },
  {
    id: 'anaphylaxis',
    flag: 'anaphylaxisSimulation',
    en: 'Anaphylaxis',
    ar: 'التأق',
    title: 'Anaphylaxis Simulation',
    subtitle:
      'Adrenaline-first anaphylaxis scenario — recognise, stop the trigger, call for help, IM adrenaline, position, oxygen, fluids, reassess.',
  },
  {
    id: 'stroke',
    flag: 'strokeSimulation',
    en: 'Stroke',
    ar: 'السكتة الدماغية',
    title: 'Acute Stroke Simulation',
    subtitle:
      'BE-FAST recognition scenario — last-known-well, glucose check, NPO caution, urgent imaging escalation.',
  },
  {
    id: 'mi',
    flag: 'miSimulation',
    en: 'Chest Pain / MI',
    ar: 'ألم الصدر / الجلطة',
    title: 'Acute Chest Pain / MI Simulation',
    subtitle:
      'Suspected-MI scenario — rest, 12-lead ECG in minutes, SBAR escalation, monitoring, reperfusion pathway.',
  },
  {
    id: 'dka',
    flag: 'dkaSimulation',
    en: 'DKA',
    ar: 'الحماض الكيتوني',
    title: 'Diabetic Ketoacidosis (DKA) Simulation',
    subtitle:
      'DKA recognition scenario — glucose and ketones, blood gas, fluids, potassium before insulin, trigger search.',
  },
  {
    id: 'asthma',
    flag: 'asthmaSimulation',
    en: 'Asthma',
    ar: 'الربو الحاد',
    title: 'Acute Asthma Exacerbation Simulation',
    subtitle:
      'Acute asthma scenario — sit upright, SpO2 and respiratory assessment, prescribed bronchodilator, reassess, escalate, action plan.',
  },
  {
    id: 'hypoglycemia',
    flag: 'hypoglycemiaSimulation',
    en: 'Hypoglycaemia',
    ar: 'هبوط السكر',
    title: 'Hypoglycaemia Simulation',
    subtitle:
      'Hypoglycaemia scenario — stay with the patient, capillary glucose, protocol fast-acting carbohydrate, recheck, escalate, cause review.',
  },
  {
    id: 'opioid',
    flag: 'opioidSimulation',
    en: 'Opioid Overdose',
    ar: 'جرعة الأفيون الزائدة',
    title: 'Opioid Overdose Simulation',
    subtitle:
      'Opioid overdose scenario — ABCDE and call for help, airway, bag-valve ventilation with oxygen, naloxone per protocol titrated to breathing, reassess, observe for recurrence.',
  },
  {
    id: 'gi-bleed',
    flag: 'giBleedSimulation',
    en: 'Upper GI Bleed',
    ar: 'نزيف الجهاز الهضمي العلوي',
    title: 'Upper GI Bleed Simulation',
    subtitle:
      'Upper GI bleed scenario — ABCDE and call for help, two large-bore cannulae and bloods, early SBAR escalation to the endoscopy pathway, fluids/blood only as prescribed, nil by mouth, reassess for rebleeding.',
  },
  {
    id: 'status-epilepticus',
    flag: 'statusEpilepticusSimulation',
    en: 'Status Epilepticus',
    ar: 'الحالة الصرعية المستمرة',
    title: 'Status Epilepticus Simulation',
    subtitle:
      'Status epilepticus scenario — protect and time the seizure, airway care and oxygen to the prescribed target, glucose check, SBAR escalation, prescribed emergency anti-seizure medicine exactly as prescribed, reassess, recovery position.',
  },
];

export default function CodeBlueSimScreen({ navigation }: { navigation?: Nav }) {
  const enabledScenarios = SCENARIO_PICKER.filter((s) => isFeatureEnabled(s.flag));
  const [scenario, setScenario] = useState<SimScenarioId>('code-blue');
  const active =
    enabledScenarios.find((s) => s.id === scenario) ?? enabledScenarios[0] ?? SCENARIO_PICKER[0];
  return (
    <PageShell
      title={active.title}
      subtitle={active.subtitle}
      navigation={navigation}
      current="CodeBlueSim"
      back
    >
      {enabledScenarios.length > 1 ? (
        <View style={styles.pickerBlock}>
          <View style={styles.pickerRow}>
            {enabledScenarios.map((s) => (
              <Pressable
                key={s.id}
                onPress={() => setScenario(s.id)}
                accessibilityRole="button"
                accessibilityLabel={`${s.en} scenario`}
                accessibilityState={{ selected: active.id === s.id }}
                style={[styles.pickerChip, active.id === s.id && styles.pickerChipActive]}
              >
                <Text style={[styles.pickerEn, active.id === s.id && styles.pickerEnActive]}>
                  {s.en}
                </Text>
                <Text style={styles.pickerAr}>{s.ar}</Text>
              </Pressable>
            ))}
          </View>
          <Text style={styles.pickerNote}>Switching scenario restarts the current run.</Text>
          <Text style={sharedStyles.arabicText}>
            التبديل بين السيناريوهات يعيد بدء المحاولة الحالية.
          </Text>
        </View>
      ) : null}
      {active.id === 'sepsis' ? (
        <SepsisSimPanel navigation={navigation} />
      ) : active.id === 'anaphylaxis' ? (
        <AnaphylaxisSimPanel navigation={navigation} />
      ) : active.id === 'stroke' ? (
        <StrokeSimPanel navigation={navigation} />
      ) : active.id === 'mi' ? (
        <MiSimPanel navigation={navigation} />
      ) : active.id === 'dka' ? (
        <DkaSimPanel navigation={navigation} />
      ) : active.id === 'asthma' ? (
        <AsthmaSimPanel navigation={navigation} />
      ) : active.id === 'hypoglycemia' ? (
        <HypoglycemiaSimPanel navigation={navigation} />
      ) : active.id === 'opioid' ? (
        <OpioidSimPanel navigation={navigation} />
      ) : active.id === 'gi-bleed' ? (
        <GiBleedSimPanel navigation={navigation} />
      ) : active.id === 'status-epilepticus' ? (
        <StatusEpilepticusSimPanel navigation={navigation} />
      ) : (
        <CodeBlueScenario navigation={navigation} />
      )}
    </PageShell>
  );
}

function CodeBlueScenario({ navigation }: { navigation?: Nav }) {
  const reducedMotion = useReducedMotion();
  const { simulationProgress, recordSimulationResult } = useProgressOptional();
  const recordedRef = useRef(false);
  const [state, setState] = useState<SimState>(() => createScenario());
  const [started, setStarted] = useState(false);
  const [paused, setPaused] = useState(false);
  const [causesOpen, setCausesOpen] = useState(false);
  const [phase, setPhase] = useState(0);

  const running = started && !paused && state.phase !== 'ended';

  useEffect(() => {
    if (!running) return undefined;
    const id = setInterval(() => {
      setState((prev) => tick(prev, (TICK_MS / 1000) * SIM_SPEED));
      if (!reducedMotion) setPhase((p) => p + (TICK_MS / 1000) * SIM_SPEED);
    }, TICK_MS);
    return () => clearInterval(id);
  }, [running, reducedMotion]);

  const display = displayRhythm(state);
  const prompt = nextPrompt(state);
  const score = useMemo(() => (state.phase === 'ended' ? scoreScenario(state) : null), [state]);
  const lessons = useMemo(
    () =>
      RELATED_LESSON_IDS.map((id) => lessonMeta(id)).filter(
        (lesson): lesson is NonNullable<typeof lesson> => lesson !== undefined,
      ),
    [],
  );

  // Record the completed run into learner progress exactly once.
  useEffect(() => {
    if (!score || recordedRef.current) return;
    recordedRef.current = true;
    recordSimulationResult({
      scenarioId: 'code-blue',
      score: score.total,
      maxScore: score.maxTotal,
      outcome: score.outcome,
      completedAtISO: new Date().toISOString(),
      durationSeconds: Math.round(state.t),
    });
  }, [score, recordSimulationResult, state.t]);

  const act = (action: ActionId, causeId?: string) => {
    if (action === 'checkCauses' && causeId === undefined) {
      setCausesOpen((open) => !open);
      return;
    }
    setCausesOpen(false);
    setState((prev) => applyAction(prev, action, causeId));
  };

  const restart = () => {
    recordedRef.current = false;
    setState(createScenario());
    setStarted(false);
    setPaused(false);
    setCausesOpen(false);
    setPhase(0);
  };

  const vitals = state.vitals;
  const checkIn = Math.ceil(secondsToRhythmCheck(state));

  const saved = simulationProgress['code-blue'];
  return (
    <>
      <View style={[sharedStyles.card, styles.disclaimer]}>
        <Text style={styles.disclaimerEn}>{SIM_DISCLAIMER.en}</Text>
        <Text style={sharedStyles.arabicText}>{SIM_DISCLAIMER.ar}</Text>
        <ReferenceNote simKey="code-blue" />
      </View>

      <View style={[sharedStyles.card, styles.block]}>
        <Text style={styles.stemEn}>{SCENARIO_STEM.en}</Text>
        <Text style={sharedStyles.arabicText}>{SCENARIO_STEM.ar}</Text>
      </View>

      {/* Vitals monitor */}
      <View style={[sharedStyles.card, styles.block]} accessibilityLabel="Vitals monitor">
        <View style={styles.monitorHeader}>
          <Text style={styles.rhythmLabel}>{RHYTHM_LABEL[display].en}</Text>
          <Text style={styles.clock}>{formatClock(state.t)}</Text>
        </View>
        <Text style={[sharedStyles.arabicText, styles.rhythmAr]}>{RHYTHM_LABEL[display].ar}</Text>
        <Svg
          width="100%"
          height={ECG_HEIGHT}
          viewBox={`0 0 ${ECG_WIDTH} ${ECG_HEIGHT}`}
          preserveAspectRatio="none"
        >
          <Path
            d={ecgPath(display, ECG_WIDTH, ECG_HEIGHT, reducedMotion ? 0 : phase)}
            stroke={display === 'vf' || display === 'pea' ? COLORS.danger : COLORS.cyan}
            strokeWidth={2}
            fill="none"
          />
        </Svg>
        <View style={styles.vitalsRow}>
          <VitalTile
            label="HR"
            value={vitals.heartRate === null ? '—' : String(vitals.heartRate)}
            unit="/min"
          />
          <VitalTile
            label="SpO₂"
            value={vitals.spo2 === null ? '—' : String(Math.round(vitals.spo2))}
            unit="%"
          />
          <VitalTile label="ETCO₂" value={String(Math.round(vitals.etco2))} unit="mmHg" />
          <VitalTile
            label="Compressions"
            value={`${Math.round(compressionFraction(state) * 100)}%`}
            unit="fraction"
          />
        </View>
        <Text style={styles.monitorNote}>
          {state.phase === 'arrest'
            ? `Simulation clock ${SIM_SPEED}× real time · rhythm check ${checkIn > 0 ? `in ${checkIn} s` : 'due now'} · shocks ${state.shocksDelivered} · epinephrine ${state.epinephrineDoses.length} dose(s)`
            : `Simulation clock ${SIM_SPEED}× real time · shocks ${state.shocksDelivered} · epinephrine ${state.epinephrineDoses.length} dose(s)`}
        </Text>
      </View>

      {!started ? (
        <Button
          size="lg"
          fullWidth
          label="Start scenario"
          labelAr="ابدأ السيناريو"
          onPress={() => setStarted(true)}
          accessibilityLabel="Start scenario"
          style={styles.block}
        />
      ) : state.phase !== 'ended' ? (
        <>
          <View style={[sharedStyles.card, styles.block, styles.promptCard]}>
            <Text style={styles.promptEn}>{prompt.en}</Text>
            <Text style={sharedStyles.arabicText}>{prompt.ar}</Text>
          </View>

          <View style={styles.actionGrid}>
            {ACTIONS.map((action) => {
              const isCompressions = action.id === 'toggleCompressions';
              const label =
                isCompressions && state.compressionsOn
                  ? { en: 'Pause compressions', ar: 'أوقف الضغطات مؤقتاً' }
                  : action.label;
              return (
                <Pressable
                  key={action.id}
                  onPress={() => act(action.id)}
                  accessibilityRole="button"
                  accessibilityLabel={label.en}
                  style={[
                    styles.actionButton,
                    isCompressions && state.compressionsOn ? styles.actionActive : null,
                  ]}
                >
                  <Text style={styles.actionEn}>{label.en}</Text>
                  <Text style={styles.actionAr}>{label.ar}</Text>
                  <Text style={styles.actionHint}>{action.hint.en}</Text>
                </Pressable>
              );
            })}
          </View>

          {causesOpen ? (
            <View style={[sharedStyles.card, styles.block]}>
              <Text style={sharedStyles.sectionTitle} accessibilityRole="header">
                Reversible causes (Hs &amp; Ts)
              </Text>
              <Text style={sharedStyles.arabicText}>
                الأسباب القابلة للعلاج — اختر ما تدعمه أدلة الملف
              </Text>
              {CAUSE_OPTIONS.map((option) => (
                <Pressable
                  key={option.id}
                  onPress={() => act('checkCauses', option.id)}
                  accessibilityRole="button"
                  accessibilityLabel={option.label.en}
                  style={styles.causeButton}
                >
                  <Text style={styles.actionEn}>{option.label.en}</Text>
                  <Text style={styles.actionAr}>{option.label.ar}</Text>
                </Pressable>
              ))}
            </View>
          ) : null}

          <View style={styles.controlsRow}>
            <Button
              variant="secondary"
              label={paused ? 'Resume' : 'Pause'}
              onPress={() => setPaused((p) => !p)}
              accessibilityLabel={paused ? 'Resume clock' : 'Pause clock'}
              style={styles.controlButton}
            />
            <Button
              label={state.phase === 'rosc' ? 'Finish & debrief' : 'End & debrief'}
              onPress={() => setState((prev) => endScenario(prev))}
              accessibilityLabel={
                state.phase === 'rosc' ? 'Finish and see debrief' : 'End scenario and see debrief'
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
            {score.outcome === 'rosc' ? 'Debrief — ROSC achieved' : 'Debrief — no ROSC in this run'}
          </Text>
          <Text style={sharedStyles.arabicText}>
            {score.outcome === 'rosc'
              ? 'التقييم — عاد النبض'
              : 'التقييم — لم يعد النبض في هذه المحاولة'}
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
            scenarioId="code-blue"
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
            accessibilityLabel="Run the scenario again"
            style={styles.block}
          />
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
  pickerBlock: { marginBottom: SPACING.sm },
  pickerRow: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
  pickerChip: {
    flexGrow: 1,
    flexBasis: '30%',
    minHeight: 48,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    alignItems: 'center',
  },
  pickerChipActive: { backgroundColor: COLORS.cyanDim, borderColor: COLORS.cyan },
  pickerEn: { color: COLORS.muted, fontSize: FONT_SIZE.md, fontWeight: '800' },
  pickerEnActive: { color: COLORS.cyan },
  pickerAr: { color: COLORS.muted, fontSize: FONT_SIZE.sm },
  pickerNote: { color: COLORS.mutedDark, fontSize: FONT_SIZE.xs, marginTop: SPACING.sm },
  savedLine: { color: COLORS.cyanSoft, fontSize: FONT_SIZE.sm, fontWeight: '700', lineHeight: 20 },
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
  rhythmLabel: { color: COLORS.text, fontSize: FONT_SIZE.md, fontWeight: '800', flex: 1 },
  rhythmAr: { fontSize: FONT_SIZE.xs },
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
  actionActive: { backgroundColor: COLORS.cyanDim, borderColor: COLORS.cyan },
  actionEn: { color: COLORS.text, fontSize: FONT_SIZE.md, fontWeight: '700', lineHeight: 21 },
  actionAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 21,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  actionHint: { color: COLORS.mutedDark, fontSize: FONT_SIZE.xs, marginTop: SPACING.xxs },
  causeButton: {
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
