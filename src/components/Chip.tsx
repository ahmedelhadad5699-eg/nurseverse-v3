import React from 'react';
import { Text, TouchableOpacity } from 'react-native';
import { sharedStyles } from '../theme';

interface ChipProps {
  label: string;
  selected?: boolean;
  onPress?: () => void;
}

export default function Chip({ label, selected, onPress }: ChipProps) {
  return (
    <TouchableOpacity
      style={[sharedStyles.chip, selected ? sharedStyles.chipActive : null]}
      onPress={onPress}
      activeOpacity={0.8}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected: !!selected }}
    >
      <Text style={[sharedStyles.chipText, selected ? sharedStyles.chipTextActive : null]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}
