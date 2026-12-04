import React, { useMemo, useState } from 'react';
import { ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { NavigationProp } from '@react-navigation/native';
import type { RootStackParamList, TabParamList } from '../navigation/types';
import DesignCanvas, { Box, DText, Hit, useDesign } from '../components/DesignCanvas';
import AppShell, { type ShellLayout } from '../components/AppShell';
import ProgressRing from '../components/ProgressRing';
import { ALL_DECKS, ALL_LESSONS, ALL_QUIZ_SETS } from '../data/catalog';
import { DISEASES } from '../data/diseases';
import { FORUM_POSTS } from '../data/forum';
import { TOTAL_CURRICULUM_LESSONS } from '../data/curriculum';
import { useProgressOptional } from '../state/ProgressContext';
import { useProfileOptional, initials } from '../state/ProfileContext';
import { useShellCounts } from '../state/useShellCounts';
import { dayString, dueByDeck, dueCards } from '../agents/studyCoach';
import { computeStreak, nextAction } from '../agents/progressAgent';
import { nextUnattemptedSet } from '../utils/quizStates';
import { buildLevelRows, currentLevelOf } from './LearningPathScreen';
import { quizKind } from './QuizzesScreen';

// All routes below are registered in src/navigation/types.ts + AppNavigator.tsx.
type AppNavigation = NavigationProp<
  RootStackParamList & TabParamList & { DoctorChannels: undefined; Community: undefined; Library: undefined }
>;

interface HomeScreenProps {
  navigation?: AppNavigation;
}

/**
 * Home, laid out on the owner's design_11 (see tools/design/bgs-11.py).
 * Coordinates are in the 758 x 1516 viewer space of the design (coordScale 1.0554).
 *
 * Real data: profile name and initials, lesson progress against the 718-lesson
 * curriculum, the next lesson (Continue Learning), the next unattempted quiz
 * (Practice Quiz), quizzes attempted and average best score, the real level
 * cards (18, scroll sideways), forum posts and the next quiz sets.
 * Differences vs the design: "Upcoming Exams" is "Up Next" because the app has
 * no exam dates; the forum posts are demo content and carry a Sample pill;
 * the current-unit thumbnail is an icon tile (no per-lesson artwork).
 */
const CS = 1.0554;
const CYAN = '#19E6F4';
const HOME_LAYOUT: ShellLayout = {
  items: [
    ['Home', 227], ['Learning Path', 282], ['Levels & Courses', 337], ['Exams & Quizzes', 392],
    ['Clinical Cases', 447], ['Simulation Lab', 502], ['Study Plan', 557], ['Store', 613],
    ['Forum', 668], ['Doctor Channels', 722], ['Challenges', 778], ['Community', 834],
    ['Library & Resources', 891], ['Messages', 948], ['Notifications', 1006], ['Settings', 1065],
  ].map(([label, y]) => ({ label: label as string, y: y as number })),
  itemW: 219,
  badges: [{ y: 948 }, { y: 1006 }],
  badgeX: 181,
  badgeSize: 26,
  badgeFont: 13,
  initials: { x: 36, y: 1287, w: 26, h: 24, size: 14 },
  name: { x: 87, y: 1281, w: 105, size: 12.5 },
  role: { y: 1301, size: 10 },
  card: { x: 17, y: 1267, w: 190, h: 64 },
  logout: { x: 14, y: 1340, w: 120, h: 40 },
  tabs: [['Home', 284], ['Learn', 387], ['Store', 490], ['Forum', 594], ['More', 696]].map(([label, x]) => ({ label: label as string, x: x as number })),
  tabY: 1393,
};

const LEVEL_ICONS: (keyof typeof Ionicons.glyphMap)[] = [
  'medkit-outline', 'body-outline', 'bug-outline', 'pulse-outline', 'bandage-outline', 'medical-outline',
  'nutrition-outline', 'heart-outline', 'fitness-outline', 'woman-outline', 'happy-outline', 'bulb-outline',
  'people-outline', 'flash-outline', 'clipboard-outline', 'ribbon-outline', 'flask-outline', 'globe-outline',
];

function Clip({ x, y, w, children, size, color, weight = '400' }: { x: number; y: number; w: number; children: string; size: number; color: string; weight?: '400' | '600' | '700' }) {
  const { u } = useDesign();
  return (
    <Box x={x} y={y} w={w}>
      <Text numberOfLines={1} style={{ color, fontSize: u(size), fontWeight: weight, lineHeight: u(size * 1.4) }}>{children}</Text>
    </Box>
  );
}

function Inner({ navigation }: HomeScreenProps) {
  const { u } = useDesign();
  const { unread } = useShellCounts();
  const { profile } = useProfileOptional();
  const { completedLessonIds, quizBestScores, quizAttempts, activityDays, cardReviews } = useProgressOptional();
  const [searchQuery, setSearchQuery] = useState('');
  const nav = navigation as { navigate: (n: string, p?: object) => void } | undefined;
  const name = profile?.name ?? 'Nurse';

  const rows = useMemo(() => buildLevelRows(completedLessonIds), [completedLessonIds]);
  const current = currentLevelOf(rows);
  const nextLesson = ALL_LESSONS.find((l) => !completedLessonIds.has(l.id));
  const completedCount = completedLessonIds.size;
  const overallPct = TOTAL_CURRICULUM_LESSONS === 0 ? 0 : Math.round((completedCount / TOTAL_CURRICULUM_LESSONS) * 100);
  const levelNo = nextLesson?.level ?? current?.level ?? 18;
  const levelRow = rows.find((r) => r.level === levelNo);
  const attempted = Object.keys(quizAttempts).length;
  const bests = Object.values(quizBestScores);
  const avgScore = bests.length > 0 ? Math.round(bests.reduce((s, v) => s + v, 0) / bests.length) : null;

  const today = dayString(new Date());
  const due = useMemo(() => dueCards(ALL_DECKS, cardReviews, today), [cardReviews, today]);
  const dueGroups = useMemo(() => dueByDeck(due), [due]);
  const streak = useMemo(() => computeStreak(activityDays, today), [activityDays, today]);
  const weakest = useMemo(() => {
    const a = Object.values(quizAttempts);
    if (a.length === 0) return undefined;
    const w = a.reduce((x, y) => (x.pct <= y.pct ? x : y));
    if (w.pct >= 100) return undefined;
    const set = ALL_QUIZ_SETS.find((s) => s.id === w.setId);
    return set ? { id: set.id, title: set.title } : undefined;
  }, [quizAttempts]);
  const action = nextAction({
    dueCount: due.length,
    firstDueDeckId: dueGroups[0]?.deckId,
    nextLesson: nextLesson ? { id: nextLesson.id, title: nextLesson.title } : undefined,
    weakestQuizSet: weakest,
    streak,
  });
  const goNext = () => {
    if (action.kind === 'review' && action.params?.deckId) nav?.navigate('FlashcardDeck', { deckId: String(action.params.deckId), reviewOnly: true });
    else if (action.kind === 'lesson' && action.params?.lessonId) nav?.navigate('LessonDetail', { lessonId: String(action.params.lessonId) });
    else if (action.kind === 'quiz' && action.params?.setId) nav?.navigate('QuizRunner', { setId: String(action.params.setId) });
    else nav?.navigate('Main', { screen: 'Learn' });
  };
  const openLesson = () => (nextLesson ? nav?.navigate('LessonDetail', { lessonId: nextLesson.id }) : nav?.navigate('Main', { screen: 'Learn' }));
  const nextQuiz = useMemo(() => nextUnattemptedSet(ALL_QUIZ_SETS, quizAttempts), [quizAttempts]);
  const upNext = useMemo(() => {
    const open = ALL_QUIZ_SETS.filter((s) => quizAttempts[s.id] === undefined);
    const exams = open.filter((s) => quizKind(s) === 'Exam');
    const rest = open.filter((s) => quizKind(s) !== 'Exam');
    return [...exams, ...rest].slice(0, 3);
  }, [quizAttempts]);

  const results = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (q.length === 0) return [];
    const lessons = ALL_LESSONS.filter((l) => l.title.toLowerCase().includes(q) || l.subtitle.toLowerCase().includes(q) || l.unit.toLowerCase().includes(q)).slice(0, 3);
    const diseases = DISEASES.filter((d) => d.name.toLowerCase().includes(q) || d.nameAr.includes(searchQuery.trim()) || d.system.toLowerCase().includes(q)).slice(0, 3);
    const quizzes = ALL_QUIZ_SETS.filter((s) => s.title.toLowerCase().includes(q) || s.description.toLowerCase().includes(q)).slice(0, 3);
    return [
      ...lessons.map((l) => ({ key: `l:${l.id}`, kind: 'Lesson', title: l.title, sub: `Level ${l.level} · ${l.levelName}`, go: () => nav?.navigate('LessonDetail', { lessonId: l.id }) })),
      ...diseases.map((d) => ({ key: `d:${d.id}`, kind: 'Disease', title: d.name, sub: d.system, go: () => nav?.navigate('DiseaseDetail', { diseaseId: d.id }) })),
      ...quizzes.map((s) => ({ key: `q:${s.id}`, kind: 'Quiz', title: s.title, sub: `${s.questions.length} questions · ${s.category}`, go: () => nav?.navigate('QuizRunner', { setId: s.id }) })),
    ];
  }, [searchQuery, nav]);

  const posts = FORUM_POSTS.slice(0, 3);

  return (
    <>
      <AppShell navigation={navigation as never} current="Home" layout={HOME_LAYOUT} hideTabBar />

      {/* header */}
      <Box x={283} y={70} w={215} h={28} style={{ justifyContent: 'center' }}>
        <TextInput value={searchQuery} onChangeText={setSearchQuery} placeholder="Search lessons, topics, or anything..." placeholderTextColor="#A9C3E0"
          accessibilityLabel="Search lessons, topics, or anything" style={{ color: '#fff', fontSize: u(12.5), paddingVertical: 0, outlineStyle: 'none' } as never} />
      </Box>
      <Hit x={561} y={68} w={36} h={32} onPress={() => setSearchQuery('')} label="Clear search" />
      <Hit x={638} y={58} w={40} h={44} onPress={() => nav?.navigate('Notifications')} label="Notifications" />
      {unread > 0 ? (
        <Box x={650} y={60} w={16} h={16} style={{ borderRadius: 999, backgroundColor: '#E5343F', alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ color: '#fff', fontSize: u(9), fontWeight: '700' }}>{unread > 9 ? '9+' : String(unread)}</Text>
        </Box>
      ) : null}
      <Box x={685} y={73} w={24} h={18} style={{ alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ color: '#fff', fontSize: u(13), fontWeight: '700' }}>{initials(name)}</Text>
      </Box>
      <Hit x={678} y={60} w={66} h={44} onPress={() => nav?.navigate('Profile')} label="Profile" />

      {/* hero */}
      <DText x={246} y={141} size={16.5} lh={22} color="#E9F3FC">Welcome back,</DText>
      <Box x={246} y={158} w={240} h={44} style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Text numberOfLines={1} style={{ color: '#fff', fontSize: u(name.length > 13 ? 22 : 29), fontWeight: '700', maxWidth: '88%' }}>{name}</Text>
        <Text style={{ fontSize: u(24), marginLeft: u(8) }}>👋</Text>
      </Box>
      <Box x={246} y={244} w={150}>
        <Text style={{ color: '#E9F3FC', fontSize: u(12.5), lineHeight: u(20) }}>
          <Text style={{ color: '#3FE6F2', fontWeight: '700' }}>{`Level ${levelNo}`}</Text>{`   ·   ${overallPct}% complete`}
        </Text>
      </Box>
      <Box x={246} y={271} w={176} h={8} style={{ borderRadius: u(4), backgroundColor: 'rgba(25,110,150,0.65)', overflow: 'hidden' }}>
        <View style={{ width: `${overallPct}%`, height: '100%', backgroundColor: CYAN, borderRadius: u(4) }} />
      </Box>

      {/* quick actions */}
      <Clip x={249} y={430} w={84} size={9.6} color="#4FD2EE">{nextLesson ? `Level ${nextLesson.level} - Lesson ${(levelRow?.done ?? 0) + 1}` : 'All lessons done'}</Clip>
      <Clip x={379} y={430} w={76} size={10.5} color="#4FD2EE">{nextQuiz ? `${nextQuiz.questions.length} questions` : 'All attempted'}</Clip>
      <Hit x={236} y={334} w={115} h={128} onPress={goNext} label="Continue Learning" />
      <Hit x={366} y={334} w={115} h={128} onPress={() => (nextQuiz ? nav?.navigate('QuizRunner', { setId: nextQuiz.id }) : nav?.navigate('Main', { screen: 'Quizzes' }))} label="Practice Quiz" />
      <Hit x={496} y={334} w={115} h={128} onPress={() => nav?.navigate('SimulationLab')} label="Simulation Lab" />
      <Hit x={627} y={334} w={115} h={128} onPress={() => nav?.navigate('StudyPlan')} label="Study Plan" />

      {/* progress */}
      <Box x={255} y={524} w={122} h={122} style={{ borderRadius: 999, borderWidth: u(14), borderColor: 'rgba(32,115,155,0.7)' }} />
      <Box x={255} y={524} w={122} h={122}>
        <ProgressRing progress={overallPct / 100} size={u(122)} thickness={u(14)} label="" />
      </Box>
      <DText x={255} y={568} w={122} size={25} lh={34} weight="700" align="center">{`${overallPct}%`}</DText>
      <DText x={457} y={543} size={15} lh={21} weight="600">{`${completedCount} / ${TOTAL_CURRICULUM_LESSONS}`}</DText>
      <DText x={457} y={591} size={15} lh={21} weight="600">{String(attempted)}</DText>
      <DText x={457} y={641} size={15} lh={21} weight="600">{avgScore === null ? '–' : `${avgScore}%`}</DText>
      <Hit x={648} y={494} w={84} h={24} onPress={() => nav?.navigate('StudyPlan')} label="View Details" />
      <Hit x={610} y={618} w={113} h={39} onPress={goNext} label="Continue" />

      {/* current unit */}
      <Box x={251} y={707} w={98} h={85} style={{ borderRadius: u(10), borderWidth: Math.max(1, u(1.3)), borderColor: 'rgba(60,200,235,0.55)', backgroundColor: 'rgba(8,48,90,0.9)', alignItems: 'center', justifyContent: 'center' }}>
        <Ionicons name="book-outline" size={u(38)} color={CYAN} />
      </Box>
      <Clip x={367} y={707} w={235} size={11.5} weight="600" color="#3FE6F2">{nextLesson ? `Level ${nextLesson.level}  ·  ${nextLesson.unit}` : 'All levels complete'}</Clip>
      <Clip x={367} y={724} w={235} size={14.5} weight="700" color="#FFFFFF">{nextLesson ? nextLesson.title : 'Every lesson is done'}</Clip>
      <Clip x={367} y={747} w={235} size={10.5} color="#B6CCE2">{nextLesson ? nextLesson.subtitle : ''}</Clip>
      <Box x={367} y={775} w={165} h={8} style={{ borderRadius: u(4), backgroundColor: 'rgba(25,110,150,0.65)', overflow: 'hidden' }}>
        <View style={{ width: `${levelRow?.pct ?? 0}%`, height: '100%', backgroundColor: CYAN, borderRadius: u(4) }} />
      </Box>
      <DText x={542} y={770} w={50} size={12} lh={18} color="#EAF4FF">{`${levelRow?.pct ?? 0}%`}</DText>
      <Hit x={645} y={705} w={88} h={24} onPress={() => nav?.navigate('Main', { screen: 'Learn' })} label="View Details Unit" />
      <Hit x={610} y={763} w={113} h={31} onPress={openLesson} label="Continue Unit" />

      {/* explore levels */}
      <Hit x={668} y={835} w={62} h={24} onPress={() => nav?.navigate('Specialties')} label="View All Levels" />
      <Box x={244} y={862} w={497} h={140} style={{ overflow: 'hidden' }}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ flex: 1 }} contentContainerStyle={{ width: u(4 + 106.3 * rows.length + 8), height: u(140) }}>
          {rows.map((r, i) => {
            const isCur = current?.level === r.level;
            const complete = r.done >= r.total;
            return (
              <TouchableOpacity key={r.level} accessibilityLabel={`Level ${r.level}`}
                onPress={() => (r.nextLessonId ? nav?.navigate('LessonDetail', { lessonId: r.nextLessonId }) : nav?.navigate('Specialties'))}
                style={{ position: 'absolute', left: u(4 + 106.3 * i), top: u(5), width: u(97), height: u(130), borderRadius: u(13), borderWidth: Math.max(1, u(1.4)),
                  borderColor: isCur ? 'rgba(60,220,240,0.9)' : 'rgba(60,200,235,0.4)', backgroundColor: isCur ? 'rgba(40,160,185,0.4)' : 'rgba(10,55,95,0.55)' }}>
                <View style={{ position: 'absolute', left: u(8), top: u(6), width: u(34), height: u(34), borderRadius: 999, backgroundColor: 'rgba(10,60,95,0.8)', alignItems: 'center', justifyContent: 'center' }}>
                  <Ionicons name={LEVEL_ICONS[i]} size={u(18)} color="#EAFBFF" />
                </View>
                <Text style={{ position: 'absolute', left: u(9), top: u(45), color: isCur ? '#3FE6F2' : '#fff', fontSize: u(11.5), fontWeight: '700' }}>{`Level ${r.level}`}</Text>
                <Text numberOfLines={3} style={{ position: 'absolute', left: u(9), top: u(62), width: u(80), color: '#E9F3FC', fontSize: u(8.5), lineHeight: u(11.5) }}>{r.title}</Text>
                <Text style={{ position: 'absolute', left: u(9), bottom: u(8), color: isCur ? '#3FE6F2' : '#E9F3FC', fontSize: u(9.5) }}>{`${r.done}/${r.total}`}</Text>
                {complete ? <View style={{ position: 'absolute', right: u(7), bottom: u(6) }}><Ionicons name="checkmark-circle" size={u(16)} color={CYAN} /></View> : <View style={{ position: 'absolute', right: u(8), bottom: u(8) }}><Ionicons name="arrow-forward" size={u(11)} color={CYAN} /></View>}
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </Box>

      {/* tiles */}
      <Hit x={237} y={1028} w={245} h={78} onPress={() => nav?.navigate('Store')} label="Store" />
      <Hit x={496} y={1028} w={246} h={78} onPress={() => nav?.navigate('Forum')} label="Forum" />
      <Hit x={237} y={1122} w={245} h={78} onPress={() => nav?.navigate('Challenges')} label="Challenges" />
      <Hit x={496} y={1122} w={246} h={78} onPress={() => nav?.navigate('DoctorChannels')} label="Doctor Channels" />

      {/* community */}
      <Hit x={425} y={1220} w={57} h={22} onPress={() => nav?.navigate('Forum')} label="View All Community" />
      {posts.map((p, i) => {
        const cy = [1258.6, 1301.5, 1345][i];
        return (
          <React.Fragment key={p.id}>
            <Clip x={293} y={cy - 8} w={180} size={11.5} weight="700" color="#FFFFFF">{p.title}</Clip>
            <DText x={293} y={cy + 8} size={9.5} lh={14} color="#AFC6DD">{`${p.timeAgo}  ·  ${p.comments} replies`}</DText>
            <Box x={412} y={cy + 8.5} w={38} h={13} style={{ borderRadius: 7, borderWidth: 1, borderColor: 'rgba(255,200,80,0.8)', alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ color: '#FFD27A', fontSize: u(8) }}>Sample</Text>
            </Box>
            <Hit x={240} y={cy - 16} w={240} h={40} onPress={() => nav?.navigate('Forum')} label={`Post ${p.title}`} />
          </React.Fragment>
        );
      })}

      {/* up next */}
      <DText x={547} y={1221} w={120} size={11.5} lh={18} weight="700">Up Next</DText>
      <Hit x={680} y={1220} w={50} h={22} onPress={() => nav?.navigate('Main', { screen: 'Quizzes' })} label="View All Quizzes" />
      {upNext.length === 0 ? <DText x={547} y={1280} w={170} size={10.5} color="#AFC6DD">All quiz sets attempted.</DText> : null}
      {upNext.map((s, i) => {
        const cy = [1260.8, 1303.8, 1347.8][i];
        const by = [1269.8, 1312.7, 1355.6][i];
        return (
          <React.Fragment key={s.id}>
            <Clip x={547} y={cy - 8} w={132} size={11} weight="700" color="#FFFFFF">{s.title}</Clip>
            <DText x={547} y={cy + 8} w={132} size={9.2} lh={14} color="#AFC6DD">{`${s.questions.length} questions · ${quizKind(s)}`}</DText>
            <Hit x={683} y={by - 12} w={46} h={24} onPress={() => nav?.navigate('QuizRunner', { setId: s.id })} label={`Start ${s.title}`} />
          </React.Fragment>
        );
      })}

      {results.length > 0 || searchQuery.trim().length > 0 ? (
        <Box x={238} y={108} w={366} style={{ backgroundColor: '#0A2036', borderRadius: u(14), borderWidth: 1, borderColor: 'rgba(60,200,235,0.5)', padding: u(8) }}>
          {results.length === 0 ? (
            <Text style={{ color: '#BBD3EA', fontSize: u(11) }}>{`Nothing found for "${searchQuery.trim()}". Try a lesson, disease or quiz name.`}</Text>
          ) : results.map((r) => (
            <TouchableOpacity key={r.key} onPress={r.go} accessibilityLabel={`${r.kind} ${r.title}`} style={{ paddingVertical: u(5) }}>
              <Text style={{ color: CYAN, fontSize: u(8.5), fontWeight: '700' }}>{r.kind.toUpperCase()}</Text>
              <Text numberOfLines={1} style={{ color: '#fff', fontSize: u(11.5), fontWeight: '700' }}>{r.title}</Text>
              <Text numberOfLines={1} style={{ color: '#9FC0E0', fontSize: u(9.5) }}>{r.sub}</Text>
            </TouchableOpacity>
          ))}
        </Box>
      ) : null}
    </>
  );
}

export default function HomeScreen({ navigation }: HomeScreenProps) {
  return (
    <DesignCanvas bg={require('../../assets/design/bg-home.jpg')} designW={800} designH={1600} coordScale={CS}>
      <Inner navigation={navigation} />
    </DesignCanvas>
  );
}
