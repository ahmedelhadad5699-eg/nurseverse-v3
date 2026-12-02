import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import { LESSONS } from '../data/lessons';
import { useProgress } from '../state/ProgressContext';
import { COLORS, FONT_SIZE, SPACING, sharedStyles } from '../theme';
import Card from '../components/Card';
import EmptyState from '../components/EmptyState';
import ScreenShell from '../components/ScreenShell';

type LessonDetailScreenProps = {
  navigation?: NativeStackScreenProps<RootStackParamList, 'LessonDetail'>['navigation'];
  route?: NativeStackScreenProps<RootStackParamList, 'LessonDetail'>['route'];
};

export default function LessonDetailScreen({ navigation, route }: LessonDetailScreenProps) {
  const { isLessonComplete, markLessonComplete, markLessonIncomplete } = useProgress();
  const lessonId: string | undefined = route?.params?.lessonId;
  const lesson = lessonId ? LESSONS.find((l) => l.id === lessonId) : undefined;
  const completed = lesson ? isLessonComplete(lesson.id) : false;

  if (!lesson) {
    return (
      <ScreenShell title="Lesson" showBack onBack={() => navigation?.goBack()}>
        <EmptyState
          title="Lesson not found"
          message="This lesson is not available. Go back and pick another lesson."
          actionLabel="Back to Lessons"
          onAction={() => navigation?.goBack()}
        />
      </ScreenShell>
    );
  }

  // Per-section key points, flattened for the summary card at the end.
  const allKeyPoints = lesson.sections.flatMap((section) => section.keyPoints);
  const allKeyPointsAr = lesson.sections
    .flatMap((section) => section.keyPointsAr ?? [])
    .filter((point) => point.length > 0);

  return (
    <ScreenShell
      title={lesson.title}
      subtitle={`Level ${lesson.level} · ${lesson.levelName} · ${lesson.durationMin} min · ${lesson.sections.length} sections`}
      showBack
      onBack={() => navigation?.goBack()}
    >
      {lesson.subtitleAr ? <Text style={styles.subtitleAr}>{lesson.subtitleAr}</Text> : null}

      {lesson.sections.map((section, index) => (
        <Card key={index} style={styles.sectionCard}>
          <Text style={styles.heading}>{section.title}</Text>
          {section.titleAr ? <Text style={styles.titleAr}>{section.titleAr}</Text> : null}
          <Text style={styles.en}>{section.bodyEn}</Text>
          <Text style={styles.ar}>{section.bodyAr}</Text>
          {section.keyPoints.length > 0 ? (
            <View style={styles.pointsBlock}>
              {section.keyPoints.map((point) => (
                <Text key={point} style={styles.keyPoint}>
                  • {point}
                </Text>
              ))}
            </View>
          ) : null}
        </Card>
      ))}

      <Text style={sharedStyles.sectionTitle}>Key Points</Text>
      <Card>
        {allKeyPoints.map((point) => (
          <Text key={point} style={styles.keyPoint}>
            • {point}
          </Text>
        ))}
        {allKeyPointsAr.length > 0 ? (
          <>
            <View style={sharedStyles.divider} />
            {allKeyPointsAr.map((point) => (
              <Text key={point} style={styles.ar}>
                • {point}
              </Text>
            ))}
          </>
        ) : null}
      </Card>

      <TouchableOpacity
        style={[sharedStyles.primaryButton, styles.completeButton, completed ? styles.completedButton : null]}
        onPress={() =>
          completed ? markLessonIncomplete(lesson.id) : markLessonComplete(lesson.id)
        }
      >
        <Text style={sharedStyles.primaryButtonText}>
          {completed ? 'Completed — tap to undo' : 'Mark complete'}
        </Text>
      </TouchableOpacity>
      {completed ? (
        <Text style={styles.completedNote}>Nice work — this lesson is marked complete.</Text>
      ) : null}
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  sectionCard: {
    marginBottom: SPACING.md,
  },
  subtitleAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    textAlign: 'right',
    marginBottom: SPACING.md,
  },
  heading: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.md,
    fontWeight: '800',
    marginBottom: SPACING.sm,
  },
  titleAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    textAlign: 'right',
    marginBottom: SPACING.sm,
  },
  en: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    lineHeight: 23,
  },
  ar: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    textAlign: 'right',
    marginTop: SPACING.sm,
  },
  pointsBlock: {
    marginTop: SPACING.md,
    paddingTop: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderSoft,
  },
  keyPoint: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    lineHeight: 24,
  },
  completeButton: {
    marginTop: SPACING.xl,
  },
  completedButton: {
    backgroundColor: COLORS.success,
  },
  completedNote: {
    color: COLORS.success,
    fontSize: FONT_SIZE.sm,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: SPACING.sm,
  },
});
