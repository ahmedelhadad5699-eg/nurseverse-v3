import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import { getLessonById } from '../data/catalog';
import { getCurriculumLessonById } from '../data/curriculum';
import { getDomainById } from '../data/curriculum/domains';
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
  const lesson = lessonId ? getLessonById(lessonId) : undefined;
  const completed = lesson ? isLessonComplete(lesson.id) : false;
  // Stage A curriculum index: a draft lesson has metadata but no full
  // content yet. Show the honest index view instead of "not found".
  const draft = !lesson && lessonId ? getCurriculumLessonById(lessonId) : undefined;

  if (draft) {
    const primaryDomain = getDomainById(draft.domainIds[0]);
    const secondaryDomains = draft.domainIds
      .slice(1)
      .map((id) => getDomainById(id)?.name ?? id);
    return (
      <ScreenShell
        title={draft.title}
        subtitle={`Level ${draft.level} · ${draft.levelName} · ${draft.estimatedMinutes} min · ${draft.difficulty} · Draft`}
        showBack
        onBack={() => navigation?.goBack()}
      >
        <Card>
          <Text style={styles.heading}>About this lesson</Text>
          <Text style={styles.en}>{draft.summary}</Text>
        </Card>
        <Text style={sharedStyles.sectionTitle}>Learning Objectives</Text>
        <Card>
          {draft.learningObjectives.map((objective) => (
            <Text key={objective} style={styles.keyPoint}>
              • {objective}
            </Text>
          ))}
        </Card>
        <Text style={sharedStyles.sectionTitle}>Domains & Competencies</Text>
        <Card>
          <Text style={styles.en}>
            Primary domain: {primaryDomain ? `${primaryDomain.id} — ${primaryDomain.name}` : draft.domainIds[0]}
          </Text>
          {secondaryDomains.length > 0 ? (
            <Text style={styles.en}>Secondary: {secondaryDomains.join(', ')}</Text>
          ) : null}
          <Text style={styles.en}>Competencies: {draft.competencyTags.join(', ')}</Text>
        </Card>
        <Card style={styles.draftNoteCard}>
          <Text style={styles.en}>
            This lesson is indexed in the curriculum (Stage A, id {draft.id}). Full content —
            sections, clinical pearls, safety alerts and practice questions — is written in
            Stage C. Nothing here is presented as complete teaching.
          </Text>
        </Card>
      </ScreenShell>
    );
  }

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
        testID="lesson-complete-toggle"
        accessibilityRole="button"
        accessibilityLabel={completed ? 'Mark lesson incomplete' : 'Mark lesson complete'}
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
  draftNoteCard: {
    borderColor: COLORS.warning,
  },
  completedNote: {
    color: COLORS.success,
    fontSize: FONT_SIZE.sm,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: SPACING.sm,
  },
});
