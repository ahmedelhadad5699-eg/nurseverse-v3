import React, { useState } from 'react';
import type { ReactNode } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import type { AccessibilityState, StyleProp, TextStyle, ViewStyle } from 'react-native';
import {
  COLORS,
  ELEVATION,
  FONT_SIZE,
  MOTION,
  RADIUS,
  SPACING,
  TOUCH,
  pressFeedback,
} from '../theme';
import { useReducedMotion } from '../hooks/useReducedMotion';

/**
 * The one shared button primitive (guardrails §5). Screens must not
 * hand-roll Pressable/TouchableOpacity + sharedStyles.primaryButton
 * combos; pick a variant/size here so touch size, focus ring, press
 * feedback, disabled/loading semantics and label contrast stay identical
 * everywhere. Tokens only — no new hex (identity navy #04101F / cyan
 * #00E5FF stay locked in src/theme.ts).
 *
 * Variants (all label/background pairs are WCAG AA for normal text):
 * - primary:   cyan fill, onCyan label (guardrails primary CTA)
 * - secondary: surface fill, interactive cyan border, cyan label
 * - ghost:     transparent, cyan label (quiet/tertiary action)
 * - danger:    dangerButton fill, white label (5.67:1; COLORS.danger
 *              fill would be only 3.21:1 — see theme.ts)
 * Sizes never go below the 44pt touch minimum (guardrails §8): sm is
 * exactly TOUCH.min, md TOUCH.comfortable, lg TOUCH.cta.
 */
export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps {
  /** English label (primary). Keep it a verb phrase: "Start quiz". */
  label: string;
  /** Arabic explanation rendered underneath the English label. */
  labelAr?: string;
  onPress?: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  /** Spinner replaces the leading icon, press is blocked, busy is announced. */
  loading?: boolean;
  /** Toggle/chip-like selection; announced via accessibilityState.selected. */
  selected?: boolean;
  icon?: ReactNode;
  trailingIcon?: ReactNode;
  fullWidth?: boolean;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  /** Extra state merged over disabled/busy/selected (checked, expanded…). */
  accessibilityState?: AccessibilityState;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  testID?: string;
}

const SIZE_STYLE: Record<ButtonSize, ViewStyle> = {
  sm: { minHeight: TOUCH.min, paddingHorizontal: SPACING.lg, paddingVertical: SPACING.sm },
  md: { minHeight: TOUCH.comfortable, paddingHorizontal: SPACING.xl, paddingVertical: SPACING.md },
  lg: { minHeight: TOUCH.cta, paddingHorizontal: SPACING.xxl, paddingVertical: SPACING.md },
};

const SIZE_TEXT: Record<ButtonSize, TextStyle> = {
  sm: { fontSize: FONT_SIZE.sm, lineHeight: 18 },
  md: { fontSize: FONT_SIZE.md, lineHeight: 21 },
  lg: { fontSize: FONT_SIZE.md, lineHeight: 21 },
};

interface VariantSpec {
  container: ViewStyle;
  label: string;
  subLabel: string;
  /** Focus ring must contrast the fill it sits on: white on filled
   *  cyan/red, identity cyan on navy surfaces. Width is always reserved
   *  (2dp, transparent at rest for filled variants) so focus never
   *  shifts layout — the kit2 CTA / FOCUS convention. */
  focusBorder: string;
  spinner: string;
}

