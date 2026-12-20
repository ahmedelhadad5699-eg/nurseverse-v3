/**
 * Virtual hospital — multi-patient shift (Phase 6, G).
 *
 * Four beds, one pair of hands, 90 simulated minutes. Time passes for the beds
 * you are not standing at, so a deterioration can fire while you are elsewhere.
 * The shift ends with a report on safety, prioritisation, time management,
 * communication, documentation and clinical decisions, and that report becomes
 * competency evidence.
 */

import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import Ionicons from '@expo/vector-icons/Ionicons';
import type { RootStackParamList } from '../navigation/types';
import ScreenShell from '../components/ScreenShell';
import { CTA, Glass, Ring } from '../ui/kit2';
import {
  COLORS,
  CONTENT_WIDTH,
  FONT_SIZE,
  RADIUS,
  SPACING,
  useResponsive,
  whiteAlpha,
} from '../theme';
import { contentAreaWidth } from '../components/shellLayout';
import {
  doAction,
  finishShift,
  openPatient,
  startShift,
  type ShiftReport,
  type ShiftRun,
} from '../engine/hospital';
import { SCENARIOS } from '../data/scenarios';
import { WARD_SHIFT } from '../data/shifts';
import { recordEvidence } from '../state/evidence';

type Props = { navigation?: NativeStackScreenProps<RootStackParamList, 'Hospital'>['navigation'] };

const STATUS_COLOR: Record<string, string> = {
  critical: COLORS.dangerText, // text token: danger fails AA small text on surface3
  deteriorating: COLORS.warning,
  stable: COLORS.cyan,
  improving: COLORS.success,
};

