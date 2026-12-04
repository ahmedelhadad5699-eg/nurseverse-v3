import React, { useEffect } from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import DesignCanvas, { Box, DText, useDesign , SIDEBAR_EDGE, useRegisterShell } from '../components/DesignCanvas';
import { useProfileOptional, initials } from '../state/ProfileContext';
import { useShellCounts } from '../state/useShellCounts';
import type { PlanTask, WeekDayPlan } from '../agents/planAgent';
import type { StudyPlanScheduleProps } from './StudyPlanSchedule';

/**
 * Study Plan — the owner's design_25 phone layout (715x1600).
 *
 * Same live data as StudyPlanSchedule (design_14), laid out on design_25's
 * own artwork: sidebar + top bar + hero + 4 stat tiles + weekly schedule +
 * upcoming tasks + goals + today's progress + bottom tab bar, all of which
 * are part of the image. Every coordinate below is a design-25 pixel,
 * measured on the design image (chip pitch 81.6, task row pitch 45.8,
 * upcoming row pitch 80.5, sidebar badges at cy 853.5 / 903.5).
 *
 * Honest differences vs the artwork (same rules as the rest of the app):
 * - numbers, tasks, goals and the checklist come from the real plan;
 * - no clock times (the app stores none): task meta shows the day + minutes;
 * - "View Calendar" reads "Week view" (calendar sync is not available).
 */
const CYAN = '#19E6F4';
const MUTED = '#A9C3E0';

const THUMB = {
  review: require('../../assets/design/sp-thumb-desk.jpg'),
  lesson: require('../../assets/design/sp-thumb-heart.jpg'),
  quiz: require('../../assets/design/sp-thumb-quiz.jpg'),
};

const CHIP_X = [204, 291, 372, 452, 532, 612];
const CHIP_W = 80;
const TASK_TOP = 610;
const TASK_PITCH = 53.5;
const UP_TOP = 879;
const UP_PITCH = 80.5;
const GOAL_CX = [263, 385, 502, 627];

export default function StudyPlanPhone(props: StudyPlanScheduleProps) {
  return (
    <DesignCanvas bg={require('../../assets/design/bg-studyplan-phone.jpg')} designW={715} designH={1600}>
      <Inner {...props} />
    </DesignCanvas>
  );
}

function Pill({ x, y, w, h, label, bg, color }: { x: number; y: number; w: number; h: number; label: string; bg: string; color: string }) {
  const { u } = useDesign();
  return (
    <Box x={x} y={y} w={w} h={h} style={{ borderRadius: u(h / 2), backgroundColor: bg, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ color, fontSize: u(9.5), fontWeight: '700' }} numberOfLines={1}>
        {label}
      </Text>
    </Box>
  );
}

