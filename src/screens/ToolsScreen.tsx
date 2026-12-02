import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { NavigationProp } from '@react-navigation/native';
import type { RootStackParamList, TabParamList } from '../navigation/types';
import { COLORS, FONT_SIZE, SPACING } from '../theme';
import Card from '../components/Card';
import ScreenShell from '../components/ScreenShell';
import { CALCULATORS } from '../utils/calculators';

type AppNavigation = NavigationProp<RootStackParamList & TabParamList>;

interface ToolsScreenProps {
  navigation?: AppNavigation;
}

export default function ToolsScreen({ navigation }: ToolsScreenProps) {
  return (
    <ScreenShell
      title="Clinical Tools"
      subtitle="Bedside calculators for everyday nursing practice. Always double-check results before acting on them."
      showBack
      onBack={() => navigation?.goBack()}
    >
      <View style={styles.grid}>
        {CALCULATORS.map((tool) => (
          <Card
            key={tool.id}
            style={styles.toolCard}
            onPress={() => navigation?.navigate('Calculator', { calcId: tool.id })}
          >
            <Text style={styles.toolTitle}>{tool.title}</Text>
            <Text style={styles.toolSub}>{tool.subtitle}</Text>
            <Text style={styles.open}>Open ›</Text>
          </Card>
        ))}
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  toolCard: {
    flex: 1,
    minWidth: '47%',
  },
  toolTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
  },
  toolSub: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 19,
    marginTop: 4,
  },
  open: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    marginTop: SPACING.sm,
  },
});
