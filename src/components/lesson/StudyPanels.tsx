// Study panels for a lesson: key points, clinical pearls, red flags, the
// numbers quick-reference, mnemonics and references.
//
// Every line shown here is selected verbatim from the lesson itself by
// src/content/lessonStudy.ts — nothing clinical is written in this file.
// Each panel says where its lines came from, English first with the Arabic
// underneath, and references keep the honest label: aligned to guidance,
// not certified by it, not clinically approved, review still pending.
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { COLORS, FONT_SIZE, RADIUS, SPACING } from '../../theme';
import type {
  AtAGlanceRow,
  BilingualLine,
  KeyPointGroup,
  Mnemonic,
} from '../../content/lessonStudy';

type IconName = React.ComponentProps<typeof Ionicons>['name'];

function Panel({
  icon,
  title,
  titleAr,
  accent,
  testID,
  children,
  footnote,
  footnoteAr,
}: {
  icon: IconName;
  title: string;
  titleAr: string;
  accent: string;
  testID: string;
  children: React.ReactNode;
  footnote?: string;
  footnoteAr?: string;
}) {
  return (
    <View style={[styles.panel, { borderColor: accent }]} testID={testID}>
      <View style={styles.panelHeader}>
        <Ionicons name={icon} size={18} color={accent} />
        <Text style={[styles.panelTitle, { color: accent }]} accessibilityRole="header">
          {title}
        </Text>
        <Text style={styles.panelTitleAr}>{titleAr}</Text>
      </View>
      {children}
      {footnote ? <Text style={styles.footnote}>{footnote}</Text> : null}
      {footnoteAr ? <Text style={styles.footnoteAr}>{footnoteAr}</Text> : null}
    </View>
  );
}

function Lines({ lines, bulletColor }: { lines: BilingualLine[]; bulletColor: string }) {
  return (
    <View style={styles.lines}>
      {lines.map((line, index) => (
        <View key={`${line.en}-${index}`} style={styles.lineRow}>
          <Text style={[styles.bullet, { color: bulletColor }]}>•</Text>
          <View style={styles.lineText}>
            <Text style={styles.en}>{line.en}</Text>
            {line.ar ? <Text style={styles.ar}>{line.ar}</Text> : null}
          </View>
        </View>
      ))}
    </View>
  );
}

/** All key points, grouped under the section each one belongs to. */
export function KeyPointsBox({ groups }: { groups: KeyPointGroup[] }) {
  if (groups.length === 0) return null;
  return (
    <Panel
      icon="key-outline"
      title="KEY POINTS"
      titleAr="النقاط الأساسية"
      accent={COLORS.cyan}
      testID="key-points-box"
    >
      {groups.map((group) => (
        <View key={group.title} style={styles.group}>
          <Text style={styles.groupTitle}>{group.title}</Text>
          {group.titleAr ? <Text style={styles.groupTitleAr}>{group.titleAr}</Text> : null}
          <Lines lines={group.points} bulletColor={COLORS.cyan} />
        </View>
      ))}
    </Panel>
  );
}

/** One section's key points, English paired with Arabic, inside the section. */
export function SectionKeyPoints({ points }: { points: BilingualLine[] }) {
  if (points.length === 0) return null;
  return (
    <Panel
      icon="key-outline"
      title="KEY POINTS"
      titleAr="النقاط الأساسية"
      accent={COLORS.cyan}
      testID="section-key-points"
    >
      <Lines lines={points} bulletColor={COLORS.cyan} />
    </Panel>
  );
}

/** The carry-onto-the-ward lines, selected from the lesson's key points. */
export function ClinicalPearlsBox({ lines }: { lines: BilingualLine[] }) {
  if (lines.length === 0) return null;
  return (
    <Panel
      icon="diamond-outline"
      title="CLINICAL PEARLS"
      titleAr="لآلئ سريرية"
      accent={COLORS.successBright}
      testID="clinical-pearls-box"
      footnote="Selected from this lesson's own key points — the lines to carry onto the ward."
      footnoteAr="مختارة من النقاط الأساسية لهذا الدرس نفسه — ما تحمله معك إلى العمل."
    >
      <Lines lines={lines} bulletColor={COLORS.successBright} />
    </Panel>
  );
}

/** Escalation warnings, from the case and the lesson text. Absent when none stated. */
export function RedFlagsBox({ lines }: { lines: BilingualLine[] }) {
  if (lines.length === 0) return null;
  return (
    <Panel
      icon="warning-outline"
      title="RED FLAGS — ESCALATE"
      titleAr="علامات خطر — صعّد فوراً"
      accent={COLORS.dangerText}
      testID="red-flags-box"
      footnote="Taken from this lesson's case and text. Always follow your local escalation policy."
      footnoteAr="مأخوذة من حالة هذا الدرس ونصه. اتبع دائماً سياسة التصعيد في مكان عملك."
    >
      <Lines lines={lines} bulletColor={COLORS.dangerText} />
    </Panel>
  );
}

