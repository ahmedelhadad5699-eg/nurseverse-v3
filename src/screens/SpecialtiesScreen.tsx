import { DetailFrame } from '../ui/PageShell';
import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { NavigationProp } from '@react-navigation/native';
import type { RootStackParamList, TabParamList } from '../navigation/types';
import { SPECIALTY_TRACKS } from '../data/specialties';
import { useProgress } from '../state/ProgressContext';
import { COLORS, SPACING } from '../theme';
import Card from '../components/Card';
import Chip from '../components/Chip';
import ScreenShell from '../components/ScreenShell';
import SectionHeader from '../components/SectionHeader';

type AppNavigation = NavigationProp<RootStackParamList & TabParamList>;

interface SpecialtiesScreenProps {
  navigation?: AppNavigation;
}

export function SpecialtyTracksList({ navigation }: SpecialtiesScreenProps) {
  const { isLessonComplete } = useProgress();

  return (
    <ScreenShell
      title="Specialty Tracks"
      subtitle="Go deeper in one specialty — lessons, quizzes and flashcards, all bilingual."
      showBack
      onBack={() => navigation?.goBack()}
    >
      <SectionHeader title={`${SPECIALTY_TRACKS.length} tracks · Wave 1`} />
      {SPECIALTY_TRACKS.map((track) => {
        const totalCards = track.decks.reduce((n, d) => n + d.cards.length, 0);
        const totalQuestions = track.quizSets.reduce((n, s) => n + s.questions.length, 0);
        const done = track.lessons.filter((l) => isLessonComplete(l.id)).length;
        return (
          <Card
            key={track.id}
            style={styles.card}
            onPress={() => navigation?.navigate('SpecialtyDetail', { trackId: track.id })}
          >
            <Text style={styles.name}>{track.name}</Text>
            <Text style={styles.nameAr}>{track.nameAr}</Text>
            <Text style={styles.tagline}>{track.tagline}</Text>
            <Text style={styles.taglineAr}>{track.taglineAr}</Text>
            <Text style={styles.counts}>
              {track.lessons.length} lessons · {track.quizSets.length} quiz
              {track.quizSets.length === 1 ? '' : 'zes'} ({totalQuestions} questions) ·{' '}
              {track.decks.length} deck ({totalCards} cards)
            </Text>
            {done > 0 ? (
              <Text style={styles.progress}>
                {done} of {track.lessons.length} lessons completed
              </Text>
            ) : null}
            <View style={styles.chips}>
              {track.standards.map((standard) => (
                <Chip key={standard} label={standard} />
              ))}
            </View>
          </Card>
        );
      })}
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: SPACING.md,
  },
  name: {
    color: COLORS.text,
    fontSize: 17,
    fontWeight: '800',
  },
  nameAr: {
    color: COLORS.muted,
    fontSize: 13,
    marginTop: 2,
    textAlign: 'right',
  },
  tagline: {
    color: COLORS.cyan,
    fontSize: 13,
    fontWeight: '600',
    marginTop: 6,
  },
  taglineAr: {
    color: COLORS.muted,
    fontSize: 13,
    marginTop: 2,
    textAlign: 'right',
  },
  counts: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: '600',
    marginTop: SPACING.sm,
  },
  progress: {
    color: COLORS.success,
    fontSize: 13,
    fontWeight: '600',
    marginTop: 4,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginTop: SPACING.md,
  },
});

