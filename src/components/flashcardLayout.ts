import { FONT_SIZE, NARROW_WIDTH, SPACING } from '../theme';

/**
 * Flashcard geometry for every device: a 320dp phone and/or large
 * system text must never clip the card, the deck list, or the grade
 * buttons. Pure so the rule is unit-testable without rendering.
 *
 * - Narrow (<360dp) or large text (fontScale >= 1.4): deck headers
 *   stack, grade buttons go full-width one per row (the old 47% basis
 *   + 20dp side padding left ~99dp for "could not recall · today"),
 *   and card padding steps down so text keeps the width.
 * - The card's main text steps xl -> lg on narrow phones so long
 *   clinical words fit a ~264dp inner column instead of overflowing.
 * - Learning text itself is never font-capped (guardrails §8); the
 *   layout grows/scrolls around it. Only chrome hints are capped,
 *   via FONT_SCALE_CAP in FlashcardView.
 * Identity is untouched: navy #04101F / cyan #00E5FF via theme tokens.
 */
export interface FlashcardLayout {
  narrow: boolean;
  largeText: boolean;
  /** Stack rows / full-width buttons instead of squeezing side by side. */
  stacked: boolean;
  cardPadding: number;
  cardMinHeight: number;
  mainFontSize: number;
  gradeBasis: '47%' | '100%';
  gradePaddingHorizontal: number;
  deckHeaderDirection: 'row' | 'column';
}

export function flashcardLayout(width: number, fontScale = 1): FlashcardLayout {
  const w = Number.isFinite(width) && width > 0 ? width : NARROW_WIDTH;
  const scale = Number.isFinite(fontScale) && fontScale > 0 ? fontScale : 1;
  const narrow = w < NARROW_WIDTH;
  const largeText = scale >= 1.4;
  const stacked = narrow || largeText;
  return {
    narrow,
    largeText,
    stacked,
    cardPadding: stacked ? SPACING.md : SPACING.lg,
    cardMinHeight: narrow ? 190 : 220,
    mainFontSize: narrow ? FONT_SIZE.lg : FONT_SIZE.xl,
    gradeBasis: stacked ? '100%' : '47%',
    gradePaddingHorizontal: stacked ? SPACING.md : SPACING.xl,
    deckHeaderDirection: stacked ? 'column' : 'row',
  };
}
