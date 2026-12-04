import React, { useEffect, useMemo, useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { NavigationProp } from '@react-navigation/native';
import type { RootStackParamList, TabParamList } from '../navigation/types';
import DesignCanvas, { Box, DText, Hit, useDesign } from '../components/DesignCanvas';
import AppShell, { type ShellLayout } from '../components/AppShell';
import ProgressRing from '../components/ProgressRing';
import { ALL_LESSONS, ALL_QUIZ_SETS } from '../data/catalog';
import { CLINICAL_CASES } from '../data/clinicalCases';
import { CURRICULUM_LEVELS, curriculumLessonsByLevel } from '../data/curriculum';
import { useProgressOptional } from '../state/ProgressContext';
import { useShellCounts } from '../state/useShellCounts';

type AppNavigation = NavigationProp<RootStackParamList & TabParamList>;

/**
 * Learning Path, laid out on the owner's design_19 (800 x 1600, stretched to
 * 18 level rows). Coordinates are in the 758 x 1516 viewer space of the
 * design (coordScale 1.0554), same as the Store screen.
 *
 * Real data: the 18 levels and their titles, lesson counts and progress, the
 * current level, quiz-set and clinical-case counts per level, unread badge
 * and the user card. Differences vs the design: no padlocks (every lesson
 * is open, so nothing is locked), level titles are the real curriculum
 * titles, Certificates and Level Rewards say honestly that they are not
 * available, the design's "65%" is the real overall completion.
 */
const CS = 1.0554;
const CYAN = '#19E6F4';
const LIST_TOP = 540;
const PITCH = 102 / CS; // one level row, viewer px (the stretched background uses 102 design px)
const TALL_H = 2519; // background height, design px
const SHIFT = (TALL_H - 1600) / CS; // extra viewer px the 18 rows add above the tab bar

export const LEARNING_PATH_LAYOUT: ShellLayout = {
  items: [
    ['Home', 230], ['Learning Path', 285], ['Levels & Courses', 340], ['Exams & Quizzes', 392],
    ['Clinical Cases', 445], ['Simulation Lab', 498], ['Study Plan', 552], ['Store', 606],
    ['Forum', 660], ['Doctor Channels', 715], ['Challenges', 770], ['Community', 825],
    ['Library & Resources', 880], ['Messages', 935], ['Notifications', 992], ['Settings', 1049],
  ].map(([label, y]) => ({ label: label as string, y: y as number })),
  itemW: 214,
  badges: [{ y: 935 }, { y: 992 }],
  badgeX: 180,
  badgeSize: 26,
  badgeFont: 13,
  initials: { x: 32, y: 1266, w: 30, h: 24, size: 14 },
  name: { x: 79, y: 1263, w: 100, size: 12 },
  role: { y: 1283, size: 10 },
  card: { x: 14, y: 1252, w: 192, h: 52 },
  logout: { x: 14, y: 1322, w: 120, h: 40 },
  tabs: [['Home', 273], ['Learn', 378], ['Store', 487], ['Forum', 593], ['More', 699]].map(([label, x]) => ({ label: label as string, x: x as number })),
  tabY: 1413 + SHIFT,
};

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
    const full = ALL_LESSONS.filter((l) => l.level === lv.number);
    const drafts = curriculumLessonsByLevel(lv.number).filter((d) => !full.some((f) => f.id === d.id));
    const done = full.filter((l) => completed.has(l.id)).length;
    const next = [...full, ...drafts].find((l) => !completed.has(l.id));
    return {
      level: lv.number,
      title: lv.title,
      done,
      total: lv.lessonCount,
      pct: lv.lessonCount === 0 ? 0 : Math.round((done / lv.lessonCount) * 100),
      quizSets: ALL_QUIZ_SETS.filter((q) => q.level === lv.number).length,
      cases: CLINICAL_CASES.filter((c) => c.level === lv.number).length,
      nextLessonId: next?.id,
    };
  });
}

/** The lowest level that still has lessons left (undefined when all 18 are done). */
export function currentLevelOf(rows: LevelRow[]): LevelRow | undefined {
  return rows.find((r) => r.done < r.total);
}

