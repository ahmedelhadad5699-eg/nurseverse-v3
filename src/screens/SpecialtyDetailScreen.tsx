import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { NavigationProp, RouteProp } from '@react-navigation/native';
import type { RootStackParamList, TabParamList } from '../navigation/types';
import { getSpecialtyTrack } from '../data/specialties';
import { ICU_PATHWAY_LESSON_IDS, ICU_PATHWAY_STAGES, nextIcuLesson } from '../data/icuPathway';
import {
  getSpecialtyPathway,
  nextPathwayLesson,
  pathwayLessonIds,
} from '../data/specialtyPathways';
import Button from '../components/Button';
import { SPECIALTY_OPENED_KEY } from '../agents/notificationAgent';
import { useProgress } from '../state/ProgressContext';
import { COLORS, FONT_SIZE, SPACING } from '../theme';
import Card from '../components/Card';
import Chip from '../components/Chip';
import EmptyState from '../components/EmptyState';
import LessonRow from '../components/LessonRow';
import ScreenShell from '../components/ScreenShell';
import SectionHeader from '../components/SectionHeader';

type AppNavigation = NavigationProp<RootStackParamList & TabParamList>;
type DetailRoute = RouteProp<RootStackParamList, 'SpecialtyDetail'>;

interface SpecialtyDetailScreenProps {
  navigation?: AppNavigation;
  route?: DetailRoute;
}

