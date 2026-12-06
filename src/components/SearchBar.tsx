import React from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { COLORS, RADIUS, SPACING } from '../theme';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
}

export default function SearchBar({ value, onChangeText, placeholder }: SearchBarProps) {
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder ?? 'Search...'}
        placeholderTextColor={COLORS.mutedDark}
        accessibilityLabel={placeholder ?? 'Search'}
        returnKeyType="search"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: SPACING.md,
  },
  input: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.pill,
    paddingHorizontal: SPACING.lg,
    minHeight: 44,
    paddingVertical: 11,
    color: COLORS.text,
    fontSize: 15,
  },
});
