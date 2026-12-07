import React, { useMemo } from 'react';
import { Pressable, Text, View } from 'react-native';
import type { NavigationProp } from '@react-navigation/native';
import type { RootStackParamList, TabParamList } from '../navigation/types';
import { DECK_INDEX } from '../data/catalog-index';
import { useProgress } from '../state/ProgressContext';
import { dayString, dueCards } from '../agents/studyCoach';
import PageShell from '../ui/PageShell';
import { Glass, UI } from '../ui/kit2';
import { COLORS } from '../theme';

type AppNavigation = NavigationProp<RootStackParamList & TabParamList>;

interface FlashcardsScreenProps {
  navigation?: AppNavigation;
}

/**
 * Flashcard decks with their real spaced-repetition state: how many
 * cards are due (or still new) in each deck today, with a direct
 * entry into review mode. Mastery % is the learner's last full-deck
 * run — a deck never studied says so instead of showing 0%.
 */
export default function FlashcardsScreen({ navigation }: FlashcardsScreenProps) {
  const { flashcardMastery, cardReviews } = useProgress();
  const today = dayString(new Date());

  const dueByDeck = useMemo(() => {
    const counts = new Map<string, number>();
    for (const deck of DECK_INDEX) {
      counts.set(deck.id, dueCards([deck], cardReviews, today).length);
    }
    return counts;
  }, [cardReviews, today]);
  const totalDue = useMemo(
    () => Array.from(dueByDeck.values()).reduce((sum, n) => sum + n, 0),
    [dueByDeck],
  );

  return (
    <PageShell
      title="Flashcards"
      subtitle="Flip each card, then grade your recall — Again, Hard, Good or Easy. The schedule adapts to every grade."
      navigation={navigation}
      current="Flashcards"
    >
      <Glass style={{ padding: 14, marginBottom: 12 }}>
        <Text style={{ color: COLORS.cyan, fontSize: 16, fontWeight: '800' }}>
          {totalDue > 0
            ? `${totalDue} card${totalDue === 1 ? '' : 's'} due or new today`
            : 'Nothing due today'}
        </Text>
        <Text style={{ color: UI.muted, fontSize: 13, lineHeight: 19, marginTop: 3 }}>
          {totalDue > 0
            ? 'Due cards come back exactly when you are about to forget them. Open a deck and tap Review due.'
            : 'Every reviewed card is scheduled for a later day. Study a full deck any time.'}
        </Text>
      </Glass>

      {DECK_INDEX.map((deck) => {
        const mastery = flashcardMastery[deck.id];
        const ratio = mastery && mastery.total > 0 ? Math.min(1, mastery.known / mastery.total) : 0;
        const due = dueByDeck.get(deck.id) ?? 0;
        return (
          <Glass key={deck.id} style={{ padding: 14, marginBottom: 10 }}>
            <Pressable
              onPress={() => navigation?.navigate('FlashcardDeck', { deckId: deck.id })}
              accessibilityRole="button"
              accessibilityLabel={`${deck.title} deck, ${deck.cards.length} cards`}
            >
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 10 }}>
                <View style={{ flex: 1 }}>
                  <Text style={{ color: UI.text, fontSize: 16, fontWeight: '800' }}>{deck.title}</Text>
                  <Text style={{ color: UI.muted, fontSize: 13, lineHeight: 19, marginTop: 3 }}>{deck.description}</Text>
                </View>
                <Text style={{ color: COLORS.cyan, fontSize: 13, fontWeight: '800' }}>{deck.cards.length} cards</Text>
              </View>
              <View
                style={{ height: 6, borderRadius: 3, backgroundColor: COLORS.glass3, marginTop: 12, overflow: 'hidden' }}
                accessible
                accessibilityRole="progressbar"
                accessibilityLabel={`${deck.title} last full run`}
                accessibilityValue={{ min: 0, max: 100, now: Math.round(ratio * 100) }}
              >
                <View style={{ width: `${Math.round(ratio * 100)}%`, height: '100%', backgroundColor: COLORS.cyan }} />
              </View>
              <Text style={{ color: UI.muted, fontSize: 12, marginTop: 6 }}>
                {mastery && mastery.total > 0
                  ? `${Math.round(ratio * 100)}% recalled on your last full run (${mastery.known}/${mastery.total})`
                  : 'Not studied yet — your first full run sets the baseline.'}
              </Text>
            </Pressable>
            {due > 0 ? (
              <Pressable
                onPress={() =>
                  navigation?.navigate('FlashcardDeck', { deckId: deck.id, reviewOnly: true })
                }
                accessibilityRole="button"
                accessibilityLabel={`Review ${due} due or new cards in ${deck.title}`}
                style={{
                  marginTop: 12,
                  minHeight: 44,
                  borderRadius: 12,
                  borderWidth: 1,
                  borderColor: COLORS.border,
                  backgroundColor: COLORS.cyanDim,
                  alignItems: 'center',
                  justifyContent: 'center',
                  paddingHorizontal: 12,
                }}
              >
                <Text style={{ color: COLORS.cyan, fontSize: 14, fontWeight: '800' }}>
                  {`Review ${due} due/new card${due === 1 ? '' : 's'}`}
                </Text>
              </Pressable>
            ) : (
              <Text style={{ color: UI.muted, fontSize: 12, marginTop: 10 }}>
                No cards due in this deck today.
              </Text>
            )}
          </Glass>
        );
      })}
    </PageShell>
  );
}
