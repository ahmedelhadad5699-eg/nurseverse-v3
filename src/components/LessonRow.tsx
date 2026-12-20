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

const HAS_ARABIC = /[\u0600-\u06FF]/;

function LessonRow({ title, subtitle, progress, status, onPress }: LessonRowProps) {
  const pct = Number.isFinite(progress)
    ? Math.max(0, Math.min(100, Math.round(progress * 100)))
    : 0;
  const statusColor = status ? (STATUS_COLORS[status] ?? COLORS.muted) : COLORS.muted;
  return (
    <Card
      onPress={onPress}
      style={styles.card}
      accessibilityLabel={`${title}${subtitle ? `, ${subtitle}` : ''}, ${pct}% complete${status ? `, ${status}` : ''}`}
    >
      {/* The card button's label already carries title/subtitle/%/status;
          inner header/progressbar/live-region nodes would nest inside the
          button and duplicate or swallow announcements. */}
      <View
        style={styles.topRow}
        accessible={false}
        importantForAccessibility="no-hide-descendants"
      >
        <View style={styles.textWrap}>
          <Text style={[styles.title, HAS_ARABIC.test(title) ? styles.titleArabic : null]}>
            {title}
          </Text>
          {subtitle ? (
            <Text
              style={[styles.subtitle, HAS_ARABIC.test(subtitle) ? styles.subtitleArabic : null]}
            >
              {subtitle}
            </Text>
          ) : null}
        </View>
        <Text style={styles.pct}>{pct}%</Text>
      </View>
      <View
        style={styles.barTrack}
        accessible={false}
        importantForAccessibility="no-hide-descendants"
      >
        <View style={[styles.barFill, { width: `${pct}%` }]} />
      </View>
      {status ? (
        <Text
          style={[styles.status, { color: statusColor }]}
          accessible={false}
          importantForAccessibility="no-hide-descendants"
        >
          {status}
        </Text>
      ) : null}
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
    // minWidth 0 lets long titles wrap instead of forcing the row (and
    // the % column) off a 320px screen — the classic flex overflow.
    minWidth: 0,
    marginRight: SPACING.md,
  },
  title: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    lineHeight: 21,
    fontWeight: '700',
    flexShrink: 1,
  },
  titleArabic: {
    textAlign: 'right',
    writingDirection: 'rtl',
    alignSelf: 'stretch',
  },
  subtitle: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    marginTop: SPACING.xxs,
    lineHeight: 20,
    flexShrink: 1,
  },
  // Arabic underneath stays right-aligned RTL (guardrails §6/§8) even
  // inside the LTR row; English subtitles keep the left alignment.
  subtitleArabic: {
    textAlign: 'right',
    writingDirection: 'rtl',
    alignSelf: 'stretch',
  },
  pct: {
    flexShrink: 0,
    color: COLORS.cyan,
    fontSize: FONT_SIZE.md,
    fontWeight: '800',
  },
  barTrack: {
    height: 6,
    borderRadius: 3,
    // Shared track token (every other progress bar): surface3 was
    // 1.19:1 against the glass card, so at 0% the bar was invisible
    // and the remaining proportion unreadable; track is 1.35:1 and
    // matches LessonOutline/kit2. The % text carries the exact value.
    backgroundColor: COLORS.track,
    marginTop: SPACING.sm,
    overflow: 'hidden',
  },
  barFill: {
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.cyan,
  },
  status: {
    flexShrink: 1,
    lineHeight: 16,
    fontSize: FONT_SIZE.xs,
    fontWeight: '600',
    marginTop: SPACING.xs,
  },
});

// Phase 14 performance: lesson rows render in long lists.
export default React.memo(LessonRow);
