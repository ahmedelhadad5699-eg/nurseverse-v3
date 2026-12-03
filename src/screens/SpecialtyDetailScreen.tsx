import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { NavigationProp, RouteProp } from '@react-navigation/native';
import type { RootStackParamList, TabParamList } from '../navigation/types';
import { getSpecialtyTrack } from '../data/specialties';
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

  const doneLessons = track.lessons.filter((l) => isLessonComplete(l.id)).length;
  const totalCards = track.decks.reduce((n, d) => n + d.cards.length, 0);
  const totalQuestions = track.quizSets.reduce((n, s) => n + s.questions.length, 0);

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
        {doneLessons} of {track.lessons.length} lessons completed · {totalQuestions} questions ·{' '}
        {totalCards} cards
      </Text>

      <SectionHeader title="Standards" />
      <View style={styles.chips}>
        {track.standards.map((standard) => (
          <Chip key={standard} label={standard} />
        ))}
      </View>

      <SectionHeader title={`Lessons (${track.lessons.length})`} />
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

      <SectionHeader title={`Quizzes (${track.quizSets.length})`} />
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

      <SectionHeader title={`Flashcards (${track.decks.length})`} />
      {track.decks.map((deck) => {
        const mastery = flashcardMastery[deck.id];
        const ratio =
          mastery && mastery.total > 0 ? Math.min(1, mastery.known / mastery.total) : 0;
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
    marginTop: SPACING.sm,
  },
  progress: {
    color: COLORS.cyan,
    fontSize: 13,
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
    fontSize: 15,
    fontWeight: '700',
  },
  rowAr: {
    color: COLORS.muted,
    fontSize: 13,
    marginTop: 2,
    textAlign: 'right',
  },
  rowMeta: {
    color: COLORS.muted,
    fontSize: 13,
    marginTop: 6,
  },
  rowAction: {
    color: COLORS.cyan,
    fontSize: 13,
    fontWeight: '700',
    marginTop: SPACING.sm,
  },
});