/** Values with units, quoted exactly as the lesson states them. */
export function NumbersQuickRefBox({ lines }: { lines: BilingualLine[] }) {
  if (lines.length === 0) return null;
  return (
    <Panel
      icon="calculator-outline"
      title="NUMBERS IN THIS LESSON"
      titleAr="أرقام هذا الدرس"
      accent={COLORS.warning}
      testID="numbers-quick-ref-box"
      footnote="Quoted exactly as this lesson states them — no dose or threshold added."
      footnoteAr="منقولة حرفياً كما يذكرها الدرس — لم تُضف أي جرعة أو حد."
    >
      <Lines lines={lines} bulletColor={COLORS.warning} />
    </Panel>
  );
}

/** The whole lesson on one card: one row per section. */
export function AtAGlanceTable({ rows }: { rows: AtAGlanceRow[] }) {
  if (rows.length === 0) return null;
  return (
    <Panel
      icon="grid-outline"
      title="LESSON AT A GLANCE"
      titleAr="الدرس في لمحة"
      accent={COLORS.cyan}
      testID="at-a-glance-table"
    >
      <View>
        {rows.map((row, index) => (
          <View key={row.section} style={[styles.tableRow, index > 0 && styles.tableRowBorder]}>
            <View style={styles.tableSection}>
              <Text style={styles.tableSectionText}>{`${index + 1}. ${row.section}`}</Text>
              {row.sectionAr ? <Text style={styles.tableSectionAr}>{row.sectionAr}</Text> : null}
            </View>
            <View style={styles.tablePoint}>
              <Text style={styles.en}>{row.point.en}</Text>
              {row.point.ar ? <Text style={styles.ar}>{row.point.ar}</Text> : null}
            </View>
          </View>
        ))}
      </View>
    </Panel>
  );
}

/** Standard mnemonics the lesson itself mentions, expanded letter by letter. */
export function MnemonicsBox({ mnemonics }: { mnemonics: Mnemonic[] }) {
  if (mnemonics.length === 0) return null;
  return (
    <Panel
      icon="bulb-outline"
      title="MNEMONICS IN THIS LESSON"
      titleAr="وسائل تذكّر في هذا الدرس"
      accent={COLORS.cyanSoft}
      testID="mnemonics-box"
    >
      {mnemonics.map((mnemonic) => (
        <View key={mnemonic.abbr} style={styles.mnemonicRow}>
          <Text style={styles.mnemonicAbbr}>{mnemonic.abbr}</Text>
          <View style={styles.lineText}>
            <Text style={styles.en}>{mnemonic.expansion}</Text>
            <Text style={styles.ar}>{mnemonic.expansionAr}</Text>
          </View>
        </View>
      ))}
    </Panel>
  );
}

/**
 * References with the honest label kept in full: alignment is not
 * certification, the content is not clinically approved, and clinician
 * review is still pending. A lesson with no recorded source says so.
 */
