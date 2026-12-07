import React, { useEffect } from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import DesignCanvas, { Box, DText, Hit, SIDEBAR_EDGE, useDesign, useRegisterShell } from '../components/DesignCanvas';
import { useProfileOptional, initials } from '../state/ProfileContext';
import { useShellCounts } from '../state/useShellCounts';
import type { PlanTask, WeekDayPlan, WeekPlan } from '../agents/planAgent';
import type { StudyPlanPedagogyCardProps } from './StudyPlanPedagogyCard';
import { COLORS, SHELL, CATEGORY } from '../theme';

/**
 * Study Plan (schedule) laid out on the owner's design_14 image.
 * The canvas is the CONTENT AREA of the design: absolute design x 232..900,
 * y 0..1520 (sidebar and bottom tabs belong to AppShell). All coordinates
 * below are absolute design pixels; ox() moves them into the canvas.
 *
 * Named differences vs the design (real data only):
 * - numbers, tasks, goals and the checklist come from the real plan;
 * - no clock times (the app stores none): task meta shows day + minutes;
 * - "View Calendar" reads "Week view" (calendar sync is not available).
 */
const CYAN = COLORS.cyan;
const OX = 0; // full 900 px design: the sidebar and bottom tabs are part of the artwork
const ox = (x: number) => x - OX;

const THUMB = {
  review: require('../../assets/design/sp-thumb-desk.jpg'),
  lesson: require('../../assets/design/sp-thumb-heart.jpg'),
  quiz: require('../../assets/design/sp-thumb-quiz.jpg'),
};
const KIND_ICON: Record<PlanTask['kind'], keyof typeof Ionicons.glyphMap> = {
  lesson: 'book-outline',
  review: 'albums-outline',
  quiz: 'document-text-outline',
};

export interface StudyPlanScheduleProps {
  plan: WeekPlan;
  selectedDay: WeekDayPlan;
  todayDay: WeekDayPlan | null;
  upcoming: PlanTask[];
  banner: { title: string; sub: string };
  stats: { studyDays: number; lessons: number; tests: number; streak: number };
  onSelectDate: (date: string) => void;
  onOpenTask: (t: PlanTask) => void;
  onBack: () => void;
  onBell: () => void;
  onWeekView: () => void;
  /** Mastery gate + adaptive focus (phone layout renders it; canvas ignores it). */
  pedagogy?: StudyPlanPedagogyCardProps;
  dayLabel: (date: string) => string;
  taskActionLabel: (t: PlanTask) => string;
  navigation?: {
    navigate: (n: string, p?: object) => void;
    setOptions?: (o: object) => void;
    getParent?: () => { setOptions?: (o: object) => void } | undefined;
  };
}

function Ring({ cx, cy, d, th, pct, children }: { cx: number; cy: number; d: number; th: number; pct: number; children?: React.ReactNode }) {
  const { u } = useDesign();
  const N = 60;
  const r = d / 2;
  const clamped = Math.max(0, Math.min(1, pct));
  return (
    <Box x={ox(cx) - r} y={cy - r} w={d} h={d}>
      <View style={{ width: u(d), height: u(d), alignItems: 'center', justifyContent: 'center' }}>
        {Array.from({ length: N }, (_, i) => (
          <View
            key={i}
            style={{
              position: 'absolute',
              width: u(d),
              height: u(d),
              alignItems: 'center',
              transform: [{ rotate: `${(360 / N) * i}deg` }],
            }}
          >
            <View
              style={{
                width: u(th * 0.92),
                height: u(((2 * Math.PI * (r - th / 2)) / N) * 1.12),
                borderRadius: u(th / 2),
                backgroundColor: i / N < clamped ? CYAN : COLORS.surfaceArtwork,
              }}
            />
          </View>
        ))}
        {children}
      </View>
    </Box>
  );
}