function Inner({ navigation }: { navigation?: AppNavigation }) {
  const { u } = useDesign();
  const { unread } = useShellCounts();
  const { completedLessonIds } = useProgressOptional();
  const [notice, setNotice] = useState<string | null>(null);
  const rows = useMemo(() => buildLevelRows(completedLessonIds), [completedLessonIds]);
  const current = currentLevelOf(rows);
  const totalLessons = rows.reduce((n, r) => n + r.total, 0);
  const totalDone = rows.reduce((n, r) => n + r.done, 0);
  const overallPct = totalLessons === 0 ? 0 : Math.round((totalDone / totalLessons) * 100);
  const hero = current ?? rows[rows.length - 1];
  const nav = navigation as { navigate: (n: string, p?: object) => void } | undefined;
  // Learn is a bottom-tab screen: hide the native tab bar (the design has its own).
  useEffect(() => {
    const n = navigation as { setOptions?: (o: object) => void } | undefined;
    n?.setOptions?.({ headerShown: false, tabBarStyle: { display: 'none' } });
    return () => n?.setOptions?.({ tabBarStyle: undefined });
  }, [navigation]);

  const openLevel = (r: LevelRow) => {
    if (r.nextLessonId) nav?.navigate('LessonDetail', { lessonId: r.nextLessonId });
    else setNotice(`Level ${r.level} is complete. All of its lessons are done.`);
  };

  return (
    <>
      <AppShell navigation={navigation as never} current="Learn" layout={LEARNING_PATH_LAYOUT} />
      <Hit x={228} y={50} w={44} h={50} onPress={() => nav?.navigate('Main', { screen: 'Home' })} label="Back" />
      <Hit x={612} y={50} w={44} h={50} onPress={() => nav?.navigate('Library')} label="Search" />
      <Hit x={668} y={50} w={50} h={50} onPress={() => nav?.navigate('Notifications')} label="Notifications" />
      {unread > 0 ? (
        <Box x={689} y={53} w={18} h={18} style={{ borderRadius: 999, backgroundColor: '#E5343F', alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ color: '#fff', fontSize: u(10), fontWeight: '700' }}>{unread > 9 ? '9+' : String(unread)}</Text>
        </Box>
      ) : null}

      {/* hero */}
      <Box x={236} y={241} w={96} h={96} style={{ borderRadius: 999, borderWidth: u(10), borderColor: 'rgba(32,115,155,0.75)' }} />
      <Box x={236} y={241} w={96} h={96}>
        <ProgressRing progress={hero.level / 18} size={u(96)} thickness={u(12)} label="" />
      </Box>
      <DText x={236} y={266} w={96} size={34} weight="700" align="center">{String(hero.level)}</DText>
      <DText x={236} y={300} w={96} size={11} color="#9FC0E0" align="center">/18</DText>
      <DText x={347} y={252} size={11.5} weight="600" color={CYAN}>{current ? 'Current Level' : 'All levels complete'}</DText>
      <DText x={347} y={268} size={19} weight="700">{`Level ${hero.level}`}</DText>
      <Box x={347} y={290} w={122}>
        <Text numberOfLines={1} style={{ color: '#E3F0FC', fontSize: u(10.5) }}>{hero.title}</Text>
      </Box>
      <Box x={347} y={314} w={108} h={7} style={{ borderRadius: u(4), backgroundColor: 'rgba(32,115,155,0.8)', overflow: 'hidden' }}>
        <View style={{ width: `${hero.pct}%`, height: '100%', backgroundColor: CYAN, borderRadius: u(4) }} />
      </Box>
      <DText x={347} y={328} size={11} weight="600" color={CYAN}>{`${hero.done}/${hero.total} completed`}</DText>
      <DText x={640} y={330} w={82} size={14} weight="600" align="right">{`${overallPct}%`}</DText>
      <DText x={640} y={346} w={82} size={9} color="#9FC0E0" align="right">overall</DText>

      {/* tab chips: Learning Path is this screen */}
      <Hit x={400} y={380} w={116} h={76} onPress={() => nav?.navigate('StudyPlan')} label="My Progress" />
      <Hit x={514} y={380} w={116} h={76} onPress={() => setNotice('Certificates are not available yet. The app has no certificate data.')} label="Certificates" />
      <Hit x={628} y={380} w={116} h={76} onPress={() => setNotice('Level Rewards are not available yet. The app has no reward data.')} label="Level Rewards" />
      <Hit x={592} y={488} w={126} h={34} onPress={() => nav?.navigate('StudyPlan')} label="View Progress" />

      {notice ? (
        <Box x={236} y={457} w={506}>
          <TouchableOpacity onPress={() => setNotice(null)} accessibilityLabel="Dismiss notice">
            <Text style={{ color: '#E3F0FC', fontSize: u(10.5), textAlign: 'center', backgroundColor: 'rgba(8,38,68,0.92)', paddingVertical: u(4), borderRadius: u(8), overflow: 'hidden' }}>{notice}</Text>
          </TouchableOpacity>
        </Box>
      ) : null}

      {rows.map((r, i) => {
        const T = LIST_TOP + i * PITCH;
        const isCur = current?.level === r.level;
        const label = r.done >= r.total ? 'Review' : r.done > 0 ? 'Continue' : 'Start';
        return (
          <React.Fragment key={r.level}>
            {isCur ? (
              <Box x={234} y={T - 1} w={508} h={90} style={{ borderRadius: u(14), borderWidth: Math.max(1.5, u(1.6)), borderColor: CYAN, shadowColor: CYAN, shadowOpacity: 0.7, shadowRadius: u(9), shadowOffset: { width: 0, height: 0 }, backgroundColor: 'rgba(25,230,244,0.05)' }} />
            ) : null}
            <Box x={246} y={T + 21} w={36} h={36} style={{ borderRadius: 999, borderWidth: Math.max(1.5, u(1.4)), borderColor: 'rgba(25,230,244,0.7)', backgroundColor: 'rgba(10,60,95,0.7)', alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ color: '#fff', fontSize: u(r.level > 9 ? 15 : 18), fontWeight: '700' }}>{String(r.level)}</Text>
            </Box>
            <Box x={297} y={T + 11} w={56} h={56} style={{ borderRadius: 999, borderWidth: Math.max(1, u(1.2)), borderColor: 'rgba(60,200,235,0.55)', backgroundColor: 'rgba(8,48,82,0.8)', alignItems: 'center', justifyContent: 'center' }}>
              <Ionicons name={ICONS[i]} size={u(28)} color={CYAN} />
            </Box>
            <DText x={368} y={T + 10} size={13.5} weight="600">{`Level ${r.level}`}</DText>
            <Box x={368} y={T + 30} w={255}>
              <Text numberOfLines={1} style={{ color: '#E3F0FC', fontSize: u(10.5) }}>{r.title}</Text>
            </Box>
            <DText x={368} y={T + 49} size={9} color="#5FD6F2">{`${r.done}/${r.total} lessons  ·  ${r.quizSets} quiz  ·  ${r.cases} case`}</DText>
            <Box x={368} y={T + 69} w={182} h={7} style={{ borderRadius: u(4), backgroundColor: 'rgba(32,115,155,0.8)', overflow: 'hidden' }}>
              <View style={{ width: `${r.pct}%`, height: '100%', backgroundColor: CYAN, borderRadius: u(4) }} />
            </Box>
            <DText x={548} y={T + 64} w={40} size={10} color="#E3F0FC" align="right">{`${r.pct}%`}</DText>
            {isCur ? (
              <Box x={665} y={T + 3} w={66} h={21} style={{ borderRadius: 999, backgroundColor: CYAN, alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ color: '#04101F', fontSize: u(10.5), fontWeight: '700' }}>Current</Text>
              </Box>
            ) : null}
            <Box x={633} y={T + 48} w={98} h={31} style={{ borderRadius: 999, backgroundColor: CYAN, alignItems: 'center', justifyContent: 'center' }}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={{ color: '#04101F', fontSize: u(11.5), fontWeight: '700' }}>{label}</Text>
                <Ionicons name="arrow-forward" size={u(12)} color="#04101F" style={{ marginLeft: u(4) }} />
              </View>
            </Box>
            <Hit x={236} y={T} w={506} h={88} onPress={() => openLevel(r)} label={`Level ${r.level} ${label}`} />
          </React.Fragment>
        );
      })}
    </>
  );
}

export default function LearningPathScreen({ navigation }: { navigation?: AppNavigation }) {
  return (
    <DesignCanvas bg={require('../../assets/design/bg-learningpath.jpg')} designW={800} designH={TALL_H} coordScale={CS}>
      <Inner navigation={navigation} />
    </DesignCanvas>
  );
}
