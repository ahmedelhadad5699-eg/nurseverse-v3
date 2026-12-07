import React from 'react';
import type { ReactNode } from 'react';
import { Pressable, Text, View } from 'react-native';
import type { StyleProp, ViewStyle } from 'react-native';
import { SPACING, pressFeedback, sharedStyles } from '../theme';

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

export default function Chip({ label, selected, onPress, icon, disabled, style, testID }: ChipProps) {
  const chipStyle = [
    sharedStyles.chip,
    icon ? { flexDirection: 'row' as const, alignItems: 'center' as const, gap: SPACING.xs } : null,
    selected ? sharedStyles.chipActive : null,
    style,
  ];
  const content = (
    <>
      {icon}
      <Text style={[sharedStyles.chipText, selected ? sharedStyles.chipTextActive : null]}>
        {label}
      </Text>
    </>
  );
  // Phase 8 QA: a label-only chip is not a button. Only chips with a
  // real handler are pressable/announced as buttons.
  if (!onPress) {
    return (
      <View testID={testID} style={chipStyle}>
        {content}
      </View>
    );
  }
  return (
    <Pressable
      testID={testID}
      style={({ pressed }) => [...chipStyle, pressFeedback(pressed, { disabled, small: true })]}
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected: !!selected, disabled: !!disabled }}
    >
      {content}
    </Pressable>
  );
}
