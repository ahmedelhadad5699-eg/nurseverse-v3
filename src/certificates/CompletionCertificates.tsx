/**
 * Certificates of completion UI — Phase 22.
 *
 * Earned records are derived live from the learner's real completed
 * lessons (see completion.ts). Each earned level/program renders as a
 * certificate card the learner can share; unearned levels show exact
 * progress (completed/total curriculum lessons) and nothing else — no
 * placeholder certificate, no invented date, no accreditation claim.
 * The shared link opens NurseVerse; unlike an issued competency
 * certificate, a completion record has no public verification page, and
 * the card says so.
 */
import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { COLORS, FONT_SIZE, RADIUS, SPACING, TOUCH } from '../theme';
import { LESSON_INDEX } from '../data/lessonIndex';
import { COMPLETION_DEFINITIONS } from '../data/certificateDefinitions';
import {
  COMPLETION_DISCLAIMER_AR,
  COMPLETION_DISCLAIMER_EN,
  completionShareText,
  evaluateCompletion,
  type CompletionResult,
} from './completion';
import {
  NURSEVERSE_APP_URL,
  copyLink,
  shareOrCopy,
  shareResultMessage,
} from '../utils/shareInvite';

interface Props {
  learnerName: string;
  completedLessonIds: ReadonlySet<string>;
  /** Opens a lesson (the real next step for an unearned level). */
  onOpenLesson?: (lessonId: string) => void;
}

