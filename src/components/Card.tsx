import React, { useState } from 'react';
import type { ReactNode } from 'react';
import { Pressable, View } from 'react-native';
import type { StyleProp, ViewStyle } from 'react-native';
import { COLORS, TOUCH, cyanAlpha, pressFeedback, sharedStyles } from '../theme';

export type CardVariant = 'default' | 'raised' | 'selected' | 'glow' | 'flat';

interface CardProps {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
  accessibilityLabel?: string;
  /** Additive: depth treatment. `selected` is shorthand for the glow ring. */
  variant?: CardVariant;
  selected?: boolean;
  disabled?: boolean;
  accessibilityHint?: string;
  testID?: string;
}

// Canonical variants: default / raised / selected. `glow`/`flat` are
// legacy aliases kept for existing callers; new code uses the three
// canonical names (selected = brighter cyan border + glow wash, §5).
const VARIANT_STYLE = {
  default: sharedStyles.card,
  raised: sharedStyles.cardRaised,
  selected: sharedStyles.cardGlow,
  glow: sharedStyles.cardGlow,
  flat: sharedStyles.cardFlat,
} as const;

/**
 * Rounded surface card with the NurseVerse cyan border and soft depth.
 * Pressable (with scale/opacity micro-feedback + brighter border) only when
 * onPress is given; a plain card is never announced as a button.
 */
export default function Card({
  children,
  style,
  onPress,
  accessibilityLabel,
  variant = 'default',
  selected,
  disabled,
  accessibilityHint,
  testID,
}: CardProps) {
  const [focused, setFocused] = useState(false);
  const base = VARIANT_STYLE[selected ? 'selected' : variant];
  if (onPress) {
    return (
      <Pressable
        testID={testID}
        style={({ pressed }) => [
          base,
          // Never force the parent wider than its column (320px phones,
          // stat rows); caller style still wins for deliberate widths.
          // 44pt floor in both axes (a short/icon-only card was only
          // guaranteed tall, not wide); caller style below can still
          // deliberately shrink it inside a stat row.
          { minHeight: TOUCH.min, minWidth: TOUCH.min, maxWidth: '100%', borderWidth: 2 },
          pressed && !disabled
            ? { borderColor: cyanAlpha(0.65), borderTopColor: cyanAlpha(0.65) }
            : null,
          pressFeedback(pressed, { disabled }),
          style,
          // Selected is a full-cyan 2dp ring, not just a brighter alpha
          // wash (colour-only); focus below switches to white so the
          // ring still visibly changes on a selected card.
          selected && !disabled
            ? { borderWidth: 2, borderColor: COLORS.cyan, borderTopColor: COLORS.cyan }
            : null,
          // Focus last so a caller border cannot erase the ring. Width is
          // reserved above (2dp, the FOCUS convention) so focus never
          // shifts layout; full cyan vs the resting alpha border is the
          // visible change; on a selected (full-cyan) card it is white.
          focused && !disabled
            ? {
                borderWidth: 2,
                borderColor: selected ? COLORS.white : COLORS.cyan,
                borderTopColor: selected ? COLORS.white : COLORS.cyan,
              }
            : null,
        ]}
        onPress={onPress}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        disabled={disabled}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
        accessibilityHint={accessibilityHint}
        accessibilityState={{ disabled: !!disabled, selected: !!selected }}
      >
        {children}
      </Pressable>
    );
  }
  return (
    <View
      testID={testID}
      style={[
        base,
        { minWidth: 0, maxWidth: '100%' },
        selected ? { borderWidth: 2, borderColor: COLORS.cyan, borderTopColor: COLORS.cyan } : null,
        style,
      ]}
      // A label on a plain card groups its children for assistive tech
      // (e.g. LessonRow without onPress); it was silently dropped before,
      // leaving labelled-but-unannounced content.
      accessible={accessibilityLabel ? true : undefined}
      accessibilityLabel={accessibilityLabel}
      accessibilityHint={accessibilityHint}
    >
      {children}
    </View>
  );
}
