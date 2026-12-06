import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { sharedStyles } from '../theme';

interface ChipProps {
  label: string;
  selected?: boolean;
  onPress?: () => void;
}

export default function Chip({ label, selected, onPress }: ChipProps) {
  const style = [sharedStyles.chip, selected ? sharedStyles.chipActive : null];
  const text = (
    <Text style={[sharedStyles.chipText, selected ? sharedStyles.chipTextActive : null]}>
      {label}
    </Text>
  );
  // Phase 8 QA: a label-only chip is not a button. Only chips with a
  // real handler are pressable/announced as buttons.
  if (!onPress) {
    return <View style={style}>{text}</View>;
  }
  return (
    <TouchableOpacity
      style={style}
      onPress={onPress}
      activeOpacity={0.8}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected: !!selected }}
    >
      {text}
    </TouchableOpacity>
  );
}
