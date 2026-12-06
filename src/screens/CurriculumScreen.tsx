/**
 * Adaptive curriculum — Phase 7E player.
 *
 * Reads the evidence store and answers three questions the learner actually has:
 * where am I, why does it say that, and what do I do next. Every number here is
 * computed from recorded evidence, and every recommendation names the evidence
 * that produced it. A competency only reads "competent" when the configured
 * requirement is met — one easy quiz stays "developing" and says what is missing.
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
import {
  compareReassessment,
  competencyViews,
  explainCompetency,
  recommendNext,
  type CompetencyView,
} from '../engine/curriculum';
import { remediationPath } from '../data/graph';
import { competencyTitle } from '../engine/competency';

type ScreenProps = NativeStackScreenProps<RootStackParamList, 'Curriculum'>;
type Props = { navigation?: ScreenProps['navigation'] };

const STATE_LABEL: Record<CompetencyView['state'], string> = {
  'not-started': 'No evidence yet',
  developing: 'Developing',
  competent: 'Competent',
  strong: 'Strong',
};

const STATE_COLOR: Record<CompetencyView['state'], string> = {
  'not-started': COLORS.mutedDark,
  developing: COLORS.warning,
  competent: COLORS.cyan,
  strong: COLORS.successBright,
};

const DAY_MS = 24 * 60 * 60 * 1000;

export default function CurriculumScreen({ navigation }: Props) {
  const [records, setRecords] = useState<EvidenceRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setRecords(await loadEvidence());
    setLoading(false);
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const now = useMemo(() => new Date().toISOString(), [records]);
  const views = useMemo(() => competencyViews(records, now), [records, now]);
  const recommendations = useMemo(() => recommendNext(records, now, (id) => remediationPath(id)), [records, now]);

  const recentChanges = useMemo(() => {
    const cutoff = Date.parse(now) - 7 * DAY_MS;
    return views
      .map((view) => {
        const mine = records.filter((record) => record.competencyId === view.competencyId);
        const older = mine.filter((record) => Date.parse(record.atISO) < cutoff);
        const recent = mine.filter((record) => Date.parse(record.atISO) >= cutoff);
        if (older.length === 0 || recent.length === 0) return null;
        return compareReassessment(older, mine, view.competencyId, now);
      })
      .filter((item): item is NonNullable<typeof item> => item !== null);
  }, [views, records, now]);

  const openStep = (kind: string, id: string) => {
    if (kind === 'lesson') navigation?.navigate('LessonDetail', { lessonId: id });
    else if (kind === 'question-set') navigation?.navigate('QuizRunner', { setId: id });
    else if (kind === 'skill') navigation?.navigate('SkillsLab', { skillId: id });
    else if (kind === 'scenario') navigation?.navigate('VirtualPatient', { scenarioId: id });
  };

  const counts = views.reduce(
    (acc, view) => ({ ...acc, [view.state]: (acc[view.state] ?? 0) + 1 }),
    {} as Record<string, number>,
  );

  return (
    <ScreenShell title="Adaptive curriculum" showBack onBack={() => navigation?.goBack()}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Glass style={styles.card}>
          <Text style={styles.cardTitle}>{'Where you are'}</Text>
          <Text style={styles.cardSub}>
            {loading
              ? 'Reading your evidence…'
              : `${counts.strong ?? 0} strong · ${counts.competent ?? 0} competent · ${counts.developing ?? 0} developing · ${counts['not-started'] ?? 0} with no evidence. ${records.length} recorded result${records.length === 1 ? '' : 's'} in total.`}
          </Text>
          <Text style={styles.note}>
            {'Competent is not a feeling: it needs enough separate results, from more than one kind of activity, at the required score, recent enough to still count. Nothing here is based on opening a lesson.'}
          </Text>
          <Pressable onPress={() => void refresh()} style={styles.button} accessibilityRole="button">
            <Text style={styles.buttonText}>{'Refresh'}</Text>
          </Pressable>
        </Glass>

        {recommendations.length > 0 ? (
          <Glass style={styles.card}>
            <Text style={styles.cardTitle}>{'What to do next'}</Text>
            {recommendations.map((recommendation) => (
              <View key={recommendation.competencyId} style={styles.block}>
                <Text style={styles.rowTitle}>{`${recommendation.title} — ${STATE_LABEL[recommendation.state]}`}</Text>
                <Text style={styles.note}>{recommendation.reason}</Text>
                {recommendation.steps.map((step) => (
                  <Pressable key={`${recommendation.competencyId}-${step.kind}-${step.id}`} onPress={() => openStep(step.kind, step.id)} style={styles.step} accessibilityRole="button">
                    <Text style={styles.stepKind}>{step.action}</Text>
                    <Text style={styles.stepLabel}>{step.label}</Text>
                  </Pressable>
                ))}
              </View>
            ))}
          </Glass>
        ) : (
          <Glass style={styles.card}>
            <Text style={styles.cardTitle}>{'What to do next'}</Text>
            <Text style={styles.note}>
              {records.length === 0
                ? 'Nothing recorded yet. Do one activity and the plan will start from your own evidence.'
                : 'Every competency with evidence is holding up. Keep them current by practising something you have not done recently.'}
            </Text>
          </Glass>
        )}

        {recentChanges.length > 0 ? (
          <Glass style={styles.card}>
            <Text style={styles.cardTitle}>{'Since your last practice'}</Text>
            {recentChanges.map((change) => (
              <Text key={change.competencyId} style={styles.note}>
                {`${competencyTitle(change.competencyId)}: ${change.before}% → ${change.after}% (${change.delta >= 0 ? '+' : ''}${change.delta}) · ${change.verdict}`}
              </Text>
            ))}
            <Text style={styles.note}>{'Before means evidence older than 7 days; after means everything including this week.'}</Text>
          </Glass>
        ) : null}

        <Glass style={styles.card}>
          <Text style={styles.cardTitle}>{'Every competency'}</Text>
          {views.length === 0 ? (
            <Text style={styles.note}>{'No competencies have evidence yet.'}</Text>
          ) : (
            views.map((view) => {
              const explained = open === view.competencyId ? explainCompetency(records, view.competencyId, now) : null;
              return (
                <Pressable key={view.competencyId} onPress={() => setOpen(open === view.competencyId ? null : view.competencyId)} style={styles.row} accessibilityRole="button">
                  <Text style={styles.rowTitle}>{view.title}</Text>
                  <Text style={{ color: STATE_COLOR[view.state], fontSize: FONT_SIZE.xs, fontWeight: '700' }}>
                    {`${STATE_LABEL[view.state]} · ${view.score}% · confidence ${view.confidence}% · ${view.evidenceCount} result${view.evidenceCount === 1 ? '' : 's'} · ${view.trend}`}
                  </Text>
                  {view.missing.length > 0 ? (
                    <Text style={styles.warn}>{`Still missing: ${view.missing.join('; ')}`}</Text>
                  ) : null}
                  {explained ? (
                    <>
                      <Text style={styles.note}>{explained.summary}</Text>
                      {explained.rows.map((row) => (
                        <Text key={row.evidenceId} style={styles.note}>
                          {`${row.score}% · ${row.source} · ${row.sourceId} · ${row.ageDays} days old · weight ${row.weight}`}
                        </Text>
                      ))}
                    </>
                  ) : null}
                </Pressable>
              );
            })
          )}
        </Glass>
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
  rowTitle: { color: COLORS.text, fontSize: FONT_SIZE.sm, fontWeight: '700' },
  block: { gap: 4, paddingVertical: 6 },
  step: {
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
