/**
 * NurseVerse V3 — AdaptiveLeagueCard (Phase 14).
 *
 * One card, three honest signals, all from the learner's own recorded
 * progress (src/engine/adaptive.ts): current streak (with freeze state),
 * solo league tier from real XP, and the adaptive next-question
 * difficulty recommendation. No other learners, ranks or leaderboard
 * entries exist on this device and the card says so. English first,
 * Arabic underneath (right-aligned). Identity tokens only
 * (#04101F / #00E5FF via src/theme.ts).
 */
import React, { useMemo } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS, FONT_SIZE, RADIUS, SPACING, sharedStyles } from '../theme';
import Card from './Card';
import { dayString } from '../agents/studyCoach';
import { BAND_LABELS, adaptiveSummary } from '../engine/adaptive';
import type { AttemptRef } from '../engine/adaptive';

export interface AdaptiveLeagueCardProps {
  /** ProgressContext activityDays ('YYYY-MM-DD'). */
  activityDays: readonly string[];
  /** ProgressContext quizAttempts (last attempt per set). */
  quizAttempts: Record<string, AttemptRef>;
  /** ProgressContext completedLessonIds.size. */
  completedLessonCount: number;
  /** Earned freezes minus persisted spent freezes; default 0. */
  freezesAvailable?: number;
  /** 'YYYY-MM-DD' override (tests / previews); defaults to today. */
  today?: string;
  /** Optional action (e.g. start the recommended quiz). No button without it. */
  onPress?: () => void;
  actionLabel?: string;
  actionLabelAr?: string;
}

