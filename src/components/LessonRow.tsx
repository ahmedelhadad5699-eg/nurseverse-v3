import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS, FONT_SIZE, SPACING } from '../theme';
import Card from './Card';

interface LessonRowProps {
  title: string;
  subtitle?: string;
  /** Progress from 0 to 1. */
  progress: number;
  status?: 'Completed' | 'In Progress' | 'Locked' | 'Not Started';
  onPress?: () => void;
}

const STATUS_COLORS: Record<string, string> = {
  Completed: COLORS.success,
  'In Progress': COLORS.cyan,
  Locked: COLORS.mutedDark,
  'Not Started': COLORS.muted,
};

function LessonRow({ title, subtitle, progress, status, onPress }: LessonRowProps) {
  const pct = Math.round(progress * 100);
  const statusColor = status ? STATUS_COLORS[status] ?? COLORS.muted : COLORS.muted;
  return (
    <Card onPress={onPress} style={styles.card} accessibilityLabel={`${title}${subtitle ? `, ${subtitle}` : ''}, ${pct}% complete${status ? `, ${status}` : ''}`}>
      <View style={styles.topRow}>
        <View style={styles.textWrap}>
          <Text style={styles.title} accessibilityRole="header">{title}</Text>
          {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        </View>
        <Text style={styles.pct}>{pct}%</Text>
      </View>
      <View style={styles.barTrack} accessible accessibilityRole="progressbar" accessibilityLabel={`${title} progress`} accessibilityValue={{ min: 0, max: 100, now: pct, text: `${pct}%` }}>
        <View style={[styles.barFill, { width: `${pct}%` }]} />
      </View>
      {status ? <Text style={[styles.status, { color: statusColor }]} accessibilityLiveRegion="polite">{status}</Text> : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: SPACING.sm,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  textWrap: {
    flex: 1,
    marginRight: SPACING.md,
  },
  title: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
  },
  subtitle: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    marginTop: 2,
    lineHeight: 19,
  },
  pct: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.md,
    fontWeight: '800',
  },
  barTrack: {
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.surface3,
    marginTop: SPACING.sm,
    overflow: 'hidden',
  },
  barFill: {
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.cyan,
  },
  status: {
    fontSize: FONT_SIZE.xs,
    fontWeight: '600',
    marginTop: SPACING.xs,
  },
});

// Phase 14 performance: lesson rows render in long lists.
export default React.memo(LessonRow);