// ---------------------------------------------------------------------------
// Levels & Courses, laid out on the owner's design_13 (see bgs-13.py).
// Real data: the 18 curriculum levels, their lesson / quiz / case counts and
// the user's progress. Nothing is locked in the app (every lesson is open),
// so the design's "Locked" pills read "Not started" and the Locked stat is 0.
// The old Specialty Tracks list is still reachable: tap the heart artwork.
// ---------------------------------------------------------------------------
import { TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import DesignCanvas, { Box, DText, Hit, useDesign } from '../components/DesignCanvas';
import AppShell, { type ShellLayout } from '../components/AppShell';
import { useProgressOptional } from '../state/ProgressContext';
import { useShellCounts } from '../state/useShellCounts';
import { buildLevelRows, type LevelRow } from './LearningPathScreen';

const CS = 1.0554;
const CYAN = '#19E6F4';
const R1 = 296;
const PITCH = 78.5 / CS;
const TALL_H = 1773;
const SHIFT = (TALL_H - 1600) / CS;
export const LEVELS_LAYOUT: ShellLayout = {
  items: [
    ['Home', 199], ['Learning Path', 246], ['Levels & Courses', 295], ['Exams & Quizzes', 342],
    ['Clinical Cases', 392], ['Simulation Lab', 441], ['Study Plan', 491], ['Store', 543],
    ['Forum', 592], ['Doctor Channels', 646], ['Challenges', 696], ['Community', 747],
    ['Library & Resources', 799], ['Messages', 853], ['Notifications', 905], ['Settings', 962],
  ].map(([label, y]) => ({ label: label as string, y: y as number })),
  itemW: 203,
  badges: [{ y: 853 }, { y: 905 }],
  badgeX: 166,
  badgeSize: 24,
  badgeFont: 12,
  initials: { x: 31, y: 1176, w: 28, h: 22, size: 14 },
  name: { x: 79, y: 1171, w: 100, size: 12 },
  role: { y: 1191, size: 10 },
  card: { x: 17, y: 1160, w: 176, h: 59 },
  logout: { x: 14, y: 1231, w: 120, h: 40 },
  tabs: [['Home', 267], ['Learn', 377], ['Store', 489], ['Forum', 585], ['More', 685]].map(([label, x]) => ({ label: label as string, x: x as number })),
  tabY: 1466 + SHIFT,
};

const ICONS: (keyof typeof Ionicons.glyphMap)[] = [
  'medkit-outline', 'body-outline', 'bug-outline', 'pulse-outline', 'bandage-outline', 'medical-outline',
  'nutrition-outline', 'heart-outline', 'fitness-outline', 'woman-outline', 'happy-outline', 'bulb-outline',
  'people-outline', 'flash-outline', 'clipboard-outline', 'ribbon-outline', 'flask-outline', 'globe-outline',
];

function Pill({ row, T }: { row: LevelRow; T: number }) {
  const { u } = useDesign();
  const done = row.done >= row.total;
  const prog = !done && row.done > 0;
  const label = done ? 'Completed' : prog ? 'In Progress' : 'Not started';
  const icon: keyof typeof Ionicons.glyphMap = done ? 'checkmark-circle' : prog ? 'time-outline' : 'ellipse-outline';
  return (
    <Box x={627} y={T + 10} w={87} h={24} style={{
      borderRadius: 999, borderWidth: Math.max(1, u(1.2)), alignItems: 'center', justifyContent: 'center',
      borderColor: done ? 'rgba(40,220,150,0.8)' : 'rgba(60,200,235,0.5)',
      backgroundColor: done ? 'rgba(14,150,100,0.6)' : 'rgba(10,60,100,0.55)',
    }}>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        {done || prog ? <Ionicons name={icon} size={u(12)} color={done ? '#7DF5C4' : CYAN} style={{ marginRight: u(3) }} /> : null}
        <Text style={{ color: '#EAF4FF', fontSize: u(9.5), fontWeight: '600' }}>{label}</Text>
      </View>
    </Box>
  );
}

function LevelsInner({ navigation, openTracks }: { navigation?: AppNavigation; openTracks: () => void }) {
  const { u } = useDesign();
  const { unread } = useShellCounts();
  const { completedLessonIds } = useProgressOptional();
  const [notice, setNotice] = useState<string | null>(null);
  const rows = useMemo(() => buildLevelRows(completedLessonIds), [completedLessonIds]);
  const nav = navigation as { navigate: (n: string, p?: object) => void; goBack: () => void } | undefined;
  const completed = rows.filter((r) => r.done >= r.total).length;
  const inProg = rows.filter((r) => r.done > 0 && r.done < r.total).length;
  const stats: [number, number][] = [[278, rows.length], [407, completed], [537, inProg], [671, 0]];
  const open = (r: LevelRow) => {
    if (r.nextLessonId) nav?.navigate('LessonDetail', { lessonId: r.nextLessonId });
    else setNotice(`Level ${r.level} is complete. All of its lessons are done.`);
  };
  return (
    <>
      <AppShell navigation={navigation as never} current="Specialties" layout={LEVELS_LAYOUT} />
      <Hit x={212} y={24} w={44} h={42} onPress={() => nav?.goBack()} label="Back" />
      <Hit x={630} y={24} w={44} h={42} onPress={() => nav?.navigate('Library')} label="Search" />
      <Hit x={680} y={24} w={44} h={42} onPress={() => nav?.navigate('Notifications')} label="Notifications" />
      {unread > 0 ? (
        <Box x={704} y={27} w={16} h={16} style={{ borderRadius: 999, backgroundColor: '#E5343F', alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ color: '#fff', fontSize: u(9), fontWeight: '700' }}>{unread > 9 ? '9+' : String(unread)}</Text>
        </Box>
      ) : null}
      <Hit x={540} y={85} w={190} h={120} onPress={openTracks} label="Specialty Tracks" />
      {stats.map(([x, v]) => (
        <DText key={x} x={x} y={228} w={40} size={17} weight="700">{String(v)}</DText>
      ))}
      {notice ? (
        <Box x={232} y={274} w={506}>
          <TouchableOpacity onPress={() => setNotice(null)} accessibilityLabel="Dismiss notice">
            <Text style={{ color: '#E3F0FC', fontSize: u(10.5), textAlign: 'center', backgroundColor: 'rgba(8,38,68,0.95)', paddingVertical: u(4), borderRadius: u(8), overflow: 'hidden' }}>{notice}</Text>
          </TouchableOpacity>
        </Box>
      ) : null}
      {rows.map((r, i) => {
        const T = R1 + i * PITCH;
        return (
          <React.Fragment key={r.level}>
            <Box x={233} y={T + 13} w={36} h={36} style={{ borderRadius: 999, borderWidth: Math.max(1.5, u(1.4)), borderColor: r.done >= r.total ? 'rgba(40,220,150,0.8)' : 'rgba(25,230,244,0.6)', backgroundColor: 'rgba(10,60,95,0.7)', alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ color: '#fff', fontSize: u(r.level > 9 ? 15 : 18), fontWeight: '700' }}>{String(r.level)}</Text>
            </Box>
            <Box x={282} y={T + 8} w={47} h={47} style={{ borderRadius: 999, borderWidth: Math.max(1, u(1.2)), borderColor: 'rgba(60,200,235,0.55)', backgroundColor: 'rgba(8,48,82,0.8)', alignItems: 'center', justifyContent: 'center' }}>
              <Ionicons name={ICONS[i]} size={u(24)} color={CYAN} />
            </Box>
            <DText x={349} y={T + 8} size={12.5} lh={16} weight="700" color="#3FE6F2">{`Level ${r.level}`}</DText>
            <Box x={349} y={T + 22} w={270}>
              <Text numberOfLines={1} style={{ color: '#F2F8FF', fontSize: u(11.5), lineHeight: u(16) }}>{r.title}</Text>
            </Box>
            <DText x={349} y={T + 39} size={9.3} lh={13} color="#4FD2EE">{`${r.done}/${r.total} lessons  ·  ${r.quizSets} ${r.quizSets === 1 ? 'quiz' : 'quizzes'}  ·  ${r.cases} ${r.cases === 1 ? 'case' : 'cases'}`}</DText>
            <Box x={349} y={T + 55} w={186} h={7} style={{ borderRadius: u(4), backgroundColor: 'rgba(32,115,155,0.55)', overflow: 'hidden' }}>
              <View style={{ width: `${r.pct}%`, height: '100%', backgroundColor: CYAN, borderRadius: u(4) }} />
            </Box>
            <DText x={545} y={T + 50} w={40} size={10} lh={14} color="#E3F0FC">{`${r.pct}%`}</DText>
            <Pill row={r} T={T} />
            <Hit x={222} y={T} w={518} h={68} onPress={() => open(r)} label={`Level ${r.level}`} />
          </React.Fragment>
        );
      })}
    </>
  );
}

function SpecialtiesScreenDesign({ navigation }: SpecialtiesScreenProps) {
  const [tracks, setTracks] = useState(false);
  if (tracks) {
    return (
      <View style={{ flex: 1, backgroundColor: COLORS.background }}>
        <TouchableOpacity onPress={() => setTracks(false)} accessibilityLabel="Back to Levels" style={{ padding: SPACING.md }}>
          <Text style={{ color: COLORS.cyan }}>‹ Levels &amp; Courses</Text>
        </TouchableOpacity>
        <SpecialtyTracksList navigation={navigation} />
      </View>
    );
  }
  return (
    <DesignCanvas bg={require('../../assets/design/bg-levels.jpg')} designW={800} designH={TALL_H} coordScale={CS}>
      <LevelsInner navigation={navigation} openTracks={() => setTracks(true)} />
    </DesignCanvas>
  );
}


export default function SpecialtiesScreen({ navigation }: SpecialtiesScreenProps) {
  return (
    <DetailFrame title="Specialties" navigation={navigation} current="Specialties">
      <SpecialtyTracksList navigation={navigation} />
    </DetailFrame>
  );
}
