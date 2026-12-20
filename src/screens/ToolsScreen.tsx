import React from 'react';
import { Pressable, Text, View } from 'react-native';
import type { NavigationProp } from '@react-navigation/native';
import type { RootStackParamList, TabParamList } from '../navigation/types';
import PageShell from '../ui/PageShell';
import { Glass, UI } from '../ui/kit2';
import { CALCULATORS } from '../utils/calculators';
import { DISEASES, SYSTEMS } from '../data/diseases';
import LucideIcon from '../components/LucideIcon';
import type { LucideIconName } from '../components/LucideIcon';
import { cyanAlpha, FONT_SIZE, SPACING } from '../theme';

// Decorative Lucide glyph per calculator; the row title/label is unchanged.
const TOOL_ICON: Record<string, LucideIconName> = {
  'iv-drip': 'droplets',
  bmi: 'scale',
  gcs: 'brain',
  'anion-gap': 'flask-conical',
  'creatinine-clearance': 'test-tube',
  'maintenance-fluids': 'glass-water',
  map: 'heart-pulse',
  'corrected-calcium': 'pill',
  parkland: 'flame',
  'ideal-body-weight': 'weight',
};

function IconChip({ name }: { name: LucideIconName }) {
  return (
    <View
      style={{
        width: 40,
        height: 40,
        borderRadius: 13,
        backgroundColor: cyanAlpha(0.14),
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <LucideIcon name={name} />
    </View>
  );
}

function OpenAffordance() {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: SPACING.xxs }}>
      <Text style={{ color: UI.cyan, fontSize: FONT_SIZE.sm, fontWeight: '800' }}>Open</Text>
      <LucideIcon name="chevron-right" size={16} />
    </View>
  );
}

type AppNavigation = NavigationProp<RootStackParamList & TabParamList>;

interface ToolsScreenProps {
  navigation?: AppNavigation;
}

export default function ToolsScreen({ navigation }: ToolsScreenProps) {
  return (
    <PageShell
      title="Clinical Tools"
      subtitle="Bedside calculators for everyday nursing practice. Always double-check results before acting on them."
      navigation={navigation}
      current="Tools"
    >
      <Pressable
        onPress={() => navigation?.navigate('Diseases')}
        accessibilityRole="button"
        accessibilityLabel="Diseases Library"
        style={{ marginBottom: SPACING.md }}
      >
        <Glass
          style={{
            padding: SPACING.lg,
            flexDirection: 'row',
            alignItems: 'center',
            gap: SPACING.md,
          }}
        >
          <IconChip name="book-open" />
          <View style={{ flex: 1 }}>
            <Text style={{ color: UI.text, fontSize: FONT_SIZE.md, fontWeight: '800' }}>
              Diseases Library
            </Text>
            <Text
              style={{
                color: UI.cyan,
                fontSize: FONT_SIZE.sm,
                textAlign: 'right',
                writingDirection: 'rtl',
              }}
            >
              مكتبة الأمراض
            </Text>
            <Text
              style={{
                color: UI.muted,
                fontSize: FONT_SIZE.sm,
                lineHeight: 19,
                marginTop: SPACING.xs,
              }}
            >
              {DISEASES.length} diseases across {SYSTEMS.length} systems — one or two distinctive
              presentations each
            </Text>
            <Text
              style={{
                color: UI.muted,
                fontSize: FONT_SIZE.sm,
                lineHeight: 19,
                textAlign: 'right',
                writingDirection: 'rtl',
              }}
            >
              عرض مميز واحد لكل مرض، للمراجعة السريعة
            </Text>
          </View>
          <OpenAffordance />
        </Glass>
      </Pressable>
      <Pressable
        onPress={() => navigation?.navigate('DrugReference')}
        accessibilityRole="button"
        accessibilityLabel="Drug Reference"
        style={{ marginBottom: SPACING.md }}
      >
        <Glass
          style={{
            padding: SPACING.lg,
            flexDirection: 'row',
            alignItems: 'center',
            gap: SPACING.md,
          }}
        >
          <IconChip name="pill" />
          <View style={{ flex: 1 }}>
            <Text style={{ color: UI.text, fontSize: FONT_SIZE.md, fontWeight: '800' }}>
              Drug Reference
            </Text>
            <Text
              style={{
                color: UI.muted,
                fontSize: FONT_SIZE.sm,
                lineHeight: 19,
                marginTop: SPACING.xs,
              }}
            >
              Live RxNorm drug names + openFDA label summaries — indications, warnings,
              contraindications
            </Text>
            <Text
              style={{
                color: UI.muted,
                fontSize: FONT_SIZE.sm,
                lineHeight: 19,
                marginTop: SPACING.xs,
                textAlign: 'right',
              }}
            >
              مرجع أدوية مباشر: دواعي الاستعمال والتحذيرات وموانع الاستعمال من النشرة الرسمية
            </Text>
          </View>
          <OpenAffordance />
        </Glass>
      </Pressable>
      {CALCULATORS.map((tool) => (
        <Pressable
          key={tool.id}
          onPress={() => navigation?.navigate('Calculator', { calcId: tool.id })}
          accessibilityRole="button"
          accessibilityLabel={`${tool.title} calculator`}
          style={{ marginBottom: SPACING.md }}
        >
          <Glass
            style={{
              padding: SPACING.lg,
              flexDirection: 'row',
              alignItems: 'center',
              gap: SPACING.md,
            }}
          >
            <IconChip name={TOOL_ICON[tool.id] ?? 'calculator'} />
            <View style={{ flex: 1 }}>
              <Text style={{ color: UI.text, fontSize: FONT_SIZE.md, fontWeight: '800' }}>
                {tool.title}
              </Text>
              <Text
                style={{
                  color: UI.muted,
                  fontSize: FONT_SIZE.sm,
                  lineHeight: 19,
                  marginTop: SPACING.xs,
                }}
              >
                {tool.subtitle}
              </Text>
            </View>
            <OpenAffordance />
          </Glass>
        </Pressable>
      ))}
    </PageShell>
  );
}
