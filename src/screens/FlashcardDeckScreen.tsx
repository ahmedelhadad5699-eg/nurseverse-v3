import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import { FLASHCARD_DECKS } from '../data/flashcards';
import { useProgress } from '../state/ProgressContext';
import { COLORS, FONT_SIZE, SPACING, sharedStyles } from '../theme';
import Card from '../components/Card';
import EmptyState from '../components/EmptyState';
import FlashcardView from '../components/FlashcardView';
import ScreenShell from '../components/ScreenShell';

type FlashcardDeckScreenProps = {
  navigation?: NativeStackScreenProps<RootStackParamList, 'FlashcardDeck'>['navigation'];
  route?: NativeStackScreenProps<RootStackParamList, 'FlashcardDeck'>['route'];
};

export default function FlashcardDeckScreen({ navigation, route }: FlashcardDeckScreenProps) {
  const { setFlashcardMastery } = useProgress();
  const deckId: string | undefined = route?.params?.deckId;
  const deck = deckId ? FLASHCARD_DECKS.find((d) => d.id === deckId) : undefined;

  const [index, setIndex] = useState(0);
  const [known, setKnown] = useState(0);
  const [learning, setLearning] = useState(0);
  const [done, setDone] = useState(false);

  const total = deck?.cards.length ?? 0;

  // Record mastery in progress state once the deck is finished.
  useEffect(() => {
    if (done && deckId && total > 0) {
      setFlashcardMastery(deckId, { known, total });
    }
  }, [done, deckId, known, total, setFlashcardMastery]);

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

  const card = deck.cards[index];
  const reviewed = known + learning;
  const progress = total === 0 ? 0 : reviewed / total;

  const handleMark = (knewIt: boolean) => {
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
          <Text style={styles.resultTitle}>Deck complete!</Text>
          <Text style={styles.resultScore}>
            {known} known · {learning} still learning
          </Text>
          <Text style={styles.resultText}>
            {total === 0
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
      subtitle={`Card ${index + 1} of ${total} · ${known} known · ${learning} still learning`}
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
