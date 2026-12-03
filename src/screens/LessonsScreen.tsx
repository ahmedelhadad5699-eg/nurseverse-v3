import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { NavigationProp } from '@react-navigation/native';
import type { RootStackParamList, TabParamList } from '../navigation/types';
import { ALL_LESSONS } from '../data/catalog';
import type { Lesson } from '../data/types';
import { useProgress } from '../state/ProgressContext';
import { COLORS, SPACING } from '../theme';
import Chip from '../components/Chip';
import LessonRow from '../components/LessonRow';
import ScreenShell from '../components/ScreenShell';
import SearchBar from '../components/SearchBar';
import EmptyState from '../components/EmptyState';

type AppNavigation = NavigationProp<RootStackParamList & TabParamList>;

interface LessonsScreenProps {
  navigation?: AppNavigation;
}

type LessonStatus = 'Completed' | 'Not Started';

export default function LessonsScreen({ navigation }: LessonsScreenProps) {
  const { isLessonComplete } = useProgress();
  const [query, setQuery] = useState('');
  const [level, setLevel] = useState<number | 'All'>('All');

  // Numeric levels present in the real lesson data, in order.
  const levels = useMemo(() => {
    const seen = new Map<number, string>();
    ALL_LESSONS.forEach((lesson) => {
      if (!seen.has(lesson.level)) seen.set(lesson.level, lesson.levelName);
    });
    return Array.from(seen.entries())
      .sort((a, b) => a[0] - b[0])
      .map(([num, name]) => ({ num, name }));
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_LESSONS.filter((lesson) => {
      const matchesLevel = level === 'All' || lesson.level === level;
      const matchesQuery =
        q.length === 0 ||
        lesson.title.toLowerCase().includes(q) ||
        lesson.subtitle.toLowerCase().includes(q) ||
        lesson.unit.toLowerCase().includes(q);
      return matchesLevel && matchesQuery;
    });
  }, [query, level]);

  const grouped = useMemo(() => {
    const groups = new Map<string, { level: number; levelName: string; lessons: Lesson[] }>();
    filtered.forEach((lesson) => {
      const key = `${lesson.level}-${lesson.levelName}`;
      if (!groups.has(key)) {
        groups.set(key, { level: lesson.level, levelName: lesson.levelName, lessons: [] });
      }
      groups.get(key)!.lessons.push(lesson);
    });
    return Array.from(groups.values()).sort((a, b) => a.level - b.level);
  }, [filtered]);

  const statusFor = (lesson: Lesson): LessonStatus =>
    isLessonComplete(lesson.id) ? 'Completed' : 'Not Started';

  return (
    <ScreenShell
      title="Learning Path"
      subtitle="Lessons grouped by level — search or filter to find your next step."
      showBack
      onBack={() => navigation?.goBack()}
    >
      <SearchBar value={query} onChangeText={setQuery} placeholder="Search lessons..." />
      <View style={styles.chips}>
        <Chip label="All" selected={level === 'All'} onPress={() => setLevel('All')} />
        {levels.map((l) => (
          <Chip
            key={l.num}
            label={`Level ${l.num}`}
            selected={level === l.num}
            onPress={() => setLevel(l.num)}
          />
        ))}
      </View>

      {grouped.length === 0 ? (
        <EmptyState
          title="No lessons found"
          message="Try a different search term or level filter."
        />
      ) : (
        grouped.map((group) => (
          <View key={`${group.level}-${group.levelName}`}>
            <Text style={styles.groupTitle}>
              Level {group.level} · {group.levelName}
            </Text>
            {group.lessons.map((lesson) => {
              const status = statusFor(lesson);
              return (
                <LessonRow
                  key={lesson.id}
                  title={lesson.title}
                  subtitle={lesson.subtitle}
                  progress={status === 'Completed' ? 1 : 0}
                  status={status}
                  onPress={() => navigation?.navigate('LessonDetail', { lessonId: lesson.id })}
                />
              );
            })}
          </View>
        ))
      )}
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  groupTitle: {
    color: COLORS.cyan,
    fontSize: 15,
    fontWeight: '800',
    marginTop: SPACING.md,
    marginBottom: SPACING.sm,
  },
});
