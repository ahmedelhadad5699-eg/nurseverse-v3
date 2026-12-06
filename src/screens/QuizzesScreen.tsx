import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import type { NavigationProp } from '@react-navigation/native';
import type { RootStackParamList, TabParamList } from '../navigation/types';
import SideDrawer from '../components/SideDrawer';
import { Screen, Glass, Pill, UI } from '../ui/kit2';
import { QUIZ_INDEX } from '../data/catalog-index';
import type { QuizSet } from '../data/types';
import { useProgress } from '../state/ProgressContext';
import { QUIZ_PASS_PCT, deriveQuizState, quizStats } from '../utils/quizStates';
import { COLORS, cyanAlpha, whiteAlpha } from '../theme';

type AppNavigation = NavigationProp<RootStackParamList & TabParamList>;

interface QuizzesScreenProps {
  navigation?: AppNavigation;
}

/**
 * Exams & Quizzes, native v5 layout. Real data: all quiz sets with real
 * pagination (10 per page), real state (Completed = best score >= 80%,
 * In Progress = attempted, Not started), best score as the bar. The app has
 * no timer or locks, so cards show "Pass 70%" and "Not started".
 */
const CYAN = UI.cyan; // identity cyan, not a third cyan
const PER_PAGE = 10;
const FILTERS = ['All', 'Quizzes', 'Exams', 'Practice', 'By Level'] as const;
type Filter = (typeof FILTERS)[number];
const hb = { width: 44, height: 44, borderRadius: 14, backgroundColor: COLORS.glass2, borderWidth: 1, borderColor: UI.line, alignItems: 'center', justifyContent: 'center' } as const;

type Kind = 'Quiz' | 'Exam' | 'Practice';
export function quizKind(set: { category: string }): Kind {
  if (set.category === 'NCLEX-style') return 'Exam';
  return /quiz/i.test(set.category) ? 'Quiz' : 'Practice';
}
function matchesFilter(set: { category: string }, f: Filter): boolean {
  if (f === 'All' || f === 'By Level') return true;
  const k = quizKind(set);
  return (f === 'Quizzes' && k === 'Quiz') || (f === 'Exams' && k === 'Exam') || (f === 'Practice' && k === 'Practice');
}

