import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS, FONT_SIZE, RADIUS, SPACING } from '../theme';

export type QuizOptionState = 'default' | 'selected' | 'correct' | 'incorrect' | 'dimmed';

interface QuizOptionProps {
  letter: string;
  text: string;
  state?: QuizOptionState;
  disabled?: boolean;
  onPress?: () => void;
}

const STATE_STYLE: Record<QuizOptionState, { border: string; background: string; text: string }> = {
  default: { border: COLORS.border, background: COLORS.surface, text: COLORS.text },
  selected: { border: COLORS.cyan, background: COLORS.cyanDim, text: COLORS.text },
  correct: { border: COLORS.success, background: COLORS.successDim, text: COLORS.text },
  incorrect: { border: COLORS.danger, background: COLORS.dangerDim, text: COLORS.text },
  dimmed: { border: COLORS.borderSoft, background: COLORS.surface, text: COLORS.muted },
};

export default function QuizOption({
  letter,
  text,
  state = 'default',
  disabled,
  onPress,
}: QuizOptionProps) {
  const style = STATE_STYLE[state];
  return (
    <TouchableOpacity
      style={[styles.option, { borderColor: style.border, backgroundColor: style.background }]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.85}
      accessibilityRole="radio"
      accessibilityLabel={`Option ${letter}: ${text}${state === 'correct' ? ', correct' : state === 'incorrect' ? ', incorrect' : ''}`}
      accessibilityState={{ selected: state === 'selected' || state === 'correct' || state === 'incorrect', disabled: !!disabled }}
    >
      <View style={[styles.letterBadge, { borderColor: style.border }]}>
        <Text style={[styles.letter, { color: style.text }]}>{letter}</Text>
      </View>
      <Text style={[styles.text, { color: style.text }]}>{text}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: RADIUS.md,
    minHeight: 56,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
  },
  letterBadge: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  letter: {
    fontSize: FONT_SIZE.md,
    fontWeight: '800',
  },
  text: {
    flex: 1,
    fontSize: FONT_SIZE.md,
    lineHeight: 21,
  },
});
