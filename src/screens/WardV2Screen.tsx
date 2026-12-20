/**
 * Ward shift V2 — Phase 7D player.
 *
 * The clock runs whether or not you are free. Events arrive with an urgency and a
 * window; handle them at the bedside, delegate them, or let them become missed
 * care with the consequence the ward definition states. The end-of-shift report
 * is computed from the event log, not from what you say you did.
 */
import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import ScreenShell from '../components/ScreenShell';
import Button from '../components/Button';
import { Glass } from '../ui/kit2';
import { COLORS, FONT_SIZE, RADIUS, SPACING, TOUCH } from '../theme';
import { WARD_V2 } from '../data/wardV2';
import {
  delegate,
  documentBed,
  dueEvents,
  endOfShift,
  handle,
  startWard,
  tick,
  type WardReport,
  type WardRun,
} from '../engine/ward';
import { recordEvidence } from '../state/evidence';
import { useProgressOptional } from '../state/ProgressContext';

type ScreenProps = NativeStackScreenProps<RootStackParamList, 'WardV2'>;
type Props = { navigation?: ScreenProps['navigation'] };

const STATE_COLOR: Record<string, string> = {
  stable: COLORS.muted,
  improving: COLORS.successBright,
  deteriorating: COLORS.warning,
  critical: COLORS.dangerText,
  admitted: COLORS.cyan,
  discharged: COLORS.mutedDark,
};

