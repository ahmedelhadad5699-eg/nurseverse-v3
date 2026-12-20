import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import type { NavigationProp } from '@react-navigation/native';
import type { RootStackParamList, TabParamList } from '../navigation/types';
import SideDrawer from '../components/SideDrawer';
import { useDesktopSidebar } from '../components/shellLayout';
import { Screen, Glass, Pill, UI } from '../ui/kit2';
import { QUIZ_INDEX, TOTAL_QUESTIONS } from '../data/lessonIndex';
import type { QuizSet } from '../data/types';
import { useProgress } from '../state/ProgressContext';
import { QUIZ_PASS_PCT, deriveQuizState, quizStats } from '../utils/quizStates';
import { recommendNextSet } from '../engine/smartQuestionEngine';
import {
  quizGroup,
  quizGroupCounts,
  quizKindLabel,
  sortQuizSets,
  type QuizGroup,
} from '../utils/quizOrdering';
import {
  CONTENT_WIDTH,
  COLORS,
  cyanAlpha,
  whiteAlpha,
  FONT_SIZE,
  SPACING,
  RADIUS,
  useResponsive,
} from '../theme';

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
const FILTERS = ['All', 'Lesson Practice', 'Mastery Expansion', 'Exams & Specialty'] as const;
type Filter = (typeof FILTERS)[number];
const hb = {
  width: 44,
  height: 44,
  borderRadius: 14,
  backgroundColor: COLORS.glass2,
  borderWidth: 1,
  borderColor: UI.line,
  alignItems: 'center',
  justifyContent: 'center',
} as const;

function matchesFilter(set: { id: string; title: string; category: string }, f: Filter): boolean {
  return f === 'All' || quizGroup(set) === (f as QuizGroup);
}
const fmt = (n: number) => n.toLocaleString('en-US');

