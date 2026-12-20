import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import {
  COLORS,
  CONTENT_WIDTH,
  FONT_SCALE_CAP,
  FONT_SIZE,
  SPACING,
  TOUCH,
  useResponsive,
} from '../theme';
import Card from './Card';
import { flashcardLayout } from './flashcardLayout';

const HAS_ARABIC = /[\u0600-\u06FF]/;

interface FlashcardViewProps {
  front: string;
  frontSub?: string;
  back: string;
  backSub?: string;
}

/** Tap to flip between the question (front) and the answer (back). */
export default function FlashcardView({ front, frontSub, back, backSub }: FlashcardViewProps) {
  const [flipped, setFlipped] = useState(false);
  const [focused, setFocused] = useState(false);
  const { width, fontScale } = useResponsive();
  const layout = flashcardLayout(width, fontScale);
  const mainText = flipped ? back : front;
  const subText = flipped ? backSub : frontSub;

  return (
    <TouchableOpacity
      onPress={() => setFlipped((prev) => !prev)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      activeOpacity={0.9}
      style={styles.touch}
      accessibilityRole="button"
      accessibilityLabel={
        flipped
          ? `Answer: ${back}${backSub ? `. ${backSub}` : ''}. Tap to see the question`
          : `Question: ${front}${frontSub ? `. ${frontSub}` : ''}. Tap to reveal the answer`
      }
      accessibilityState={{ expanded: flipped }}
    >
      <Card
        style={[
          styles.card,
          { minHeight: layout.cardMinHeight, padding: layout.cardPadding },
          flipped ? styles.cardBack : null,
          focused ? styles.cardFocused : null,
        ]}
      >
        <Text style={styles.hint} maxFontSizeMultiplier={FONT_SCALE_CAP.chrome}>
          {flipped ? 'Answer — tap to see the question' : 'Question — tap to reveal the answer'}
        </Text>
        <View style={styles.body}>
          <Text
            style={[
              styles.main,
              { fontSize: layout.mainFontSize },
              HAS_ARABIC.test(mainText) ? styles.rtl : null,
            ]}
          >
            {mainText}
          </Text>
          {subText ? (
            <Text style={[styles.sub, HAS_ARABIC.test(subText) ? styles.rtl : null]}>
              {subText}
            </Text>
          ) : null}
        </View>
        <Text style={styles.flipHint} maxFontSizeMultiplier={FONT_SCALE_CAP.chrome}>
          Tap card to flip
        </Text>
      </Card>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  touch: {
    // Reading-width cap: the card must not stretch edge-to-edge on
    // desktop, and never wider than its column on a 320px phone.
    width: '100%',
    maxWidth: CONTENT_WIDTH.reading,
    minWidth: 0,
    alignSelf: 'center',
    minHeight: TOUCH.min,
  },
  card: {
    // minHeight/padding come from flashcardLayout (320dp + large text);
    // height itself is content-driven so long answers grow, never clip.
    width: '100%',
    minWidth: 0,
    maxWidth: '100%',
    justifyContent: 'space-between',
    // Reserved 2dp focus ring (FOCUS convention) so focus never shifts
    // the centred text by a pixel.
    borderWidth: 2,
  },
  cardFocused: {
    borderWidth: 2,
    // White, not cyan: the flipped card already has a cyan border, so
    // a cyan focus ring was invisible (1.00:1) exactly on the answer
    // side. White contrasts the navy outside on both sides.
    borderColor: COLORS.white,
    borderTopColor: COLORS.white,
  },
  cardBack: {
    borderColor: COLORS.cyan,
    // Base card's alpha top edge otherwise survives the flip, leaving
    // the answer side with a dimmer top border than the other sides.
    borderTopColor: COLORS.cyan,
    backgroundColor: COLORS.surface2,
  },
  hint: {
    textAlign: 'center',
    alignSelf: 'stretch',
    color: COLORS.muted,
    fontSize: FONT_SIZE.xs,
    fontWeight: '600',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    flexShrink: 1,
    minWidth: 0,
  },
  body: {
    // flexGrow only, NOT flex:1 (basis 0): a 0-basis body is sized by
    // the card's minHeight, so a long answer at large font overflowed
    // the hint/flip rows instead of growing the card. Basis auto lets
    // content set the height; grow still centres short cards.
    flexGrow: 1,
    minWidth: 0,
    alignSelf: 'stretch',
    justifyContent: 'center',
    paddingVertical: SPACING.lg,
  },
  main: {
    color: COLORS.text,
    // fontSize from flashcardLayout; no fixed lineHeight — platform
    // leading scales with the user's font size instead of clipping it.
    fontWeight: '700',
    textAlign: 'center',
    alignSelf: 'stretch',
    flexShrink: 1,
  },
  // RTL only when the text is actually Arabic: an English sub forced
  // rtl misorders its trailing punctuation/numbers.
  rtl: {
    writingDirection: 'rtl',
  },
  sub: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.md,
    textAlign: 'center',
    alignSelf: 'stretch',
    flexShrink: 1,
    marginTop: SPACING.sm,
  },
  flipHint: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.xs,
    textAlign: 'center',
    alignSelf: 'stretch',
    flexShrink: 1,
    minWidth: 0,
  },
});