export default function WardV2Screen({ navigation }: Props) {
  const progress = useProgressOptional();
  const [run, setRun] = useState<WardRun>(() => startWard(WARD_V2));
  const [report, setReport] = useState<WardReport | null>(null);
  const [openBed, setOpenBed] = useState<string | null>(null);

  const due = useMemo(() => dueEvents(WARD_V2, run), [run]);
  const urgent = due.filter((event) => event.urgency === 1);

  const act = (eventId: string, choiceId: string) =>
    setRun((current) => handle(current, WARD_V2, eventId, choiceId));

  const finish = async () => {
    const finished: WardRun = { ...run, finished: true };
    setRun(finished);
    const scored = endOfShift(finished, WARD_V2);
    setReport(scored);
    progress?.recordQuizAttempt({
      setId: WARD_V2.id,
      score: scored.categories.filter((item) => item.pct >= 60).length,
      total: scored.categories.length,
      pct: scored.overall,
      dateISO: new Date().toISOString(),
      wrongQuestionIds: [],
    });
    await recordEvidence(
      scored.evidence.map((item) => ({
        competencyId: item.competencyId,
        source: 'simulation' as const,
        sourceId: WARD_V2.id,
        score: item.score,
        note: item.note,
      })),
    );
  };

  if (report) {
    return (
      <ScreenShell title="End of shift" showBack onBack={() => navigation?.goBack()}>
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          <Glass style={styles.card}>
            <Text style={styles.cardTitle}>{`Overall ${report.overall}%`}</Text>
            <Text
              style={styles.note}
            >{`${run.clockMin} of ${WARD_V2.minutes} minutes · ${run.handled.length} handled · ${run.missed.length} missed`}</Text>
            {report.categories.map((category) => (
              <View key={category.id} style={styles.row}>
                <Text style={styles.rowTitle}>{`${category.label} — ${category.pct}%`}</Text>
                <Text style={styles.note}>{category.note}</Text>
              </View>
            ))}
          </Glass>
          <Glass style={styles.card}>
            <Text style={styles.cardTitle}>{'The shift, as it happened'}</Text>
            {report.lines.map((line) => (
              <Text key={line} style={styles.note}>
                {line}
              </Text>
            ))}
          </Glass>
          <Glass style={styles.card}>
            <Text style={styles.cardTitle}>{'Recorded'}</Text>
            <Text style={styles.note}>
              {`Ward evidence written for ${report.evidence.length} competencies at ${report.overall}%.`}
            </Text>
            <View style={styles.chipRow}>
              <Button
                variant="secondary"
                size="sm"
                style={{ alignSelf: 'flex-start' }}
                label="Run the shift again"
                onPress={() => {
                  setRun(startWard(WARD_V2));
                  setReport(null);
                }}
              />
              <Button
                variant="secondary"
                size="sm"
                style={{ alignSelf: 'flex-start' }}
                label="Open the coach"
                onPress={() => navigation?.navigate('ClinicalCoach')}
              />
            </View>
          </Glass>
        </ScrollView>
      </ScreenShell>
    );
  }

  return (
    <ScreenShell title="Ward shift V2" showBack onBack={() => navigation?.goBack()}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Glass style={styles.card}>
          <Text style={styles.cardTitle}>{`${run.clockMin} / ${WARD_V2.minutes} minutes`}</Text>
          <Text style={styles.note}>{WARD_V2.brief}</Text>
          <Text style={styles.warn}>
            {'DRAFT ward — teaching exercise only. Not a protocol for real care.'}
          </Text>
          <View style={styles.chipRow}>
            <Button
              variant="secondary"
              size="sm"
              style={{ alignSelf: 'flex-start' }}
              label="Let 10 minutes pass"
              onPress={() => setRun((current) => tick(current, WARD_V2, 10))}
            />
            <Button
              variant="secondary"
              size="sm"
              style={{ alignSelf: 'flex-start' }}
              label="End the shift"
              onPress={() => void finish()}
            />
          </View>
          {urgent.length ? (
            <Text style={styles.warn}>{`${urgent.length} urgency-1 event(s) waiting now.`}</Text>
          ) : null}
          {run.missed.length ? (
            <Text
              style={styles.warn}
            >{`Missed so far: ${run.missed.map((item) => item.title).join(' · ')}`}</Text>
          ) : null}
        </Glass>

        {due.length === 0 ? (
          <Glass style={styles.card}>
            <Text style={styles.note}>
              {'Nothing is due right now. Let time pass, or check a bed.'}
            </Text>
          </Glass>
        ) : (
          due.map((event) => (
            <Glass key={event.id} style={styles.card}>
              <Text style={styles.cardTitle}>{event.title}</Text>
              <Text
                style={styles.note}
              >{`${event.detail} · urgency ${event.urgency} · window ${event.windowMin} min`}</Text>
              {event.choices.map((choice) => (
                <Pressable
                  key={choice.id}
                  onPress={() => act(event.id, choice.id)}
                  style={styles.step}
                  accessibilityRole="button"
                >
                  <Text style={styles.stepLabel}>{`${choice.label} (${choice.minutes} min)`}</Text>
                </Pressable>
              ))}
              <View style={styles.chipRow}>
                <Button
                  variant="secondary"
                  size="sm"
                  style={{ alignSelf: 'flex-start' }}
                  label="Delegate to a colleague"
                  onPress={() => setRun((current) => delegate(current, WARD_V2, event.id))}
                />
              </View>
            </Glass>
          ))
        )}

        <Glass style={styles.card}>
          <Text style={styles.cardTitle}>{'The board'}</Text>
          {Object.values(run.beds).map((bed) => (
            <Pressable
              key={bed.id}
              onPress={() => setOpenBed(openBed === bed.id ? null : bed.id)}
              style={styles.row}
              accessibilityRole="button"
            >
              <Text style={styles.rowTitle}>{`${bed.bed} · ${bed.label}`}</Text>
              <Text
                style={{
                  color: STATE_COLOR[bed.state] ?? COLORS.muted,
                  fontSize: FONT_SIZE.xs,
                  fontWeight: '700',
                }}
              >
                {`${bed.state} · ${bed.seen ? 'seen' : 'not seen'} · ${bed.documented ? 'documented' : 'not documented'}`}
              </Text>
              {openBed === bed.id ? (
                <>
                  <Text style={styles.note}>{bed.handoff}</Text>
                  <Text style={styles.note}>
                    {Object.entries(bed.vitals)
                      .map(([key, value]) => `${key} ${value}`)
                      .join(' · ')}
                  </Text>
                  {bed.risks.map((risk) => (
                    <Text key={risk} style={styles.warn}>{`Risk: ${risk}`}</Text>
                  ))}
                  <View style={styles.chipRow}>
                    <Button
                      variant="secondary"
                      size="sm"
                      style={{ alignSelf: 'flex-start' }}
                      label="Document this bed (2 min)"
                      onPress={() => setRun((current) => documentBed(current, WARD_V2, bed.id))}
                    />
                  </View>
                </>
              ) : null}
            </Pressable>
          ))}
        </Glass>

        <Glass style={styles.card}>
          <Text style={styles.cardTitle}>{'What has happened'}</Text>
          {run.log.length === 0 ? (
            <Text style={styles.note}>{'Nothing yet.'}</Text>
          ) : (
            run.log
              .slice()
              .reverse()
              .slice(0, 12)
              .map((entry, index) => (
                <Text key={`${entry.atMin}-${index}`} style={styles.note}>
                  {`${entry.atMin} min · ${entry.text}`}
                </Text>
              ))
          )}
        </Glass>
      </ScrollView>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  scroll: { padding: SPACING.lg, paddingBottom: SPACING.xxxl, gap: SPACING.md },
  card: { padding: SPACING.lg, gap: SPACING.sm },
  cardTitle: { color: COLORS.text, fontSize: FONT_SIZE.md, fontWeight: '700' },
  note: { color: COLORS.mutedDark, fontSize: FONT_SIZE.xs, lineHeight: 16 },
  warn: { color: COLORS.warning, fontSize: FONT_SIZE.xs, fontWeight: '700', lineHeight: 16 },
  row: {
    minHeight: TOUCH.min,
    justifyContent: 'center',
    gap: SPACING.xs,
    paddingVertical: SPACING.sm,
  },
  rowTitle: { color: COLORS.text, fontSize: FONT_SIZE.sm, fontWeight: '700' },
  chipRow: { flexDirection: 'row', gap: SPACING.sm, flexWrap: 'wrap', alignItems: 'center' },
  step: {
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.sm,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.glass1,
  },
  stepLabel: { color: COLORS.text, fontSize: FONT_SIZE.sm },
});
