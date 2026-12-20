/**
 * NurseVerse V4 — Competency profile.
 *
 * Replaces "how many lessons did you open" with "what can you do, and what is
 * the evidence". Every number here comes from real activity: finished lessons
 * and answered questions. A competency with no question evidence is labelled
 * unproven instead of being shown as mastered, and the mapping from content to
 * competency is a documented heuristic, not a clinical judgement.
 */

import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import Ionicons from '@expo/vector-icons/Ionicons';
import type { RootStackParamList } from '../navigation/types';
import ScreenShell from '../components/ScreenShell';
import Button from '../components/Button';
import { Glass, Ring, UI } from '../ui/kit2';
import { COLORS, FONT_SIZE, RADIUS, SPACING } from '../theme';
import {
  competencyProfile,
  nextActionFor,
  overallMastery,
  weakestCompetency,
} from '../engine/competency';
import type { Confidence } from '../engine/competency';
import { useProgressOptional } from '../state/ProgressContext';

type CompetencyScreenProps = {
  navigation?: NativeStackScreenProps<RootStackParamList, 'Competency'>['navigation'];
};

const CONFIDENCE_LABEL: Record<Confidence, string> = {
  none: 'no evidence yet',
  low: 'low confidence',
  medium: 'medium confidence',
  high: 'high confidence',
};

export default function CompetencyScreen({ navigation }: CompetencyScreenProps) {
  const { completedLessonIds, quizAttempts } = useProgressOptional();

  const profile = useMemo(
    () => competencyProfile({ completedLessonIds, quizAttempts }),
    [completedLessonIds, quizAttempts],
  );
  const overall = overallMastery(profile);
  const weakest = weakestCompetency(profile);
  const proven = profile.filter((entry) => entry.confidence !== 'none');
  const lessonsDone = profile.reduce((sum, entry) => sum + entry.lessonsDone, 0);
  const questionsAnswered = profile.reduce((sum, entry) => sum + entry.questionsAnswered, 0);

  return (
    <ScreenShell title="Competency profile" showBack onBack={() => navigation?.goBack()}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Glass glow style={styles.hero}>
          <View style={styles.heroTop}>
            <Ring pct={overall} size={92} label="mastery" />
            <View style={{ flex: 1, gap: SPACING.xs }}>
              <Text style={styles.heroTitle}>
                {proven.length === 0 ? 'No competency evidence yet' : `${overall}% overall mastery`}
              </Text>
              <Text style={styles.heroSub}>
                {`${proven.length} of ${profile.length} competencies have evidence · ${lessonsDone} lessons finished · ${questionsAnswered} questions answered`}
              </Text>
            </View>
          </View>
          <Text style={styles.heroNote}>
            Mastery is 40% lesson coverage and 60% question accuracy for that competency. Lessons
            alone never prove a competency.
          </Text>
        </Glass>

        {weakest ? (
          <Glass style={styles.card}>
            <Text style={styles.cardTitle}>{`Focus next: ${weakest.title}`}</Text>
            <Text style={styles.cardSub}>
              {`${weakest.mastery}% mastery · ${weakest.lessonsDone}/${weakest.lessonsTotal} lessons · ${weakest.questionsCorrect}/${weakest.questionsAnswered} correct answers`}
            </Text>
            <View style={styles.actions}>
              {weakest.nextLessonId ? (
                <Button
                  size="lg"
                  fullWidth
                  label="Open next lesson"
                  onPress={() =>
                    navigation?.navigate('LessonDetail', { lessonId: weakest.nextLessonId! })
                  }
                />
              ) : null}
              {weakest.nextSetId ? (
                <Button
                  variant="secondary"
                  fullWidth
                  label="Practice this competency"
                  onPress={() => navigation?.navigate('QuizRunner', { setId: weakest.nextSetId! })}
                />
              ) : null}
            </View>
          </Glass>
        ) : null}

        <Button
          size="lg"
          fullWidth
          label="Start a competency-based exam"
          onPress={() => navigation?.navigate('Exam', { mode: 'learning' })}
        />

        {profile.map((entry) => (
          <Glass key={entry.id} style={styles.card}>
            <View style={styles.rowTop}>
              <Ionicons name={entry.icon as never} size={20} color={COLORS.cyan} />
              <Text style={styles.rowTitle}>{entry.title}</Text>
              <Text style={styles.rowPct}>{`${entry.mastery}%`}</Text>
            </View>
            <View
              style={styles.barTrack}
              accessible
              accessibilityRole="progressbar"
              accessibilityLabel={`${entry.title} mastery`}
              accessibilityValue={{
                min: 0,
                max: 100,
                now: entry.mastery,
                text: `${entry.mastery}%`,
              }}
            >
              <View style={[styles.barFill, { width: `${entry.mastery}%` }]} />
            </View>
            <Text style={styles.rowMeta}>
              {`${CONFIDENCE_LABEL[entry.confidence]} · ${entry.lessonsDone}/${entry.lessonsTotal} lessons · ${entry.questionsCorrect}/${entry.questionsAnswered} correct · ${entry.setsAttempted}/${entry.setsTotal} quiz sets`}
            </Text>
            <Text style={styles.rowAction}>{nextActionFor(entry)}</Text>
            {entry.unproven ? (
              <Text style={styles.unproven}>
                Unproven: no questions answered for this competency yet.
              </Text>
            ) : null}
          </Glass>
        ))}

        <Text style={styles.footnote}>
          Content is mapped to these eight competencies with authored tags where they exist and a
          keyword rule otherwise. The mapping is metadata for tracking, not a clinical assessment.
        </Text>
      </ScrollView>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  scroll: { padding: SPACING.md, paddingBottom: 120, gap: SPACING.md },
  hero: { padding: SPACING.lg, gap: SPACING.md },
  heroTop: { flexDirection: 'row', alignItems: 'center', gap: SPACING.lg },
  heroTitle: { color: UI.text, fontSize: FONT_SIZE.md, fontWeight: '800' },
  heroSub: { color: UI.muted, fontSize: FONT_SIZE.sm, lineHeight: 18 },
  heroNote: { color: UI.muted, fontSize: FONT_SIZE.xs, lineHeight: 16 },
  card: { padding: SPACING.lg, gap: SPACING.sm },
  cardTitle: { color: UI.text, fontSize: FONT_SIZE.md, fontWeight: '800' },
  cardSub: { color: UI.muted, fontSize: FONT_SIZE.sm, lineHeight: 18 },
  rowTop: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm },
  rowTitle: { color: UI.text, fontSize: FONT_SIZE.md, fontWeight: '800', flex: 1 },
  rowPct: { color: COLORS.cyan, fontSize: FONT_SIZE.md, fontWeight: '800' },
  barTrack: { height: 6, borderRadius: RADIUS.pill, backgroundColor: COLORS.track },
  barFill: { height: '100%', borderRadius: RADIUS.pill, backgroundColor: COLORS.cyan },
  rowMeta: { color: UI.muted, fontSize: FONT_SIZE.xs, lineHeight: 16 },
  rowAction: { color: UI.text, fontSize: FONT_SIZE.sm, lineHeight: 18 },
  unproven: { color: COLORS.warning, fontSize: FONT_SIZE.xs },
  actions: { gap: SPACING.sm, marginTop: SPACING.xs },
  footnote: { color: UI.muted, fontSize: FONT_SIZE.xs, lineHeight: 16, textAlign: 'center' },
});