function Ring({ cx, cy, d, pct, thick, label }: { cx: number; cy: number; d: number; pct: number; thick: number; label?: string }) {
  const { u } = useDesign();
  return (
    <Box
      x={cx - d / 2}
      y={cy - d / 2}
      w={d}
      h={d}
      style={{
        borderRadius: u(d / 2),
        borderWidth: u(thick),
        borderColor: 'rgba(25,230,244,0.22)',
        borderTopColor: pct > 0 ? CYAN : 'rgba(25,230,244,0.22)',
        borderRightColor: pct >= 50 ? CYAN : 'rgba(25,230,244,0.22)',
        borderBottomColor: pct >= 75 ? CYAN : 'rgba(25,230,244,0.22)',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {label ? <Text style={{ color: '#FFFFFF', fontSize: u(11), fontWeight: '800' }}>{label}</Text> : null}
    </Box>
  );
}

function Inner(p: StudyPlanScheduleProps) {
  const { u } = useDesign();
  useRegisterShell({ edge: SIDEBAR_EDGE.StudyPlanPhone, cropTop: 86, navigation: p.navigation, current: 'StudyPlan' });
  const { profile } = useProfileOptional();
  const counts = useShellCounts();
  const name = profile?.name ?? 'Guest';
  const role = profile?.role ?? 'Local profile';

  useEffect(() => {
    p.navigation?.setOptions?.({ headerShown: false });
  }, [p.navigation]);

  const dayTasks = p.selectedDay.tasks.slice(0, 4);
  // design_25 shows Mon..Fri + Sun (six chips, Saturday skipped) — follow the design's own choice
  const chipDays = p.plan.days.length > 6 ? [...p.plan.days.slice(0, 5), p.plan.days[6]] : p.plan.days.slice(0, 6);
  const stats = [
    { x: 258, v: p.stats.studyDays, a: 'Study Days', b: 'This Week' },
    { x: 383, v: p.stats.lessons, a: 'Lessons', b: 'To Complete' },
    { x: 513, v: p.stats.tests, a: 'Tests', b: 'This Month' },
    { x: 645, v: p.stats.streak, a: 'Day Streak', b: '' },
  ];
  const pillFor = (t: PlanTask) =>
    t.status === 'completed'
      ? { label: '✓ Completed', bg: 'rgba(25,230,244,0.16)', color: '#19E6F4' }
      : t.status === 'in-progress'
      ? { label: '◉ In Progress', bg: 'rgba(25,230,244,0.12)', color: '#8FE9F5' }
      : { label: '○ Not Started', bg: 'rgba(255,255,255,0.06)', color: '#C9DCF0' };

  return (
    <>
      {/* top bar */}
      <DText x={236} y={132} size={21} weight="700">Study Plan</DText>

      {/* hero */}
      <DText x={200} y={182} size={11} color={CYAN} weight="600">Your Personalized</DText>
      <DText x={200} y={200} size={27} weight="800">Study Plan</DText>
      <DText x={200} y={240} size={12.5} weight="700">Plan. Learn. Practice. Succeed.</DText>
      <DText x={200} y={266} w={212} size={10.5} lh={13} color={MUTED}>
        Your smart study plan keeps you on track with your goals, exams and clinical practice.
      </DText>

      {/* on-track banner */}
      <DText x={253} y={323} size={11.5} weight="700" color={CYAN}>{p.banner.title}</DText>
      <DText x={253} y={341} w={150} size={9.5} lh={12} color="#EAF4FF">{p.banner.sub}</DText>

      {/* stat tiles */}
      {stats.map((s) => (
        <React.Fragment key={s.a}>
          <DText x={s.x} y={406} size={17} weight="800">{String(s.v)}</DText>
          <DText x={s.x} y={427} size={8.5} color="#EAF4FF">{s.a}</DText>
          {s.b ? <DText x={s.x} y={441} size={8} color={MUTED}>{s.b}</DText> : null}
        </React.Fragment>
      ))}

      {/* weekly schedule */}
      <DText x={243} y={492} size={14.5} weight="700">Weekly Study Schedule</DText>
      <TouchableOpacity accessibilityRole="button" onPress={p.onWeekView} hitSlop={8} style={{ position: 'absolute', left: u(596), top: u(490) }}>
        <Text style={{ color: CYAN, fontSize: u(9.5), fontWeight: '600' }}>Week view →</Text>
      </TouchableOpacity>

      {chipDays.map((day: WeekDayPlan, i: number) => {
        const sel = day.date === p.selectedDay.date;
        return (
          <TouchableOpacity
            key={day.date}
            onPress={() => p.onSelectDate(day.date)}
            style={{ position: 'absolute', left: u(CHIP_X[i]), top: u(527), width: u(CHIP_W), height: u(67) }}
          >
            <Text style={{ textAlign: 'center', color: sel ? '#04222B' : '#EAF4FF', fontSize: u(10.5), fontWeight: '700', marginTop: u(5) }}>
              {day.weekday}
            </Text>
            <Text style={{ textAlign: 'center', color: sel ? '#04222B' : MUTED, fontSize: u(9.5), marginTop: u(3) }}>
              {day.monthShort} {day.dayNum}
            </Text>
            <View style={{ alignItems: 'center', marginTop: u(8) }}>
              <View
                style={{
                  width: u(7),
                  height: u(7),
                  borderRadius: u(4),
                  backgroundColor: day.complete ? CYAN : sel ? '#04222B' : 'rgba(169,195,224,0.5)',
                }}
              />
            </View>
          </TouchableOpacity>
        );
      })}

      {/* selected day's tasks */}
      {dayTasks.map((t, i) => {
        const top = TASK_TOP + i * TASK_PITCH;
        const pill = pillFor(t);
        return (
          <TouchableOpacity
            key={t.id}
            onPress={() => p.onOpenTask(t)}
            style={{ position: 'absolute', left: u(262), top: u(top), width: u(430), height: u(44) }}
          >
            <Text numberOfLines={1} style={{ color: '#EAF4FF', fontSize: u(11.5), fontWeight: '700', marginTop: u(4) }}>{t.title}</Text>
            <Text numberOfLines={1} style={{ color: MUTED, fontSize: u(9), marginTop: u(2) }}>
              {`${t.durationMin} min • ${t.levelName ?? `Level ${t.level ?? 1}`}`}
            </Text>
            <Pill x={310} y={2} w={98} h={27} label={pill.label} bg={pill.bg} color={pill.color} />
          </TouchableOpacity>
        );
      })}
      {dayTasks.length === 0 ? (
        <DText x={272} y={TASK_TOP + 14} w={300} size={11} color={MUTED}>No tasks scheduled for this day.</DText>
      ) : null}

      {/* upcoming tasks */}
      <DText x={241} y={846} size={14.5} weight="700">Upcoming Tasks</DText>
      <DText x={631} y={848} size={9.5} color={CYAN} weight="600">View All →</DText>
      {p.upcoming.slice(0, 3).map((t, i) => {
        const top = UP_TOP + i * UP_PITCH;
        const thumb = THUMB[t.kind === 'review' ? 'review' : t.kind === 'quiz' ? 'quiz' : 'lesson'];
        const action = t.kind === 'quiz' ? 'Prepare' : t.kind === 'review' ? 'Study' : 'Start';
        return (
          <React.Fragment key={t.id}>
            <Box x={205} y={top} w={62} h={56} style={{ borderRadius: u(8), overflow: 'hidden' }}>
              <Image source={thumb} style={{ width: u(62), height: u(56) }} resizeMode="cover" accessibilityIgnoresInvertColors />
            </Box>
            <DText x={329} y={top + 8} w={240} size={11.5} weight="700" color="#EAF4FF">{t.title}</DText>
            <DText x={329} y={top + 29} w={240} size={9.5} color={MUTED}>{t.subtitle}</DText>
            <DText x={329} y={top + 50} size={9} color={MUTED}>
              {`${t.date === p.selectedDay.date ? 'Today' : 'Scheduled'} • ${t.durationMin} min`}
            </DText>
            <TouchableOpacity accessibilityRole="button" onPress={() => p.onOpenTask(t)} style={{ position: 'absolute', left: u(592), top: u(top + 19), width: u(91) }}>
              <Pill x={0} y={0} w={91} h={28} label={`▶ ${action}`} bg={t.kind === 'quiz' ? '#7B5BD6' : CYAN} color={t.kind === 'quiz' ? '#FFFFFF' : '#04222B'} />
            </TouchableOpacity>
          </React.Fragment>
        );
      })}

      {/* study goals */}
      <DText x={241} y={1140} size={14.5} weight="700">Study Goals</DText>
      <DText x={635} y={1141} size={9.5} color={CYAN} weight="600">View All →</DText>
      {p.plan.goals.slice(0, 4).map((g, i) => {
        const cx = GOAL_CX[i];
        const label = g.title;
        return (
          <React.Fragment key={g.id}>
            <Ring cx={cx} cy={1201} d={60} pct={g.pct} thick={6} label={`${Math.round(g.pct)}%`} />
            <DText x={cx - 44} y={1235} w={88} size={8.5} align="center" lh={10} color="#EAF4FF">{label}</DText>
            <DText x={cx - 44} y={1263} w={88} size={8} align="center" color={MUTED}>
              {`${g.done}/${g.target}${g.id === 'streak' ? ' days' : ''}`}
            </DText>
          </React.Fragment>
        );
      })}

      {/* today's progress */}
      <DText x={239} y={1296} size={14.5} weight="700">Today&apos;s Progress</DText>
      <Ring cx={276} cy={1364} d={97} pct={p.todayDay && p.todayDay.totalCount > 0 ? (p.todayDay.doneCount / p.todayDay.totalCount) * 100 : 0} thick={7} />
      <DText x={246} y={1338} w={62} size={17} align="center" weight="800">
        {`${p.todayDay?.doneCount ?? 0}/${p.todayDay?.totalCount ?? 0}`}
      </DText>
      <DText x={246} y={1360} w={62} size={8} align="center" color={MUTED}>tasks</DText>
      <DText x={246} y={1373} w={62} size={8} align="center" color={MUTED}>completed</DText>
      {(p.todayDay?.tasks ?? []).slice(0, 5).map((t, i) => {
        const y = 1322 + i * 19.3;
        const done = t.status === 'completed';
        return (
          <React.Fragment key={t.id}>
            <Box
              x={348}
              y={y + 2}
              w={12}
              h={12}
              style={{ borderRadius: u(6), borderWidth: u(1.2), borderColor: done ? CYAN : 'rgba(169,195,224,0.7)', backgroundColor: done ? CYAN : 'transparent' }}
            />
            <DText x={371} y={y} w={176} size={9.5} color={done ? '#EAF4FF' : MUTED}>{t.title}</DText>
          </React.Fragment>
        );
      })}
      <DText x={610} y={1334} w={86} size={8.5} lh={13} color={MUTED}>
        Small steps every day lead to big results.
      </DText>

      {/* sidebar badges + user card (the rest of the sidebar is artwork) */}
      {counts.unread > 0 ? (
        <Box
          x={152}
          y={842}
          w={21}
          h={21}
          style={{ borderRadius: u(11), backgroundColor: '#2F6BFF', alignItems: 'center', justifyContent: 'center' }}
        >
          <Text style={{ color: '#FFFFFF', fontSize: u(9), fontWeight: '700' }}>{counts.unread}</Text>
        </Box>
      ) : null}
      {counts.unread > 0 ? (
        <Box
          x={152}
          y={892}
          w={21}
          h={21}
          style={{ borderRadius: u(11), backgroundColor: '#2F6BFF', alignItems: 'center', justifyContent: 'center' }}
        >
          <Text style={{ color: '#FFFFFF', fontSize: u(9), fontWeight: '700' }}>{counts.unread}</Text>
        </Box>
      ) : null}
      <Box
        x={24}
        y={1144}
        w={30}
        h={30}
        style={{ borderRadius: u(15), backgroundColor: 'rgba(25,230,244,0.18)', alignItems: 'center', justifyContent: 'center' }}
      >
        <Text style={{ color: CYAN, fontSize: u(10.5), fontWeight: '700' }}>{initials(name)}</Text>
      </Box>
      <DText x={68} y={1142} w={90} size={10.5} weight="700">{name}</DText>
      <DText x={68} y={1159} w={90} size={8} color={MUTED}>{role}</DText>

      {/* back / bell hits over the artwork icons */}
      <TouchableOpacity accessibilityRole="button" onPress={p.onBack} style={{ position: 'absolute', left: u(196), top: u(126), width: u(34), height: u(34) }} />
      <TouchableOpacity accessibilityRole="button" onPress={p.onBell} style={{ position: 'absolute', left: u(636), top: u(128), width: u(46), height: u(34) }} />
    </>
  );
}
