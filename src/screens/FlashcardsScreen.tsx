import React, { useMemo } from 'react';
import { Pressable, Text, View } from 'react-native';
import type { NavigationProp } from '@react-navigation/native';
import type { RootStackParamList, TabParamList } from '../navigation/types';
import { DECK_INDEX, LESSON_INDEX } from '../data/lessonIndex';
import { useProgress } from '../state/ProgressContext';
import { dayString, dueCards, dueReviewedOutsideDecks } from '../agents/studyCoach';
import PageShell from '../ui/PageShell';
import { Glass, UI } from '../ui/kit2';
import { COLORS, FONT_SIZE, SPACING, useResponsive } from '../theme';
import { flashcardLayout } from '../components/flashcardLayout';
import Button from '../components/Button';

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
  const { width, fontScale } = useResponsive();
  const layout = flashcardLayout(width, fontScale);
  // 320dp / large text: tighter card padding, stacked deck header —
  // the title + "N cards" row squeezed both sides until text clipped.
  const pad = layout.cardPadding;
  const today = dayString(new Date());

  const dueByDeck = useMemo(() => {
    const counts = new Map<string, number>();
    for (const deck of DECK_INDEX) {
      counts.set(deck.id, dueCards([deck], cardReviews, today).length);
    }
    return counts;
  }, [cardReviews, today]);
  const totalDue = useMemo(
    () =>
      Array.from(dueByDeck.values()).reduce((sum, n) => sum + n, 0) +
      dueReviewedOutsideDecks(DECK_INDEX, cardReviews, today),
    [dueByDeck, cardReviews, today],
  );

  return (
    <PageShell
      title="Flashcards"
      subtitle="Flip each card, then grade your recall — Again, Hard, Good or Easy. The schedule adapts to every grade."
      navigation={navigation}
      current="Flashcards"
    >
      <Glass style={{ padding: pad, marginBottom: SPACING.md }}>
        <Text style={{ color: COLORS.cyan, fontSize: FONT_SIZE.md, fontWeight: '800' }}>
          {totalDue > 0
            ? `${totalDue} card${totalDue === 1 ? '' : 's'} due or new today`
            : 'Nothing due today'}
        </Text>
        <Text style={{ color: UI.muted, fontSize: FONT_SIZE.sm, marginTop: SPACING.xs }}>
          {totalDue > 0
            ? 'Due cards come back exactly when you are about to forget them. Open a deck and tap Review due.'
            : 'Every reviewed card is scheduled for a later day. Study a full deck any time.'}
        </Text>
      </Glass>

      <Glass style={{ padding: pad, marginBottom: SPACING.md }}>
        <Text style={{ color: UI.text, fontSize: FONT_SIZE.md, fontWeight: '800' }}>
          {`Every lesson has its own deck — ${LESSON_INDEX.length} lessons`}
        </Text>
        <Text style={{ color: UI.muted, fontSize: FONT_SIZE.sm, marginTop: SPACING.xs }}>
          Open any lesson and tap “Flashcards from this lesson”: cards are built from that lesson’s
          own bilingual key points and clinical case (self-check, escalation, mistakes and care
          steps) and join the same review schedule.
        </Text>
        <Text
          style={{
            color: UI.muted,
            fontSize: FONT_SIZE.sm,
            marginTop: SPACING.xs,
            textAlign: 'right',
          }}
        >
          كل درس له مجموعة بطاقاته من نقاطه الأساسية وحالته السريرية — افتح الدرس واضغط زر البطاقات.
        </Text>
      </Glass>

      {DECK_INDEX.map((deck) => {
        const mastery = flashcardMastery[deck.id];
        const ratio = mastery && mastery.total > 0 ? Math.min(1, mastery.known / mastery.total) : 0;
        const due = dueByDeck.get(deck.id) ?? 0;
        return (
          <Glass key={deck.id} style={{ padding: pad, marginBottom: SPACING.md }}>
            <Pressable
              onPress={() => navigation?.navigate('FlashcardDeck', { deckId: deck.id })}
              accessibilityRole="button"
              accessibilityLabel={`${deck.title} deck, ${deck.cards.length} cards, ${mastery && mastery.total > 0 ? `${Math.round(ratio * 100)}% recalled on your last full run` : 'not studied yet'}`}
            >
              <View
                style={{
                  flexDirection: layout.deckHeaderDirection,
                  justifyContent: 'space-between',
                  gap: layout.stacked ? SPACING.xs : SPACING.md,
                  minWidth: 0,
                }}
              >
                <View style={{ flex: layout.stacked ? undefined : 1, minWidth: 0, flexShrink: 1 }}>
                  <Text style={{ color: UI.text, fontSize: FONT_SIZE.md, fontWeight: '800' }}>
                    {deck.title}
                  </Text>
                  <Text style={{ color: UI.muted, fontSize: FONT_SIZE.sm, marginTop: SPACING.xs }}>
                    {deck.description}
                  </Text>
                </View>
                <Text
                  style={{
                    color: COLORS.cyan,
                    fontSize: FONT_SIZE.sm,
                    fontWeight: '800',
                    flexShrink: 1,
                    minWidth: 0,
                  }}
                >
                  {deck.cards.length} cards
                </Text>
              </View>
              {/* Decorative bar: the % is in the button label and the text
                  below; a progressbar nested in a button is unreachable. */}
              <View
                style={{
                  height: 6,
                  borderRadius: 3,
                  backgroundColor: COLORS.glass3,
                  marginTop: SPACING.md,
                  overflow: 'hidden',
                }}
                accessible={false}
                importantForAccessibility="no-hide-descendants"
              >
                <View
                  style={{
                    width: `${Math.round(ratio * 100)}%`,
                    height: '100%',
                    backgroundColor: COLORS.cyan,
                  }}
                />
              </View>
              <Text style={{ color: UI.muted, fontSize: FONT_SIZE.sm, marginTop: SPACING.sm }}>
                {mastery && mastery.total > 0
                  ? `${Math.round(ratio * 100)}% recalled on your last full run (${mastery.known}/${mastery.total})`
                  : 'Not studied yet — your first full run sets the baseline.'}
              </Text>
            </Pressable>
            {due > 0 ? (
              <Button
                variant="secondary"
                fullWidth
                label={`Review ${due} due/new card${due === 1 ? '' : 's'}`}
                onPress={() =>
                  navigation?.navigate('FlashcardDeck', { deckId: deck.id, reviewOnly: true })
                }
                accessibilityLabel={`Review ${due} due or new cards in ${deck.title}`}
                style={{ marginTop: SPACING.md }}
              />
            ) : (
              <Text style={{ color: UI.muted, fontSize: FONT_SIZE.sm, marginTop: SPACING.md }}>
                No cards due in this deck today.
              </Text>
            )}
          </Glass>
        );
      })}
    </PageShell>
  );
}
