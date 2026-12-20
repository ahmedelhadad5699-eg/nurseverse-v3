import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { COLORS, CONTENT_WIDTH, RADIUS, SPACING, FONT_SIZE, TOUCH, pressFeedback } from '../theme';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
}

/**
 * Search field with a real 44pt clear control (previously the only way
 * to reset a search was deleting every character by hand). Autocorrect
 * and autocapitalisation are off: queries are drug names, abbreviations
 * and Arabic terms that keyboards otherwise "fix" into no-result text.
 */
const HAS_ARABIC = /[\u0600-\u06FF]/;

export default function SearchBar({ value, onChangeText, placeholder }: SearchBarProps) {
  const [focused, setFocused] = useState(false);
  const [clearFocused, setClearFocused] = useState(false);
  // Arabic queries/placeholders read right-aligned RTL; an LTR field
  // misorders trailing punctuation/numbers in the Arabic line.
  const isArabic = HAS_ARABIC.test(value) || HAS_ARABIC.test(placeholder ?? '');
  return (
    <View
      style={[
        styles.container,
        // Arabic mirrors the whole field: text starts at the right with
        // the lg inset, the clear control trails at the left (it sat at
        // the reading-start edge before). Empty field keeps the inset.
        isArabic
          ? {
              flexDirection: 'row-reverse' as const,
              paddingLeft: SPACING.xs,
              paddingRight: SPACING.lg,
            }
          : null,
        focused ? styles.containerFocused : null,
      ]}
    >
      <TextInput
        style={[styles.input, isArabic ? styles.inputArabic : null]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder ?? 'Search...'}
        placeholderTextColor={COLORS.mutedDark}
        accessibilityLabel={placeholder ?? 'Search'}
        returnKeyType="search"
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        autoCapitalize="none"
        autoCorrect={false}
      />
      {value.length > 0 ? (
        <Pressable
          onPress={() => onChangeText('')}
          onFocus={() => setClearFocused(true)}
          onBlur={() => setClearFocused(false)}
          accessibilityRole="button"
          accessibilityLabel="Clear search"
          hitSlop={4}
          style={({ pressed }) => [
            styles.clear,
            clearFocused ? styles.clearFocused : null,
            pressFeedback(pressed, { small: true }),
          ]}
        >
          <Text
            accessible={false}
            importantForAccessibility="no-hide-descendants"
            style={styles.clearText}
          >
            ✕
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    // Full width on phone, reading-width cap so the field does not
    // stretch across a desktop content column.
    width: '100%',
    maxWidth: CONTENT_WIDTH.reading,
    minWidth: 0,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
    backgroundColor: COLORS.surface,
    // Reserved 2dp focus width (FOCUS convention, no layout shift).
    // borderInteractive (cyan 45%) is 3.29:1 on surface; the decorative
    // COLORS.border (25%) was 1.88:1, below the 3:1 non-text floor for
    // identifying an input boundary.
    borderWidth: 2,
    borderColor: COLORS.borderInteractive,
    borderRadius: RADIUS.pill,
    paddingLeft: SPACING.lg,
    paddingRight: SPACING.xs,
    minHeight: TOUCH.comfortable,
  },
  containerFocused: {
    borderColor: COLORS.cyan,
  },
  input: {
    flex: 1,
    minWidth: 0,
    minHeight: TOUCH.min,
    paddingVertical: SPACING.md,
    color: COLORS.text,
    // 16px floor: below it iOS Safari auto-zooms the page on focus
    // (FONT_SIZE.md is 15), which throws the 320px layout off-screen.
    fontSize: 16,
  },
  inputArabic: {
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  clear: {
    flexShrink: 0,
    width: TOUCH.min,
    height: TOUCH.min,
    borderRadius: RADIUS.pill,
    // Reserved 2dp focus ring, same convention as the container.
    borderWidth: 2,
    borderColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
  },
  clearFocused: {
    borderColor: COLORS.cyan,
  },
  clearText: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.md,
    fontWeight: '800',
  },
});