export default function SpecialtyDetailScreen({ navigation, route }: SpecialtyDetailScreenProps) {
  const { isLessonComplete, quizBestScores, flashcardMastery } = useProgress();
  const track = route?.params?.trackId ? getSpecialtyTrack(route.params.trackId) : undefined;
  const trackId = track?.id;

  // Record that this track was opened, so the "new specialty track"
  // notifications for it clear (Notifications/Messages read the same
  // AsyncStorage key). Fire-and-forget; storage failures are ignored.
  useEffect(() => {
    if (!trackId) return;
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(SPECIALTY_OPENED_KEY);
        const parsed: unknown = raw ? JSON.parse(raw) : [];
        const list: string[] = Array.isArray(parsed)
          ? parsed.filter((id): id is string => typeof id === 'string')
          : [];
        if (!list.includes(trackId)) {
          list.push(trackId);
          await AsyncStorage.setItem(SPECIALTY_OPENED_KEY, JSON.stringify(list));
        }
      } catch {
        // Storage unavailable — the notification simply stays unread.
      }
    })();
  }, [trackId]);

  if (!track) {
    return (
      <ScreenShell title="Specialty" showBack onBack={() => navigation?.goBack()}>
        <EmptyState
          title="Track not found"
          message="This specialty track does not exist. Go back and pick another track."
        />
      </ScreenShell>
    );
  }

  const totalCards = track.decks.reduce((n, d) => n + d.cards.length, 0);
  const totalQuestions = track.quizSets.reduce((n, s) => n + s.questions.length, 0);
  // Counts audit 2026-12-12: header progress is the FULL pathway
  // (e.g. ICU 51 lessons), never the track's 2 intro lessons.
  const pathwayIds =
    track.id === 'icu'
      ? ICU_PATHWAY_LESSON_IDS
      : getSpecialtyPathway(track.id)
        ? pathwayLessonIds(getSpecialtyPathway(track.id)!)
        : track.lessons.map((l) => l.id);
  const donePathway = pathwayIds.filter((id) => isLessonComplete(id)).length;

  return (
    <ScreenShell
      title={track.name}
      subtitle={track.nameAr}
      showBack
      onBack={() => navigation?.goBack()}
    >
      <Text style={styles.description}>{track.description}</Text>
      <Text style={styles.descriptionAr}>{track.descriptionAr}</Text>
      <Text style={styles.progress}>
        {donePathway} of {pathwayIds.length} pathway lessons completed · track quiz {totalQuestions}{' '}
        questions · track deck {totalCards} cards
      </Text>

      <SectionHeader title="Standards" />
      <View style={styles.chips}>
        {track.standards.map((standard) => (
          <Chip key={standard} label={standard} />
        ))}
      </View>

      {track.id === 'icu' ? (
        <>
          <SectionHeader title={`ICU Pathway — ${ICU_PATHWAY_STAGES.length} Stages`} />
          <Text style={styles.description}>
            The full critical-care pathway: {ICU_PATHWAY_LESSON_IDS.length} real lessons (Level 14
            Emergency, Trauma & Critical Care plus this track), ordered the way an ICU shift
            unfolds. Progress below is your real completed lessons.
          </Text>
          <Text style={styles.descriptionAr}>
            مسار العناية المركزة الكامل: {ICU_PATHWAY_LESSON_IDS.length} درساً حقيقياً (المستوى 14
            طوارئ وإصابات وعناية مركزة مع هذا المسار) مرتبة كما تسير وردية العناية. التقدم أسفله من
            دروسك المكتملة فعلياً.
          </Text>
          <Text style={styles.progress}>
            {ICU_PATHWAY_LESSON_IDS.filter((id) => isLessonComplete(id)).length} of{' '}
            {ICU_PATHWAY_LESSON_IDS.length} pathway lessons completed
          </Text>
          {nextIcuLesson(isLessonComplete) ? (
            <Button
              label={`Continue: ${nextIcuLesson(isLessonComplete)?.title}`}
              labelAr="تابع الدرس التالي في المسار"
              fullWidth
              onPress={() =>
                navigation?.navigate('LessonDetail', {
                  lessonId: nextIcuLesson(isLessonComplete)?.id ?? 'icu-01',
                })
              }
            />
          ) : (
            <Text style={styles.progress}>
              Pathway complete — every lesson done. أحسنت، أكملت المسار كله.
            </Text>
          )}
          {ICU_PATHWAY_STAGES.map((stage) => {
            const done = stage.lessons.filter((l) => isLessonComplete(l.id)).length;
            return (
              <View key={stage.id}>
                <SectionHeader title={`${stage.title} (${done}/${stage.lessons.length})`} />
                <Text style={styles.description}>{stage.goal}</Text>
                <Text style={styles.descriptionAr}>{stage.goalAr}</Text>
                {stage.lessons.map((lesson) => (
                  <LessonRow
                    key={lesson.id}
                    title={lesson.title}
                    subtitle={stage.titleAr}
                    progress={isLessonComplete(lesson.id) ? 1 : 0}
                    status={isLessonComplete(lesson.id) ? 'Completed' : 'Not Started'}
                    onPress={() => navigation?.navigate('LessonDetail', { lessonId: lesson.id })}
                  />
                ))}
              </View>
            );
          })}
          <SectionHeader title="ICU Practice & Tools" />
          {[
            {
              title: 'Simulation Lab',
              titleAr: 'مختبر المحاكاة',
              go: () => navigation?.navigate('SimulationLab'),
            },
            {
              title: 'Code Blue Simulation',
              titleAr: 'محاكاة الكود الأزرق',
              go: () => navigation?.navigate('CodeBlueSim'),
            },
            {
              title: 'Skills Lab',
              titleAr: 'مختبر المهارات',
              go: () => navigation?.navigate('SkillsLab'),
            },
            {
              title: 'Clinical Cases',
              titleAr: 'الحالات السريرية',
              go: () => navigation?.navigate('ClinicalCases'),
            },
            {
              title: 'Drug Reference — ICU medicines',
              titleAr: 'مرجع الأدوية',
              go: () => navigation?.navigate('DrugReference'),
            },
            {
              title: 'Diseases Library',
              titleAr: 'مكتبة الأمراض',
              go: () => navigation?.navigate('Diseases'),
            },
            {
              title: 'Exam Centre — Specialty mode',
              titleAr: 'مركز الامتحانات',
              go: () => navigation?.navigate('Exam', { mode: 'specialty' }),
            },
            {
              title: 'Clinical Coach',
              titleAr: 'المدرب السريري',
              go: () => navigation?.navigate('ClinicalCoach'),
            },
          ].map((tool) => (
            <Card key={tool.title} style={styles.rowCard} onPress={tool.go}>
              <Text style={styles.rowTitle}>{tool.title}</Text>
              <Text style={styles.rowAr}>{tool.titleAr}</Text>
              <Text style={styles.rowAction}>Open ›</Text>
            </Card>
          ))}
        </>
      ) : null}

      {track.id !== 'icu' && getSpecialtyPathway(track.id)
        ? (() => {
            const pathway = getSpecialtyPathway(track.id)!;
            const ids = pathwayLessonIds(pathway);
            const next = nextPathwayLesson(pathway, isLessonComplete);
            return (
              <>
                <SectionHeader title={`${pathway.name} — ${pathway.stages.length} Stages`} />
                <Text style={styles.description}>
                  The full {track.name} pathway: {ids.length} real lessons (this track plus the
                  matching curriculum lessons), ordered stage by stage. Progress below is your real
                  completed lessons.
                </Text>
                <Text style={styles.descriptionAr}>
                  {pathway.nameAr} الكامل: {ids.length} درساً حقيقياً (هذا المسار مع دروس المنهج
                  المرتبطة) مرتبة مرحلة بعد مرحلة. التقدم أسفله من دروسك المكتملة فعلياً.
                </Text>
                <Text style={styles.progress}>
                  {ids.filter((id) => isLessonComplete(id)).length} of {ids.length} pathway lessons
                  completed
                </Text>
                {next ? (
                  <Button
                    label={`Continue: ${next.title}`}
                    labelAr="تابع الدرس التالي في المسار"
                    fullWidth
                    onPress={() => navigation?.navigate('LessonDetail', { lessonId: next.id })}
                  />
                ) : (
                  <Text style={styles.progress}>
                    Pathway complete — every lesson done. أحسنت، أكملت المسار كله.
                  </Text>
                )}
                {pathway.stages.map((stage) => {
                  const done = stage.lessons.filter((l) => isLessonComplete(l.id)).length;
                  return (
                    <View key={stage.id}>
                      <SectionHeader title={`${stage.title} (${done}/${stage.lessons.length})`} />
                      <Text style={styles.description}>{stage.goal}</Text>
                      <Text style={styles.descriptionAr}>{stage.goalAr}</Text>
                      {stage.lessons.map((lesson) => (
                        <LessonRow
                          key={lesson.id}
                          title={lesson.title}
                          subtitle={stage.titleAr}
                          progress={isLessonComplete(lesson.id) ? 1 : 0}
                          status={isLessonComplete(lesson.id) ? 'Completed' : 'Not Started'}
                          onPress={() =>
                            navigation?.navigate('LessonDetail', { lessonId: lesson.id })
                          }
                        />
                      ))}
                    </View>
                  );
                })}
                <SectionHeader title={`${track.name} Practice & Tools`} />
                {[
                  {
                    title: 'Simulation Lab',
                    titleAr: 'مختبر المحاكاة',
                    go: () => navigation?.navigate('SimulationLab'),
                  },
                  {
                    title: 'Skills Lab',
                    titleAr: 'مختبر المهارات',
                    go: () => navigation?.navigate('SkillsLab'),
                  },
                  {
                    title: 'Clinical Cases',
                    titleAr: 'الحالات السريرية',
                    go: () => navigation?.navigate('ClinicalCases'),
                  },
                  {
                    title: 'Drug Reference',
                    titleAr: 'مرجع الأدوية',
                    go: () => navigation?.navigate('DrugReference'),
                  },
                  {
                    title: 'Diseases Library',
                    titleAr: 'مكتبة الأمراض',
                    go: () => navigation?.navigate('Diseases'),
                  },
                  {
                    title: 'Exam Centre — Specialty mode',
                    titleAr: 'مركز الامتحانات',
                    go: () => navigation?.navigate('Exam', { mode: 'specialty' }),
                  },
                  {
                    title: 'Clinical Coach',
                    titleAr: 'المدرب السريري',
                    go: () => navigation?.navigate('ClinicalCoach'),
                  },
                ].map((tool) => (
                  <Card key={tool.title} style={styles.rowCard} onPress={tool.go}>
                    <Text style={styles.rowTitle}>{tool.title}</Text>
                    <Text style={styles.rowAr}>{tool.titleAr}</Text>
                    <Text style={styles.rowAction}>Open ›</Text>
                  </Card>
                ))}
              </>
            );
          })()
        : null}

      <SectionHeader title={`Track intro lessons (${track.lessons.length})`} />
      {track.lessons.map((lesson) => (
        <LessonRow
          key={lesson.id}
          title={lesson.title}
          subtitle={`${lesson.subtitle} · ${lesson.durationMin} min`}
          progress={isLessonComplete(lesson.id) ? 1 : 0}
          status={isLessonComplete(lesson.id) ? 'Completed' : 'Not Started'}
          onPress={() => navigation?.navigate('LessonDetail', { lessonId: lesson.id })}
        />
      ))}

      <SectionHeader title={`Track quiz (${track.quizSets.length})`} />
      {track.quizSets.map((set) => {
        const best = quizBestScores[set.id];
        return (
          <Card
            key={set.id}
            style={styles.rowCard}
            onPress={() => navigation?.navigate('QuizRunner', { setId: set.id })}
          >
            <Text style={styles.rowTitle}>{set.title}</Text>
            {set.titleAr ? <Text style={styles.rowAr}>{set.titleAr}</Text> : null}
            <Text style={styles.rowMeta}>
              {set.questions.length} questions
              {best !== undefined ? ` · Best score: ${best}` : ' · Not attempted yet'}
            </Text>
            <Text style={styles.rowAction}>Start ›</Text>
          </Card>
        );
      })}

      <SectionHeader title={`Track flashcard deck (${track.decks.length})`} />
      {track.decks.map((deck) => {
        const mastery = flashcardMastery[deck.id];
        const ratio = mastery && mastery.total > 0 ? Math.min(1, mastery.known / mastery.total) : 0;
        return (
          <Card
            key={deck.id}
            style={styles.rowCard}
            onPress={() => navigation?.navigate('FlashcardDeck', { deckId: deck.id })}
          >
            <Text style={styles.rowTitle}>{deck.title}</Text>
            {deck.titleAr ? <Text style={styles.rowAr}>{deck.titleAr}</Text> : null}
            <Text style={styles.rowMeta}>
              {deck.cards.length} cards · {Math.round(ratio * 100)}% mastered
            </Text>
            <Text style={styles.rowAction}>Study ›</Text>
          </Card>
        );
      })}
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  description: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    lineHeight: 22,
  },
  descriptionAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: SPACING.sm,
  },
  progress: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    marginTop: SPACING.md,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  rowCard: {
    marginBottom: SPACING.sm,
  },
  rowTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
  },
  rowAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    marginTop: SPACING.xxs,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  rowMeta: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    marginTop: SPACING.sm,
  },
  rowAction: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    marginTop: SPACING.sm,
  },
});