export default function HospitalScreen({ navigation }: Props) {
  const registry = useMemo(
    () => Object.fromEntries(SCENARIOS.map((scenario) => [scenario.id, scenario])),
    [],
  );
  const [run, setRun] = useState<ShiftRun | null>(null);
  const [active, setActive] = useState<string | null>(null);
  const [report, setReport] = useState<ShiftReport | null>(null);
  const [saved, setSaved] = useState(false);
  // Desktop (>=1024): widen to CONTENT_WIDTH.wide; intro cards and beds in
  // two columns, report categories in 2-3. Below desktop unchanged.
  const { width: winW, isDesktopUp } = useResponsive();
  const gridItem = isDesktopUp
    ? { flexGrow: 1, flexBasis: '47%' as const, minWidth: 0 }
    : undefined;
  const catItem = !isDesktopUp
    ? undefined
    : {
        flexGrow: 1,
        flexBasis: contentAreaWidth(winW) >= 900 ? ('31%' as const) : ('47%' as const),
        minWidth: 0,
      };

  const shift = WARD_SHIFT;
  const activePatient = shift.patients.find((patient) => patient.id === active);
  const activeScenario = activePatient ? registry[activePatient.scenarioId] : undefined;
  const activeRun = active && run ? run.runs[active] : undefined;

  const start = () => {
    setReport(null);
    setSaved(false);
    setActive(null);
    setRun(startShift(shift, registry));
  };

  const open = (patientId: string) => {
    setActive(patientId);
    setRun((prev) => (prev ? openPatient(prev, shift, registry, patientId) : prev));
  };

  const act = (actionId: string) => {
    if (!active) return;
    setRun((prev) => (prev ? doAction(prev, shift, registry, active, actionId) : prev));
  };

  const finish = async () => {
    if (!run) return;
    const result = finishShift(run, shift, registry);
    setReport(result);
    setRun({ ...run, finished: true });
    if (!saved) {
      setSaved(true);
      await recordEvidence(
        result.evidence.map((entry) => ({
          competencyId: entry.competencyId,
          source: 'hospital' as const,
          sourceId: shift.id,
          score: entry.score,
          note: entry.note,
        })),
      );
    }
  };

  return (
    <ScreenShell
      title="Virtual hospital"
      showBack
      onBack={() => navigation?.goBack()}
      maxContentWidth={isDesktopUp ? CONTENT_WIDTH.wide : CONTENT_WIDTH.standard}
    >
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={isDesktopUp ? styles.grid : styles.stack}>
          <Glass glow style={[styles.card, gridItem]}>
            <Text style={styles.cardTitle}>{shift.title}</Text>
            <Text style={styles.cardSub}>{shift.brief}</Text>
            <Text style={styles.note}>
              {run ? `Shift clock: ${run.clockMin} of ${shift.minutes} minutes` : 'Not started.'}
            </Text>
            {!run ? <CTA label="Start shift" icon="play" onPress={start} /> : null}
            {run && !report ? (
              <CTA label="End shift and get the report" icon="checkmark-done" onPress={finish} />
            ) : null}
            {report ? (
              <CTA label="Run the shift again" icon="refresh" ghost onPress={start} />
            ) : null}
          </Glass>

          <Glass style={[styles.card, gridItem]}>
            <Text style={styles.cardTitle}>{'Ward shift V2'}</Text>
            <Text style={styles.cardSub}>
              {
                'Five beds, 120 minutes, and an event queue that does not wait: admissions, medication rounds, a colleague asking for help, an emergency bell. Miss a window and the consequence lands on the patient.'
              }
            </Text>
            <CTA
              label="Open the V2 ward"
              icon="git-branch"
              ghost
              onPress={() => navigation?.navigate('WardV2')}
            />
          </Glass>
        </View>

        {report ? (
          <>
            <Glass glow style={styles.card}>
              <View style={styles.rowBetween}>
                <Ring pct={report.overall} size={84} label="shift" />
                <View style={{ flex: 1, marginLeft: SPACING.md }}>
                  <Text style={styles.cardTitle}>{`Shift score ${report.overall}%`}</Text>
                  <Text style={styles.cardSub}>
                    {saved ? 'Recorded as competency evidence.' : 'Recording evidence…'}
                  </Text>
                </View>
              </View>
            </Glass>
            <View style={isDesktopUp ? styles.grid : styles.stack}>
              {report.categories.map((category) => (
                <Glass key={category.id} style={[styles.card, catItem]}>
                  <View style={styles.rowBetween}>
                    <Text style={styles.cardTitle}>{category.label}</Text>
                    <Text style={styles.pct}>{`${category.pct}%`}</Text>
                  </View>
                  <View
                    style={styles.barTrack}
                    accessible
                    accessibilityRole="progressbar"
                    accessibilityLabel={`${category.label} score`}
                    accessibilityValue={{
                      min: 0,
                      max: 100,
                      now: category.pct,
                      text: `${category.pct}%`,
                    }}
                  >
                    <View style={[styles.barFill, { width: `${category.pct}%` }]} />
                  </View>
                  <Text style={styles.note}>{category.note}</Text>
                </Glass>
              ))}
            </View>
            <Glass style={styles.card}>
              <Text style={styles.cardTitle}>Shift debrief</Text>
              {report.lines.map((line, index) => (
                <Text key={index} style={styles.cardSub}>{`• ${line}`}</Text>
              ))}
            </Glass>
          </>
        ) : null}
        {run && !report ? (
          <View style={isDesktopUp ? styles.grid : styles.stack}>
            {shift.patients.map((patient) => {
              const patientRun = run.runs[patient.id];
              const status = patientRun.snapshot.status;
              const alerts = run.alerts.filter((alert) => alert.patientId === patient.id).length;
              return (
                <Pressable
                  key={patient.id}
                  onPress={() => open(patient.id)}
                  style={gridItem}
                  accessibilityRole="button"
                  accessibilityLabel={`${patient.bed}: ${patient.label}`}
                >
                  <Glass
                    style={
                      active === patient.id ? { ...styles.card, ...styles.cardActive } : styles.card
                    }
                  >
                    <View style={styles.rowBetween}>
                      <Text style={styles.cardTitle}>{`${patient.bed} · ${patient.label}`}</Text>
                      <View
                        style={[
                          styles.chip,
                          { borderColor: STATUS_COLOR[status] ?? COLORS.border },
                        ]}
                      >
                        <Text
                          style={[styles.chipText, { color: STATUS_COLOR[status] ?? COLORS.muted }]}
                          accessibilityLiveRegion="polite"
                        >
                          {status}
                        </Text>
                      </View>
                    </View>
                    <Text style={styles.cardSub}>{patient.handoff}</Text>
                    <Text style={styles.note}>
                      {`Acuity ${patient.acuity} · ${patientRun.snapshot.timeMin} min in · ${alerts} alert${alerts === 1 ? '' : 's'}`}
                    </Text>
                  </Glass>
                </Pressable>
              );
            })}
          </View>
        ) : null}

        {run && activePatient && activeScenario && activeRun && !report ? (
          <Glass style={styles.card}>
            <Text style={styles.cardTitle}>{`${activePatient.bed} — what you can do`}</Text>
            <Text style={styles.cardSub}>{activeScenario.summary}</Text>
            <Text style={styles.note}>Findings: {activeRun.snapshot.findings.join(' · ')}</Text>
            {activeRun.trace.length ? (
              <Text style={styles.note}>
                Log:{' '}
                {activeRun.trace
                  .slice(-4)
                  .map((step) => `${step.atMin}m ${step.event}`)
                  .join(' · ')}
              </Text>
            ) : null}
            <View style={isDesktopUp ? styles.grid : styles.stack}>
              {activeScenario.actions.map((action) => (
                <Pressable
                  key={action.id}
                  onPress={() => act(action.id)}
                  accessibilityRole="button"
                  accessibilityLabel={`${activePatient.bed} ${action.label}`}
                  style={[styles.action, gridItem]}
                >
                  <View style={{ flex: 1 }}>
                    <Text style={styles.actionLabel}>{action.label}</Text>
                    <Text
                      style={styles.actionSub}
                    >{`${action.category} · ${action.minutes} min`}</Text>
                  </View>
                  <Ionicons name="chevron-forward" size={16} color={COLORS.muted} />
                </Pressable>
              ))}
            </View>
          </Glass>
        ) : null}
      </ScrollView>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  scroll: { padding: SPACING.lg, paddingBottom: SPACING.xxxl, gap: SPACING.md },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.md },
  stack: { gap: SPACING.md },
  card: { padding: SPACING.lg, gap: SPACING.sm },
  cardActive: { borderColor: COLORS.cyan },
  cardTitle: { color: COLORS.text, fontSize: FONT_SIZE.md, fontWeight: '700' },
  cardSub: { color: COLORS.muted, fontSize: FONT_SIZE.sm, lineHeight: 19 },
  note: { color: COLORS.mutedDark, fontSize: FONT_SIZE.xs, lineHeight: 16 },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
  },
  chip: {
    borderWidth: 1,
    borderRadius: RADIUS.pill,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
  },
  chipText: { fontSize: FONT_SIZE.xs, fontWeight: '700' },
  action: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    paddingVertical: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderGlass,
  },
  actionLabel: { color: COLORS.text, fontSize: FONT_SIZE.sm },
  actionSub: { color: COLORS.mutedDark, fontSize: FONT_SIZE.xs },
  pct: { color: COLORS.cyan, fontSize: FONT_SIZE.md, fontWeight: '800' },
  barTrack: { height: 6, borderRadius: 3, backgroundColor: whiteAlpha(0.08), overflow: 'hidden' },
  barFill: { height: 6, borderRadius: 3, backgroundColor: COLORS.cyan },
});
