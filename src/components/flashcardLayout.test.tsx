/**
 * Flashcards clipping regression: 320dp phone + large system font.
 * Layout rule is pure; FlashcardView render asserts the text contract
 * (learning text uncapped + no fixed lineHeight/adjustsFontSizeToFit,
 * chrome hints capped, body grows with content instead of flex:1).
 */
import React from 'react';
import { StyleSheet, Text } from 'react-native';
// @ts-expect-error — react-test-renderer has no bundled/installed type declarations.
import TestRenderer from 'react-test-renderer';
import type { TestNode, TestRendererHandle } from '../test-utils/testTypes';
import FlashcardView from './FlashcardView';
import { flashcardLayout } from './flashcardLayout';
import { COLORS, FONT_SCALE_CAP, FONT_SIZE, SPACING } from '../theme';

describe('flashcardLayout', () => {
  it('320dp stacks grade buttons full-width and steps card text down', () => {
    const l = flashcardLayout(320, 1);
    expect(l.narrow).toBe(true);
    expect(l.stacked).toBe(true);
    expect(l.gradeBasis).toBe('100%');
    expect(l.gradePaddingHorizontal).toBe(SPACING.md);
    expect(l.deckHeaderDirection).toBe('column');
    expect(l.cardPadding).toBe(SPACING.md);
    expect(l.mainFontSize).toBe(FONT_SIZE.lg);
    // Inner text column at 320: gutter 12/side + card padding 12/side.
    expect(320 - 12 * 2 - l.cardPadding * 2).toBeGreaterThanOrEqual(264);
  });

  it('large font stacks even on a wide screen; learning size not shrunk', () => {
    const l = flashcardLayout(1024, 2);
    expect(l.largeText).toBe(true);
    expect(l.stacked).toBe(true);
    expect(l.gradeBasis).toBe('100%');
    expect(l.mainFontSize).toBe(FONT_SIZE.xl);
    expect(flashcardLayout(390, 1.4).stacked).toBe(true);
    expect(flashcardLayout(390, 1.39).stacked).toBe(false);
  });

  it('roomy phone/tablet/desktop keep 2x2 grades and row deck header', () => {
    for (const w of [360, 390, 480, 768, 1024, 1440, 3440]) {
      const l = flashcardLayout(w, 1);
      expect(l.stacked).toBe(false);
      expect(l.gradeBasis).toBe('47%');
      expect(l.deckHeaderDirection).toBe('row');
      expect(l.cardPadding).toBe(SPACING.lg);
      expect(l.mainFontSize).toBe(FONT_SIZE.xl);
    }
  });

  it('degenerate inputs still produce a usable layout', () => {
    for (const [w, f] of [
      [0, 0],
      [Number.NaN, Number.NaN],
      [-10, -1],
    ] as const) {
      const l = flashcardLayout(w, f);
      expect(l.gradeBasis).toBe('47%');
      expect(l.cardPadding).toBeGreaterThan(0);
    }
  });

  it('identity tokens stay locked navy/cyan', () => {
    expect(COLORS.background).toBe('#04101F');
    expect(COLORS.cyan).toBe('#00E5FF');
  });
});

describe('FlashcardView large-text contract', () => {
  it('long answer wraps uncapped, hints capped, no shrink-to-fit', () => {
    let renderer: TestRendererHandle | null = null;
    TestRenderer.act(() => {
      renderer = TestRenderer.create(
        <FlashcardView
          front="What were the bicarbonate and potassium in the DKA training case?"
          frontSub="ما البيكربونات والبوتاسيوم؟"
          back="Bicarbonate 10 mEq/L and potassium 5.1 mEq/L. Severity: moderate."
          backSub="البيكربونات ١٠ والبوتاسيوم ٥٫١"
        />,
      );
    });
    const root = (renderer as unknown as { root: TestNode }).root;
    const texts = root.findAllByType(Text);
    const main = texts.find((t: TestNode) => String(t.props.children).includes('bicarbonate'));
    const hint = texts.find((t: TestNode) => String(t.props.children).includes('Question'));
    expect(main).toBeTruthy();
    // Learning text: never capped, never shrunk, no fixed leading to clip.
    expect(main!.props.maxFontSizeMultiplier).toBeUndefined();
    expect(main!.props.adjustsFontSizeToFit).toBeUndefined();
    expect(main!.props.numberOfLines).toBeUndefined();
    const mainStyle = StyleSheet.flatten<Record<string, unknown>>(main!.props.style);
    expect(mainStyle.lineHeight).toBeUndefined();
    expect(mainStyle.flexShrink).toBe(1);
    // Chrome hint is capped so it cannot crowd out the card at 320dp.
    expect(hint!.props.maxFontSizeMultiplier).toBe(FONT_SCALE_CAP.chrome);
    (renderer as unknown as { unmount: () => void }).unmount();
  });
});