export default function AdaptiveLeagueCard({
  activityDays,
  quizAttempts,
  completedLessonCount,
  freezesAvailable = 0,
  today,
  onPress,
  actionLabel = 'Practice at this level →',
  actionLabelAr = 'تدرّب عند هذا المستوى',
}: AdaptiveLeagueCardProps) {
  const summary = useMemo(
    () =>
      adaptiveSummary({
        activityDays,
        quizAttempts,
        completedLessonCount,
        today: today ?? dayString(new Date()),
        freezesAvailable,
      }),
    [activityDays, quizAttempts, completedLessonCount, freezesAvailable, today],
  );
  const { recommendation, streak, league, weekly, daysToNextFreeze } = summary;
  const band = BAND_LABELS[recommendation.band];

  const streakLine = streak.activeToday
    ? `${streak.currentStreak}-day streak · active today`
    : streak.atRisk
      ? `${streak.currentStreak}-day streak · study today to keep it`
      : 'No active streak — study today to start one';
  const streakLineAr = streak.activeToday
    ? `سلسلة ${streak.currentStreak} أيام · نشط اليوم`
    : streak.atRisk
      ? `سلسلة ${streak.currentStreak} أيام · ادرس اليوم للحفاظ عليها`
      : 'لا توجد سلسلة نشطة — ادرس اليوم لبدء واحدة';

  const leagueLine = league.nextTier
    ? `${league.xp} XP · ${league.xpToNextTier} XP to ${league.nextTier.name}`
    : `${league.xp} XP · top tier reached`;
  const leagueLineAr = league.nextTier
    ? `${league.xp} نقطة · باقي ${league.xpToNextTier} نقطة للوصول إلى ${league.nextTier.nameAr}`
    : `${league.xp} نقطة · وصلت لأعلى مستوى`;

  return (
    <Card style={styles.card}>
      <Text style={styles.title} accessibilityRole="header">
        Your Streak, League &amp; Level
      </Text>
      <Text style={styles.titleAr}>سلسلتك ودوريك ومستواك</Text>

      <View style={styles.row}>
        <Text style={styles.streakFlame} accessibilityElementsHidden importantForAccessibility="no">
          ★
        </Text>
        <View style={styles.rowMain}>
          <Text style={[styles.rowTitle, styles.rowTitleFirst]}>{streakLine}</Text>
          <Text style={styles.rowTextAr}>{streakLineAr}</Text>
          <Text style={styles.rowMeta}>
            Best streak: {streak.bestStreak} days
            {streak.freezesUsed > 0
              ? ` · ${streak.freezesUsed} freeze${streak.freezesUsed === 1 ? '' : 's'} covering a missed day`
              : ''}
            {streak.freezesRemaining > 0
              ? ` · ${streak.freezesRemaining} freeze${streak.freezesRemaining === 1 ? '' : 's'} available`
              : ''}
          </Text>
        </View>
      </View>

      <View
        accessible
        accessibilityLabel={`Active ${weekly.activeDays} of the last 7 days. Suggested goal ${weekly.goalDays} days${weekly.goalMet ? ', goal met' : ''}.${daysToNextFreeze !== null ? ` ${daysToNextFreeze} more streak days to earn the next freeze.` : ''}`}
        style={styles.weekBlock}
      >
        <View style={styles.weekDots}>
          {weekly.days.map((d) => (
            <View key={d.day} style={[styles.weekDot, d.active ? styles.weekDotActive : null]} />
          ))}
        </View>
        <Text style={styles.rowMeta}>
          {`Active ${weekly.activeDays}/7 days · suggested goal ${weekly.goalDays}${weekly.goalMet ? ' · goal met ✓' : ''}`}
          {daysToNextFreeze !== null
            ? ` · ${daysToNextFreeze} more streak day${daysToNextFreeze === 1 ? '' : 's'} to earn a freeze`
            : ''}
        </Text>
        <Text style={styles.rowMetaAr}>
          {`نشط ${weekly.activeDays}/7 أيام · الهدف المقترح ${weekly.goalDays}${weekly.goalMet ? ' · تحقق الهدف ✓' : ''}`}
          {daysToNextFreeze !== null ? ` · باقي ${daysToNextFreeze} أيام سلسلة لكسب تجميد` : ''}
        </Text>
      </View>

      <View style={styles.divider} />

      <View
        accessible
        accessibilityRole="progressbar"
        accessibilityLabel={`${league.tier.name}. ${leagueLine}.`}
        accessibilityValue={{ min: 0, max: 100, now: league.progressPct }}
      >
        <Text style={styles.rowTitle}>{league.tier.name}</Text>
        <Text style={styles.rowTextAr}>{league.tier.nameAr}</Text>
        <View style={styles.barTrack}>
          <View style={[styles.barFill, { width: `${league.progressPct}%` }]} />
        </View>
        <Text style={styles.rowMeta}>{leagueLine}</Text>
        <Text style={styles.rowMetaAr}>{leagueLineAr}</Text>
        <Text style={styles.soloNote}>{league.soloNote}</Text>
        <Text style={styles.soloNoteAr}>{league.soloNoteAr}</Text>
      </View>

      <View style={styles.divider} />

      <View
        accessible
        accessibilityLabel={`Adaptive difficulty: ${band.en}. Next question difficulty ${recommendation.targetDifficulty} of 5. ${recommendation.rationale}`}
      >
        <Text style={styles.rowTitle}>
          Next questions: difficulty {recommendation.targetDifficulty}/5 · {band.en}
        </Text>
        <Text style={styles.rowTextAr}>
          الأسئلة التالية: صعوبة {recommendation.targetDifficulty}/5 · {band.ar}
        </Text>
        <Text style={styles.rowMeta}>{recommendation.rationale}</Text>
        <Text style={styles.rowMetaAr}>{recommendation.rationaleAr}</Text>
      </View>

      {onPress ? (
        <TouchableOpacity
          style={[sharedStyles.primaryButton, styles.button]}
          onPress={onPress}
          accessibilityRole="button"
          accessibilityLabel={actionLabel}
          accessibilityHint={actionLabelAr}
        >
          <Text style={sharedStyles.primaryButtonText}>{actionLabel}</Text>
        </TouchableOpacity>
      ) : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    borderColor: COLORS.cyan,
    marginBottom: SPACING.md,
  },
  title: {
    color: COLORS.text,
    fontSize: FONT_SIZE.lg,
    fontWeight: '800',
  },
  titleAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: SPACING.xs,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: SPACING.md,
  },
  streakFlame: {
    color: COLORS.streak,
    fontSize: FONT_SIZE.xl,
    fontWeight: '800',
    marginRight: SPACING.sm,
  },
  rowMain: {
    flex: 1,
  },
  rowTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '800',
    marginTop: SPACING.md,
  },
  rowTitleFirst: {
    marginTop: 0,
  },
  rowTextAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: SPACING.xxs,
  },
  rowMeta: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    marginTop: SPACING.xs,
  },
  rowMetaAr: {
    color: COLORS.mutedDark,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: SPACING.xxs,
  },
  weekBlock: {
    marginTop: SPACING.md,
  },
  weekDots: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  weekDot: {
    width: 14,
    height: 14,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.surface3,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  weekDotActive: {
    backgroundColor: COLORS.cyan,
    borderColor: COLORS.cyan,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.borderSoft,
    marginTop: SPACING.md,
  },
  barTrack: {
    height: 8,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.surface3,
    overflow: 'hidden',
    marginTop: SPACING.sm,
  },
  barFill: {
    height: 8,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.cyan,
  },
  soloNote: {
    color: COLORS.mutedDark,
    fontSize: FONT_SIZE.xs,
    lineHeight: 18,
    marginTop: SPACING.sm,
  },
  soloNoteAr: {
    color: COLORS.mutedDark,
    fontSize: FONT_SIZE.xs,
    lineHeight: 20,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: SPACING.xxs,
  },
  button: {
    marginTop: SPACING.lg,
  },
});
