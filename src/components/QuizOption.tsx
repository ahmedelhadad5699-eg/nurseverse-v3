import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { COLORS, FONT_SIZE, RADIUS, SPACING, pressFeedback } from '../theme';

export type QuizOptionState = 'default' | 'selected' | 'correct' | 'incorrect' | 'dimmed';

interface QuizOptionProps {
  letter: string;
  text: string;
  state?: QuizOptionState;
  /** The learner's own pick. Distinct from `state`: after checking, the
   *  correct option is state='correct' even when it was NOT picked, and
   *  assistive tech must not announce it as selected. */
  selected?: boolean;
  disabled?: boolean;
  onPress?: () => void;
}

const HAS_ARABIC = /[\u0600-\u06FF]/;

const STATE_STYLE: Record<QuizOptionState, { border: string; background: string; text: string }> = {
  // borderInteractive (cyan 45%, 3.29:1 on surface) not decorative
  // COLORS.border (25%, 1.88:1): the option boundary must clear the
  // 3:1 non-text floor before it is selected.
  default: { border: COLORS.borderInteractive, background: COLORS.surface, text: COLORS.text },
  selected: { border: COLORS.cyan, background: COLORS.cyanDim, text: COLORS.text },
  correct: { border: COLORS.success, background: COLORS.successDim, text: COLORS.text },
  incorrect: { border: COLORS.danger, background: COLORS.dangerDim, text: COLORS.text },
  dimmed: { border: COLORS.borderInteractive, background: COLORS.surface, text: COLORS.muted },
};

export default function QuizOption({
  letter,
  text,
  state = 'default',
  selected,
  disabled,
  onPress,
}: QuizOptionProps) {
  const style = STATE_STYLE[state];
  // Callers that predate the `selected` prop: 'selected'/'incorrect' can
  // only be the learner's pick; 'correct' may or may not be.
  const isPicked = selected ?? (state === 'selected' || state === 'incorrect');
  const verdict =
    state === 'correct'
      ? isPicked
        ? ', your answer, correct'
        : ', correct answer'
      : state === 'incorrect'
        ? ', your answer, incorrect'
        : '';
  // Status is never colour-only (guardrails §8): a visible ✓/✗ marker
  // pairs with the border colour once the answer is checked.
  // Selected (pre-check) gets a ● dot: cyan border/fill alone was
  // colour-only. ✓ is reserved for the checked verdict.
  const marker =
    state === 'correct' ? '✓' : state === 'incorrect' ? '✗' : state === 'selected' ? '●' : null;
  const [focused, setFocused] = useState(false);
  const isArabic = HAS_ARABIC.test(text);
  return (
    <Pressable
      style={({ pressed }) => [
        styles.option,
        isArabic ? styles.optionRtl : null,
        { borderColor: style.border, backgroundColor: style.background },
        // Disabled before checking must not look tappable; dashed edge
        // (not dimming) so text/verdict contrast stays full-strength.
        disabled && state === 'default' ? { borderStyle: 'dashed' as const } : null,
        // White, not cyan: cyan was invisible on the selected state
        // (already cyan, 1.00:1) and overwrote the correct/incorrect
        // border colour. White contrasts the navy outside (19.11:1)
        // and the ✓/✗ marker keeps the verdict while focused.
        focused && !disabled ? { borderColor: COLORS.white } : null,
        // Shared press feedback (same as Button/Card/Chip); a checked
        // (disabled) option must not dim — its correct/incorrect colours
        // and ✓/✗ marker have to stay full-strength, so no disabled dim.
        pressed && !disabled ? pressFeedback(true) : null,
      ]}
      onPress={onPress}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      disabled={disabled}
      accessibilityRole="radio"
      accessibilityLabel={`Option ${letter}: ${text}${verdict}`}
      accessibilityState={{ selected: isPicked, disabled: !!disabled }}
    >
      <View
        style={[
          styles.letterBadge,
          isArabic ? styles.letterBadgeRtl : null,
          { borderColor: style.border },
        ]}
      >
        <Text style={[styles.letter, { color: style.text }]}>{letter}</Text>
      </View>
      <Text style={[styles.text, { color: style.text }, isArabic ? styles.textArabic : null]}>
        {text}
      </Text>
      {marker ? (
        <Text
          accessible={false}
          importantForAccessibility="no-hide-descendants"
          style={[
            styles.marker,
            state === 'selected' ? { fontSize: FONT_SIZE.xs } : null,
            isArabic ? styles.markerRtl : null,
            {
              color:
                state === 'correct'
                  ? COLORS.successBright
                  : state === 'incorrect'
                    ? COLORS.dangerText
                    : COLORS.cyan,
            },
          ]}
        >
          {marker}
        </Text>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    // Reserved 2dp focus ring (FOCUS convention), was 1dp.
    borderWidth: 2,
    borderRadius: RADIUS.md,
    minHeight: 56,
    minWidth: 0,
    maxWidth: '100%',
    padding: SPACING.md,
    marginBottom: SPACING.sm,
  },
  // Arabic option mirrors the row: badge at the right (reading start),
  // verdict marker at the left (reading end).
  optionRtl: {
    flexDirection: 'row-reverse',
  },
  letterBadge: {
    flexShrink: 0,
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  letterBadgeRtl: {
    marginRight: 0,
    marginLeft: SPACING.md,
  },
  letter: {
    fontSize: FONT_SIZE.md,
    fontWeight: '800',
  },
  text: {
    flex: 1,
    minWidth: 0,
    fontSize: FONT_SIZE.md,
    lineHeight: 22,
  },
  // Arabic options read right-aligned RTL; the letter badge stays put.
  textArabic: {
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  marker: {
    flexShrink: 0,
    fontSize: FONT_SIZE.lg,
    fontWeight: '800',
    marginLeft: SPACING.sm,
  },
  markerRtl: {
    marginLeft: 0,
    marginRight: SPACING.sm,
  },
});
