import { DetailFrame } from '../ui/PageShell';
import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { NavigationProp } from '@react-navigation/native';
import type { RootStackParamList, TabParamList } from '../navigation/types';
import { SPECIALTY_TRACKS } from '../data/specialties';
import { useProgress } from '../state/ProgressContext';
import { COLORS, SPACING } from '../theme';
import Card from '../components/Card';
import Chip from '../components/Chip';
import ScreenShell from '../components/ScreenShell';
import SectionHeader from '../components/SectionHeader';

type AppNavigation = NavigationProp<RootStackParamList & TabParamList>;

interface SpecialtiesScreenProps {
  navigation?: AppNavigation;
}

export function SpecialtyTracksList({ navigation }: SpecialtiesScreenProps) {
  const { isLessonComplete } = useProgress();

  return (
    <ScreenShell
      title="Specialty Tracks"
      subtitle="Go deeper in one specialty — lessons, quizzes and flashcards, all bilingual."
      showBack
      onBack={() => navigation?.goBack()}
    >
      <SectionHeader title={`${SPECIALTY_TRACKS.length} tracks · Wave 1`} />
      {SPECIALTY_TRACKS.map((track) => {
        const totalCards = track.decks.reduce((n, d) => n + d.cards.length, 0);
        const totalQuestions = track.quizSets.reduce((n, s) => n + s.questions.length, 0);
        const done = track.lessons.filter((l) => isLessonComplete(l.id)).length;
        return (
          <Card
            key={track.id}
            style={styles.card}
            onPress={() => navigation?.navigate('SpecialtyDetail', { trackId: track.id })}
          >
            <Text style={styles.name}>{track.name}</Text>
            <Text style={styles.nameAr}>{track.nameAr}</Text>
            <Text style={styles.tagline}>{track.tagline}</Text>
            <Text style={styles.taglineAr}>{track.taglineAr}</Text>
            <Text style={styles.counts}>
              {track.lessons.length} lessons · {track.quizSets.length} quiz
              {track.quizSets.length === 1 ? '' : 'zes'} ({totalQuestions} questions) ·{' '}
              {track.decks.length} deck ({totalCards} cards)
            </Text>
            {done > 0 ? (
              <Text style={styles.progress}>
                {done} of {track.lessons.length} lessons completed
              </Text>
            ) : null}
            <View style={styles.chips}>
              {track.standards.map((standard) => (
                <Chip key={standard} label={standard} />
              ))}
            </View>
          </Card>
        );
      })}
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: SPACING.md,
  },
  name: {
    color: COLORS.text,
    fontSize: 17,
    fontWeight: '800',
  },
  nameAr: {
    color: COLORS.muted,
    fontSize: 13,
    marginTop: 2,
    textAlign: 'right',
  },
  tagline: {
    color: COLORS.cyan,
    fontSize: 13,
    fontWeight: '600',
    marginTop: 6,
  },
  taglineAr: {
    color: COLORS.muted,
    fontSize: 13,
    marginTop: 2,
    textAlign: 'right',
  },
  counts: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: '600',
    marginTop: SPACING.sm,
  },
  progress: {
    color: COLORS.success,
    fontSize: 13,
    fontWeight: '600',
    marginTop: 4,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginTop: SPACING.md,
  },
});


export default function SpecialtiesScreen({ navigation }: SpecialtiesScreenProps) {
  return (
    <DetailFrame title="Specialties" navigation={navigation} current="Specialties">
      <SpecialtyTracksList navigation={navigation} />
    </DetailFrame>
  );
}