const VARIANTS: Record<ButtonVariant, VariantSpec> = {
  primary: {
    container: {
      backgroundColor: COLORS.cyan,
      borderColor: 'transparent',
      ...ELEVATION.cta,
    },
    label: COLORS.onCyan,
    subLabel: COLORS.onCyan,
    focusBorder: COLORS.white,
    spinner: COLORS.onCyan,
  },
  secondary: {
    container: {
      backgroundColor: COLORS.surface,
      borderColor: COLORS.borderInteractive,
    },
    label: COLORS.cyan,
    subLabel: COLORS.muted,
    focusBorder: COLORS.cyan,
    spinner: COLORS.cyan,
  },
  ghost: {
    container: {
      backgroundColor: 'transparent',
      borderColor: 'transparent',
    },
    label: COLORS.cyan,
    subLabel: COLORS.muted,
    focusBorder: COLORS.cyan,
    spinner: COLORS.cyan,
  },
  danger: {
    container: {
      backgroundColor: COLORS.dangerButton,
      borderColor: 'transparent',
    },
    label: COLORS.white,
    subLabel: COLORS.white,
    focusBorder: COLORS.white,
    spinner: COLORS.white,
  },
};

export default function Button({
  label,
  labelAr,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled,
  loading,
  selected,
  icon,
  trailingIcon,
  fullWidth,
  accessibilityLabel,
  accessibilityHint,
  accessibilityState,
  style,
  textStyle,
  testID,
}: ButtonProps) {
  const [focused, setFocused] = useState(false);
  const reducedMotion = useReducedMotion();
  const spec = VARIANTS[variant];
  const isDisabled = !!disabled || !!loading;
  return (
    <Pressable
      testID={testID}
      onPress={onPress}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? (labelAr ? `${label} / ${labelAr}` : label)}
      accessibilityHint={accessibilityHint}
      accessibilityState={{
        ...accessibilityState,
        disabled: isDisabled,
        busy: !!loading,
        ...(selected !== undefined ? { selected: !!selected } : null),
      }}
      style={({ pressed }) => [
        styles.base,
        SIZE_STYLE[size],
        spec.container,
        // Selected secondary/ghost reads as the active chip wash; the
        // selected state is also announced, never colour-only (§8).
        selected && (variant === 'secondary' || variant === 'ghost')
          ? { backgroundColor: COLORS.cyanDim, borderColor: COLORS.cyan }
          : null,
        focused && !isDisabled ? { borderColor: spec.focusBorder } : null,
        fullWidth ? styles.fullWidth : null,
        // Reduced motion: opacity-only feedback, no scale (§8).
        reducedMotion
          ? isDisabled
            ? { opacity: MOTION.disabledOpacity }
            : pressed
              ? { opacity: MOTION.pressOpacity }
              : null
          : pressFeedback(pressed, { disabled: isDisabled, small: size !== 'lg' }),
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={spec.spinner}
          accessible={false}
          importantForAccessibility="no-hide-descendants"
        />
      ) : icon ? (
        <View accessible={false} importantForAccessibility="no-hide-descendants">
          {icon}
        </View>
      ) : null}
      <View style={styles.labelWrap}>
        <Text
          style={[styles.label, SIZE_TEXT[size], { color: spec.label }, textStyle]}
          numberOfLines={2}
        >
          {label}
        </Text>
        {labelAr ? (
          <Text style={[styles.labelAr, { color: spec.subLabel }]} numberOfLines={1}>
            {labelAr}
          </Text>
        ) : null}
      </View>
      {trailingIcon && !loading ? (
        <View accessible={false} importantForAccessibility="no-hide-descendants">
          {trailingIcon}
        </View>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
    minWidth: TOUCH.min,
    maxWidth: '100%',
    borderRadius: RADIUS.pill,
    // Reserved focus-ring width (see VariantSpec.focusBorder).
    borderWidth: 2,
  },
  fullWidth: { alignSelf: 'stretch', width: '100%' },
  labelWrap: { flexShrink: 1, minWidth: 0, alignItems: 'center' },
  label: { fontWeight: '800', textAlign: 'center', flexShrink: 1 },
  labelAr: {
    fontSize: FONT_SIZE.xs,
    lineHeight: 16,
    textAlign: 'center',
    writingDirection: 'rtl',
    flexShrink: 1,
  },
});

// Re-exported for tests/audits: the disabled dim is a token, not a magic number.
export const BUTTON_DISABLED_OPACITY = MOTION.disabledOpacity;
