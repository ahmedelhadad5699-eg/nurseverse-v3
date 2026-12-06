import React from 'react';
import { Pressable, Text, View } from 'react-native';
import type { NavigationProp } from '@react-navigation/native';
import type { RootStackParamList, TabParamList } from '../navigation/types';
import { DECK_INDEX } from '../data/catalog-index';
import { useProgress } from '../state/ProgressContext';
import PageShell from '../ui/PageShell';
import { Glass, UI } from '../ui/kit2';
import { COLORS } from '../theme';

type AppNavigation = NavigationProp<RootStackParamList & TabParamList>;

interface FlashcardsScreenProps {
  navigation?: AppNavigation;
}

export default function FlashcardsScreen({ navigation }: FlashcardsScreenProps) {
  const { flashcardMastery } = useProgress();

  return (
    <PageShell
      title="Flashcards"
      subtitle="Tap a deck to study. Flip each card, then mark whether you knew it."
      navigation={navigation}
      current="Flashcards"
    >
      {DECK_INDEX.map((deck) => {
        const mastery = flashcardMastery[deck.id];
        const ratio = mastery && mastery.total > 0 ? Math.min(1, mastery.known / mastery.total) : 0;
        return (
          <Pressable
            key={deck.id}
            onPress={() => navigation?.navigate('FlashcardDeck', { deckId: deck.id })}
            accessibilityRole="button"
            accessibilityLabel={`${deck.title} deck`}
            style={{ marginBottom: 10 }}
          >
            <Glass style={{ padding: 14 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 10 }}>
                <View style={{ flex: 1 }}>
                  <Text style={{ color: UI.text, fontSize: 16, fontWeight: '800' }}>{deck.title}</Text>
                  <Text style={{ color: UI.muted, fontSize: 13, lineHeight: 19, marginTop: 3 }}>{deck.description}</Text>
                </View>
                <Text style={{ color: COLORS.cyan, fontSize: 13, fontWeight: '800' }}>{deck.cards.length} cards</Text>
              </View>
              <View style={{ height: 6, borderRadius: 3, backgroundColor: COLORS.glass3, marginTop: 12, overflow: 'hidden' }}>
                <View style={{ width: `${Math.round(ratio * 100)}%`, height: '100%', backgroundColor: COLORS.cyan }} />
              </View>
              <Text style={{ color: UI.muted, fontSize: 12, marginTop: 6 }}>{Math.round(ratio * 100)}% mastered</Text>
            </Glass>
          </Pressable>
        );
      })}
    </PageShell>
  );
}
