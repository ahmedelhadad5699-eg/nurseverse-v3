import React from 'react';
import { StyleSheet, Text } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import { COLORS, FONT_SIZE, SPACING, sharedStyles } from '../theme';
import Card from '../components/Card';
import EmptyState from '../components/EmptyState';
import ScreenShell from '../components/ScreenShell';
import { DISEASES } from '../data/diseases';
import { DISEASE_DETAILS, type BilingualLine } from '../data/diseaseDetails';

type DiseaseDetailScreenProps = {
  navigation?: NativeStackScreenProps<RootStackParamList, 'DiseaseDetail'>['navigation'];
  route?: NativeStackScreenProps<RootStackParamList, 'DiseaseDetail'>['route'];
};

// Complete bilingual detail for every disease lives in
// src/data/diseaseDetails.ts (signs, nursing management, exam tip).

// English line first, Arabic explanation directly underneath (guardrails §6).
function BilingualBullet({ line, index }: { line: BilingualLine; index?: number }) {
  return (
    <>
      <Text style={styles.bullet}>
        {index === undefined ? '•' : `${index + 1}.`} {line[0]}
      </Text>
      <Text style={styles.arBullet}>{line[1]}</Text>
    </>
  );
}

// Same easy-to-memorize pattern for every disease, STEMI included:
// Recognize (distinctive presentation) -> Act (first nursing priority)
// -> Exam pattern (the one-line formula). Built only from the disease's own
// approved bilingual content — no new clinical facts are introduced.
function MemoryPattern({
  disease,
  extra,
}: {
  disease: (typeof DISEASES)[number];
  extra: (typeof DISEASE_DETAILS)[string];
}) {
  const steps: { label: string; labelAr: string; en: string; ar: string }[] = [
    {
      label: '1 · Recognize',
      labelAr: 'تعرّف على النمط',
      en: disease.presentations.join(' '),
      ar: disease.ar,
    },
    {
      label: '2 · Act first',
      labelAr: 'تصرّف أولاً',
      en: extra.management[0][0],
      ar: extra.management[0][1],
    },
    {
      label: '3 · Exam pattern',
      labelAr: 'نمط الامتحان',
      en: extra.examTip[0],
      ar: extra.examTip[1],
    },
  ];
  return (
    <>
      <Text style={sharedStyles.sectionTitle} accessibilityRole="header">
        Remember It in 3 Steps
      </Text>
      <Text style={styles.sectionAr}>احفظها في 3 خطوات</Text>
      <Card style={styles.memoryCard}>
        {steps.map((s) => (
          <React.Fragment key={s.label}>
            <Text style={styles.memoryLabel}>
              {s.label} · {s.labelAr}
            </Text>
            <Text style={styles.bullet}>{s.en}</Text>
            <Text style={styles.arBullet}>{s.ar}</Text>
          </React.Fragment>
        ))}
      </Card>
    </>
  );
}

export default function DiseaseDetailScreen({ navigation, route }: DiseaseDetailScreenProps) {
  const diseaseId = route?.params?.diseaseId;
  const disease = diseaseId ? DISEASES.find((d) => d.id === diseaseId) : undefined;
  const extra = disease ? DISEASE_DETAILS[disease.id] : undefined;

  if (!disease) {
    return (
      <ScreenShell title="Disease" showBack onBack={() => navigation?.goBack()}>
        <EmptyState
          title="Disease not found"
          message="This disease is not in the library yet."
          actionLabel="Back to library"
          onAction={() => navigation?.goBack()}
        />
      </ScreenShell>
    );
  }

  return (
    <ScreenShell
      title={disease.name}
      subtitle={disease.system}
      showBack
      onBack={() => navigation?.goBack()}
    >
      <Card style={styles.highlightCard}>
        <Text style={styles.highlightLabel}>Distinctive presentation</Text>
        <Text style={styles.sectionAr}>العرض المميز</Text>
        {disease.presentations.map((presentation, i) => (
          <Text key={i} style={styles.highlightText}>
            • {presentation}
          </Text>
        ))}
        <Text style={styles.highlightAr}>{disease.ar}</Text>
        <Text style={styles.nameAr}>{disease.nameAr}</Text>
      </Card>

      {extra ? (
        <>
          <MemoryPattern disease={disease} extra={extra} />

          <Text style={sharedStyles.sectionTitle} accessibilityRole="header">
            Key Signs & Symptoms
          </Text>
          <Text style={styles.sectionAr}>العلامات والأعراض الأساسية</Text>
          <Card>
            {extra.signs.map((line) => (
              <BilingualBullet key={line[0]} line={line} />
            ))}
          </Card>

          <Text style={sharedStyles.sectionTitle} accessibilityRole="header">
            Nursing Management
          </Text>
          <Text style={styles.sectionAr}>التدبير التمريضي والأولويات</Text>
          <Card>
            {extra.management.map((line, i) => (
              <BilingualBullet key={line[0]} line={line} index={i} />
            ))}
          </Card>

          <Text style={sharedStyles.sectionTitle} accessibilityRole="header">
            Exam Tip
          </Text>
          <Text style={styles.sectionAr}>نصيحة للامتحان</Text>
          <Card style={styles.tipCard}>
            <Text style={styles.bodyText}>{extra.examTip[0]}</Text>
            <Text style={styles.ar}>{extra.examTip[1]}</Text>
          </Card>
        </>
      ) : (
        <Card>
          <Text style={styles.bodyText}>
            The distinctive presentation above is the key revision point for this disease. Use it to
            recognise the pattern quickly, then confirm with investigations and local protocols.
          </Text>
          <Text style={styles.ar}>
            العرض المميز أعلاه هو نقطة المراجعة الأساسية لهذا المرض — استخدمه للتعرف على النمط
            بسرعة، ثم أكّد بالفحوصات والبروتوكولات المحلية.
          </Text>
        </Card>
      )}
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  highlightCard: {
    borderColor: COLORS.cyan,
    backgroundColor: COLORS.surface2,
  },
  highlightLabel: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.xs,
    fontWeight: '800',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  highlightText: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
    lineHeight: 22,
    marginTop: SPACING.xs,
  },
  highlightAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: SPACING.sm,
  },
  nameAr: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: SPACING.xxs,
  },
  bodyText: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    lineHeight: 23,
  },
  ar: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: SPACING.sm,
  },
  bullet: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    lineHeight: 24,
    marginTop: SPACING.xs,
  },
  arBullet: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  sectionAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginBottom: SPACING.xs,
  },
  tipCard: {
    borderColor: COLORS.warning,
  },
  memoryCard: {
    borderColor: COLORS.cyan,
  },
  memoryLabel: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '800',
    marginTop: SPACING.sm,
  },
});
