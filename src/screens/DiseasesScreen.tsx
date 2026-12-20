import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { NavigationProp } from '@react-navigation/native';
import type { RootStackParamList, TabParamList } from '../navigation/types';
import { COLORS, FONT_SIZE, SPACING } from '../theme';
import Card from '../components/Card';
import EmptyState from '../components/EmptyState';
import ScreenShell from '../components/ScreenShell';
import SearchBar from '../components/SearchBar';
import { DISEASES, SYSTEMS, SYSTEM_AR } from '../data/diseases';
import { foldForSearch } from '../content/lessonSearch';

type AppNavigation = NavigationProp<RootStackParamList & TabParamList>;

interface DiseasesScreenProps {
  navigation?: AppNavigation;
}

export default function DiseasesScreen({ navigation }: DiseasesScreenProps) {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = foldForSearch(query.trim());
    if (q.length === 0) return DISEASES;
    return DISEASES.filter((disease) =>
      foldForSearch(
        [
          disease.name,
          disease.nameAr,
          disease.system,
          SYSTEM_AR[disease.system] ?? '',
          disease.ar,
          ...disease.presentations,
        ].join(' '),
      ).includes(q),
    );
  }, [query]);

  const grouped = useMemo(() => {
    const groups: Record<string, typeof DISEASES> = {};
    filtered.forEach((disease) => {
      if (!groups[disease.system]) groups[disease.system] = [];
      groups[disease.system].push(disease);
    });
    return SYSTEMS.filter((system) => groups[system]).map((system) => ({
      system,
      diseases: groups[system],
    }));
  }, [filtered]);

  return (
    <ScreenShell
      title="Diseases Library"
      titleAr="مكتبة الأمراض"
      subtitle={`One or two distinctive presentations per disease — built for fast revision. ${DISEASES.length} diseases across ${SYSTEMS.length} systems.`}
      subtitleAr="عرض مميز واحد لكل مرض — مصمم للمراجعة السريعة."
      showBack
      onBack={() => navigation?.goBack()}
    >
      <SearchBar
        value={query}
        onChangeText={setQuery}
        placeholder="Search diseases... / ابحث عن مرض"
      />

      {grouped.length === 0 ? (
        <EmptyState
          title="No diseases found"
          message="Try a different search term."
          messageAr="جرّب كلمة بحث مختلفة."
        />
      ) : (
        grouped.map((group) => (
          <View key={group.system}>
            <Text style={styles.groupTitle}>
              {group.system} ({group.diseases.length})
            </Text>
            {SYSTEM_AR[group.system] ? (
              <Text style={styles.groupTitleAr}>{SYSTEM_AR[group.system]}</Text>
            ) : null}
            {group.diseases.map((disease) => (
              <Card
                key={disease.id}
                style={styles.diseaseCard}
                accessibilityLabel={disease.name}
                onPress={() => navigation?.navigate('DiseaseDetail', { diseaseId: disease.id })}
              >
                <Text style={styles.name}>{disease.name}</Text>
                <Text style={styles.nameAr}>{disease.nameAr}</Text>
                {disease.presentations.map((presentation, i) => (
                  <Text key={i} style={styles.distinctive}>
                    • {presentation}
                  </Text>
                ))}
                <Text style={styles.arabic}>{disease.ar}</Text>
              </Card>
            ))}
          </View>
        ))
      )}
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  groupTitle: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.md,
    fontWeight: '800',
    marginTop: SPACING.md,
    marginBottom: SPACING.sm,
  },
  groupTitleAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: -SPACING.xs,
    marginBottom: SPACING.sm,
  },
  diseaseCard: {
    marginBottom: SPACING.sm,
  },
  name: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
  },
  nameAr: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: SPACING.xxs,
  },
  distinctive: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    marginTop: SPACING.xs,
  },
  arabic: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: SPACING.xs,
  },
});
