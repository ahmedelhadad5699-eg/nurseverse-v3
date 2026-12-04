import React, { useMemo, useState } from 'react';
import { Image, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { NavigationProp } from '@react-navigation/native';
import type { RootStackParamList, TabParamList } from '../navigation/types';
import DesignCanvas, { Box, DText, Hit, useDesign } from '../components/DesignCanvas';
import AppShell, { type ShellLayout } from '../components/AppShell';
import { ALL_QUIZ_SETS } from '../data/catalog';
import type { QuizSet } from '../data/types';
import { useProgress } from '../state/ProgressContext';
import { useShellCounts } from '../state/useShellCounts';
import { QUIZ_PASS_PCT, deriveQuizState, quizStats } from '../utils/quizStates';

type AppNavigation = NavigationProp<RootStackParamList & TabParamList>;

interface QuizzesScreenProps {
  navigation?: AppNavigation;
}

/**
 * Exams & Quizzes, laid out on the owner's design_06 (see tools/design/bgs-06.py).
 * Coordinates are in the 758 x 1516 viewer space of the design (coordScale 1.0554).
 *
 * Real data: all quiz sets with real pagination (10 per page), real state
 * (Completed = best score >= 80%, In Progress = attempted, Not started),
 * best score as the bar, question counts and level. Differences vs the design:
 * the app has no timer or locks, so "20 min" reads "Pass 70%" and the Locked
 * pill reads "Not started"; thumbnails are icon tiles (no per-quiz artwork);
 * chips: Quizzes = Review/Specialty quiz sets, Exams = NCLEX-style sets,
 * Practice = the curriculum "Practice Questions" sets, By Level = sorted by level.
 */
const CS = 1.0554;
const CYAN = '#19E6F4';
const TOP = [415.0, 517.3, 620.6, 725.8, 831.9, 938.0, 1043.2, 1145.5, 1239.3, 1331.2];
const BOT = [506.0, 610.2, 714.4, 820.5, 926.7, 1031.8, 1134.2, 1229.9, 1318.9, 1410.0];
const PER_PAGE = 10;
const FILTERS = ['All', 'Quizzes', 'Exams', 'Practice', 'By Level'] as const;
type Filter = (typeof FILTERS)[number];
const CHIPS: { f: Filter; x0: number; x1: number; icon: keyof typeof Ionicons.glyphMap; lx: number }[] = [
  { f: 'All', x0: 237, x1: 324, icon: 'grid', lx: 287 },
  { f: 'Quizzes', x0: 334, x1: 430, icon: 'document-text-outline', lx: 378 },
  { f: 'Exams', x0: 440, x1: 530, icon: 'document-text-outline', lx: 484 },
  { f: 'Practice', x0: 540, x1: 636, icon: 'create-outline', lx: 584 },
  { f: 'By Level', x0: 647, x1: 743, icon: 'stats-chart', lx: 690 },
];

export const QUIZZES_LAYOUT: ShellLayout = {
  items: [
    ['Home', 229], ['Learning Path', 280], ['Levels & Courses', 332], ['Exams & Quizzes', 382],
    ['Clinical Cases', 433], ['Simulation Lab', 484], ['Study Plan', 533], ['Store', 587],
    ['Forum', 634], ['Doctor Channels', 686], ['Challenges', 737], ['Community', 790],
    ['Library & Resources', 845], ['Messages', 900], ['Notifications', 955], ['Settings', 1010],
  ].map(([label, y]) => ({ label: label as string, y: y as number })),
  itemW: 218,
  badges: [{ y: 900 }, { y: 955 }],
  badgeX: 180,
  badgeSize: 26,
  badgeFont: 13,
  initials: { x: 36, y: 1229, w: 26, h: 22, size: 14 },
  name: { x: 82, y: 1221, w: 110, size: 12.5 },
  role: { y: 1241, size: 10 },
  card: { x: 16, y: 1207, w: 190, h: 65 },
  logout: { x: 14, y: 1282, w: 120, h: 40 },
  tabs: [['Home', 278], ['Learn', 386], ['Store', 489], ['Forum', 588], ['More', 693]].map(([label, x]) => ({ label: label as string, x: x as number })),
  tabY: 1446,
};

type Kind = 'Quiz' | 'Exam' | 'Practice';
export function quizKind(set: QuizSet): Kind {
  if (set.category === 'NCLEX-style') return 'Exam';
  return /quiz/i.test(set.category) ? 'Quiz' : 'Practice';
}
function matchesFilter(set: QuizSet, f: Filter): boolean {
  if (f === 'All' || f === 'By Level') return true;
  const k = quizKind(set);
  return (f === 'Quizzes' && k === 'Quiz') || (f === 'Exams' && k === 'Exam') || (f === 'Practice' && k === 'Practice');
}

/** Hides an unused row slot by painting the row-less copy of the background over it. */
function Blank({ y, h }: { y: number; h: number }) {
  const { u } = useDesign();
  const x = 231;
  return (
    <Box x={x} y={y} w={514} h={h} style={{ overflow: 'hidden' }}>
      <Image source={require('../../assets/design/bg-quizzes-blank.jpg')} resizeMode="stretch"
        style={{ position: 'absolute', left: -u(x), top: -u(y), width: u(758), height: u(1516) }} />
    </Box>
  );
}

function Inner({ navigation }: { navigation?: AppNavigation }) {
  const { u } = useDesign();
  const { unread } = useShellCounts();
  const { quizBestScores, quizAttempts } = useProgress();
  const [filter, setFilter] = useState<Filter>('All');
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState('');
  const [searching, setSearching] = useState(false);
  const nav = navigation as { navigate: (n: string, p?: object) => void; goBack: () => void } | undefined;

  const stats = useMemo(() => quizStats(ALL_QUIZ_SETS, quizBestScores, quizAttempts), [quizBestScores, quizAttempts]);
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const sets = ALL_QUIZ_SETS.filter((s) => matchesFilter(s, filter) && (q === '' || s.title.toLowerCase().includes(q) || s.description.toLowerCase().includes(q)));
    return filter === 'By Level' ? [...sets].sort((a, b) => (a.level ?? 0) - (b.level ?? 0)) : sets;
  }, [filter, query]);
  const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const cur = Math.min(page, pages);
  const shown = filtered.slice((cur - 1) * PER_PAGE, cur * PER_PAGE);
  const first = Math.max(1, Math.min(cur - 1, pages - 3));
  const nums = Array.from({ length: Math.min(4, pages) }, (_, i) => first + i);
  const from = filtered.length === 0 ? 0 : (cur - 1) * PER_PAGE + 1;
  const to = (cur - 1) * PER_PAGE + shown.length;
  const statVals: [number, string][] = [[286, String(stats.totalSets)], [417, String(stats.completedSets)], [545, String(stats.inProgressSets)], [673, stats.averageBest === null ? '–' : `${stats.averageBest}%`]];

  return (
    <>
      <AppShell navigation={navigation as never} current="Quizzes" layout={QUIZZES_LAYOUT} hideTabBar />
      <Hit x={233} y={52} w={44} h={40} onPress={() => nav?.goBack()} label="Back" />
      <Hit x={630} y={52} w={40} h={40} onPress={() => setSearching((s) => !s)} label="Search" />
      <Hit x={680} y={52} w={40} h={40} onPress={() => nav?.navigate('Notifications')} label="Notifications" />
      {unread > 0 ? (
        <Box x={703} y={54} w={17} h={17} style={{ borderRadius: 999, backgroundColor: '#E5343F', alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ color: '#fff', fontSize: u(9), fontWeight: '700' }}>{unread > 9 ? '9+' : String(unread)}</Text>
        </Box>
      ) : null}
      {searching ? (
        <Box x={262} y={54} w={350} h={36} style={{ borderRadius: u(12), backgroundColor: '#0A2B4C', borderWidth: 1, borderColor: 'rgba(60,200,235,0.6)', justifyContent: 'center', paddingHorizontal: u(10) }}>
          <TextInput value={query} onChangeText={(t) => { setQuery(t); setPage(1); }} placeholder="Search quizzes..." placeholderTextColor="#7F9BB8"
            accessibilityLabel="Search quizzes" autoFocus style={{ color: '#fff', fontSize: u(12), paddingVertical: 0, outlineStyle: 'none' } as never} />
        </Box>
      ) : null}

      {statVals.map(([x, v]) => (
        <DText key={x} x={x} y={266} w={50} size={17} lh={22} weight="700">{v}</DText>
      ))}

      {CHIPS.map((c) => (
        <React.Fragment key={c.f}>
          {filter === c.f ? (
            <Box x={c.x0 - 1} y={334} w={c.x1 - c.x0 + 2} h={57} style={{ borderRadius: u(15), borderWidth: Math.max(2, u(2)), borderColor: CYAN, backgroundColor: 'rgba(25,230,244,0.28)', shadowColor: CYAN, shadowOpacity: 0.8, shadowRadius: u(9), shadowOffset: { width: 0, height: 0 } }} />
          ) : null}
          <Box x={c.lx - 29} y={349} w={26} h={28} style={{ alignItems: 'center', justifyContent: 'center' }}>
            <Ionicons name={c.icon} size={u(16)} color={filter === c.f ? '#D9FBFF' : '#7FE3F4'} />
          </Box>
          <DText x={c.lx} y={352} w={c.x1 - c.lx - 2} size={11.5} lh={22} weight={filter === c.f ? '700' : '500'}>{c.f}</DText>
          <Hit x={c.x0} y={336} w={c.x1 - c.x0} h={54} onPress={() => { setFilter(c.f); setPage(1); }} label={`Filter ${c.f}`} />
        </React.Fragment>
      ))}

      {shown.length === 0 ? <DText x={300} y={640} w={380} size={14} color="#BBD3EA" align="center">No quizzes match.</DText> : null}
      {Array.from({ length: PER_PAGE }, (_, i) => i).filter((i) => i >= shown.length).map((i) => (
        <Blank key={`b${i}`} y={TOP[i] - 4} h={BOT[i] - TOP[i] + 8} />
      ))}
      {shown.map((set, i) => {
        const T = TOP[i];
        const f = (BOT[i] - TOP[i]) / 93;
        const y = (o: number) => T + o * f;
        const best = quizBestScores[set.id] ?? quizAttempts[set.id]?.pct;
        const state = deriveQuizState(quizAttempts[set.id], quizBestScores[set.id]);
        const pct = best === undefined || !Number.isFinite(best) ? 0 : Math.max(0, Math.min(100, Math.round(best)));
        const kind = quizKind(set);
        const pillW = kind === 'Practice' ? 56 : 40;
        const open = () => nav?.navigate('QuizRunner', { setId: set.id });
        const done = state === 'Completed';
        const prog = state === 'Continue';
        const label = done ? 'Completed' : prog ? 'In Progress' : 'Not started';
        const btn = done ? 'Review' : prog ? 'Continue' : 'Start';
        return (
          <React.Fragment key={set.id}>
            <Box x={248} y={y(10)} w={73} h={71 * f} style={{ borderRadius: u(9), borderWidth: Math.max(1, u(1.3)), borderColor: 'rgba(60,200,235,0.55)', backgroundColor: 'rgba(8,48,90,0.9)', alignItems: 'center', justifyContent: 'center' }}>
              <Ionicons name={kind === 'Exam' ? 'ribbon-outline' : kind === 'Quiz' ? 'document-text-outline' : 'create-outline'} size={u(30)} color={CYAN} />
            </Box>
            <Box x={339} y={y(17.3) - 9} w={278}>
              <Text numberOfLines={1} style={{ color: '#fff', fontSize: u(12.5), fontWeight: '700', lineHeight: u(18) }}>{set.title}</Text>
            </Box>
            <Box x={339} y={y(39.6) - 10} w={pillW} h={20} style={{ borderRadius: 999, borderWidth: Math.max(1, u(1.2)), borderColor: 'rgba(80,190,255,0.7)', backgroundColor: 'rgba(30,110,200,0.35)', alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ color: '#EAF4FF', fontSize: u(10.5) }}>{kind}</Text>
            </Box>
            {set.level ? <DText x={339 + pillW + 8} y={y(39.6) - 9} size={10.5} lh={18} color="#4FD9F0">{`·  Level ${set.level}`}</DText> : null}
            <Box x={344} y={y(62) - 7} w={14} h={14}><Ionicons name="document-text-outline" size={u(12)} color="#7FE3F4" /></Box>
            <DText x={361} y={y(62) - 8} size={10.5} lh={16} color="#5FD6F2">{`${set.questions.length} Questions`}</DText>
            <DText x={428} y={y(62) - 8} size={10.5} lh={16} color="#5FD6F2">·</DText>
            <Box x={441} y={y(62) - 7} w={14} h={14}><Ionicons name="ribbon-outline" size={u(12)} color="#7FE3F4" /></Box>
            <DText x={458} y={y(62) - 8} size={10.5} lh={16} color="#5FD6F2">{`Pass ${QUIZ_PASS_PCT}%`}</DText>
            <Box x={340} y={y(80.3) - 3.4} w={173} h={7} style={{ borderRadius: u(4), backgroundColor: 'rgba(32,115,155,0.5)', overflow: 'hidden' }}>
              <View style={{ width: `${pct}%`, height: '100%', backgroundColor: CYAN, borderRadius: u(4) }} />
            </Box>
            <DText x={522} y={y(80.3) - 8} w={50} size={10.5} lh={16} color="#E3F0FC">{`${pct}%`}</DText>
            <Box x={done || prog ? 625 : 626} y={y(10)} w={done || prog ? 99 : 91} h={28} style={{
              borderRadius: 999, borderWidth: Math.max(1, u(1.2)), alignItems: 'center', justifyContent: 'center',
              borderColor: done ? 'rgba(40,220,150,0.8)' : 'rgba(60,200,235,0.5)',
              backgroundColor: done ? 'rgba(14,150,100,0.6)' : 'rgba(10,60,100,0.55)',
            }}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                {done || prog ? <Ionicons name={done ? 'checkmark-circle' : 'time-outline'} size={u(13)} color={done ? '#7DF5C4' : CYAN} style={{ marginRight: u(4) }} /> : null}
                <Text style={{ color: '#EAF4FF', fontSize: u(10.5), fontWeight: '600' }}>{label}</Text>
              </View>
            </Box>
            <Box x={625} y={y(55)} w={107} h={30.6} style={{ borderRadius: 999, backgroundColor: CYAN, alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ color: '#04101F', fontSize: u(11.5), fontWeight: '700' }}>{`${btn} →`}</Text>
            </Box>
            <Hit x={236} y={T} w={504} h={BOT[i] - T} onPress={open} label={`${set.title} ${btn}`} />
          </React.Fragment>
        );
      })}

      {nums.map((n, i) => {
        const cx = [336.5, 369.4, 402, 434][i];
        const on = n === cur;
        return (
          <React.Fragment key={n}>
            <Box x={cx - 11} y={1420} w={22} h={22} style={{ borderRadius: 999, borderWidth: Math.max(1, u(1.2)), borderColor: on ? CYAN : 'rgba(60,200,235,0.55)', backgroundColor: on ? CYAN : 'rgba(8,40,72,0.6)', alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ color: on ? '#04101F' : '#EAF4FF', fontSize: u(10.5), fontWeight: '700' }}>{String(n)}</Text>
            </Box>
            <Hit x={cx - 13} y={1418} w={26} h={26} onPress={() => setPage(n)} label={`Page ${n}`} />
          </React.Fragment>
        );
      })}
      {cur < pages ? (
        <>
          <Box x={457} y={1420} w={18} h={22} style={{ alignItems: 'center', justifyContent: 'center' }}>
            <Ionicons name="chevron-forward" size={u(14)} color={CYAN} />
          </Box>
          <Hit x={454} y={1418} w={26} h={26} onPress={() => setPage(cur + 1)} label="Next page" />
        </>
      ) : null}
      <DText x={560} y={1422} w={175} size={9.5} lh={18} color="#D7E8F7" align="right">{`Showing ${from} - ${to} of ${filtered.length}`}</DText>
    </>
  );
}

export default function QuizzesScreen({ navigation }: QuizzesScreenProps) {
  return (
    <DesignCanvas bg={require('../../assets/design/bg-quizzes.jpg')} designW={800} designH={1600} coordScale={CS}>
      <Inner navigation={navigation} />
    </DesignCanvas>
  );
}
