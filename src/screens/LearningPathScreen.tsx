import React, { useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import type { NavigationProp } from '@react-navigation/native';
import type { RootStackParamList, TabParamList } from '../navigation/types';
import SideDrawer from '../components/SideDrawer';
import { Screen, Glass, Pill, UI } from '../ui/kit2';
import { BrandMark } from '../ui/kit2';
import { LESSON_INDEX, QUIZ_INDEX } from '../data/catalog-index';
import { CLINICAL_CASES } from '../data/clinicalCases';
import { CURRICULUM_LEVELS, curriculumLessonsByLevel } from '../data/curriculum';
import { useProgressOptional } from '../state/ProgressContext';
import { COLORS, whiteAlpha } from '../theme';

type AppNavigation = NavigationProp<RootStackParamList & TabParamList>;

/**
 * Learning Path in the v5 native layout: pick a level, see its lessons in teaching
 * order (numbered), and all 18 levels with real progress, quiz-set and case counts.
 * Every lesson is open, so nothing is locked.
 */
const ICONS: (keyof typeof Ionicons.glyphMap)[] = [
  'medkit-outline', 'body-outline', 'bug-outline', 'pulse-outline', 'bandage-outline', 'medical-outline',
  'nutrition-outline', 'heart-outline', 'fitness-outline', 'woman-outline', 'happy-outline', 'bulb-outline',
  'people-outline', 'flash-outline', 'clipboard-outline', 'ribbon-outline', 'flask-outline', 'globe-outline',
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
    const drafts = curriculumLessonsByLevel(lv.number).filter((d) => !full.some((f) => f.id === d.id));
    const done = full.filter((l) => completed.has(l.id)).length;
    const next = [...full, ...drafts].find((l) => !completed.has(l.id));
    // A level's size is the lessons that actually open in it, read from the
    // same index the home screen uses — not the curriculum-table target, so
    // both screens show one number and a learner can reach 100%.
    const total = full.length + drafts.length;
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


interface PathItem { id: string; title: string; done: boolean }

function Inner({ navigation }: { navigation?: AppNavigation }) {
  const { completedLessonIds } = useProgressOptional();
  const [menuOpen, setMenuOpen] = useState(false);
  const rows = useMemo(() => buildLevelRows(completedLessonIds), [completedLessonIds]);
  const current = currentLevelOf(rows);
  const [picked, setPicked] = useState<number | null>(null);
  const nav = navigation as { navigate: (n: string, p?: object) => void } | undefined;
  // Learn is a bottom-tab screen with its own header here.
  useEffect(() => {
    const n = navigation as { setOptions?: (o: object) => void } | undefined;
    n?.setOptions?.({ headerShown: false });
  }, [navigation]);

  const shown = rows.find((r) => r.level === (picked ?? current?.level ?? rows[rows.length - 1].level)) ?? rows[0];
  const items: PathItem[] = useMemo(() => {
    const full = LESSON_INDEX.filter((l) => l.level === shown.level);
    const drafts = curriculumLessonsByLevel(shown.level).filter((d) => !full.some((f) => f.id === d.id));
    return [...full, ...drafts].map((l) => ({ id: l.id, title: l.title, done: completedLessonIds.has(l.id) }));
  }, [shown.level, completedLessonIds]);
  const nextIdx = items.findIndex((x) => !x.done);
  const open = (id: string) => nav?.navigate('LessonDetail', { lessonId: id });

  return (
    <Screen>
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 28 }} showsVerticalScrollIndicator={false} style={{ flex: 1 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Pressable onPress={() => setMenuOpen(true)} accessibilityRole="button" accessibilityLabel="Open menu" style={hb}><Ionicons name="menu" size={22} color={UI.text} /></Pressable>
          <Text style={{ color: UI.text, fontSize: 22, fontWeight: '800', flex: 1 }}>Learning Path</Text>
          <Pressable onPress={() => nav?.navigate('Library')} accessibilityRole="button" accessibilityLabel="Search" style={hb}><Ionicons name="search" size={20} color={UI.text} /></Pressable>
        </View>

        <View style={{ flexDirection: 'row', gap: 10, marginTop: 14 }}>
          <Pressable onPress={() => nav?.navigate('SkillGalaxy')} accessibilityRole="button" accessibilityLabel="Open Skill Galaxy competency map" style={{ flex: 1 }}>
            <Glass glow style={{ padding: 14, minHeight: 44 }}>
              <Ionicons name="planet-outline" size={22} color={UI.cyan} />
              <Text style={{ color: UI.text, fontSize: 14.5, fontWeight: '800', marginTop: 6 }}>Skill Galaxy</Text>
              <Text style={{ color: UI.muted, fontSize: 11.5, marginTop: 2 }}>18 levels lit by your mastery</Text>
            </Glass>
          </Pressable>
          <Pressable onPress={() => nav?.navigate('BodyMap')} accessibilityRole="button" accessibilityLabel="Open Body Map Explorer" style={{ flex: 1 }}>
            <Glass style={{ padding: 14, minHeight: 44 }}>
              <Ionicons name="body-outline" size={22} color={UI.cyan} />
              <Text style={{ color: UI.text, fontSize: 14.5, fontWeight: '800', marginTop: 6 }}>Body Map</Text>
              <Text style={{ color: UI.muted, fontSize: 11.5, marginTop: 2 }}>Lessons & questions by system</Text>
            </Glass>
          </Pressable>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingVertical: 14 }} style={{ flex: 1 }}>
          {rows.map((r) => (
            <Pressable key={r.level} onPress={() => setPicked(r.level)} accessibilityRole="button" accessibilityLabel={`Show Level ${r.level}`}>
              <Pill on={r.level === shown.level} label={`Level ${r.level}`} />
            </Pressable>
          ))}
        </ScrollView>

        <Glass glow style={{ padding: 18 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <View style={{ flex: 1 }}>
              <Text style={{ color: UI.cyan, fontSize: 12, fontWeight: '800' }}>{`LEVEL ${shown.level} · ${shown.total} LESSONS`}</Text>
              <Text style={{ color: UI.text, fontSize: 21, fontWeight: '800', marginTop: 4 }}>{shown.title}</Text>
              <Text style={{ color: UI.muted, fontSize: 12.5, marginTop: 6 }}>{`${shown.done} of ${shown.total} complete · ${shown.pct}%`}</Text>
            </View>
            <BrandMark size={64} />
          </View>
          <View style={{ height: 8, borderRadius: 4, backgroundColor: COLORS.glass3, marginTop: 12, overflow: 'hidden' }}>
            <View style={{ width: `${shown.pct}%`, height: '100%', backgroundColor: UI.cyan, borderRadius: 4 }} />
          </View>
        </Glass>

        {/* lesson path: lessons in teaching order, numbered */}
        <View style={{ marginTop: 18 }}>
          {items.map((it, i) => {
            const isNext = i === nextIdx;
            const left = i % 2 === 0;
            return (
              <View key={it.id}>
                <Pressable onPress={() => open(it.id)} accessibilityRole="button" accessibilityLabel={`Lesson ${i + 1} ${it.title}`}
                  style={{ flexDirection: left ? 'row' : 'row-reverse', alignItems: 'center', gap: 12, paddingHorizontal: left ? 8 : 8 }}>
                  <View style={{ width: isNext ? 64 : 52, height: isNext ? 64 : 52, borderRadius: 32, alignItems: 'center', justifyContent: 'center',
                    backgroundColor: it.done ? COLORS.success : isNext ? UI.cyan : whiteAlpha(0.08), borderWidth: 3, borderColor: it.done ? COLORS.successBright : isNext ? whiteAlpha(0.6) : COLORS.borderSoft }}>
                    {it.done ? <Ionicons name="checkmark" size={26} color={COLORS.white} /> : isNext ? <Ionicons name="play" size={26} color={COLORS.onCyan} /> : <Text style={{ color: UI.text, fontSize: 15, fontWeight: '800' }}>{String(i + 1)}</Text>}
                  </View>
                  <View style={{ flex: 1, alignItems: left ? 'flex-start' : 'flex-end' }}>
                    <Text style={{ color: isNext ? UI.cyan : UI.muted, fontSize: 11, fontWeight: '800' }}>{isNext ? 'UP NEXT' : `LESSON ${i + 1}`}</Text>
                    <Text numberOfLines={2} style={{ color: UI.text, fontSize: 14, fontWeight: '700', textAlign: left ? 'left' : 'right' }}>{it.title}</Text>
                  </View>
                </Pressable>
                {i < items.length - 1 ? <View style={{ height: 18, width: 2, marginLeft: left ? 33 : undefined, marginRight: left ? undefined : 33, alignSelf: left ? 'flex-start' : 'flex-end', backgroundColor: COLORS.border }} /> : null}
              </View>
            );
          })}
        </View>

        {/* all levels */}
        <Text style={{ color: UI.text, fontSize: 17, fontWeight: '800', marginTop: 26, marginBottom: 10 }}>All 18 levels</Text>
        <View style={{ gap: 10 }}>
          {rows.map((r, i) => {
            const isCur = current?.level === r.level;
            const state = r.done >= r.total ? 'Done' : isCur ? 'Current' : r.done > 0 ? 'Continue' : 'Start';
            return (
              <Pressable key={r.level} onPress={() => setPicked(r.level)} accessibilityRole="button" accessibilityLabel={`Level ${r.level} ${r.title}`}>
                <Glass glow={isCur} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14 }}>
                  <View style={{ width: 44, height: 44, borderRadius: 14, backgroundColor: COLORS.cyanDim, alignItems: 'center', justifyContent: 'center' }}>
                    <Ionicons name={ICONS[i]} size={21} color={UI.cyan} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={{ color: UI.text, fontSize: 14.5, fontWeight: '800' }}>{`Level ${r.level}`}</Text>
                    <Text numberOfLines={2} style={{ color: UI.muted, fontSize: 12 }}>{r.title}</Text>
                    <Text style={{ color: UI.muted, fontSize: 11.5, marginTop: 2 }}>{`${r.done}/${r.total} lessons · ${r.quizSets} quiz sets · ${r.cases} cases`}</Text>
                  </View>
                  <Pill on={isCur} label={state} />
                </Glass>
              </Pressable>
            );
          })}
        </View>
      </ScrollView>
      <SideDrawer open={menuOpen} onClose={() => setMenuOpen(false)} navigation={nav as never} current="Learn" />
    </Screen>
  );
}

const hb = { width: 44, height: 44, borderRadius: 14, backgroundColor: COLORS.glass2, borderWidth: 1, borderColor: UI.line, alignItems: 'center', justifyContent: 'center' } as const;

export default function LearningPathScreen({ navigation }: { navigation?: AppNavigation }) {
  return <Inner navigation={navigation} />;
}
