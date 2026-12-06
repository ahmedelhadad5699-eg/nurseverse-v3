import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS, FONT_SIZE, SPACING } from '../theme';
import Card from './Card';

interface StatCardProps {
  label: string;
  value: string;
  sub?: string;
}

export default function StatCard({ label, value, sub }: StatCardProps) {
  return (
    <Card style={styles.card}>
      <View accessible accessibilityLabel={`${label}: ${value}${sub ? `, ${sub}` : ''}`}>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
      {sub ? <Text style={styles.sub}>{sub}</Text> : null}
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.sm,
  },
  value: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.xl,
    fontWeight: '800',
  },
  label: {
    color: COLORS.text,
    fontSize: FONT_SIZE.xs,
    fontWeight: '600',
    marginTop: 2,
    textAlign: 'center',
  },
  sub: {
    color: COLORS.muted,
    fontSize: 10,
    marginTop: 2,
    textAlign: 'center',
  },
});
