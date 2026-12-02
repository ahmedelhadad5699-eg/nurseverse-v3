import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { NavigationProp } from '@react-navigation/native';
import type { RootStackParamList, TabParamList } from '../navigation/types';
import { FLASHCARD_DECKS } from '../data/flashcards';
import { useProgress } from '../state/ProgressContext';
import { COLORS, FONT_SIZE, SPACING } from '../theme';
import Card from '../components/Card';
import ScreenShell from '../components/ScreenShell';

type AppNavigation = NavigationProp<RootStackParamList & TabParamList>;

interface FlashcardsScreenProps {
  navigation?: AppNavigation;
}

export default function FlashcardsScreen({ navigation }: FlashcardsScreenProps) {
  const { flashcardMastery } = useProgress();

  return (
    <ScreenShell
      title="Flashcards"
      subtitle="Tap a deck to study. Flip each card, then mark whether you knew it."
      showBack
      onBack={() => navigation?.goBack()}
    >
      {FLASHCARD_DECKS.map((deck) => {
        const mastery = flashcardMastery[deck.id];
        const ratio =
          mastery && mastery.total > 0 ? Math.min(1, mastery.known / mastery.total) : 0;
        return (
          <Card
            key={deck.id}
            style={styles.deckCard}
            onPress={() => navigation?.navigate('FlashcardDeck', { deckId: deck.id })}
          >
            <View style={styles.topRow}>
              <View style={styles.textWrap}>
                <Text style={styles.title}>{deck.title}</Text>
                <Text style={styles.sub}>{deck.description}</Text>
              </View>
              <Text style={styles.count}>{deck.cards.length} cards</Text>
            </View>
            <View style={styles.barTrack}>
              <View style={[styles.barFill, { width: `${Math.round(ratio * 100)}%` }]} />
            </View>
            <Text style={styles.mastery}>{Math.round(ratio * 100)}% mastered</Text>
          </Card>
        );
      })}
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  deckCard: {
    marginBottom: SPACING.md,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  textWrap: {
    flex: 1,
    marginRight: SPACING.md,
  },
  title: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
  },
  sub: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    marginTop: 4,
    lineHeight: 19,
  },
  count: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
  },
  barTrack: {
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.surface3,
    marginTop: SPACING.md,
    overflow: 'hidden',
  },
  barFill: {
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.cyan,
  },
  mastery: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.xs,
    marginTop: SPACING.xs,
  },
});
