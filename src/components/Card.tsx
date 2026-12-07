import React from 'react';
import type { ReactNode } from 'react';
import { Pressable, View } from 'react-native';
import type { StyleProp, ViewStyle } from 'react-native';
import { TOUCH, cyanAlpha, pressFeedback, sharedStyles } from '../theme';

export type CardVariant = 'default' | 'raised' | 'glow' | 'flat';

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

const VARIANT_STYLE = {
  default: sharedStyles.card,
  raised: sharedStyles.cardRaised,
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
  const base = VARIANT_STYLE[selected ? 'glow' : variant];
  if (onPress) {
    return (
      <Pressable
        testID={testID}
        style={({ pressed }) => [
          base,
          { minHeight: TOUCH.min },
          pressed && !disabled ? { borderColor: cyanAlpha(0.65) } : null,
          pressFeedback(pressed, { disabled }),
          style,
        ]}
        onPress={onPress}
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
    <View testID={testID} style={[base, style]}>
      {children}
    </View>
  );
}
