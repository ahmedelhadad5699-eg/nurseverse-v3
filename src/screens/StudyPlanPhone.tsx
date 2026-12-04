import React, { useEffect } from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import DesignCanvas, { Box, DText, useDesign } from '../components/DesignCanvas';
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
 * are part of the image. Every coordinate below is a design-25 pixel.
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

const CHIP_X = [207, 285, 363, 441, 519, 597];
const CHIP_W = 72;

export default function StudyPlanPhone(props: StudyPlanScheduleProps) {
  return (
    <DesignCanvas bg={require('../../assets/design/bg-studyplan-phone.jpg')} designW={715} designH={1600}>
      <Inner {...props} />
    </DesignCanvas>
  );
}

function Pill({ x, y, w, label, bg, color }: { x: number; y: number; w: number; label: string; bg: string; color: string }) {
  const { u } = useDesign();
  return (
    <Box x={x} y={y} w={w} h={30} style={{ borderRadius: u(15), backgroundColor: bg, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ color, fontSize: u(9.5), fontWeight: '700' }} numberOfLines={1}>
        {label}
      </Text>
    </Box>
  );
}

function Inner(p: StudyPlanScheduleProps) {
  const { u } = useDesign();
  const { profile } = useProfileOptional();
  const counts = useShellCounts();
  const name = profile?.name ?? 'Guest';
  const role = profile?.role ?? 'Local profile';

  useEffect(() => {
    p.navigation?.setOptions?.({ headerShown: false });
  }, [p.navigation]);

  const dayTasks = p.selectedDay.tasks.slice(0, 4);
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
      <DText x={200} y={262} w={212} size={10.5} lh={13} color={MUTED}>
        Your smart study plan keeps you on track with your goals, exams and clinical practice.
      </DText>

      {/* on-track banner */}
      <DText x={253} y={321} size={11.5} weight="700" color={CYAN}>{p.banner.title}</DText>
      <DText x={253} y={339} w={150} size={9.5} lh={12} color="#EAF4FF">{p.banner.sub}</DText>

      {/* stat tiles */}
      {stats.map((s) => (
        <React.Fragment key={s.a}>
          <DText x={s.x} y={402} size={17} weight="800">{String(s.v)}</DText>
          <DText x={s.x} y={425} size={8.5} color="#EAF4FF">{s.a}</DText>
          {s.b ? <DText x={s.x} y={439} size={8} color={MUTED}>{s.b}</DText> : null}
        </React.Fragment>
      ))}

      {/* weekly schedule */}
      <DText x={243} y={489} size={14.5} weight="700">Weekly Study Schedule</DText>
      <TouchableOpacity onPress={p.onWeekView} hitSlop={8} style={{ position: 'absolute', left: u(596), top: u(486) }}>
        <Text style={{ color: CYAN, fontSize: u(9.5), fontWeight: '600' }}>Week view →</Text>
      </TouchableOpacity>

      {p.plan.days.slice(0, 6).map((day: WeekDayPlan, i: number) => {
        const sel = day.date === p.selectedDay.date;
        return (
          <TouchableOpacity
            key={day.date}
            onPress={() => p.onSelectDate(day.date)}
            style={{ position: 'absolute', left: u(CHIP_X[i]), top: u(524), width: u(CHIP_W), height: u(70) }}
          >
            <Text style={{ textAlign: 'center', color: sel ? '#04222B' : '#EAF4FF', fontSize: u(10.5), fontWeight: '700' }}>
              {day.weekday}
            </Text>
            <Text style={{ textAlign: 'center', color: sel ? '#04222B' : MUTED, fontSize: u(9.5), marginTop: u(3) }}>
              {day.monthShort} {day.dayNum}
            </Text>
            <View style={{ alignItems: 'center', marginTop: u(6) }}>
              <View
                style={{
                  width: u(6),
                  height: u(6),
                  borderRadius: u(3),
                  backgroundColor: day.complete ? CYAN : sel ? '#04222B' : 'rgba(169,195,224,0.5)',
                }}
              />
            </View>
          </TouchableOpacity>
        );
      })}

      {/* selected day's tasks */}
      {dayTasks.map((t, i) => {
        const y = 610 + i * 53.5;
        const pill = pillFor(t);
        return (
          <TouchableOpacity
            key={t.id}
            onPress={() => p.onOpenTask(t)}
            style={{ position: 'absolute', left: u(262), top: u(y - 6), width: u(420), height: u(46) }}
          >
            <Text numberOfLines={1} style={{ color: '#EAF4FF', fontSize: u(11.5), fontWeight: '700' }}>{t.title}</Text>
            <Text numberOfLines={1} style={{ color: MUTED, fontSize: u(9), marginTop: u(3) }}>
              {`${t.durationMin} min • ${t.levelName ?? `Level ${t.level ?? 1}`}`}
            </Text>
            <Pill x={308} y={-3} w={96} label={pill.label} bg={pill.bg} color={pill.color} />
          </TouchableOpacity>
        );
      })}
      {dayTasks.length === 0 ? (
        <DText x={269} y={620} w={300} size={11} color={MUTED}>No tasks scheduled for this day.</DText>
      ) : null}

      {/* upcoming tasks */}
      <DText x={241} y={842} size={14.5} weight="700">Upcoming Tasks</DText>
      <DText x={631} y={845} size={9.5} color={CYAN} weight="600">View All →</DText>
      {p.upcoming.slice(0, 3).map((t, i) => {
        const y = 879 + i * 80.5;
        const thumb = THUMB[t.kind === 'review' ? 'review' : t.kind === 'quiz' ? 'quiz' : 'lesson'];
        const action = t.kind === 'quiz' ? 'Prepare' : t.kind === 'review' ? 'Study' : 'Start';
        return (
          <React.Fragment key={t.id}>
            <Box x={205} y={y} w={62} h={56} style={{ borderRadius: u(8), overflow: 'hidden' }}>
              <Image source={thumb} style={{ width: u(62), height: u(56) }} resizeMode="cover" accessibilityIgnoresInvertColors />
            </Box>
            <DText x={329} y={y + 6} w={240} size={11.5} weight="700" color="#EAF4FF">{t.title}</DText>
            <DText x={329} y={y + 26} w={240} size={9.5} color={MUTED}>{t.subtitle}</DText>
            <DText x={329} y={y + 46} size={9} color={MUTED}>
              {`${t.date === p.selectedDay.date ? 'Today' : 'Scheduled'} • ${t.durationMin} min`}
            </DText>
            <TouchableOpacity onPress={() => p.onOpenTask(t)} style={{ position: 'absolute', left: u(590), top: u(y + 10), width: u(100) }}>
              <Pill x={0} y={0} w={100} label={`▶ ${action}`} bg={t.kind === 'quiz' ? '#7B5BD6' : CYAN} color={t.kind === 'quiz' ? '#FFFFFF' : '#04222B'} />
            </TouchableOpacity>
          </React.Fragment>
        );
      })}

      {/* study goals */}
      <DText x={241} y={1136} size={14.5} weight="700">Study Goals</DText>
      <DText x={635} y={1139} size={9.5} color={CYAN} weight="600">View All →</DText>
      {p.plan.goals.slice(0, 4).map((g, i) => {
        const cx = [263, 385, 502, 627][i];
        const pct = Math.round(g.pct);
        const SHORT: Record<string, string> = {
          lessons: 'Weekly Lessons',
          reviews: 'Card Reviews',
          quizzes: 'Practice Tests',
          streak: 'Keep Streak',
        };
        const label = SHORT[g.id] ?? g.title;
        return (
          <React.Fragment key={g.id}>
            <Box
              x={cx - 30}
              y={1171}
              w={60}
              h={60}
              style={{ borderRadius: u(30), borderWidth: u(3), borderColor: pct >= 100 ? CYAN : 'rgba(25,230,244,0.55)', alignItems: 'center', justifyContent: 'center' }}
            >
              <Text style={{ color: '#FFFFFF', fontSize: u(11), fontWeight: '800' }}>{`${pct}%`}</Text>
            </Box>
            <DText x={cx - 40} y={1236} w={80} size={8.5} align="center" lh={10} color="#EAF4FF">{label}</DText>
            <DText x={cx - 42} y={1264} w={84} size={8} align="center" color={MUTED}>
              {`${g.done}/${g.target}`}
            </DText>
          </React.Fragment>
        );
      })}

      {/* today's progress */}
      <DText x={239} y={1291} size={14.5} weight="700">Today&apos;s Progress</DText>
      <Box
        x={228}
        y={1316}
        w={97}
        h={97}
        style={{ borderRadius: u(49), borderWidth: u(3), borderColor: 'rgba(25,230,244,0.55)', alignItems: 'center', justifyContent: 'center' }}
      >
        <Text style={{ color: '#FFFFFF', fontSize: u(18), fontWeight: '800' }}>
          {`${p.todayDay?.doneCount ?? 0}/${p.todayDay?.totalCount ?? 0}`}
        </Text>
        <Text style={{ color: MUTED, fontSize: u(8) }}>tasks</Text>
        <Text style={{ color: MUTED, fontSize: u(8) }}>completed</Text>
      </Box>
      {(p.todayDay?.tasks ?? []).slice(0, 5).map((t, i) => {
        const y = 1320 + i * 19;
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
            <DText x={368} y={y} w={176} size={9.5} color={done ? '#EAF4FF' : MUTED}>{t.title}</DText>
          </React.Fragment>
        );
      })}
      <DText x={565} y={1326} w={124} size={9} lh={12} color={MUTED}>
        Small steps every day lead to big results.
      </DText>

      {/* sidebar badges + user card (the rest of the sidebar is artwork) */}
      {counts.unread > 0 ? (
        <Box
          x={164}
          y={856}
          w={17}
          h={17}
          style={{ borderRadius: u(9), backgroundColor: '#2F6BFF', alignItems: 'center', justifyContent: 'center' }}
        >
          <Text style={{ color: '#FFFFFF', fontSize: u(8), fontWeight: '700' }}>{counts.unread}</Text>
        </Box>
      ) : null}
      {counts.unread > 0 ? (
        <Box
          x={164}
          y={941}
          w={17}
          h={17}
          style={{ borderRadius: u(9), backgroundColor: '#2F6BFF', alignItems: 'center', justifyContent: 'center' }}
        >
          <Text style={{ color: '#FFFFFF', fontSize: u(8), fontWeight: '700' }}>{counts.unread}</Text>
        </Box>
      ) : null}
      <DText x={58} y={1150} w={104} size={10} weight="700">{name}</DText>
      <DText x={58} y={1164} w={104} size={8} color={MUTED}>{role}</DText>
      <Box
        x={24}
        y={1146}
        w={28}
        h={28}
        style={{ borderRadius: u(14), backgroundColor: 'rgba(25,230,244,0.18)', alignItems: 'center', justifyContent: 'center' }}
      >
        <Text style={{ color: CYAN, fontSize: u(10), fontWeight: '700' }}>{initials(name)}</Text>
      </Box>

      {/* back / search / bell hits over the artwork icons */}
      <TouchableOpacity onPress={p.onBack} style={{ position: 'absolute', left: u(196), top: u(126), width: u(34), height: u(34) }} />
      <TouchableOpacity onPress={p.onBell} style={{ position: 'absolute', left: u(636), top: u(128), width: u(46), height: u(34) }} />
    </>
  );
}