export default function CompletionCertificates({
  learnerName,
  completedLessonIds,
  onOpenLesson,
}: Props) {
  const [status, setStatus] = useState<string | null>(null);
  const results = useMemo(
    () => evaluateCompletion(COMPLETION_DEFINITIONS, LESSON_INDEX, completedLessonIds),
    [completedLessonIds],
  );
  const earned = results.filter((r) => r.earned);
  const program = results[results.length - 1];

  const share = async (result: CompletionResult) => {
    const payload = completionShareText(result, learnerName);
    if (!payload) return;
    setStatus(shareResultMessage(await shareOrCopy({ ...payload, url: NURSEVERSE_APP_URL })));
  };
  const copy = async () => {
    setStatus(shareResultMessage(await copyLink(NURSEVERSE_APP_URL)));
  };

  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>Certificates of completion</Text>
      <Text style={styles.ar}>شهادات الإتمام</Text>
      <Text style={styles.small}>
        Earned when every curriculum lesson in a level is marked complete in the app (
        {program.completed}/{program.total} across the 18 levels so far). Extra specialty lessons do
        not block a level. These records are derived from your current progress: resetting progress
        removes them.
      </Text>
      <Text style={styles.ar}>
        تُمنح عند تسجيل كل دروس المنهج في المستوى كمكتملة داخل التطبيق ({program.completed}/
        {program.total} في المستويات الثمانية عشر حتى الآن). الدروس التخصصية الإضافية لا تمنع إتمام
        المستوى. هذه السجلات مشتقة من تقدمك الحالي: إعادة ضبط التقدم تزيلها.
      </Text>

      {earned.length === 0 ? (
        <Text style={styles.small}>
          No completion certificate earned yet — finish every lesson in a level to earn its record.
          / لم تُمنح شهادة إتمام بعد — أكمل كل دروس مستوى واحد للحصول على سجله.
        </Text>
      ) : (
        earned.map((result) => (
          <View key={result.definition.id} style={styles.certificate}>
            <Text style={styles.certEyebrow}>NURSEVERSE · CERTIFICATE OF COMPLETION</Text>
            <Text style={styles.certName}>{learnerName}</Text>
            <Text style={styles.certTitle}>{result.definition.title}</Text>
            <Text style={styles.ar}>{result.definition.titleAr}</Text>
            <Text style={styles.small}>
              {result.completed}/{result.total} curriculum lessons marked complete in the app ·
              non-accredited
            </Text>
            <Text style={styles.ar}>
              {result.completed}/{result.total} من دروس المنهج مسجَّلة كمكتملة داخل التطبيق · غير
              معتمدة
            </Text>
            <View style={styles.actions}>
              <Pressable
                style={styles.button}
                onPress={() => void share(result)}
                accessibilityRole="button"
                accessibilityLabel={`Share ${result.definition.title} completion`}
              >
                <Text style={styles.buttonText}>Share · مشاركة</Text>
              </Pressable>
              <Pressable
                style={[styles.button, styles.buttonGhost]}
                onPress={() => void copy()}
                accessibilityRole="button"
                accessibilityLabel="Copy NurseVerse link"
              >
                <Text style={styles.buttonGhostText}>Copy app link · نسخ رابط التطبيق</Text>
              </Pressable>
            </View>
          </View>
        ))
      )}

      {status ? (
        <Text style={styles.status} accessibilityLiveRegion="polite">
          {status}
        </Text>
      ) : null}
      <Text style={styles.small}>
        Sharing sends your completion text plus the NurseVerse link. A completion record has no
        public verification page — only an issued competency certificate below can be checked by
        anyone.
      </Text>
      <Text style={styles.ar}>
        المشاركة ترسل نص الإتمام مع رابط NurseVerse. سجل الإتمام ليس له صفحة تحقق عامة — وحدها شهادة
        الكفاءة الصادرة بالأسفل يمكن لأي شخص التحقق منها.
      </Text>

      <Text style={[styles.cardTitle, styles.progressTitle]}>Progress by level</Text>
      <Text style={styles.ar}>التقدم حسب المستوى</Text>
      {results.map((result) => (
        <View key={result.definition.id} style={styles.row}>
          <View style={styles.rowText}>
            <Text style={result.earned ? styles.met : styles.rowTitle}>
              {result.earned ? '✓ ' : ''}
              {result.definition.title}
            </Text>
            <Text style={styles.ar}>{result.definition.titleAr}</Text>
            <Text style={styles.small}>
              {result.completed}/{result.total} lessons · {result.percent}%
              {result.earned ? ' · earned' : ` · ${result.remaining} remaining`}
            </Text>
            <View style={styles.track}>
              <View style={[styles.fill, { width: `${result.percent}%` }]} />
            </View>
          </View>
          {!result.earned && result.nextLessonId && onOpenLesson ? (
            <Pressable
              style={[styles.button, styles.buttonGhost]}
              onPress={() => onOpenLesson(result.nextLessonId!)}
              accessibilityRole="button"
              accessibilityLabel={`Continue ${result.definition.title}`}
            >
              <Text style={styles.buttonGhostText}>Continue · تابع</Text>
            </Pressable>
          ) : null}
        </View>
      ))}

      <Text style={styles.disclaimer}>{COMPLETION_DISCLAIMER_EN}</Text>
      <Text style={styles.ar}>{COMPLETION_DISCLAIMER_AR}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  cardTitle: { color: COLORS.text, fontSize: FONT_SIZE.md, fontWeight: '700' },
  progressTitle: { marginTop: SPACING.lg },
  ar: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    marginTop: 2,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  small: { color: COLORS.muted, fontSize: FONT_SIZE.sm, lineHeight: 20, marginTop: SPACING.sm },
  certificate: {
    backgroundColor: COLORS.surface2,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    marginTop: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.cyan,
  },
  certEyebrow: { color: COLORS.cyan, fontSize: FONT_SIZE.xs, fontWeight: '700', letterSpacing: 1 },
  certName: {
    color: COLORS.text,
    fontSize: FONT_SIZE.xl,
    fontWeight: '800',
    marginTop: SPACING.sm,
  },
  certTitle: { color: COLORS.textSoft, fontSize: FONT_SIZE.md, fontWeight: '700', marginTop: 4 },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm, marginTop: SPACING.sm },
  button: {
    minHeight: TOUCH.min,
    justifyContent: 'center',
    backgroundColor: COLORS.cyan,
    borderRadius: RADIUS.md,
    paddingVertical: 11,
    paddingHorizontal: SPACING.md,
    alignItems: 'center',
  },
  buttonGhost: { backgroundColor: 'transparent', borderWidth: 1, borderColor: COLORS.cyan },
  buttonText: { color: COLORS.onCyan, fontWeight: '700', fontSize: FONT_SIZE.sm },
  buttonGhostText: { color: COLORS.cyan, fontWeight: '700', fontSize: FONT_SIZE.sm },
  status: { color: COLORS.cyan, fontSize: FONT_SIZE.sm, marginTop: SPACING.sm, lineHeight: 19 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: SPACING.sm,
    marginTop: SPACING.sm,
  },
  rowText: { flex: 1 },
  rowTitle: { color: COLORS.text, fontSize: FONT_SIZE.sm, fontWeight: '700', lineHeight: 19 },
  met: { color: COLORS.success, fontSize: FONT_SIZE.sm, fontWeight: '700', lineHeight: 19 },
  track: {
    height: 6,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.track,
    marginTop: 6,
    overflow: 'hidden',
  },
  fill: { height: 6, borderRadius: RADIUS.pill, backgroundColor: COLORS.cyan },
  disclaimer: {
    color: COLORS.warning,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    marginTop: SPACING.md,
  },
});
