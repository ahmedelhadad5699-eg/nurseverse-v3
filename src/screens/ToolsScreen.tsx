import React from 'react';
import { Pressable, Text, View } from 'react-native';
import type { NavigationProp } from '@react-navigation/native';
import type { RootStackParamList, TabParamList } from '../navigation/types';
import PageShell from '../ui/PageShell';
import { Glass, UI } from '../ui/kit2';
import { CALCULATORS } from '../utils/calculators';
import { DISEASES, SYSTEMS } from '../data/diseases';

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
        style={{ marginBottom: 10 }}
      >
        <Glass style={{ padding: 14, flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <View style={{ flex: 1 }}>
            <Text style={{ color: UI.text, fontSize: 16, fontWeight: '800' }}>Diseases Library</Text>
            <Text style={{ color: UI.muted, fontSize: 13, lineHeight: 19, marginTop: 3 }}>
              {DISEASES.length} diseases across {SYSTEMS.length} systems — one distinctive presentation each
            </Text>
          </View>
          <Text style={{ color: UI.cyan, fontSize: 13, fontWeight: '800' }}>Open ›</Text>
        </Glass>
      </Pressable>
      {CALCULATORS.map((tool) => (
        <Pressable
          key={tool.id}
          onPress={() => navigation?.navigate('Calculator', { calcId: tool.id })}
          accessibilityRole="button"
          accessibilityLabel={`${tool.title} calculator`}
          style={{ marginBottom: 10 }}
        >
          <Glass style={{ padding: 14, flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <View style={{ flex: 1 }}>
              <Text style={{ color: UI.text, fontSize: 16, fontWeight: '800' }}>{tool.title}</Text>
              <Text style={{ color: UI.muted, fontSize: 13, lineHeight: 19, marginTop: 3 }}>{tool.subtitle}</Text>
            </View>
            <Text style={{ color: UI.cyan, fontSize: 13, fontWeight: '800' }}>Open ›</Text>
          </Glass>
        </Pressable>
      ))}
    </PageShell>
  );
}
