import React from 'react';
import { StyleSheet, Text } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import { COLORS, FONT_SIZE, SPACING, sharedStyles } from '../theme';
import Card from '../components/Card';
import EmptyState from '../components/EmptyState';
import ScreenShell from '../components/ScreenShell';
import { DISEASES } from '../data/diseases';

type DiseaseDetailScreenProps = {
  navigation?: NativeStackScreenProps<RootStackParamList, 'DiseaseDetail'>['navigation'];
  route?: NativeStackScreenProps<RootStackParamList, 'DiseaseDetail'>['route'];
};

// Extra exam-focused detail for a few key diseases. The distinctive
// presentation itself always comes from src/data/diseases.ts.
const EXTRA_DETAIL: Record<string, { signs: string[]; management: string[]; examTip: string }> = {
  'endo-03': {
    signs: [
      'Kussmaul breathing (deep, rapid)',
      'Fruity-smelling (acetone) breath',
      'Polyuria, polydipsia, nausea, vomiting, abdominal pain',
      'Dehydration, tachycardia, confusion',
    ],
    management: [
      'Fluids first: isotonic IV fluids to restore perfusion',
      'Check potassium BEFORE starting insulin — never insulin before knowing K+',
      'Fixed-rate insulin infusion once potassium is known',
      'Hourly glucose, electrolytes, ABG and urine output monitoring',
      'Find and treat the trigger (infection, missed insulin)',
    ],
    examTip:
      'Exam favourite: the safety rule — no insulin before knowing potassium — and the triad: glucose > 250, ketones, pH < 7.30. See the full DKA Care Plan for the complete workup.',
  },
  'cv-01': {
    signs: [
      'Crushing central chest pain radiating to left arm or jaw',
      'Sweating, nausea, breathlessness, sense of doom',
      'ST elevation on ECG, raised troponin',
    ],
    management: [
      'MONA: Morphine, Oxygen (if hypoxic), Nitrates, Aspirin',
      'Continuous ECG monitoring and 12-lead ECG within 10 minutes',
      'Reperfusion: PCI or thrombolysis per protocol',
      'Monitor for arrhythmias and heart failure',
    ],
    examTip: 'Exam favourite: crushing chest pain + ST elevation + raised troponin = STEMI.',
  },
  'neuro-01': {
    signs: [
      'Sudden unilateral weakness and facial droop (FAST)',
      'Slurred speech or aphasia',
      'Sudden vision loss or severe headache',
    ],
    management: [
      'FAST assessment and urgent CT head',
      'Thrombolysis within 4.5 hours if eligible',
      'Monitor airway, BP, glucose and swallow before oral intake',
      'Stroke unit care and early mobilisation',
    ],
    examTip: 'Exam favourite: FAST — Face, Arms, Speech, Time. Time is brain.',
  },
};

export default function DiseaseDetailScreen({ navigation, route }: DiseaseDetailScreenProps) {
  const diseaseId = route?.params?.diseaseId;
  const disease = diseaseId ? DISEASES.find((d) => d.id === diseaseId) : undefined;
  const extra = disease ? EXTRA_DETAIL[disease.id] : undefined;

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
          <Text style={sharedStyles.sectionTitle} accessibilityRole="header">Key Signs & Symptoms</Text>
          <Card>
            {extra.signs.map((sign) => (
              <Text key={sign} style={styles.bullet}>
                • {sign}
              </Text>
            ))}
          </Card>

          <Text style={sharedStyles.sectionTitle} accessibilityRole="header">Nursing Management</Text>
          <Card>
            {extra.management.map((step) => (
              <Text key={step} style={styles.bullet}>
                • {step}
              </Text>
            ))}
          </Card>

          <Text style={sharedStyles.sectionTitle} accessibilityRole="header">Exam Tip</Text>
          <Card style={styles.tipCard}>
            <Text style={styles.bodyText}>{extra.examTip}</Text>
          </Card>
        </>
      ) : (
        <Card>
          <Text style={styles.bodyText}>
            The distinctive presentation above is the key revision point for this disease. Use it
            to recognise the pattern quickly, then confirm with investigations and local protocols.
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
    marginTop: SPACING.sm,
  },
  nameAr: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    textAlign: 'right',
    marginTop: 2,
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
    marginTop: SPACING.sm,
  },
  bullet: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    lineHeight: 24,
  },
  tipCard: {
    borderColor: COLORS.warning,
  },
});