const SIDE: { y: number; tab?: string; stack?: string }[] = [
  { y: 217, tab: 'Home' }, { y: 270, tab: 'Learn' }, { y: 322, stack: 'Specialties' }, { y: 375, tab: 'Quizzes' },
  { y: 429, stack: 'ClinicalCases' }, { y: 488, stack: 'StudyPlan' }, { y: 547, stack: 'Store' }, { y: 602, stack: 'Forum' },
  { y: 657, stack: 'DoctorChannels' }, { y: 716, stack: 'Challenges' }, { y: 775, stack: 'Community' }, { y: 832, stack: 'Library' },
  { y: 892, stack: 'Messages' }, { y: 953, stack: 'Notifications' }, { y: 1014, stack: 'Settings' },
];
const TABS: { x: number; tab?: string; stack?: string; label: string }[] = [
  { x: 308, tab: 'Home', label: 'Home' }, { x: 443, tab: 'Learn', label: 'Learn' }, { x: 571, stack: 'Store', label: 'Store' },
  { x: 696, stack: 'Forum', label: 'Forum' }, { x: 824, tab: 'More', label: 'More' },
];

/** Sidebar + bottom bar touch targets, real badges and the real profile card (design_14 coordinates). */
function Shell({ navigation }: { navigation?: StudyPlanScheduleProps['navigation'] }) {
  const { u } = useDesign();
  const { profile, signOut } = useProfileOptional();
  const { unread } = useShellCounts();
  const go = (t: { tab?: string; stack?: string }) => {
    if (!navigation) return;
    if (t.tab) navigation.navigate('Main', { screen: t.tab });
    else if (t.stack && t.stack !== 'StudyPlan') navigation.navigate(t.stack);
  };
  useEffect(() => {
    navigation?.setOptions?.({ headerShown: false });
    const parent = navigation?.getParent?.();
    parent?.setOptions?.({ tabBarStyle: { display: 'none' } });
    return () => parent?.setOptions?.({ tabBarStyle: undefined });
  }, [navigation]);
  const name = profile?.name ?? 'Guest';
  // One real unread count: drawn once, on the Notifications row, growing into
  // a pill for two or three digits.
  const badge = (y: number) => {
    if (unread <= 0) return null;
    const label = unread > 99 ? '99+' : String(unread);
    const w = Math.max(32, 15 * (0.9 + 0.62 * label.length) + 6);
    return (
      <Box x={206 - w / 2} y={y - 16} w={w} h={32} style={{ borderRadius: 999, backgroundColor: CATEGORY.badgeBlue, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ color: COLORS.white, fontSize: u(15), fontWeight: '700' }}>{label}</Text>
      </Box>
    );
  };
  return (
    <>
      {SIDE.map((it) => (
        <Hit key={it.y} x={0} y={it.y - 26} w={230} h={52} onPress={() => go(it)} label={it.stack ?? it.tab ?? ''} />
      ))}
      {badge(953)}
      <Box x={36} y={1238} w={30} h={26} style={{ alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ color: COLORS.white, fontSize: u(15), fontWeight: '700' }}>{initials(name)}</Text>
      </Box>
      <DText x={90} y={1229} w={105} size={14} weight="700">{name.length > 14 ? `${name.slice(0, 13)}…` : name}</DText>
      <DText x={90} y={1252} w={105} size={11.5} color={SHELL.muted}>{profile?.role ?? 'Local profile'}</DText>
      <Hit x={18} y={1218} w={204} h={70} onPress={() => navigation?.navigate('Profile')} label="Profile" />
      <Hit x={18} y={1296} w={140} h={50} onPress={() => { signOut(); navigation?.navigate('SignIn'); }} label="Log Out" />
      {TABS.map((t) => (
        <Hit key={t.label} x={t.x - 60} y={1522} w={120} h={76} onPress={() => go(t)} label={`${t.label} tab`} />
      ))}
    </>
  );
}

