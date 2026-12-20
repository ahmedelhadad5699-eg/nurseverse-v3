import { DetailFrame } from '../ui/PageShell';
import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { NavigationProp } from '@react-navigation/native';
import type { RootStackParamList, TabParamList } from '../navigation/types';
import { SPECIALTY_TRACK_INDEX } from '../data/specialtyIndex';
import { SPECIALTY_PATHWAY_COUNTS } from '../data/specialtyPathwayCounts';
import { SPECIALTY_PATHWAY_LESSON_IDS } from '../data/specialtyPathwayIds';
import { useProgress } from '../state/ProgressContext';
import { COLORS, SPACING, FONT_SIZE } from '../theme';
import Card from '../components/Card';
import Chip from '../components/Chip';
import ScreenShell from '../components/ScreenShell';
import SectionHeader from '../components/SectionHeader';
import { EXAM_COURSES, courseLessonCount, coursePracticeTarget } from '../examCourses/courses';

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
      <SectionHeader title="Exam Courses — NCLEX & Gulf · كورسات الامتحانات" />
      {EXAM_COURSES.map((course) => (
        <Card
          key={course.id}
          style={styles.card}
          onPress={() => navigation?.navigate('ExamCourses')}
        >
          <Text style={styles.name}>{course.name}</Text>
          <Text style={styles.nameAr}>{course.nameAr}</Text>
          <Text style={styles.tagline}>
            {course.region} · {course.weeksTotal} weeks · {course.modules.length} modules
          </Text>
          <Text style={styles.taglineAr}>{course.regionAr}</Text>
          <Text style={styles.counts}>
            {courseLessonCount(course)} real lessons · {coursePracticeTarget(course)}{' '}
            practice-question target
          </Text>
        </Card>
      ))}
      <SectionHeader
        title={`${SPECIALTY_TRACK_INDEX.length} specialty tracks`}
        titleAr="مسارات التخصص"
      />
      {SPECIALTY_TRACK_INDEX.map((track) => {
        const totalCards = track.cardCount;
        const totalQuestions = track.questionCount;
        const pathwayIds = SPECIALTY_PATHWAY_LESSON_IDS[track.id] ?? track.lessons.map((l) => l.id);
        const done = pathwayIds.filter((id) => isLessonComplete(id)).length;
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
              {SPECIALTY_PATHWAY_COUNTS[track.id] ?? track.lessonCount} pathway lessons · track quiz{' '}
              ({totalQuestions} questions) · track deck ({totalCards} cards)
            </Text>
            {done > 0 ? (
              <Text style={styles.progress}>
                {done} of {pathwayIds.length} pathway lessons completed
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
    fontSize: FONT_SIZE.lg,
    fontWeight: '800',
  },
  nameAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    marginTop: SPACING.xxs,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  tagline: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '600',
    marginTop: SPACING.sm,
  },
  taglineAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    marginTop: SPACING.xxs,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  counts: {
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
    fontWeight: '600',
    marginTop: SPACING.sm,
  },
  progress: {
    color: COLORS.success,
    fontSize: FONT_SIZE.sm,
    fontWeight: '600',
    marginTop: SPACING.xs,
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
