import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS, FONT_SIZE, SPACING } from '../theme';
import Card from './Card';

interface FlashcardViewProps {
  front: string;
  frontSub?: string;
  back: string;
  backSub?: string;
}

/** Tap to flip between the question (front) and the answer (back). */
export default function FlashcardView({ front, frontSub, back, backSub }: FlashcardViewProps) {
  const [flipped, setFlipped] = useState(false);

  return (
    <TouchableOpacity
      onPress={() => setFlipped((prev) => !prev)}
      activeOpacity={0.9}
      accessibilityRole="button"
      accessibilityLabel={flipped ? `Answer: ${back}. Tap to see the question` : `Question: ${front}. Tap to reveal the answer`}
      accessibilityState={{ expanded: flipped }}
    >
      <Card style={[styles.card, flipped ? styles.cardBack : null]}>
        <Text style={styles.hint}>{flipped ? 'Answer — tap to see the question' : 'Question — tap to reveal the answer'}</Text>
        <View style={styles.body}>
          <Text style={styles.main}>{flipped ? back : front}</Text>
          {flipped && backSub ? <Text style={styles.sub}>{backSub}</Text> : null}
          {!flipped && frontSub ? <Text style={styles.sub}>{frontSub}</Text> : null}
        </View>
        <Text style={styles.flipHint}>Tap card to flip</Text>
      </Card>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 220,
    justifyContent: 'space-between',
  },
  cardBack: {
    borderColor: COLORS.cyan,
    backgroundColor: COLORS.surface2,
  },
  hint: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.xs,
    fontWeight: '600',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  body: {
    flex: 1,
    justifyContent: 'center',
    paddingVertical: SPACING.lg,
  },
  main: {
    color: COLORS.text,
    fontSize: FONT_SIZE.xl,
    fontWeight: '700',
    lineHeight: 30,
    textAlign: 'center',
  },
  sub: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.md,
    lineHeight: 22,
    textAlign: 'center',
    marginTop: SPACING.sm,
  },
  flipHint: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.xs,
    textAlign: 'center',
  },
});
