import React, { useEffect, useMemo, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import { getDeckById } from '../data/catalog';
import { useProgress } from '../state/ProgressContext';
import { dayString, dueCards } from '../agents/studyCoach';
import { COLORS, FONT_SIZE, SPACING, sharedStyles } from '../theme';
import Card from '../components/Card';
import EmptyState from '../components/EmptyState';
import FlashcardView from '../components/FlashcardView';
import ScreenShell from '../components/ScreenShell';
import { hasCardAudio, playCardAudio } from '../utils/playCardAudio';

type FlashcardDeckScreenProps = {
  navigation?: NativeStackScreenProps<RootStackParamList, 'FlashcardDeck'>['navigation'];
  route?: NativeStackScreenProps<RootStackParamList, 'FlashcardDeck'>['route'];
};

export default function FlashcardDeckScreen({ navigation, route }: FlashcardDeckScreenProps) {
  const { setFlashcardMastery, cardReviews, recordCardReview } = useProgress();
  const deckId: string | undefined = route?.params?.deckId;
  const reviewOnly = route?.params?.reviewOnly === true;
  const deck = deckId ? getDeckById(deckId) : undefined;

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

  const handleMark = (knewIt: boolean) => {
    if (!card) return;
    // Advance this card's spaced-repetition schedule (Study Coach).
    recordCardReview(card.id, knewIt);
    if (knewIt) setKnown((prev) => prev + 1);
    else setLearning((prev) => prev + 1);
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
          <Text style={styles.resultTitle}>
            {reviewOnly ? 'Review complete!' : 'Deck complete!'}
          </Text>
          <Text style={styles.resultScore}>
            {known} known · {learning} still learning
          </Text>
          <Text style={styles.resultText}>
            {reviewOnly
              ? 'Cards you missed are due again today; the ones you knew return on their scheduled day. The Study Coach keeps the schedule for you.'
              : total === 0
                ? 'This deck is empty.'
                : `You knew ${known} of ${total} cards. Review the "still learning" cards again tomorrow for the best retention.`}
          </Text>
          <TouchableOpacity style={sharedStyles.primaryButton} onPress={handleRestart}>
            <Text style={sharedStyles.primaryButtonText}>Study again</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[sharedStyles.outlineButton, styles.backButton]}
            onPress={() => navigation?.goBack()}
          >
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
      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
      </View>

      <FlashcardView
        key={`${deckId}-${index}`}
        front={card.front}
        frontSub={card.frontAr}
        back={card.back}
        backSub={card.backAr}
      />

      {hasCardAudio(card.id) ? (
        <TouchableOpacity
          style={[sharedStyles.outlineButton, { marginBottom: SPACING.md }]}
          onPress={() => {
            void playCardAudio(card.id);
          }}
          accessibilityLabel="Listen to the German"
        >
          <Text style={sharedStyles.outlineButtonText}>🔊 Listen · استمع</Text>
        </TouchableOpacity>
      ) : null}

      <View style={styles.actions}>
        <TouchableOpacity
          style={[sharedStyles.outlineButton, styles.actionButton]}
          onPress={() => handleMark(false)}
        >
          <Text style={sharedStyles.outlineButtonText}>Still learning</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[sharedStyles.primaryButton, styles.actionButton]}
          onPress={() => handleMark(true)}
        >
          <Text style={sharedStyles.primaryButtonText}>I knew it</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.hint}>Flip the card first, then mark how well you knew it.</Text>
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
    gap: SPACING.sm,
    marginTop: SPACING.lg,
  },
  actionButton: {
    flex: 1,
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
