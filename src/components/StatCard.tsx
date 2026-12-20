import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS, FONT_SIZE, SPACING } from '../theme';
import Card from './Card';

interface StatCardProps {
  label: string;
  value: string;
  sub?: string;
}

const HAS_ARABIC = /[\u0600-\u06FF]/;

export default function StatCard({ label, value, sub }: StatCardProps) {
  // adjustsFontSizeToFit is native-only; on web a long value ("1,250")
  // in a 4-card row at 320px (~49pt inner width) ellipsised at 22px.
  // Step the size down by length so the full value always shows.
  const valueFontSize =
    value.length <= 4
      ? FONT_SIZE.xl
      : value.length <= 6
        ? FONT_SIZE.lg
        : value.length <= 8
          ? FONT_SIZE.md
          : value.length <= 10
            ? FONT_SIZE.sm
            : FONT_SIZE.xs;
  const rtl = (text: string) =>
    HAS_ARABIC.test(text) ? { writingDirection: 'rtl' as const } : null;
  return (
    <Card style={styles.card}>
      <View
        accessible
        accessibilityLabel={`${label}: ${value}${sub ? `, ${sub}` : ''}`}
        style={styles.inner}
      >
        <Text
          style={[styles.value, { fontSize: valueFontSize }, rtl(value)]}
          numberOfLines={1}
          adjustsFontSizeToFit
          minimumFontScale={0.7}
        >
          {value}
        </Text>
        <Text style={[styles.label, rtl(label)]}>{label}</Text>
        {sub ? <Text style={[styles.sub, rtl(sub)]}>{sub}</Text> : null}
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    // In a 3-4 card stat row at 320px each card must be allowed to
    // shrink below its content's intrinsic width.
    minWidth: 0,
    alignItems: 'center',
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.sm,
  },
  inner: {
    width: '100%',
    minWidth: 0,
    alignItems: 'center',
  },
  value: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.xl,
    lineHeight: 28,
    fontWeight: '800',
    textAlign: 'center',
    alignSelf: 'stretch',
  },
  label: {
    color: COLORS.text,
    fontSize: FONT_SIZE.xs,
    lineHeight: 15,
    fontWeight: '600',
    marginTop: SPACING.xxs,
    textAlign: 'center',
    alignSelf: 'stretch',
    flexShrink: 1,
  },
  sub: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.xs,
    lineHeight: 15,
    marginTop: SPACING.xxs,
    textAlign: 'center',
    alignSelf: 'stretch',
    flexShrink: 1,
  },
});
