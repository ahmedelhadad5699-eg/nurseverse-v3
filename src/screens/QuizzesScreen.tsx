import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { NavigationProp } from '@react-navigation/native';
import type { RootStackParamList, TabParamList } from '../navigation/types';
import { COLORS, SPACING } from '../theme';
import Card from '../components/Card';
import Chip from '../components/Chip';
import ScreenShell from '../components/ScreenShell';
import SearchBar from '../components/SearchBar';
import StatCard from '../components/StatCard';
import EmptyState from '../components/EmptyState';
import { ALL_QUIZ_SETS } from '../data/catalog';
import { useProgress } from '../state/ProgressContext';

type AppNavigation = NavigationProp<RootStackParamList & TabParamList>;

interface QuizzesScreenProps {
  navigation?: AppNavigation;
}

const FILTERS = ['All', 'Exams', 'Practice', 'By Level'];

/** Exams = NCLEX-style exam sets; Practice = review and specialty sets. */
function matchesTab(set: (typeof ALL_QUIZ_SETS)[number], tab: string): boolean {
  if (tab === 'All') return true;
  if (tab === 'Exams') return set.category === 'NCLEX-style';
  if (tab === 'Practice') return set.category !== 'NCLEX-style';
  if (tab === 'By Level') return set.level !== undefined;
  return true;
}

export default function QuizzesScreen({ navigation }: QuizzesScreenProps) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('All');
  const { quizBestScores } = useProgress();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const sets = ALL_QUIZ_SETS.filter((set) => {
      const matchesQuery =
        q.length === 0 ||
        set.title.toLowerCase().includes(q) ||
        set.description.toLowerCase().includes(q);
      return matchesTab(set, filter) && matchesQuery;
    });
    if (filter === 'By Level') {
      return [...sets].sort((a, b) => (a.level ?? 0) - (b.level ?? 0));
    }
    return sets;
  }, [query, filter]);

  const totalQuestions = ALL_QUIZ_SETS.reduce((sum, set) => sum + set.questions.length, 0);

  return (
    <ScreenShell
      title="Exams & Quizzes"
      subtitle="Challenge yourself, track your progress, and become a better nurse."
      showBack
      onBack={() => navigation?.goBack()}
    >
      <View style={styles.statsRow}>
        <StatCard label="Quiz Sets" value={String(ALL_QUIZ_SETS.length)} />
        <StatCard label="Questions" value={String(totalQuestions)} />
        <StatCard label="Pass Mark" value="70%" />
      </View>

      <SearchBar value={query} onChangeText={setQuery} placeholder="Search quizzes..." />
      <View style={styles.chips}>
        {FILTERS.map((f) => (
          <Chip key={f} label={f} selected={filter === f} onPress={() => setFilter(f)} />
        ))}
      </View>

      {filtered.length === 0 ? (
        <EmptyState title="No quizzes found" message="Try a different search term or filter." />
      ) : (
        filtered.map((set) => (
          <Card
            key={set.id}
            style={styles.quizCard}
            onPress={() => navigation?.navigate('QuizRunner', { setId: set.id })}
          >
            <View style={styles.topRow}>
              <View style={styles.textWrap}>
                <Text style={styles.kindLine}>
                  {set.category}
                  {set.level ? ` · Level ${set.level}` : ''}
                </Text>
                <Text style={styles.title}>{set.title}</Text>
                {set.titleAr ? <Text style={styles.titleAr}>{set.titleAr}</Text> : null}
                <Text style={styles.meta}>
                  {set.questions.length} questions
                </Text>
                <Text style={styles.description}>{set.description}</Text>
              </View>
            </View>
            <View style={styles.bottomRow}>
              <Text style={styles.score}>
                {quizBestScores[set.id] !== undefined
                  ? quizBestScores[set.id] >= 70
                    ? `Completed — best ${quizBestScores[set.id]}%`
                    : `In progress — best ${quizBestScores[set.id]}%`
                  : 'Not started'}
                {' — 70% to pass'}
              </Text>
              <Text style={styles.action}>Start ›</Text>
            </View>
          </Card>
        ))
      )}
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  statsRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  quizCard: {
    marginBottom: SPACING.sm,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  textWrap: {
    flex: 1,
    marginRight: SPACING.md,
  },
  kindLine: {
    color: COLORS.cyan,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  title: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: '700',
    marginTop: 4,
  },
  titleAr: {
    color: COLORS.muted,
    fontSize: 13,
    marginTop: 2,
    textAlign: 'right',
  },
  meta: {
    color: COLORS.cyan,
    fontSize: 13,
    fontWeight: '700',
    marginTop: 6,
  },
  description: {
    color: COLORS.muted,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 4,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: SPACING.md,
    paddingTop: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderSoft,
  },
  score: {
    color: COLORS.muted,
    fontSize: 13,
  },
  action: {
    color: COLORS.cyan,
    fontSize: 13,
    fontWeight: '700',
  },
});
