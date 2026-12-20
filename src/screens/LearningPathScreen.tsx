import React, { useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import type { NavigationProp } from '@react-navigation/native';
import type { RootStackParamList, TabParamList } from '../navigation/types';
import SideDrawer from '../components/SideDrawer';
import { useDesktopSidebar } from '../components/shellLayout';
import { Screen, Glass, Pill, UI } from '../ui/kit2';
import { BrandMark } from '../ui/kit2';
import { LESSON_INDEX, QUIZ_INDEX } from '../data/lessonIndex';
import { CLINICAL_CASES } from '../data/clinicalCases';
import { CURRICULUM_LEVELS } from '../data/curriculum/levels';
// Bundle split: this eager screen used to import the whole 718-row
// curriculum metadata duplicate (~570 KB) only to find draft lessons
// outside LESSON_INDEX. lessonIndex.test.ts pins that every curriculum
// lesson is in the light index, so there are no draft-only rows to add;
// if that ever changes the parity test fails before this screen can
// silently undercount a level.
import { useProgressOptional } from '../state/ProgressContext';
import { CONTENT_WIDTH, COLORS, whiteAlpha, FONT_SIZE, SPACING, useResponsive } from '../theme';

type AppNavigation = NavigationProp<RootStackParamList & TabParamList>;

/**
 * Learning Path in the v5 native layout: pick a level, see its lessons in teaching
 * order (numbered), and all 18 levels with real progress, quiz-set and case counts.
 * Every lesson is open, so nothing is locked.
 */
const ICONS: (keyof typeof Ionicons.glyphMap)[] = [
  'medkit-outline',
  'body-outline',
  'bug-outline',
  'pulse-outline',
  'bandage-outline',
  'medical-outline',
  'nutrition-outline',
  'heart-outline',
  'fitness-outline',
  'woman-outline',
  'happy-outline',
  'bulb-outline',
  'people-outline',
  'flash-outline',
  'clipboard-outline',
  'ribbon-outline',
  'flask-outline',
  'globe-outline',
];

export interface LevelRow {
  level: number;
  title: string;
  done: number;
  total: number;
  pct: number;
  quizSets: number;
  cases: number;
  /** Lesson to open: first not-yet-completed lesson of the level. */
  nextLessonId?: string;
}

/** Per-level numbers for the 18 rows, all from the real curriculum and progress. */
export function buildLevelRows(completed: ReadonlySet<string>): LevelRow[] {
  return CURRICULUM_LEVELS.map((lv) => {
    const full = LESSON_INDEX.filter((l) => l.level === lv.number);
    const done = full.filter((l) => completed.has(l.id)).length;
    const next = full.find((l) => !completed.has(l.id));
    // A level's size is the lessons that actually open in it, read from the
    // same index the home screen uses — not the curriculum-table target, so
    // both screens show one number and a learner can reach 100%.
    const total = full.length;
    return {
      level: lv.number,
      title: lv.title,
      done,
      total,
      pct: total === 0 ? 0 : Math.round((done / total) * 100),
      quizSets: QUIZ_INDEX.filter((q) => q.level === lv.number).length,
      cases: CLINICAL_CASES.filter((c) => c.level === lv.number).length,
      nextLessonId: next?.id,
    };
  });
}

/** The lowest level that still has lessons left (undefined when all 18 are done). */
export function currentLevelOf(rows: LevelRow[]): LevelRow | undefined {
  return rows.find((r) => r.done < r.total);
}

interface PathItem {
  id: string;
  title: string;
  done: boolean;
}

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
  const { completedLessonIds } = useProgressOptional();
  const [menuOpen, setMenuOpen] = useState(false);
  const desktopSidebar = useDesktopSidebar(); // desktop: persistent sidebar replaces hamburger+drawer
  const rows = useMemo(() => buildLevelRows(completedLessonIds), [completedLessonIds]);
  const current = currentLevelOf(rows);
  const [picked, setPicked] = useState<number | null>(null);
  const nav = navigation as { navigate: (n: string, p?: object) => void } | undefined;
  // Learn is a bottom-tab screen with its own header here.
  useEffect(() => {
    const n = navigation as { setOptions?: (o: object) => void } | undefined;
    n?.setOptions?.({ headerShown: false });
  }, [navigation]);

  const shown =
    rows.find((r) => r.level === (picked ?? current?.level ?? rows[rows.length - 1].level)) ??
    rows[0];
  const items: PathItem[] = useMemo(() => {
    const full = LESSON_INDEX.filter((l) => l.level === shown.level);
    return full.map((l) => ({ id: l.id, title: l.title, done: completedLessonIds.has(l.id) }));
  }, [shown.level, completedLessonIds]);
  const nextIdx = items.findIndex((x) => !x.done);
  const open = (id: string) => nav?.navigate('LessonDetail', { lessonId: id });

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
            Learning Path
          </Text>
          <Pressable
            onPress={() => nav?.navigate('Library')}
            accessibilityRole="button"
            accessibilityLabel="Search"
            style={hb}
          >
            <Ionicons name="search" size={20} color={UI.text} />
          </Pressable>
        </View>

        <View
          style={{
            flexDirection: 'row',
            gap: isSmall ? SPACING.sm : SPACING.md,
            marginTop: isShort ? SPACING.md : SPACING.lg,
          }}
        >
          <Pressable
            onPress={() => nav?.navigate('SkillGalaxy')}
            accessibilityRole="button"
            accessibilityLabel="Open Skill Galaxy competency map"
            style={{ flex: 1 }}
          >
            <Glass
              glow
              style={{ padding: isSmall ? SPACING.md : SPACING.lg, minHeight: 44, flex: 1 }}
            >
              <Ionicons name="planet-outline" size={22} color={UI.cyan} />
              <Text
                style={{
                  color: UI.text,
                  fontSize: FONT_SIZE.md,
                  fontWeight: '800',
                  marginTop: SPACING.sm,
                }}
              >
                Skill Galaxy
              </Text>
              <Text style={{ color: UI.muted, fontSize: FONT_SIZE.xs, marginTop: SPACING.xxs }}>
                18 levels lit by your mastery
              </Text>
            </Glass>
          </Pressable>
          <Pressable
            onPress={() => nav?.navigate('BodyMap')}
            accessibilityRole="button"
            accessibilityLabel="Open Body Map Explorer"
            style={{ flex: 1 }}
          >
            <Glass style={{ padding: isSmall ? SPACING.md : SPACING.lg, minHeight: 44, flex: 1 }}>
              <Ionicons name="body-outline" size={22} color={UI.cyan} />
              <Text
                style={{
                  color: UI.text,
                  fontSize: FONT_SIZE.md,
                  fontWeight: '800',
                  marginTop: SPACING.sm,
                }}
              >
                Body Map
              </Text>
              <Text style={{ color: UI.muted, fontSize: FONT_SIZE.xs, marginTop: SPACING.xxs }}>
                Lessons & questions by system
              </Text>
            </Glass>
          </Pressable>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{
            gap: SPACING.sm,
            paddingVertical: isShort ? SPACING.md : SPACING.lg,
            paddingRight: SPACING.sm,
          }}
        >
          {rows.map((r) => (
            <Pressable
              key={r.level}
              onPress={() => setPicked(r.level)}
              accessibilityRole="button"
              accessibilityLabel={`Show Level ${r.level}`}
            >
              <Pill on={r.level === shown.level} label={`Level ${r.level}`} />
            </Pressable>
          ))}
        </ScrollView>

        <Glass
          glow
          style={{ padding: isSmall ? SPACING.lg : isTabletUp ? SPACING.xxl : SPACING.xl }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: SPACING.md }}>
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text
                style={{ color: UI.cyan, fontSize: FONT_SIZE.sm, fontWeight: '800' }}
              >{`LEVEL ${shown.level} · ${shown.total} LESSONS`}</Text>
              <Text
                style={{
                  color: UI.text,
                  fontSize: FONT_SIZE.xl,
                  fontWeight: '800',
                  marginTop: SPACING.xs,
                }}
              >
                {shown.title}
              </Text>
              <Text
                style={{ color: UI.muted, fontSize: FONT_SIZE.sm, marginTop: SPACING.sm }}
              >{`${shown.done} of ${shown.total} complete · ${shown.pct}%`}</Text>
            </View>
            <BrandMark size={isSmall || isShort ? 48 : 64} />
          </View>
          <View
            style={{
              height: 8,
              borderRadius: 4,
              backgroundColor: COLORS.glass3,
              marginTop: SPACING.md,
              overflow: 'hidden',
            }}
          >
            <View
              style={{ width: `${shown.pct}%`, flex: 1, backgroundColor: UI.cyan, borderRadius: 4 }}
            />
          </View>
        </Glass>

        {/* lesson path: lessons in teaching order, numbered */}
        <View
          style={{
            marginTop: isShort ? SPACING.lg : SPACING.xl,
            width: '100%',
            maxWidth: CONTENT_WIDTH.reading,
            alignSelf: 'center',
          }}
        >
          {items.map((it, i) => {
            const isNext = i === nextIdx;
            const left = i % 2 === 0;
            const node = isNext ? (isSmall ? 56 : 64) : isSmall ? 48 : 52;
            return (
              <View key={it.id}>
                <Pressable
                  onPress={() => open(it.id)}
                  accessibilityRole="button"
                  accessibilityLabel={`Lesson ${i + 1} ${it.title}`}
                  style={{
                    flexDirection: left ? 'row' : 'row-reverse',
                    alignItems: 'center',
                    gap: isSmall ? SPACING.sm : SPACING.md,
                    paddingHorizontal: SPACING.sm,
                    minHeight: 44,
                  }}
                >
                  <View
                    style={{
                      width: node,
                      height: node,
                      borderRadius: node / 2,
                      flexShrink: 0,
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: it.done
                        ? COLORS.success
                        : isNext
                          ? UI.cyan
                          : whiteAlpha(0.08),
                      borderWidth: 3,
                      borderColor: it.done
                        ? COLORS.successBright
                        : isNext
                          ? whiteAlpha(0.6)
                          : COLORS.borderSoft,
                    }}
                  >
                    {it.done ? (
                      <Ionicons name="checkmark" size={26} color={COLORS.white} />
                    ) : isNext ? (
                      <Ionicons name="play" size={26} color={COLORS.onCyan} />
                    ) : (
                      <Text style={{ color: UI.text, fontSize: FONT_SIZE.md, fontWeight: '800' }}>
                        {String(i + 1)}
                      </Text>
                    )}
                  </View>
                  <View
                    style={{ flex: 1, minWidth: 0, alignItems: left ? 'flex-start' : 'flex-end' }}
                  >
                    <Text
                      style={{
                        color: isNext ? UI.cyan : UI.muted,
                        fontSize: FONT_SIZE.xs,
                        fontWeight: '800',
                      }}
                    >
                      {isNext ? 'UP NEXT' : `LESSON ${i + 1}`}
                    </Text>
                    <Text
                      numberOfLines={3}
                      style={{
                        color: UI.text,
                        fontSize: FONT_SIZE.md,
                        lineHeight: 21,
                        fontWeight: '700',
                        textAlign: left ? 'left' : 'right',
                        minWidth: 0,
                        alignSelf: 'stretch',
                      }}
                    >
                      {it.title}
                    </Text>
                  </View>
                </Pressable>
                {i < items.length - 1 ? (
                  <View
                    style={{
                      height: isShort ? 12 : 18,
                      width: 2,
                      marginLeft: left ? SPACING.sm + node / 2 - 1 : undefined,
                      marginRight: left ? undefined : SPACING.sm + node / 2 - 1,
                      alignSelf: left ? 'flex-start' : 'flex-end',
                      backgroundColor: COLORS.border,
                    }}
                  />
                ) : null}
              </View>
            );
          })}
        </View>

        {/* all levels */}
        <Text
          style={{
            color: UI.text,
            fontSize: FONT_SIZE.lg,
            fontWeight: '800',
            marginTop: isShort ? SPACING.xl : SPACING.xxxl,
            marginBottom: SPACING.md,
          }}
        >
          All 18 levels
        </Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.md }}>
          {rows.map((r, i) => {
            const isCur = current?.level === r.level;
            const state =
              r.done >= r.total ? 'Done' : isCur ? 'Current' : r.done > 0 ? 'Continue' : 'Start';
            return (
              <Pressable
                key={r.level}
                onPress={() => setPicked(r.level)}
                accessibilityRole="button"
                accessibilityLabel={`Level ${r.level} ${r.title}`}
                style={{ flexGrow: 1, flexBasis: isTabletUp ? '48%' : '100%', minWidth: 0 }}
              >
                <Glass
                  glow={isCur}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: isSmall ? SPACING.sm : SPACING.md,
                    padding: isSmall ? SPACING.md : SPACING.lg,
                    flex: 1,
                  }}
                >
                  <View
                    style={{
                      width: 44,
                      height: 44,
                      flexShrink: 0,
                      borderRadius: 14,
                      backgroundColor: COLORS.cyanDim,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Ionicons name={ICONS[i]} size={21} color={UI.cyan} />
                  </View>
                  <View style={{ flex: 1, minWidth: 0 }}>
                    <Text
                      style={{ color: UI.text, fontSize: FONT_SIZE.md, fontWeight: '800' }}
                    >{`Level ${r.level}`}</Text>
                    <Text numberOfLines={2} style={{ color: UI.muted, fontSize: FONT_SIZE.sm }}>
                      {r.title}
                    </Text>
                    <Text
                      style={{ color: UI.muted, fontSize: FONT_SIZE.xs, marginTop: SPACING.xxs }}
                    >{`${r.done}/${r.total} lessons · ${r.quizSets} quiz sets · ${r.cases} cases`}</Text>
                  </View>
                  <Pill on={isCur} label={state} />
                </Glass>
              </Pressable>
            );
          })}
        </View>
      </ScrollView>
      <SideDrawer
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        navigation={nav as never}
        current="Learn"
      />
    </Screen>
  );
}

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

export default function LearningPathScreen({ navigation }: { navigation?: AppNavigation }) {
  return <Inner navigation={navigation} />;
}
