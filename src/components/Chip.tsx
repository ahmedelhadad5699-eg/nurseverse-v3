import React, { useState } from 'react';
import type { ReactNode } from 'react';
import { Pressable, Text, View } from 'react-native';
import type { StyleProp, ViewStyle } from 'react-native';
import { COLORS, SPACING, TOUCH, pressFeedback, sharedStyles } from '../theme';

const HAS_ARABIC = /[\u0600-\u06FF]/;

interface ChipProps {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  /** Additive: leading icon node, disabled state, container style, test hook. */
  icon?: ReactNode;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

export default function Chip({
  label,
  selected,
  onPress,
  icon,
  disabled,
  style,
  testID,
}: ChipProps) {
  const [focused, setFocused] = useState(false);
  const chipStyle = [
    sharedStyles.chip,
    // Long labels wrap inside the chip instead of pushing a filter row
    // past a 320px viewport; in a horizontal scroller maxWidth is inert.
    { maxWidth: '100%' as const, flexShrink: 1 },
    icon || selected
      ? {
          flexDirection: HAS_ARABIC.test(label) ? ('row-reverse' as const) : ('row' as const),
          alignItems: 'center' as const,
          gap: SPACING.xs,
        }
      : null,
    selected ? sharedStyles.chipActive : null,
    // Selected/disabled are never colour/opacity-only: a ✓ marker +
    // heavier label (below) and a dashed edge for disabled.
    selected ? { borderWidth: 2 } : null,
    disabled ? { borderStyle: 'dashed' as const, opacity: 0.45 } : null,
    style,
  ];
  const content = (
    <>
      {selected ? (
        <Text
          accessible={false}
          importantForAccessibility="no-hide-descendants"
          style={{ color: COLORS.background, fontSize: 13, fontWeight: '800', lineHeight: 18 }}
        >
          ✓
        </Text>
      ) : null}
      {icon}
      <Text
        style={[
          sharedStyles.chipText,
          { flexShrink: 1, minWidth: 0, lineHeight: 18, textAlign: 'center' },
          HAS_ARABIC.test(label) ? { writingDirection: 'rtl' as const } : null,
          selected ? [sharedStyles.chipTextActive, { fontWeight: '800' as const }] : null,
        ]}
      >
        {label}
      </Text>
    </>
  );
  // Phase 8 QA: a label-only chip is not a button. Only chips with a
  // real handler are pressable/announced as buttons.
  if (!onPress) {
    // A selected/disabled label chip announces its state too; the ✓ /
    // dashed edge carry it visually, this carries it to assistive tech.
    const stateSuffix = `${selected ? ', selected' : ''}${disabled ? ', disabled' : ''}`;
    return (
      <View
        testID={testID}
        style={chipStyle}
        accessible={stateSuffix ? true : undefined}
        accessibilityLabel={stateSuffix ? `${label}${stateSuffix}` : undefined}
      >
        {content}
      </View>
    );
  }
  return (
    <Pressable
      testID={testID}
      style={({ pressed }) => [
        ...chipStyle,
        // 44pt floor in both axes: a one-letter chip was ~41pt wide.
        // 2dp border is reserved so focus never shifts layout.
        { minWidth: TOUCH.min, minHeight: TOUCH.min, alignItems: 'center', borderWidth: 2 },
        pressFeedback(pressed, { disabled, small: true }),
        // Focus last so caller style cannot erase it. A selected chip is
        // filled identity cyan, so a cyan ring was 1.00:1 (invisible);
        // white contrasts the navy outside the chip (19.11:1 on
        // #04101F), cyan is used on the navy unselected fill.
        focused && !disabled ? { borderColor: selected ? COLORS.white : COLORS.cyan } : null,
      ]}
      onPress={onPress}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected: !!selected, disabled: !!disabled }}
    >
      {content}
    </Pressable>
  );
}
