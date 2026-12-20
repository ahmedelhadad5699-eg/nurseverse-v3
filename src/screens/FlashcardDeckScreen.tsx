import React, { useEffect, useMemo, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import { DECK_INDEX } from '../data/lessonIndex';
import { lessonFlashcardDeck, lessonIdFromDeckId } from '../data/lessonFlashcards';
import type { FlashcardDeck } from '../data/types';
import { loadLesson } from '../content/repository';
import { useProgress } from '../state/ProgressContext';
import { dayString, dueCards } from '../agents/studyCoach';
import type { RecallGrade } from '../engine/pedagogy';
import { COLORS, FONT_SIZE, SPACING, sharedStyles, useResponsive } from '../theme';
import { flashcardLayout } from '../components/flashcardLayout';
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
  const { width, fontScale } = useResponsive();
  const layout = flashcardLayout(width, fontScale);
  const deckId: string | undefined = route?.params?.deckId;
  const reviewOnly = route?.params?.reviewOnly === true;
  const staticDeck = deckId ? DECK_INDEX.find((item) => item.id === deckId) : undefined;
  // Phase 21: lesson-derived decks (`lesson:<lessonId>`) are built at
  // open time from the lesson's own bilingual key points, loaded from
  // the same content chunk as the lesson screen — no bundle growth.
  const [lessonDeck, setLessonDeck] = useState<FlashcardDeck | undefined>(undefined);
  const [lessonDeckLoading, setLessonDeckLoading] = useState(false);
  useEffect(() => {
    const lessonId = deckId ? lessonIdFromDeckId(deckId) : null;
    if (!lessonId || staticDeck) return;
    let cancelled = false;
    setLessonDeckLoading(true);
    loadLesson(lessonId)
      .then((lesson) => {
        if (!cancelled && lesson) setLessonDeck(lessonFlashcardDeck(lesson).deck);
      })
      .catch(() => undefined)
      .finally(() => {
        if (!cancelled) setLessonDeckLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [deckId, staticDeck]);
  const deck = staticDeck ?? lessonDeck;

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
          title={lessonDeckLoading ? 'Loading flashcards…' : 'Deck not found'}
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

  if (total === 0) {
    return (
      <ScreenShell title={deck.title} showBack onBack={() => navigation?.goBack()}>
        <EmptyState
          title="No cards yet"
          message="This lesson has no bilingual key points to turn into flashcards yet."
          actionLabel="Back"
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
          <TouchableOpacity
            style={[sharedStyles.primaryButton, styles.resultButton]}
            onPress={handleRestart}
            accessibilityRole="button"
          >
            <Text style={[sharedStyles.primaryButtonText, styles.gradeLabel]}>Study again</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[sharedStyles.outlineButton, styles.resultButton, styles.backButton]}
            onPress={() => navigation?.goBack()}
            accessibilityRole="button"
          >
            <Text style={[sharedStyles.outlineButtonText, styles.gradeLabel]}>Back to decks</Text>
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
      <View
        style={styles.progressTrack}
        accessible
        accessibilityRole="progressbar"
        accessibilityLabel="Flashcard deck progress"
        accessibilityValue={{
          min: 0,
          max: total,
          now: index + 1,
          text: `Card ${index + 1} of ${total}`,
        }}
      >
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
              { flexBasis: layout.gradeBasis, paddingHorizontal: layout.gradePaddingHorizontal },
            ]}
            onPress={() => handleMark(button.grade)}
            accessibilityRole="button"
            accessibilityLabel={`${button.label} — ${button.meaning}`}
          >
            <Text
              style={[
                button.primary ? sharedStyles.primaryButtonText : sharedStyles.outlineButtonText,
                styles.gradeLabel,
              ]}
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
    width: '100%',
    minWidth: 0,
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
    width: '100%',
    minWidth: 0,
  },
  actionButton: {
    // flexBasis/paddingHorizontal from flashcardLayout: 47% 2x2 on
    // roomy screens, 100% stacked at 320dp / large text so the grade
    // meaning wraps inside the button instead of clipping.
    flexGrow: 1,
    flexShrink: 1,
    minWidth: 0,
    maxWidth: '100%',
    minHeight: 52,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gradeLabel: {
    textAlign: 'center',
    alignSelf: 'stretch',
    flexShrink: 1,
    minWidth: 0,
  },
  resultButton: {
    alignSelf: 'stretch',
    width: '100%',
    minWidth: 0,
    maxWidth: '100%',
  },
  gradeSub: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.xs,
    marginTop: SPACING.xxs,
    textAlign: 'center',
    alignSelf: 'stretch',
    flexShrink: 1,
    minWidth: 0,
  },
  gradeSubPrimary: {
    color: COLORS.onCyan,
    fontSize: FONT_SIZE.xs,
    marginTop: SPACING.xxs,
    textAlign: 'center',
    alignSelf: 'stretch',
    flexShrink: 1,
    minWidth: 0,
  },
  hint: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    textAlign: 'center',
    alignSelf: 'stretch',
    flexShrink: 1,
    minWidth: 0,
    marginTop: SPACING.md,
  },
  resultCard: {
    alignItems: 'center',
    paddingVertical: SPACING.xxl,
    width: '100%',
    minWidth: 0,
    maxWidth: '100%',
  },
  resultTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.xl,
    fontWeight: '800',
    textAlign: 'center',
    alignSelf: 'stretch',
    flexShrink: 1,
    minWidth: 0,
  },
  resultScore: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.lg,
    fontWeight: '800',
    marginTop: SPACING.sm,
    textAlign: 'center',
    alignSelf: 'stretch',
    flexShrink: 1,
    minWidth: 0,
  },
  resultText: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.md,
    // No fixed lineHeight: uncapped text + fixed leading clips at
    // large system font scale; default leading scales with the font.
    textAlign: 'center',
    alignSelf: 'stretch',
    flexShrink: 1,
    minWidth: 0,
    marginVertical: SPACING.md,
  },
  backButton: {
    marginTop: SPACING.sm,
  },
});
