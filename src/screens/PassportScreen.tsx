/**
 * Competency passport — Phase 7F player.
 *
 * The long view: one block per competency with state, score, confidence, evidence
 * count, trend, the recent evidence itself, the activities where the learner is
 * weakest, and the next action. Tap a block to drill down competency → evidence →
 * activity → result. The passport says in words whether the configured evidence
 * requirement is actually met, and never calls anyone clinically competent on
 * thin evidence.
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
import { buildPassport, passportSummary, type PassportBlock } from '../engine/passport';
import { useProfileOptional } from '../state/ProfileContext';

type ScreenProps = NativeStackScreenProps<RootStackParamList, 'Passport'>;
type Props = { navigation?: ScreenProps['navigation'] };

const STATE_COLOR: Record<PassportBlock['state'], string> = {
  'not-started': COLORS.mutedDark,
  developing: COLORS.warning,
  competent: COLORS.cyan,
  strong: COLORS.successBright,
};

const STATE_LABEL: Record<PassportBlock['state'], string> = {
  'not-started': 'No evidence',
  developing: 'Developing',
  competent: 'Requirement met',
  strong: 'Strong',
};

export default function PassportScreen({ navigation }: Props) {
  const profile = useProfileOptional();
  const [records, setRecords] = useState<EvidenceRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState<string | null>(null);
  const [showSummary, setShowSummary] = useState(false);

  const refresh = useCallback(async () => {
    setLoading(true);
    setRecords(await loadEvidence());
    setLoading(false);
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const now = useMemo(() => new Date().toISOString(), [records]);
  const learnerName = profile?.profile?.name?.trim() || 'Learner';
  const passport = useMemo(() => buildPassport(learnerName, records, now), [learnerName, records, now]);

  return (
    <ScreenShell title="Competency passport" showBack onBack={() => navigation?.goBack()}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Glass style={styles.card}>
          <Text style={styles.cardTitle}>{passport.learnerName}</Text>
          <Text style={styles.note}>{`Generated ${passport.generatedAt.slice(0, 10)} · overall ${passport.overall}% · ${records.length} recorded result${records.length === 1 ? '' : 's'}`}</Text>
          <Text style={styles.cardSub}>{loading ? 'Reading your evidence…' : passport.statement}</Text>
          <Text style={styles.warn}>
            {`Requirement: ${passport.requirement.minEvidence} results, ${passport.requirement.minSources} kinds of activity, ${passport.requirement.minScore}%, within ${passport.requirement.maxAgeDays} days.`}
          </Text>
          <View style={styles.chipRow}>
            <Pressable onPress={() => void refresh()} style={styles.button} accessibilityRole="button">
              <Text style={styles.buttonText}>{'Refresh'}</Text>
            </Pressable>
            <Pressable onPress={() => setShowSummary((value) => !value)} style={styles.button} accessibilityRole="button">
              <Text style={styles.buttonText}>{showSummary ? 'Hide text summary' : 'Text summary'}</Text>
            </Pressable>
          </View>
          {showSummary ? (
            <View style={styles.block}>
              {passportSummary(passport).map((line) => (
                <Text key={line} style={styles.note}>{line}</Text>
              ))}
            </View>
          ) : null}
        </Glass>

        {passport.blocks.length === 0 ? (
          <Glass style={styles.card}>
            <Text style={styles.note}>
              {'Nothing recorded yet. A passport with no evidence makes no claim — do an activity and this page fills from what you actually did.'}
            </Text>
          </Glass>
        ) : (
          passport.blocks.map((block) => (
            <Glass key={block.competencyId} style={styles.card}>
              <Pressable onPress={() => setOpen(open === block.competencyId ? null : block.competencyId)} accessibilityRole="button">
                <Text style={styles.cardTitle}>{block.title}</Text>
                <Text style={{ color: STATE_COLOR[block.state], fontSize: FONT_SIZE.xs, fontWeight: '700' }}>
                  {`${STATE_LABEL[block.state]} · ${block.score}% · confidence ${block.confidence}% · ${block.evidenceCount} result${block.evidenceCount === 1 ? '' : 's'} · trend ${block.trend}`}
                </Text>
                <Text style={styles.note}>{block.nextAction}</Text>
                {block.weakAreas.length > 1 ? (
                  <Text style={styles.warn}>
                    {`Weakest activity: ${block.weakAreas[0].label} at ${block.weakAreas[0].score}%`}
                  </Text>
                ) : null}
                {block.lastAt ? <Text style={styles.note}>{`Last evidence ${block.lastAt.slice(0, 10)}`}</Text> : null}
              </Pressable>
              {open === block.competencyId ? (
                <View style={styles.block}>
                  <Text style={styles.label}>{'Evidence trail'}</Text>
                  {block.recent.length === 0 ? (
                    <Text style={styles.note}>{'No current evidence inside the requirement window.'}</Text>
                  ) : (
                    block.recent.map((row) => (
                      <Text key={row.evidenceId} style={styles.note}>
                        {`${row.atISO.slice(0, 10)} · ${row.source} · ${row.sourceId} · ${row.score}% · weight ${row.weight}`}
                      </Text>
                    ))
                  )}
                  {block.weakAreas.map((area) => (
                    <Text key={area.source} style={styles.note}>
                      {`${area.label}: ${area.score}% across ${area.evidenceCount} result${area.evidenceCount === 1 ? '' : 's'}`}
                    </Text>
                  ))}
                  <Text style={styles.note}>{`Next: ${block.nextAction}`}</Text>
                  <Pressable onPress={() => navigation?.navigate('Curriculum')} style={styles.button} accessibilityRole="button">
                    <Text style={styles.buttonText}>{'Open the adaptive plan'}</Text>
                  </Pressable>
                </View>
              ) : null}
            </Glass>
          ))
        )}

        <Glass style={styles.card}>
          <Text style={styles.cardTitle}>{'What this document is'}</Text>
          <Text style={styles.note}>{passport.disclaimer}</Text>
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
  label: { color: COLORS.cyan, fontSize: FONT_SIZE.xs, fontWeight: '700' },
  block: { gap: 4, paddingTop: 6 },
  chipRow: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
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