function Inner({ navigation }: { navigation?: AppNavigation }) {
  const {
    width: winW,
    height: winH,
    gutter: themeGutter,
    isTabletUp,
  } = useResponsive(CONTENT_WIDTH.wide);
  const isSmall = winW < 380;
  const isShort = winH < 500;
  const gutter = isSmall ? SPACING.md : themeGutter;
  const { quizBestScores, quizAttempts, reviewItems } = useProgress();
  const [filter, setFilter] = useState<Filter>('All');
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState('');
  const [searching, setSearching] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const desktopSidebar = useDesktopSidebar(); // desktop: persistent sidebar replaces hamburger+drawer
  const nav = navigation as
    { navigate: (n: string, p?: object) => void; goBack: () => void } | undefined;

  const stats = useMemo(
    () => quizStats(QUIZ_INDEX, quizBestScores, quizAttempts),
    [quizBestScores, quizAttempts],
  );
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const sets = QUIZ_INDEX.filter(
      (s) =>
        matchesFilter(s, filter) &&
        (q === '' ||
          s.title.toLowerCase().includes(q) ||
          (s.titleAr ?? '').includes(query.trim()) ||
          s.description.toLowerCase().includes(q)),
    );
    // Professional curriculum order always: level, then lesson sequence.
    return sortQuizSets(sets);
  }, [filter, query]);
  const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const cur = Math.min(page, pages);
  const shown = filtered.slice((cur - 1) * PER_PAGE, cur * PER_PAGE);
  const from = filtered.length === 0 ? 0 : (cur - 1) * PER_PAGE + 1;
  const to = (cur - 1) * PER_PAGE + shown.length;
  const groupCounts = useMemo(() => quizGroupCounts(QUIZ_INDEX), []);
  const filteredQuestions = filtered.reduce((sum, s) => sum + s.questionCount, 0);
  // Labelled honestly: 26,770 is questions, 1,482 is sets — never a bare "Total".
  const statVals: [string, string][] = [
    ['Questions', fmt(TOTAL_QUESTIONS)],
    ['Quiz sets', fmt(stats.totalSets)],
    ['Completed', fmt(stats.completedSets)],
    ['Average best', stats.averageBest === null ? '–' : `${stats.averageBest}%`],
  ];

  return (
    <Screen>
      <ScrollView
        contentContainerStyle={{
          padding: gutter,
          paddingBottom: isShort ? SPACING.xxl : SPACING.xxxl,
          width: '100%',
          maxWidth: winW >= 768 ? CONTENT_WIDTH.wide : CONTENT_WIDTH.standard,
          alignSelf: 'center',
        }}
        showsVerticalScrollIndicator={false}
        style={{ flex: 1 }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: SPACING.md }}>
          {desktopSidebar ? null : (
            <Pressable
              onPress={() => setMenuOpen(true)}
              accessibilityRole="button"
              accessibilityLabel="Open menu"
              style={hb}
            >
              <Ionicons name="menu" size={22} color={UI.text} />
            </Pressable>
          )}
          <Text
            numberOfLines={2}
            style={{
              color: UI.text,
              fontSize: isSmall ? FONT_SIZE.lg : FONT_SIZE.xl,
              lineHeight: isSmall ? 24 : 28,
              fontWeight: '800',
              flex: 1,
              minWidth: 0,
            }}
          >
            Exams & Quizzes
          </Text>
          <Pressable
            onPress={() => setSearching((v) => !v)}
            accessibilityRole="button"
            accessibilityLabel="Search"
            style={hb}
          >
            <Ionicons name="search" size={20} color={UI.text} />
          </Pressable>
        </View>
        {searching ? (
          <View
            style={{
              marginTop: SPACING.md,
              height: 46,
              borderRadius: 14,
              borderWidth: 1,
              borderColor: cyanAlpha(0.45),
              backgroundColor: whiteAlpha(0.05),
              justifyContent: 'center',
              paddingHorizontal: SPACING.lg,
            }}
          >
            <TextInput
              value={query}
              onChangeText={(t) => {
                setQuery(t);
                setPage(1);
              }}
              placeholder="Search quizzes..."
              placeholderTextColor={UI.muted}
              accessibilityLabel="Search quizzes"
              autoFocus
              style={
                {
                  flex: 1,
                  minWidth: 0,
                  minHeight: 44,
                  alignSelf: 'stretch',
                  color: COLORS.white,
                  fontSize: FONT_SIZE.md,
                  paddingVertical: 0,
                  outlineStyle: 'none',
                } as never
              }
            />
          </View>
        ) : null}

        <View
          style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            gap: SPACING.sm,
            marginTop: isShort ? SPACING.md : SPACING.lg,
          }}
        >
          {statVals.map(([l, v]) => (
            <Glass
              key={l}
              style={{
                flexGrow: 1,
                flexBasis: isSmall ? '46%' : '22%',
                minWidth: 0,
                padding: isSmall ? SPACING.sm : SPACING.md,
                alignItems: 'center',
              }}
            >
              <Text style={{ color: UI.text, fontSize: FONT_SIZE.lg, fontWeight: '800' }}>{v}</Text>
              <Text
                style={{ color: UI.muted, fontSize: FONT_SIZE.xs, marginTop: SPACING.xxs }}
                numberOfLines={1}
              >
                {l}
              </Text>
            </Glass>
          ))}
        </View>

        <Text style={{ color: UI.muted, fontSize: FONT_SIZE.sm, marginTop: SPACING.md }}>
          {`${fmt(groupCounts[1].questions)} lesson-practice + ${fmt(groupCounts[3].questions)} exams/specialty + ${fmt(groupCounts[2].questions)} Mastery Expansion questions · ${fmt(stats.completedSets)} completed · ${fmt(stats.inProgressSets)} in progress · ${fmt(stats.notStartedSets)} not started. Bilingual explanations for every option.`}
        </Text>
        <Text
          style={{
            color: UI.muted,
            fontSize: FONT_SIZE.sm,
            marginTop: SPACING.xs,
            textAlign: 'right',
          }}
        >
          أسئلة تدريب الدروس والامتحانات والتخصصات وتوسعة الإتقان، مع شرح ثنائي اللغة لكل اختيار.
        </Text>

        {(() => {
          const today = new Date().toISOString().slice(0, 10);
          const dueSetIds = Object.values(reviewItems ?? {})
            .filter((i) => i.dueDay <= today)
            .map((i) => i.setId);
          const rec = recommendNextSet(QUIZ_INDEX, quizAttempts, dueSetIds);
          if (!rec) return null;
          const recSet = QUIZ_INDEX.find((x) => x.id === rec.setId);
          return (
            <Pressable
              onPress={() => nav?.navigate('QuizRunner', { setId: rec.setId })}
              accessibilityRole="button"
              accessibilityLabel={`Smart adaptive session ${recSet?.title ?? ''}`}
              style={{ marginTop: SPACING.lg }}
            >
              <Glass
                style={{
                  padding: isSmall ? SPACING.md : SPACING.lg,
                  borderColor: cyanAlpha(0.55),
                  borderWidth: 1,
                }}
              >
                <Text style={{ color: CYAN, fontSize: FONT_SIZE.xs, fontWeight: '800' }}>
                  SMART ADAPTIVE ENGINE
                </Text>
                <Text
                  style={{
                    color: UI.muted,
                    fontSize: FONT_SIZE.sm,
                    textAlign: 'right',
                    writingDirection: 'rtl',
                  }}
                >
                  محرك ذكي تكيفي للأسئلة
                </Text>
                <Text
                  style={{
                    color: UI.text,
                    fontSize: FONT_SIZE.md,
                    fontWeight: '800',
                    marginTop: SPACING.sm,
                  }}
                >
                  {recSet?.title}
                </Text>
                <Text
                  style={{
                    color: UI.muted,
                    fontSize: FONT_SIZE.sm,
                    lineHeight: 20,
                    marginTop: SPACING.xs,
                  }}
                >
                  {rec.reasonEn}
                </Text>
                <Text
                  style={{
                    color: UI.muted,
                    fontSize: FONT_SIZE.sm,
                    lineHeight: 20,
                    textAlign: 'right',
                    writingDirection: 'rtl',
                  }}
                >
                  {rec.reasonAr}
                </Text>
                <Text
                  style={{
                    color: CYAN,
                    fontSize: FONT_SIZE.sm,
                    fontWeight: '800',
                    marginTop: SPACING.sm,
                  }}
                >
                  Start smart session →
                </Text>
              </Glass>
            </Pressable>
          );
        })()}

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{
            gap: SPACING.sm,
            paddingVertical: isShort ? SPACING.md : SPACING.lg,
            paddingRight: SPACING.sm,
          }}
        >
          {FILTERS.map((f) => {
            const c = groupCounts.find((g) => g.group === f);
            return (
              <Pressable
                key={f}
                onPress={() => {
                  setFilter(f);
                  setPage(1);
                }}
                accessibilityRole="button"
                accessibilityLabel={`Filter ${f}, ${c?.sets ?? 0} sets`}
              >
                <Pill on={filter === f} label={`${f} · ${fmt(c?.sets ?? 0)}`} />
              </Pressable>
            );
          })}
        </ScrollView>

        <Text style={{ color: UI.text, fontSize: FONT_SIZE.sm, fontWeight: '800' }}>
          {`${fmt(filtered.length)} sets · ${fmt(filteredQuestions)} questions — ordered by level, then lesson`}
        </Text>
        <Text
          style={{
            color: UI.muted,
            fontSize: FONT_SIZE.sm,
            textAlign: 'right',
            writingDirection: 'rtl',
            marginBottom: SPACING.md,
          }}
        >
          مرتبة حسب المستوى ثم ترتيب الدرس
        </Text>
        {shown.length === 0 ? (
          <Text style={{ color: UI.muted, textAlign: 'center', marginTop: SPACING.xxxl }}>
            No quizzes match.
          </Text>
        ) : null}
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.md }}>
          {shown.map((set) => {
            const best = quizBestScores[set.id] ?? quizAttempts[set.id]?.pct;
            const state = deriveQuizState(quizAttempts[set.id], quizBestScores[set.id]);
            const pct =
              best === undefined || !Number.isFinite(best)
                ? 0
                : Math.max(0, Math.min(100, Math.round(best)));
            const kind = quizKindLabel(set);
            const done = state === 'Completed';
            const prog = state === 'Continue';
            const label = done ? 'Completed' : prog ? 'In Progress' : 'Not started';
            const btn = done ? 'Review' : prog ? 'Continue' : 'Start';
            return (
              <Pressable
                key={set.id}
                onPress={() => nav?.navigate('QuizRunner', { setId: set.id })}
                accessibilityRole="button"
                accessibilityLabel={`${set.title} ${btn}`}
                style={{ flexGrow: 1, flexBasis: isTabletUp ? '48%' : '100%', minWidth: 0 }}
              >
                <Glass style={{ padding: isSmall ? SPACING.md : SPACING.lg, flex: 1 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: SPACING.md }}>
                    <View
                      style={{
                        width: 46,
                        height: 46,
                        flexShrink: 0,
                        borderRadius: 14,
                        backgroundColor: cyanAlpha(0.14),
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Ionicons
                        name={
                          kind === 'Exam' || kind === 'Specialty Quiz'
                            ? 'ribbon-outline'
                            : kind === 'Mastery Expansion'
                              ? 'layers-outline'
                              : kind === 'Review Quiz'
                                ? 'document-text-outline'
                                : 'create-outline'
                        }
                        size={24}
                        color={CYAN}
                      />
                    </View>
                    <View style={{ flex: 1, minWidth: 0 }}>
                      <Text
                        numberOfLines={2}
                        style={{ color: UI.text, fontSize: FONT_SIZE.md, fontWeight: '800' }}
                      >
                        {set.title}
                      </Text>
                      {set.titleAr ? (
                        <Text
                          numberOfLines={1}
                          style={{
                            color: UI.muted,
                            fontSize: FONT_SIZE.sm,
                            marginTop: SPACING.xxs,
                            textAlign: 'right',
                            writingDirection: 'rtl',
                          }}
                        >
                          {set.titleAr}
                        </Text>
                      ) : null}
                      <Text
                        numberOfLines={2}
                        style={{ color: UI.muted, fontSize: FONT_SIZE.sm, marginTop: SPACING.xxs }}
                      >
                        {`${kind}${set.level ? ` · Level ${set.level}` : ''} · ${fmt(set.questionCount)} questions · Pass ${QUIZ_PASS_PCT}%`}
                      </Text>
                    </View>
                  </View>
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: SPACING.md,
                      marginTop: SPACING.md,
                    }}
                  >
                    <View
                      style={{
                        flex: 1,
                        height: 6,
                        borderRadius: 3,
                        backgroundColor: COLORS.glass3,
                        overflow: 'hidden',
                      }}
                    >
                      <View
                        style={{ width: `${pct}%`, flex: 1, backgroundColor: done ? UI.ok : CYAN }}
                      />
                    </View>
                    <Text
                      style={{ color: UI.muted, fontSize: FONT_SIZE.sm, flexShrink: 0 }}
                    >{`${pct}%`}</Text>
                  </View>
                  <View
                    style={{
                      flexDirection: 'row',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: SPACING.sm,
                      marginTop: SPACING.md,
                    }}
                  >
                    <Text
                      style={{
                        color: done ? COLORS.successBright : UI.muted,
                        fontSize: FONT_SIZE.sm,
                        fontWeight: '700',
                        flexShrink: 1,
                      }}
                    >
                      {label}
                    </Text>
                    <View
                      style={{
                        backgroundColor: CYAN,
                        borderRadius: RADIUS.pill,
                        paddingHorizontal: SPACING.lg,
                        paddingVertical: SPACING.sm,
                      }}
                    >
                      <Text
                        style={{ color: UI.bg, fontSize: FONT_SIZE.sm, fontWeight: '800' }}
                      >{`${btn} →`}</Text>
                    </View>
                  </View>
                </Glass>
              </Pressable>
            );
          })}
        </View>

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: SPACING.sm,
            marginTop: SPACING.lg,
          }}
        >
          <Pressable
            disabled={cur <= 1}
            onPress={() => setPage(cur - 1)}
            accessibilityRole="button"
            accessibilityLabel="Previous page"
            style={[hb, { opacity: cur <= 1 ? 0.35 : 1 }]}
            accessibilityState={{ disabled: !!(cur <= 1) }}
          >
            <Ionicons name="chevron-back" size={20} color={UI.text} />
          </Pressable>
          <Text
            numberOfLines={1}
            style={{
              color: UI.muted,
              fontSize: FONT_SIZE.sm,
              flex: 1,
              minWidth: 0,
              textAlign: 'center',
            }}
          >{`Showing ${fmt(from)}–${fmt(to)} of ${fmt(filtered.length)} sets · Page ${fmt(cur)} of ${fmt(pages)}`}</Text>
          <Pressable
            disabled={cur >= pages}
            onPress={() => setPage(cur + 1)}
            accessibilityRole="button"
            accessibilityLabel="Next page"
            style={[hb, { opacity: cur >= pages ? 0.35 : 1 }]}
            accessibilityState={{ disabled: !!(cur >= pages) }}
          >
            <Ionicons name="chevron-forward" size={20} color={UI.text} />
          </Pressable>
        </View>
      </ScrollView>
      <SideDrawer
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        navigation={nav as never}
        current="Quizzes"
      />
    </Screen>
  );
}

export default function QuizzesScreen({ navigation }: QuizzesScreenProps) {
  return <Inner navigation={navigation} />;
}
