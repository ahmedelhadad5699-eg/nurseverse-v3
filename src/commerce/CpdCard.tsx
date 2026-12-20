/**
 * NurseVerse V3 — CPD self-tracking card (goal 8, Phase 4).
 * Hours come only from real on-device activity: completed lessons
 * (catalog durationMin) and recorded quiz attempts (1 labelled minute
 * per question, last attempt per set). Self-tracked, NOT accredited —
 * accreditation needs a licensed partner. The ledger + personal annual
 * target persist locally; the target stepper is a real control.
 */
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Card from '../components/Card';
import { COLORS, FONT_SIZE, RADIUS, SPACING } from '../theme';
import { LESSON_INDEX } from '../data/lessonIndex';
import { useProgressOptional } from '../state/ProgressContext';
import { isFeatureEnabled } from '../config/featureFlags';
import {
  CPD_STORAGE_KEY,
  DEFAULT_ANNUAL_TARGET_HOURS,
  clampAnnualTarget,
  discoverCpdEntries,
  mergeCpdLedger,
  parseCpdLedger,
  summarizeCpd,
  type CpdEntry,
} from './cpd';

const LESSON_MINUTES = new Map(LESSON_INDEX.map((l) => [l.id, l.durationMin]));

export default function CpdCard() {
  const progress = useProgressOptional();
  const [entries, setEntries] = useState<CpdEntry[]>([]);
  const [targetHours, setTargetHours] = useState(DEFAULT_ANNUAL_TARGET_HOURS);
  const [loaded, setLoaded] = useState(false);
  const hasLoadedRef = useRef(false);

  const discovery = useMemo(
    () =>
      discoverCpdEntries(
        {
          completedLessonIds: progress.completedLessonIds,
          lessonMinutes: LESSON_MINUTES,
          quizAttempts: progress.quizAttempts,
        },
        new Date().toISOString(),
      ),
    [progress.completedLessonIds, progress.quizAttempts],
  );

  // Load the persisted ledger once, then reconcile with real progress.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const ledger = parseCpdLedger(await AsyncStorage.getItem(CPD_STORAGE_KEY));
        if (!cancelled && ledger) {
          setEntries(ledger.entries);
          setTargetHours(ledger.annualTargetHours);
        }
      } catch {
        // Storage unavailable — start from current progress only.
      } finally {
        if (!cancelled) {
          hasLoadedRef.current = true;
          setLoaded(true);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!loaded) return;
    setEntries((prev) => {
      const merged = mergeCpdLedger(prev, discovery.entries, new Date().toISOString());
      const unchanged =
        merged.length === prev.length &&
        merged.every(
          (e, i) =>
            e.id === prev[i].id && e.minutes === prev[i].minutes && e.dateISO === prev[i].dateISO,
        );
      return unchanged ? prev : merged;
    });
  }, [loaded, discovery]);

  useEffect(() => {
    if (!hasLoadedRef.current) return;
    (async () => {
      try {
        await AsyncStorage.setItem(
          CPD_STORAGE_KEY,
          JSON.stringify({ entries, annualTargetHours: targetHours }),
        );
      } catch {
        // Storage unavailable — ledger stays in memory only.
      }
    })();
  }, [entries, targetHours]);

  if (!isFeatureEnabled('cpdSelfTracking')) return null;

  const summary = summarizeCpd(entries, targetHours);
  const accredited = isFeatureEnabled('cpdCme');

  return (
    <Card style={styles.card}>
      <Text style={styles.title} accessibilityRole="header">
        CPD hours — self-tracked
      </Text>
      <Text style={styles.titleAr}>ساعات التطوير المهني — تتبع ذاتي</Text>
      <Text style={styles.body}>
        {accredited
          ? 'Accredited CPD is enabled.'
          : 'These hours are self-tracked from your real learning on this device. They are not accredited CPD/CME hours — accreditation needs a licensed partner, which NurseVerse does not have yet.'}
      </Text>
      <Text style={styles.bodyAr}>
        هذه الساعات متتبعة ذاتياً من تعلمك الحقيقي على هذا الجهاز، وليست ساعات معتمدة — الاعتماد
        يحتاج شريكاً مرخصاً غير موجود بعد.
      </Text>

      <View style={styles.statsRow}>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{summary.totalHours} h</Text>
          <Text style={styles.statLabel}>Total logged</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{summary.currentYearHours} h</Text>
          <Text style={styles.statLabel}>In {summary.currentYear}</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statValue}>
            {summary.lessonCount} · {summary.quizCount}
          </Text>
          <Text style={styles.statLabel}>Lessons · quizzes</Text>
        </View>
      </View>

      <View
        style={styles.progressTrack}
        accessible
        accessibilityRole="progressbar"
        accessibilityLabel="CPD annual target progress"
        accessibilityValue={{
          min: 0,
          max: 100,
          now: summary.targetPct,
          text: `${summary.targetPct}%`,
        }}
      >
        <View style={[styles.progressFill, { width: `${summary.targetPct}%` }]} />
      </View>
      <Text style={styles.body}>
        {summary.targetPct}% of your personal {summary.annualTargetHours} h target for{' '}
        {summary.currentYear}
        {summary.remainingHours > 0
          ? ` — ${summary.remainingHours} h to go.`
          : ' — target reached.'}
      </Text>

      <View style={styles.targetRow}>
        <Text style={styles.targetLabel}>My annual target (personal, not a regulator rule)</Text>
        <View style={styles.stepper}>
          <TouchableOpacity
            style={styles.stepButton}
            onPress={() => setTargetHours((h) => clampAnnualTarget(h - 5))}
            accessibilityLabel="Decrease annual CPD target by 5 hours"
            accessibilityRole="button"
          >
            <Text style={styles.stepButtonText}>−</Text>
          </TouchableOpacity>
          <Text style={styles.stepValue}>{summary.annualTargetHours} h</Text>
          <TouchableOpacity
            style={styles.stepButton}
            onPress={() => setTargetHours((h) => clampAnnualTarget(h + 5))}
            accessibilityLabel="Increase annual CPD target by 5 hours"
            accessibilityRole="button"
          >
            <Text style={styles.stepButtonText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>

      <Text style={styles.note}>
        How hours are counted: completed lessons use each lesson’s catalog duration; quizzes use 1
        minute per question from your last recorded attempt per set. Lesson dates are when the entry
        was first recorded here. Complete lessons and quizzes and this log updates from your real
        progress — nothing is added for you.
      </Text>
      <Text style={styles.noteAr}>
        طريقة الحساب: الدروس المكتملة بمدة الدرس في الكتالوج، والاختبارات بدقيقة لكل سؤال من آخر
        محاولة مسجلة.
      </Text>
      {discovery.unknownLessonIds.length > 0 ? (
        <Text style={styles.note}>
          {discovery.unknownLessonIds.length} completed item(s) are not in the current catalog and
          are not counted.
        </Text>
      ) : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { marginBottom: SPACING.md },
  title: { color: COLORS.text, fontSize: FONT_SIZE.lg, fontWeight: '800' },
  titleAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: 2,
  },
  body: { color: COLORS.muted, fontSize: FONT_SIZE.sm, lineHeight: 20, marginTop: SPACING.sm },
  bodyAr: {
    color: COLORS.mutedDark,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: 2,
  },
  statsRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginTop: SPACING.md,
  },
  stat: {
    flex: 1,
    backgroundColor: COLORS.surface2,
    borderWidth: 1,
    borderColor: COLORS.borderSoft,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    alignItems: 'center',
  },
  statValue: { color: COLORS.cyan, fontSize: FONT_SIZE.lg, fontWeight: '800' },
  statLabel: { color: COLORS.muted, fontSize: FONT_SIZE.xs, marginTop: 2, textAlign: 'center' },
  progressTrack: {
    height: 10,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.surface3,
    overflow: 'hidden',
    marginTop: SPACING.md,
  },
  progressFill: { height: '100%', backgroundColor: COLORS.cyan, borderRadius: RADIUS.pill },
  targetRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.md,
    marginTop: SPACING.md,
  },
  targetLabel: { flex: 1, color: COLORS.text, fontSize: FONT_SIZE.sm, fontWeight: '700' },
  stepper: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm },
  stepButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.surface3,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepButtonText: { color: COLORS.cyan, fontSize: FONT_SIZE.lg, fontWeight: '800', lineHeight: 20 },
  stepValue: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '800',
    minWidth: 44,
    textAlign: 'center',
  },
  note: { color: COLORS.mutedDark, fontSize: FONT_SIZE.xs, lineHeight: 17, marginTop: SPACING.md },
  noteAr: {
    color: COLORS.mutedDark,
    fontSize: FONT_SIZE.xs,
    lineHeight: 20,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: 2,
  },
});
