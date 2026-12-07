import React, { useEffect, useMemo, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import { DECK_INDEX } from '../data/catalog-index';
import { useProgress } from '../state/ProgressContext';
import { dayString, dueCards } from '../agents/studyCoach';
import type { RecallGrade } from '../engine/pedagogy';
import { COLORS, FONT_SIZE, SPACING, sharedStyles } from '../theme';
import Card from '../components/Card';
import EmptyState from '../components/EmptyState';
import FlashcardView from '../components/FlashcardView';
import ScreenShell from '../components/ScreenShell';

const GRADE_BUTTONS: {
  grade: RecallGrade;
  label: string;
  meaning: string;
  primary?: boolean;
}[] = [
  { grade: 'again', label: 'Again', meaning: 'could not recall · today' },
  { grade: 'hard', label: 'Hard', meaning: 'recalled with effort' },
  { grade: 'good', label: 'Good', meaning: 'recalled normally', primary: true },
  { grade: 'easy', label: 'Easy', meaning: 'instant recall' },
];

type FlashcardDeckScreenProps = {
  navigation?: NativeStackScreenProps<RootStackParamList, 'FlashcardDeck'>['navigation'];
  route?: NativeStackScreenProps<RootStackParamList, 'FlashcardDeck'>['route'];
};

export default function FlashcardDeckScreen({ navigation, route }: FlashcardDeckScreenProps) {
  const { setFlashcardMastery, cardReviews, recordCardReviewGrade } = useProgress();
  const deckId: string | undefined = route?.params?.deckId;
  const reviewOnly = route?.params?.reviewOnly === true;
  const deck = deckId ? DECK_INDEX.find((item) => item.id === deckId) : undefined;

  const [index, setIndex] = useState(0);
  const [known, setKnown] = useState(0);
  const [learning, setLearning] = useState(0);
  const [done, setDone] = useState(false);

  const today = dayString(new Date());
  // Review mode studies only the cards the Study Coach says are due.
  const cards = useMemo(() => {
    if (!deck) return [];
    if (!reviewOnly) return deck.cards;
    return dueCards([deck], cardReviews, today).map((d) => d.card);
  }, [deck, reviewOnly, cardReviews, today]);
  const total = cards.length;

  // Record mastery in progress state once the deck is finished.
  // Review mode only reschedules cards — it must not overwrite the
  // deck's full-run mastery numbers.
  useEffect(() => {
    if (done && deckId && total > 0 && !reviewOnly) {
      setFlashcardMastery(deckId, { known, total });
    }
  }, [done, deckId, known, total, reviewOnly, setFlashcardMastery]);

  if (!deck) {
    return (
      <ScreenShell title="Flashcards" showBack onBack={() => navigation?.goBack()}>
        <EmptyState
          title="Deck not found"
          message="This flashcard deck is not available."
          actionLabel="Back to decks"
          onAction={() => navigation?.goBack()}
        />
      </ScreenShell>
    );
  }

  if (reviewOnly && total === 0) {
    return (
      <ScreenShell title={deck.title} showBack onBack={() => navigation?.goBack()}>
        <EmptyState
          title="All caught up"
          message="No cards are due for review in this deck right now. Come back tomorrow — the Study Coach schedules the next review."
          actionLabel="Back to decks"
          onAction={() => navigation?.goBack()}
        />
      </ScreenShell>
    );
  }

  const card = cards[index];
  const reviewed = known + learning;
  const progress = total === 0 ? 0 : reviewed / total;

  const handleMark = (grade: RecallGrade) => {
    if (!card) return;
    // Graded retrieval practice: the schedule reacts to how hard
    // recall was (Again/Hard/Good/Easy), not just knew-it or not.
    recordCardReviewGrade(card.id, grade);
    if (grade === 'again') setLearning((prev) => prev + 1);
    else setKnown((prev) => prev + 1);
    if (index + 1 >= total) {
      setDone(true);
    } else {
      setIndex((prev) => prev + 1);
    }
  };

  const handleRestart = () => {
    setIndex(0);
    setKnown(0);
    setLearning(0);
    setDone(false);
  };

  if (done) {
    return (
      <ScreenShell title={deck.title} showBack onBack={() => navigation?.goBack?.()}>
        <Card style={styles.resultCard}>
          <Text style={styles.resultTitle} accessibilityLiveRegion="polite">
            {reviewOnly ? 'Review complete!' : 'Deck complete!'}
          </Text>
          <Text style={styles.resultScore} accessibilityLiveRegion="polite">
            {known} known · {learning} still learning
          </Text>
          <Text style={styles.resultText}>
            {reviewOnly
              ? 'Cards you missed are due again today; the ones you knew return on their scheduled day. The Study Coach keeps the schedule for you.'
              : total === 0
                ? 'This deck is empty.'
                : `You recalled ${known} of ${total} cards. Cards graded Again are due again today; Hard, Good and Easy return on their scheduled day.`}
          </Text>
          <TouchableOpacity style={sharedStyles.primaryButton} onPress={handleRestart} accessibilityRole="button">
            <Text style={sharedStyles.primaryButtonText}>Study again</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[sharedStyles.outlineButton, styles.backButton]}
            onPress={() => navigation?.goBack()} accessibilityRole="button">
            <Text style={sharedStyles.outlineButtonText}>Back to decks</Text>
          </TouchableOpacity>
        </Card>
      </ScreenShell>
    );
  }

  return (
    <ScreenShell
      title={deck.title}
      subtitle={
        reviewOnly
          ? `Review mode · Card ${index + 1} of ${total} due · ${known} known · ${learning} still learning`
          : `Card ${index + 1} of ${total} · ${known} known · ${learning} still learning`
      }
      showBack
      onBack={() => navigation?.goBack()}
    >
      <View style={styles.progressTrack} accessible accessibilityRole="progressbar" accessibilityLabel="Flashcard deck progress" accessibilityValue={{ min: 0, max: total, now: index + 1, text: `Card ${index + 1} of ${total}` }}>
        <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
      </View>

      <FlashcardView
        key={`${deckId}-${index}`}
        front={card.front}
        frontSub={card.frontAr}
        back={card.back}
        backSub={card.backAr}
      />

      <View style={styles.actions}>
        {GRADE_BUTTONS.map((button) => (
          <TouchableOpacity
            key={button.grade}
            style={[
              button.primary ? sharedStyles.primaryButton : sharedStyles.outlineButton,
              styles.actionButton,
            ]}
            onPress={() => handleMark(button.grade)}
            accessibilityRole="button"
            accessibilityLabel={`${button.label} — ${button.meaning}`}
          >
            <Text
              style={
                button.primary
                  ? sharedStyles.primaryButtonText
                  : sharedStyles.outlineButtonText
              }
            >
              {button.label}
            </Text>
            <Text style={button.primary ? styles.gradeSubPrimary : styles.gradeSub}>
              {button.meaning}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      <Text style={styles.hint}>
        Flip the card first, then grade your recall honestly — the schedule adapts to each grade.
      </Text>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  progressTrack: {
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.surface3,
    overflow: 'hidden',
    marginBottom: SPACING.md,
  },
  progressFill: {
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.cyan,
  },
  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginTop: SPACING.lg,
  },
  actionButton: {
    flexGrow: 1,
    flexBasis: '47%',
    minHeight: 52,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gradeSub: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.xs,
    marginTop: 2,
    textAlign: 'center',
  },
  gradeSubPrimary: {
    color: COLORS.onCyan,
    fontSize: FONT_SIZE.xs,
    marginTop: 2,
    textAlign: 'center',
  },
  hint: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    textAlign: 'center',
    marginTop: SPACING.md,
  },
  resultCard: {
    alignItems: 'center',
    paddingVertical: SPACING.xxl,
  },
  resultTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.xl,
    fontWeight: '800',
  },
  resultScore: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.lg,
    fontWeight: '800',
    marginTop: SPACING.sm,
  },
  resultText: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.md,
    lineHeight: 22,
    textAlign: 'center',
    marginVertical: SPACING.md,
  },
  backButton: {
    marginTop: SPACING.sm,
  },
});
