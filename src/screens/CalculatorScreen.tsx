import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import { COLORS, FONT_SIZE, SPACING, sharedStyles } from '../theme';
import Card from '../components/Card';
import EmptyState from '../components/EmptyState';
import ScreenShell from '../components/ScreenShell';
import { CALCULATORS } from '../utils/calculators';

type CalculatorScreenProps = {
  navigation?: NativeStackScreenProps<RootStackParamList, 'Calculator'>['navigation'];
  route?: NativeStackScreenProps<RootStackParamList, 'Calculator'>['route'];
};

/** Arabic explanation per calculator, shown under the formula. */
const ARABIC_NOTES: Record<string, string> = {
  'iv-drip':
    'معدل التنقيط = (الحجم × معامل التنقيط) ÷ (الوقت بالدقائق). تأكد دائماً من معامل المجموعة المستخدمة.',
  bmi: 'مؤشر كتلة الجسم = الوزن بالكيلوجرام ÷ (الطول بالمتر)². الطبيعي من 18.5 إلى 24.9.',
  gcs: 'مقياس جلاسكو = استجابة العين + الاستجابة اللفظية + الاستجابة الحركية. المجموع من 3 إلى 15.',
  'anion-gap':
    'الفجوة الأنيونية = الصوديوم − (الكلوريد + البيكربونات). الطبيعي 8–12. الارتفاع يشير إلى حماض لاكتيكي أو كيتوني أو فشل كلوي.',
  'creatinine-clearance':
    'تصفية الكرياتينين (كوكروفت-جولت) لتقدير وظيفة الكلى. الطبيعي 90–120 مل/دقيقة.',
  'maintenance-fluids': 'قاعدة 4-2-1 للسوائل الصيانة حسب الوزن.',
  map: 'متوسط الضغط الشرياني = الانبساطي + ثلث الفرق بين الانقباضي والانبساطي. الطبيعي 70–100.',
  'corrected-calcium': 'الكالسيوم المصحح حسب الألبومين. الطبيعي 8.5–10.5 مجم/ديسيلتر.',
  parkland: 'معادلة باركلاند لسوائل الحروق: 4 مل × الوزن × نسبة الحرق، نصفها في أول 8 ساعات.',
};

export default function CalculatorScreen({ navigation, route }: CalculatorScreenProps) {
  const calcId = route?.params?.calcId;
  const config = calcId ? CALCULATORS.find((entry) => entry.id === calcId) : undefined;

  const [values, setValues] = useState<Record<string, string>>({});

  const result = useMemo(() => {
    if (!config) return null;
    const numeric: Record<string, number> = {};
    for (const input of config.inputs) {
      const raw = values[input.key];
      if (raw === undefined || raw.trim() === '') return null;
      const parsed = Number(raw);
      if (!Number.isFinite(parsed)) return null;
      numeric[input.key] = parsed;
    }
    return config.compute(numeric);
  }, [config, values]);

  if (!config) {
    return (
      <ScreenShell title="Calculator" showBack onBack={() => navigation?.goBack()}>
        <EmptyState
          title="Calculator not found"
          message="This calculator is not configured yet."
          actionLabel="Back to tools"
          onAction={() => navigation?.goBack()}
        />
      </ScreenShell>
    );
  }

  return (
    <ScreenShell
      title={config.title}
      subtitle={config.subtitle}
      showBack
      onBack={() => navigation?.goBack()}
    >
      {config.inputs.map((field) => (
        <View key={field.key} style={styles.field}>
          <Text style={styles.label}>
            {field.label}
            {field.unit ? <Text style={styles.unit}> ({field.unit})</Text> : null}
          </Text>
          <TextInput
            style={sharedStyles.input}
            value={values[field.key] ?? ''}
            onChangeText={(text) => setValues((prev) => ({ ...prev, [field.key]: text }))}
            placeholder={field.placeholder}
            placeholderTextColor={COLORS.mutedDark}
            keyboardType="decimal-pad"
            accessibilityLabel={field.placeholder}
          />
        </View>
      ))}

      <Card style={styles.resultCard}>
        <Text style={styles.resultTitle} accessibilityLiveRegion="polite">
          {config.resultLabel}
        </Text>
        {result ? (
          <>
            <Text style={styles.resultValue}>{result.value}</Text>
            {result.detail ? <Text style={styles.resultDetail}>{result.detail}</Text> : null}
          </>
        ) : (
          <Text style={styles.resultNote}>Enter all values above to see the live result.</Text>
        )}
      </Card>

      <Card style={styles.noteCard}>
        <Text style={styles.noteTitle}>Formula</Text>
        <Text style={styles.noteText}>{config.formulaNote}</Text>
      </Card>

      <Card style={styles.noteCard}>
        <Text style={styles.noteTitle}>Normal range</Text>
        <Text style={styles.noteText}>{config.normalRange}</Text>
        {ARABIC_NOTES[config.id] ? (
          <>
            <View style={sharedStyles.divider} />
            <Text style={styles.noteAr}>{ARABIC_NOTES[config.id]}</Text>
          </>
        ) : null}
      </Card>

      <Text style={styles.disclaimer}>
        For education only. Always verify calculations and follow local protocols before acting on a
        result.
      </Text>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  field: {
    marginBottom: SPACING.md,
  },
  label: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
    marginBottom: SPACING.xs,
  },
  unit: {
    color: COLORS.muted,
    fontWeight: '400',
  },
  resultCard: {
    marginTop: SPACING.sm,
    marginBottom: SPACING.md,
    borderColor: COLORS.cyan,
    backgroundColor: COLORS.surface2,
  },
  resultTitle: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.md,
    fontWeight: '800',
    marginBottom: SPACING.xs,
  },
  resultValue: {
    color: COLORS.text,
    fontSize: FONT_SIZE.xxl,
    fontWeight: '800',
  },
  resultDetail: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.md,
    marginTop: SPACING.xs,
  },
  resultNote: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.md,
    lineHeight: 22,
  },
  noteCard: {
    marginBottom: SPACING.md,
  },
  noteTitle: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.md,
    fontWeight: '800',
    marginBottom: SPACING.xs,
  },
  noteText: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    lineHeight: 22,
  },
  noteAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  disclaimer: {
    color: COLORS.mutedDark,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    textAlign: 'center',
    marginTop: SPACING.sm,
  },
});