function Inner({ navigation }: { navigation?: AppNavigation }) {
  const { quizBestScores, quizAttempts } = useProgress();
  const [filter, setFilter] = useState<Filter>('All');
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState('');
  const [searching, setSearching] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const nav = navigation as { navigate: (n: string, p?: object) => void; goBack: () => void } | undefined;

  const stats = useMemo(() => quizStats(QUIZ_INDEX, quizBestScores, quizAttempts), [quizBestScores, quizAttempts]);
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const sets = QUIZ_INDEX.filter((s) => matchesFilter(s, filter) && (q === '' || s.title.toLowerCase().includes(q) || s.description.toLowerCase().includes(q)));
    return filter === 'By Level' ? [...sets].sort((a, b) => (a.level ?? 0) - (b.level ?? 0)) : sets;
  }, [filter, query]);
  const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const cur = Math.min(page, pages);
  const shown = filtered.slice((cur - 1) * PER_PAGE, cur * PER_PAGE);
  const from = filtered.length === 0 ? 0 : (cur - 1) * PER_PAGE + 1;
  const to = (cur - 1) * PER_PAGE + shown.length;
  const statVals: [string, string][] = [
    ['Total', String(stats.totalSets)],
    ['Done', String(stats.completedSets)],
    ['Active', String(stats.inProgressSets)],
    ['Average', stats.averageBest === null ? '–' : `${stats.averageBest}%`],
  ];

  return (
    <Screen>
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 28 }} showsVerticalScrollIndicator={false} style={{ flex: 1 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Pressable onPress={() => setMenuOpen(true)} accessibilityRole="button" accessibilityLabel="Open menu" style={hb}><Ionicons name="menu" size={22} color={UI.text} /></Pressable>
          <Text style={{ color: UI.text, fontSize: 20, fontWeight: '800', flex: 1 }}>Exams & Quizzes</Text>
          <Pressable onPress={() => setSearching((v) => !v)} accessibilityRole="button" accessibilityLabel="Search" style={hb}><Ionicons name="search" size={20} color={UI.text} /></Pressable>
        </View>
        {searching ? (
          <View style={{ marginTop: 12, height: 46, borderRadius: 14, borderWidth: 1, borderColor: cyanAlpha(0.45), backgroundColor: whiteAlpha(0.05), justifyContent: 'center', paddingHorizontal: 14 }}>
            <TextInput value={query} onChangeText={(t) => { setQuery(t); setPage(1); }} placeholder="Search quizzes..." placeholderTextColor={UI.muted}
              accessibilityLabel="Search quizzes" autoFocus style={{ color: COLORS.white, fontSize: 15, paddingVertical: 0, outlineStyle: 'none' } as never} />
          </View>
        ) : null}

        <View style={{ flexDirection: 'row', gap: 8, marginTop: 14 }}>
          {statVals.map(([l, v]) => (
            <Glass key={l} style={{ flex: 1, padding: 10, alignItems: 'center' }}>
              <Text style={{ color: UI.text, fontSize: 18, fontWeight: '800' }}>{v}</Text>
              <Text style={{ color: UI.muted, fontSize: 10.5, marginTop: 2 }} numberOfLines={1}>{l}</Text>
            </Glass>
          ))}
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingVertical: 14 }} style={{ flex: 1 }}>
          {FILTERS.map((f) => (
            <Pressable key={f} onPress={() => { setFilter(f); setPage(1); }} accessibilityRole="button" accessibilityLabel={`Filter ${f}`}>
              <Pill on={filter === f} label={f} />
            </Pressable>
          ))}
        </ScrollView>

        {shown.length === 0 ? <Text style={{ color: UI.muted, textAlign: 'center', marginTop: 30 }}>No quizzes match.</Text> : null}
        {shown.map((set) => {
          const best = quizBestScores[set.id] ?? quizAttempts[set.id]?.pct;
          const state = deriveQuizState(quizAttempts[set.id], quizBestScores[set.id]);
          const pct = best === undefined || !Number.isFinite(best) ? 0 : Math.max(0, Math.min(100, Math.round(best)));
          const kind = quizKind(set);
          const done = state === 'Completed';
          const prog = state === 'Continue';
          const label = done ? 'Completed' : prog ? 'In Progress' : 'Not started';
          const btn = done ? 'Review' : prog ? 'Continue' : 'Start';
          return (
            <Pressable key={set.id} onPress={() => nav?.navigate('QuizRunner', { setId: set.id })} accessibilityRole="button" accessibilityLabel={`${set.title} ${btn}`} style={{ marginBottom: 10 }}>
              <Glass style={{ padding: 14 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                  <View style={{ width: 46, height: 46, borderRadius: 14, backgroundColor: cyanAlpha(0.14), alignItems: 'center', justifyContent: 'center' }}>
                    <Ionicons name={kind === 'Exam' ? 'ribbon-outline' : kind === 'Quiz' ? 'document-text-outline' : 'create-outline'} size={24} color={CYAN} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text numberOfLines={2} style={{ color: UI.text, fontSize: 14.5, fontWeight: '800' }}>{set.title}</Text>
                    <Text numberOfLines={2} style={{ color: UI.muted, fontSize: 12, marginTop: 2 }}>
                      {`${kind}${set.level ? ` · Level ${set.level}` : ''} · ${set.questionCount} Questions · Pass ${QUIZ_PASS_PCT}%`}
                    </Text>
                  </View>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 12 }}>
                  <View style={{ flex: 1, height: 6, borderRadius: 3, backgroundColor: COLORS.glass3, overflow: 'hidden' }}>
                    <View style={{ width: `${pct}%`, height: '100%', backgroundColor: done ? UI.ok : CYAN }} />
                  </View>
                  <Text style={{ color: UI.muted, fontSize: 12 }}>{`${pct}%`}</Text>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 10 }}>
                  <Text style={{ color: done ? COLORS.successBright : UI.muted, fontSize: 12.5, fontWeight: '700' }}>{label}</Text>
                  <View style={{ backgroundColor: CYAN, borderRadius: 999, paddingHorizontal: 16, paddingVertical: 7 }}>
                    <Text style={{ color: UI.bg, fontSize: 12.5, fontWeight: '800' }}>{`${btn} →`}</Text>
                  </View>
                </View>
              </Glass>
            </Pressable>
          );
        })}

        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 6 }}>
          <Pressable disabled={cur <= 1} onPress={() => setPage(cur - 1)} accessibilityRole="button" accessibilityLabel="Previous page" style={[hb, { opacity: cur <= 1 ? 0.35 : 1 }]} accessibilityState={{ disabled: !!(cur <= 1) }}><Ionicons name="chevron-back" size={20} color={UI.text} /></Pressable>
          <Text style={{ color: UI.muted, fontSize: 12.5 }}>{`Showing ${from} - ${to} of ${filtered.length}`}</Text>
          <Pressable disabled={cur >= pages} onPress={() => setPage(cur + 1)} accessibilityRole="button" accessibilityLabel="Next page" style={[hb, { opacity: cur >= pages ? 0.35 : 1 }]} accessibilityState={{ disabled: !!(cur >= pages) }}><Ionicons name="chevron-forward" size={20} color={UI.text} /></Pressable>
        </View>
      </ScrollView>
      <SideDrawer open={menuOpen} onClose={() => setMenuOpen(false)} navigation={nav as never} current="Quizzes" />
    </Screen>
  );
}

export default function QuizzesScreen({ navigation }: QuizzesScreenProps) {
  return <Inner navigation={navigation} />;
}