export function ReferencesBox({
  references,
  evidenceLabel,
  verifiedCitation,
  verifiedLabelEn,
  verifiedLabelAr,
  textbookCitation,
  textbookLabelEn,
  textbookLabelAr,
}: {
  references?: string[];
  evidenceLabel?: string;
  /** Citation from the verified registry (src/content/referenceRegistry.ts). */
  verifiedCitation?: string;
  verifiedLabelEn?: string;
  verifiedLabelAr?: string;
  /** OpenStax background textbook — labelled separately, never as verified. */
  textbookCitation?: string;
  textbookLabelEn?: string;
  textbookLabelAr?: string;
}) {
  const lines = (references ?? []).filter((line) => line.trim().length > 0);
  return (
    <Panel
      icon="book-outline"
      title="REFERENCES & REVIEW STATUS"
      titleAr="المراجع وحالة المراجعة"
      accent={COLORS.cyan}
      testID="references-box"
    >
      {verifiedLabelEn ? <Text style={styles.verifiedLabel}>{verifiedLabelEn}</Text> : null}
      {verifiedLabelAr ? <Text style={styles.verifiedLabelAr}>{verifiedLabelAr}</Text> : null}
      {verifiedCitation ? (
        <Text style={styles.verifiedCitation} testID="verified-citation">
          {verifiedCitation}
        </Text>
      ) : null}
      {textbookCitation ? (
        <>
          {textbookLabelEn ? <Text style={styles.textbookLabel}>{textbookLabelEn}</Text> : null}
          {textbookLabelAr ? <Text style={styles.verifiedLabelAr}>{textbookLabelAr}</Text> : null}
          <Text style={styles.referenceLine} testID="textbook-citation">
            {textbookCitation}
          </Text>
        </>
      ) : null}
      {lines.length > 0 ? (
        lines.map((line) => (
          <Text key={line} style={styles.referenceLine}>
            {line}
          </Text>
        ))
      ) : (
        <Text style={styles.referenceLine}>No source recorded for this lesson.</Text>
      )}
      <View style={styles.honestBox}>
        <Text style={styles.honestEn}>
          Not clinically approved — clinician review is still pending. Alignment to guidance is not
          certification by that body; treat this as study material, not a clinical protocol.
        </Text>
        <Text style={styles.honestAr}>
          غير معتمد سريرياً — مراجعة المختصين ما زالت قيد الانتظار. التوافق مع الإرشادات ليس اعتماداً
          منها؛ تعامل مع هذا كمادة مذاكرة لا كبروتوكول سريري.
        </Text>
        {evidenceLabel ? <Text style={styles.evidenceLabel}>{evidenceLabel}</Text> : null}
      </View>
    </Panel>
  );
}

const styles = StyleSheet.create({
  panel: {
    marginTop: SPACING.md,
    borderWidth: 1,
    borderRadius: RADIUS.card,
    backgroundColor: COLORS.glass1,
    padding: SPACING.md,
    gap: SPACING.sm,
  },
  panelHeader: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm },
  panelTitle: { fontSize: FONT_SIZE.sm, fontWeight: '800', letterSpacing: 0.5 },
  panelTitleAr: { color: COLORS.muted, fontSize: FONT_SIZE.sm, marginLeft: 'auto' },
  lines: { gap: SPACING.sm },
  lineRow: { flexDirection: 'row', gap: SPACING.sm },
  bullet: { fontSize: FONT_SIZE.md, lineHeight: 22, fontWeight: '800' },
  lineText: { flex: 1 },
  en: { color: COLORS.text, fontSize: FONT_SIZE.md, lineHeight: 22 },
  ar: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: SPACING.xxs,
  },
  group: { gap: SPACING.xs, marginTop: SPACING.xs },
  groupTitle: { color: COLORS.text, fontSize: FONT_SIZE.sm, fontWeight: '800' },
  groupTitleAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.xs,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  footnote: { color: COLORS.muted, fontSize: FONT_SIZE.xs, lineHeight: 17, marginTop: SPACING.xs },
  footnoteAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.xs,
    lineHeight: 17,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  tableRow: { flexDirection: 'row', gap: SPACING.md, paddingVertical: SPACING.sm },
  tableRowBorder: { borderTopWidth: 1, borderTopColor: COLORS.borderSoft },
  tableSection: { flex: 2 },
  tablePoint: { flex: 3 },
  tableSectionText: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    lineHeight: 19,
  },
  tableSectionAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.xs,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: SPACING.xxs,
  },
  mnemonicRow: { flexDirection: 'row', gap: SPACING.md, alignItems: 'flex-start' },
  mnemonicAbbr: {
    color: COLORS.onCyan,
    backgroundColor: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '800',
    borderRadius: RADIUS.sm,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    overflow: 'hidden',
    minWidth: 64,
    textAlign: 'center',
  },
  referenceLine: { color: COLORS.muted, fontSize: FONT_SIZE.sm, lineHeight: 20 },
  verifiedLabel: { color: COLORS.cyan, fontSize: FONT_SIZE.sm, lineHeight: 20, fontWeight: '700' },
  verifiedLabelAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  verifiedCitation: { color: COLORS.text, fontSize: FONT_SIZE.sm, lineHeight: 20 },
  // Textbook layer is muted, not cyan: cyan is reserved for the verified
  // document citation so the two can never be read as the same claim.
  textbookLabel: { color: COLORS.muted, fontSize: FONT_SIZE.sm, lineHeight: 20, fontWeight: '700' },
  honestBox: {
    borderTopWidth: 1,
    borderTopColor: COLORS.borderSoft,
    paddingTop: SPACING.sm,
    gap: SPACING.xs,
  },
  honestEn: { color: COLORS.warning, fontSize: FONT_SIZE.sm, lineHeight: 20, fontWeight: '600' },
  honestAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  evidenceLabel: { color: COLORS.mutedDark, fontSize: FONT_SIZE.xs, lineHeight: 16 },
});