function Inner(p: StudyPlanScheduleProps) {
  const { u } = useDesign();
  useRegisterShell({ edge: SIDEBAR_EDGE.StudyPlanSchedule, navigation: p.navigation, current: 'StudyPlan' });
  const rowTops = [592, 660, 728, 796];
  const dayTasks = p.selectedDay.tasks.slice(0, 4);
  const chipX = [265, 369, 471, 573, 676, 778];
  const card = {
    borderWidth: Math.max(1, u(1.5)),
    borderColor: COLORS.borderArtwork,
    borderRadius: u(14),
    backgroundColor: COLORS.surfaceArtwork,
  };
  const pill = (status: PlanTask['status']) =>
    status === 'completed'
      ? { bg: COLORS.successDim, bd: COLORS.successBright, txt: 'Completed', icon: 'checkmark-circle' as const, ic: COLORS.successBright }
      : status === 'in-progress'
        ? { bg: COLORS.cyanDim, bd: COLORS.cyanSoft, txt: 'In Progress', icon: 'radio-button-on' as const, ic: CYAN }
        : { bg: COLORS.surfaceArtwork, bd: COLORS.borderSoft, txt: 'Not Started', icon: 'lock-closed-outline' as const, ic: COLORS.textSoft };

  return (
    <>
      <Shell navigation={p.navigation} />
      {/* Header */}
      <Hit x={ox(248)} y={36} w={50} h={46} onPress={p.onBack} label="Back" />
      <DText x={ox(300)} y={44} size={25} weight="600">Study Plan</DText>
      <Hit x={ox(826)} y={34} w={50} h={46} onPress={p.onBell} label="Notifications" />
      {false ? (
        <Box x={ox(846)} y={34} w={20} h={20} style={{ backgroundColor: COLORS.badgeDanger, borderRadius: u(10), alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ color: COLORS.white, fontSize: u(11), fontWeight: '700' }}></Text>
        </Box>
      ) : null}

      {/* Hero */}
      <DText x={ox(256)} y={106} size={16.5} weight="500" color={CYAN}>Your Personalized</DText>
      <DText x={ox(255)} y={129} size={41} weight="700">Study Plan</DText>
      <DText x={ox(256)} y={180} size={18} weight="500">Plan. Learn. Practice. Succeed.</DText>
      <DText x={ox(256)} y={211} w={270} size={13.2} lh={18} color={COLORS.textSoft}>
        Your smart study plan keeps you on track with your goals, exams and clinical practice.
      </DText>

      {/* Banner */}
      <DText x={ox(326)} y={276} size={15} weight="700" color={CYAN}>{p.banner.title}</DText>
      <DText x={ox(326)} y={297} w={165} size={11.5} lh={14} color={COLORS.text}>{p.banner.sub}</DText>

      {/* Stat tiles */}
      {[
        { x: 329, v: p.stats.studyDays, a: 'Study Days', b: 'This Week' },
        { x: 497, v: p.stats.lessons, a: 'Lessons', b: 'To Complete' },
        { x: 663, v: p.stats.tests, a: 'Tests', b: 'This Month' },
        { x: 812, v: p.stats.streak, a: 'Day Streak', b: '' },
      ].map((s, i) => (
        <React.Fragment key={i}>
          <DText x={ox(i === 3 ? 819 : s.x)} y={361} size={22} weight="700">{String(s.v)}</DText>
          <DText x={ox(s.x)} y={389} size={11.5} color={COLORS.textOnArtwork}>{s.a}</DText>
          {s.b ? <DText x={ox(s.x)} y={404} size={11.5} color={COLORS.textOnArtwork}>{s.b}</DText> : null}
        </React.Fragment>
      ))}

      <DText x={ox(315)} y={460} size={19} weight="600">Weekly Study Schedule</DText>
      <DText x={ox(315)} y={891} size={19} weight="600">Upcoming Tasks</DText>
      <DText x={ox(312)} y={1208} size={19} weight="600">Study Goals</DText>
      <DText x={ox(311)} y={1376} size={17} weight="600">Today&apos;s Progress</DText>
      {/* Weekly Study Schedule link */}
      <Box x={ox(740)} y={462} w={124}>
        <TouchableOpacity accessibilityRole="button" onPress={p.onWeekView} accessibilityLabel="Week view" style={{ flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center' }}>
          <Text style={{ color: CYAN, fontSize: u(14), fontWeight: '500' }}>Week view </Text>
          <Ionicons name="arrow-forward" size={u(16)} color={CYAN} />
        </TouchableOpacity>
      </Box>

      {/* Day chips */}
      {p.plan.days.slice(0, 6).map((day, i) => {
        const sel = day.date === p.selectedDay.date;
        const tc = sel ? COLORS.onCyan : COLORS.text;
        return (
          <Box key={day.date} x={ox(chipX[i])} y={497} w={94} h={83}>
            <TouchableOpacity
              onPress={() => p.onSelectDate(day.date)}
              accessibilityLabel={`${day.weekday} ${day.monthShort} ${day.dayNum}`}
              style={[
                { flex: 1, alignItems: 'center', justifyContent: 'center', borderRadius: u(14) },
                sel
                  ? { backgroundColor: CYAN, shadowColor: CYAN, shadowOpacity: 0.7, shadowRadius: u(12), shadowOffset: { width: 0, height: 0 } }
                  : card,
              ]} accessibilityRole="button">
              <Text style={{ color: tc, fontSize: u(16), fontWeight: '700' }}>{day.weekday}</Text>
              <Text style={{ color: tc, fontSize: u(12.5), marginTop: u(3) }}>{day.monthShort} {day.dayNum}</Text>
              <View style={{ height: u(20), justifyContent: 'center', marginTop: u(3) }}>
                {day.totalCount > 0 && day.complete ? (
                  <Ionicons name="checkmark" size={u(18)} color={tc} />
                ) : day.totalCount > 0 ? (
                  <View style={{ width: u(8), height: u(8), borderRadius: u(4), backgroundColor: sel ? tc : CYAN }} />
                ) : null}
              </View>
            </TouchableOpacity>
          </Box>
        );
      })}
      {/* Seventh day (Sun) sits at x 778; plan has 7 days */}
      {p.plan.days[6] ? (() => {
        const day = p.plan.days[6];
        const sel = day.date === p.selectedDay.date;
        const tc = sel ? COLORS.onCyan : COLORS.text;
        return (
          <Box key={day.date} x={ox(778)} y={497} w={94} h={83}>
            <TouchableOpacity
              onPress={() => p.onSelectDate(day.date)}
              accessibilityLabel={`${day.weekday} ${day.monthShort} ${day.dayNum}`}
              style={[{ flex: 1, alignItems: 'center', justifyContent: 'center', borderRadius: u(14) }, sel ? { backgroundColor: CYAN } : card]} accessibilityRole="button">
              <Text style={{ color: tc, fontSize: u(16), fontWeight: '700' }}>{day.weekday}</Text>
              <Text style={{ color: tc, fontSize: u(12.5), marginTop: u(3) }}>{day.monthShort} {day.dayNum}</Text>
              <View style={{ height: u(20), justifyContent: 'center', marginTop: u(3) }}>
                {day.totalCount > 0 && day.complete ? (
                  <Ionicons name="checkmark" size={u(18)} color={tc} />
                ) : day.totalCount > 0 ? (
                  <View style={{ width: u(8), height: u(8), borderRadius: u(4), backgroundColor: sel ? tc : CYAN }} />
                ) : null}
              </View>
            </TouchableOpacity>
          </Box>
        );
      })() : null}

      {/* Selected day's tasks */}
      {dayTasks.length === 0 ? (
        <DText x={ox(300)} y={660} w={540} size={15} color={COLORS.textSoft} align="center">
          No tasks this day. Nothing is scheduled: no lessons, reviews or quizzes.
        </DText>
      ) : null}
      {dayTasks.map((t, i) => {
        const top = rowTops[i];
        const pl = pill(t.status);
        return (
          <React.Fragment key={t.id}>
            <Box x={ox(265)} y={top} w={604} h={60}>
              <TouchableOpacity accessibilityRole="button" style={[{ flex: 1 }, card]} onPress={() => p.onOpenTask(t)} accessibilityLabel={t.title} />
            </Box>
            <Box x={ox(280)} y={top + 8} w={44} h={44} style={{ borderRadius: u(22), borderWidth: Math.max(1, u(2)), borderColor: CYAN, alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.surfaceArtwork }}>
              <Ionicons name={KIND_ICON[t.kind]} size={u(24)} color={CYAN} />
            </Box>
            <DText x={ox(347)} y={top + 10} w={360} size={15} weight="600">{t.title.length > 34 ? `${t.title.slice(0, 33)}…` : t.title}</DText>
            <DText x={ox(347)} y={top + 34} w={360} size={12} color={CYAN}>
              {`${t.durationMin} min${t.level ? `  ·  Level ${t.level}` : ''}${t.itemCount !== undefined ? `  ·  ${t.itemCount} ${t.kind === 'quiz' ? 'questions' : 'cards'}` : ''}`}
            </DText>
            <Box x={ox(718)} y={top + 14} w={117} h={32} style={{ backgroundColor: pl.bg, borderColor: pl.bd, borderWidth: Math.max(1, u(1.5)), borderRadius: u(16), flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
              <Ionicons name={pl.icon} size={u(17)} color={pl.ic} />
              <Text style={{ color: COLORS.white, fontSize: u(12.5), fontWeight: '500', marginLeft: u(6) }}>{pl.txt}</Text>
            </Box>
            <Box x={ox(846)} y={top + 20} w={14} h={20}>
              <Ionicons name="chevron-forward" size={u(15)} color={CYAN} />
            </Box>
          </React.Fragment>
        );
      })}

      {/* Upcoming Tasks */}
      {p.upcoming.length === 0 ? (
        <DText x={ox(300)} y={1030} w={540} size={15} color={COLORS.textSoft} align="center">
          No upcoming tasks. You are all caught up.
        </DText>
      ) : null}
      {p.upcoming.slice(0, 3).map((t, i) => {
        const top = [925, 1013, 1100][i];
        const quiz = t.kind === 'quiz';
        return (
          <React.Fragment key={t.id}>
            <Box x={ox(265)} y={top} w={604} h={77}>
              <TouchableOpacity accessibilityRole="button" style={[{ flex: 1 }, card]} onPress={() => p.onOpenTask(t)} accessibilityLabel={t.title} />
            </Box>
            <Box x={ox(268)} y={top + 3} w={132} h={72} style={{ borderRadius: u(10), overflow: 'hidden' }}>
              <Image source={THUMB[t.kind]} style={{ width: u(132), height: u(72) }} resizeMode="cover" accessible={false} importantForAccessibility="no-hide-descendants" />
            </Box>
            <DText x={ox(420)} y={top + 5} w={320} size={14.5} weight="600">{t.title.length > 30 ? `${t.title.slice(0, 29)}…` : t.title}</DText>
            <DText x={ox(420)} y={top + 26} w={320} size={12.5} color={CYAN}>{t.subtitle}</DText>
            <Box x={ox(420)} y={top + 50} w={16} h={16}><Ionicons name="calendar-outline" size={u(15)} color={COLORS.textOnArtwork} /></Box>
            <DText x={ox(442)} y={top + 51} w={110} size={12} color={COLORS.textOnArtwork}>{p.dayLabel(t.date)}</DText>
            <Box x={ox(562)} y={top + 50} w={16} h={16}><Ionicons name="time-outline" size={u(15)} color={COLORS.textOnArtwork} /></Box>
            <DText x={ox(584)} y={top + 51} w={90} size={12} color={COLORS.textOnArtwork}>{`${t.durationMin} min`}</DText>
            <Box x={ox(759)} y={top + 20} w={93} h={35}>
              <TouchableOpacity
                onPress={() => p.onOpenTask(t)}
                accessibilityLabel={p.taskActionLabel(t)}
                style={{ flex: 1, borderRadius: u(18), backgroundColor: quiz ? CATEGORY.indigo : CYAN, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', shadowColor: quiz ? CATEGORY.indigo : CYAN, shadowOpacity: 0.5, shadowRadius: u(10), shadowOffset: { width: 0, height: 0 } }} accessibilityRole="button">
                <Ionicons name="play" size={u(12)} color={quiz ? COLORS.text : COLORS.onCyan} />
                <Text style={{ color: quiz ? COLORS.text : COLORS.onCyan, fontSize: u(13.5), fontWeight: '600', marginLeft: u(7) }}>{p.taskActionLabel(t)}</Text>
              </TouchableOpacity>
            </Box>
          </React.Fragment>
        );
      })}

      {/* Study Goals */}
      {[410, 558, 713].map((x) => (
        <Box key={x} x={ox(x)} y={1250} w={1} h={88} style={{ backgroundColor: COLORS.borderArtwork }} />
      ))}
      {p.plan.goals.slice(0, 4).map((g, i) => {
        const cx = [335, 483, 633, 784][i];
        return (
          <React.Fragment key={g.id}>
            <Ring cx={cx} cy={1278} d={70} th={9} pct={g.pct / 100}>
              <Text style={{ color: COLORS.white, fontSize: u(17), fontWeight: '600' }}>{g.pct}%</Text>
            </Ring>
            <DText x={ox(cx) - 50} y={1311} w={100} size={12.5} weight="600" align="center" lh={15}>{g.title}</DText>
            <DText x={ox(cx) - 70} y={1342} w={140} size={10.5} align="center" color={COLORS.textSoft}>
              {`${g.done} / ${g.target}${g.id === 'streak' ? ' days' : ''}`}
            </DText>
          </React.Fragment>
        );
      })}

      {/* Today's Progress */}
      {(() => {
        const done = p.todayDay?.doneCount ?? 0;
        const total = p.todayDay?.totalCount ?? 0;
        const tasks = (p.todayDay?.tasks ?? []).slice(0, 5);
        return (
          <>
            <Ring cx={339} cy={1452} d={106} th={11} pct={total > 0 ? done / total : 0}>
              <Text style={{ color: COLORS.white, fontSize: u(20), fontWeight: '700' }}>{`${done}/${total}`}</Text>
              <Text style={{ color: COLORS.textOnArtwork, fontSize: u(11.5), textAlign: 'center', lineHeight: u(14) }}>{'tasks\ncompleted'}</Text>
            </Ring>
            <Box x={ox(429)} y={1402} w={265} h={100} style={card} />
            {tasks.length === 0 ? (
              <DText x={ox(445)} y={1440} w={235} size={12} color={COLORS.textSoft}>No tasks today. All caught up.</DText>
            ) : null}
            {tasks.map((t, i) => (
              <React.Fragment key={t.id}>
                <Box x={ox(436)} y={1404 + i * 19.3} w={16} h={16}>
                  <Ionicons name={t.done ? 'checkmark-circle' : 'ellipse-outline'} size={u(16)} color={t.done ? COLORS.successBright : COLORS.mutedDark} />
                </Box>
                <DText x={ox(465)} y={1406 + i * 19.3} w={225} size={11.5}>{t.title.length > 30 ? `${t.title.slice(0, 29)}…` : t.title}</DText>
              </React.Fragment>
            ))}
            <Box x={ox(710)} y={1402} w={159} h={100} style={card} />
            <Box x={ox(730)} y={1414} w={26} h={26}><Ionicons name="bulb-outline" size={u(26)} color={CYAN} /></Box>
            <DText x={ox(770)} y={1411} w={96} size={11.5} lh={16.5} color={COLORS.text}>Small steps every day lead to big results.</DText>
            <Box x={ox(772)} y={1470} w={36} h={26}><Ionicons name="pulse-outline" size={u(30)} color={CYAN} /></Box>
          </>
        );
      })()}
    </>
  );
}

export default function StudyPlanSchedule(props: StudyPlanScheduleProps) {
  return (
    <DesignCanvas bg={require('../../assets/design/bg-studyplan.jpg')} designW={900} designH={1600}>
      <Inner {...props} />
    </DesignCanvas>
  );
}
