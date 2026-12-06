import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import DesignCanvas, { Box, DText, Hit, useDesign } from '../components/DesignCanvas';
import DesignShell from '../components/DesignShell';
import { useShellCounts } from '../state/useShellCounts';
import type { PlanTask, WeekPlan } from '../agents/planAgent';
import { COLORS, cyanAlpha } from '../theme';

/**
 * Study Plan, Level / Week view, on the owner's design_17 (800 x 1600).
 * Real data: week dates, tasks, overall progress and lesson counts come from
 * the plan agent. Differences vs the design: no invented Apr 2025 dates, no
 * "Locked" weeks (all lessons are open, so Locked is 0), no clock times,
 * and "Add to Calendar" says honestly that sync is not available.
 */
const CYAN = COLORS.cyan;
const SHELL_17 = {
  items: [
    { y: 219, tab: 'Home' }, { y: 271, tab: 'Learn' }, { y: 325, stack: 'Specialties' }, { y: 380, tab: 'Quizzes' },
    { y: 435, stack: 'ClinicalCases' }, { y: 496, stack: 'StudyPlan' }, { y: 560, stack: 'Store' }, { y: 616, stack: 'Forum' },
    { y: 678, stack: 'DoctorChannels' }, { y: 735, stack: 'Challenges' }, { y: 792, stack: 'Community' }, { y: 851, stack: 'Library' },
    { y: 914, stack: 'Messages' }, { y: 974, stack: 'Notifications' }, { y: 1036, stack: 'Settings' },
  ],
  tabs: [],
  sidebarW: 232, itemH: 52, badgeX: 203, badgeYs: [914, 974], badgeR: 15,
  user: { nameX: 88, nameY: 1244, roleY: 1268, avatarX: 53, avatarY: 1264, w: 100, cardY: 1235, cardH: 66, size: 13 },
  logoutY: 1335, tabY: 0, tabH: 0, current: 'StudyPlan',
};

export interface StudyPlanWeekProps {
  plan: WeekPlan;
  weekOffset: number;
  overall: number;
  completedCount: number;
  remainingCount: number;
  onWeek: (o: number) => void;
  onSchedule: () => void;
  onDay: (date: string) => void;
  onBack: () => void;
  onBell: () => void;
  navigation?: React.ComponentProps<typeof DesignShell>['navigation'];
}

const KIND_TAG: Record<PlanTask['kind'], string> = { lesson: 'Lesson', review: 'Review', quiz: 'Quiz' };
const KIND_ICON: Record<PlanTask['kind'], keyof typeof Ionicons.glyphMap> = {
  lesson: 'book-outline', review: 'albums-outline', quiz: 'document-text-outline',
};
const fmtMin = (m: number) => (m >= 60 ? `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, '0')}m` : `${m} min`);

function Inner(p: StudyPlanWeekProps) {
  const { u } = useDesign();
  const { unread } = useShellCounts();
  const { plan } = p;
  const card = { borderWidth: Math.max(1, u(1.5)), borderColor: COLORS.borderArtwork, borderRadius: u(16), backgroundColor: COLORS.surfaceArtwork };
  const first = Math.max(0, Math.min(p.weekOffset - 1, Math.max(0, plan.maxWeeks - 3)));
  const offs = [first, first + 1, first + 2].filter((o) => o < plan.maxWeeks);
  const chipX = [303, 437, 589];
  const chipW = [122, 141, 146];
  const range = (o: number) => {
    const s = new Date(`${plan.weekStart}T00:00:00.000Z`).getTime() + (o - p.weekOffset) * 7 * 864e5;
    const f = (t: number) => new Date(t).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
    return `${f(s)} – ${f(s + 6 * 864e5)}`;
  };
  const stats = [
    { x: 317, v: plan.maxWeeks, l: 'Weeks Total' },
    { x: 463, v: p.completedCount, l: 'Completed' },
    { x: 561, v: p.remainingCount, l: 'Remaining' },
    { x: 737, v: 0, l: 'Locked' },
  ];
  return (
    <>
      <DesignShell navigation={p.navigation} cfg={SHELL_17 as never} />
      <Hit x={248} y={30} w={50} h={46} onPress={p.onBack} label="Back" />
      <DText x={300} y={38} size={25} weight="600">Study Plan</DText>
      <Hit x={722} y={30} w={52} h={46} onPress={p.onBell} label="Notifications" />
      {unread > 0 ? (
        <Box x={748} y={30} w={20} h={20} style={{ backgroundColor: COLORS.badgeDanger, borderRadius: u(10), alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ color: COLORS.white, fontSize: u(11), fontWeight: '700' }}>{unread > 9 ? '9+' : unread}</Text>
        </Box>
      ) : null}

      <DText x={255} y={124} size={17} weight="500" color={CYAN}>Your Personalized Study Plan</DText>
      <DText x={255} y={148} size={40} weight="700">
        {`Level ${plan.level} – `}
        <Text style={{ color: CYAN }}>{`Week ${plan.weekNumber}`}</Text>
      </DText>
      <DText x={255} y={198} w={300} size={16} lh={23} color={COLORS.textOnArtwork}>Stay consistent. Small steps every day lead to big goals.</DText>

      <DText x={343} y={302} size={17} weight="600">Overall Progress</DText>
      <Box x={343} y={332} w={365} h={16} style={{ borderRadius: u(8), backgroundColor: COLORS.surfaceArtwork, overflow: 'hidden' }}>
        <View style={{ width: `${Math.max(0, Math.min(100, p.overall))}%`, height: '100%', backgroundColor: CYAN, borderRadius: u(8) }} />
      </Box>
      <DText x={690} y={326} w={70} size={20} weight="600" align="right">{`${p.overall}%`}</DText>

      {stats.map((s) => (
        <React.Fragment key={s.l}>
          <DText x={s.x} y={406} size={21} weight="700">{String(s.v)}</DText>
          <DText x={s.x} y={434} size={12} color={COLORS.textOnArtwork}>{s.l}</DText>
        </React.Fragment>
      ))}

      <Hit x={254} y={492} w={46} h={60} onPress={() => p.onWeek(Math.max(0, p.weekOffset - 1))} label="Previous week" />
      <Hit x={742} y={492} w={46} h={60} onPress={() => p.onWeek(Math.min(plan.maxWeeks - 1, p.weekOffset + 1))} label="Next week arrow" />
      <Box x={262} y={506} w={30} h={34}><Ionicons name="chevron-back" size={u(26)} color={COLORS.text} /></Box>
      <Box x={750} y={506} w={30} h={34}><Ionicons name="chevron-forward" size={u(26)} color={COLORS.text} /></Box>
      {offs.map((o, i) => {
        const sel = o === p.weekOffset;
        return (
          <Box key={o} x={chipX[i]} y={491} w={chipW[i]} h={62}>
            <TouchableOpacity
              onPress={() => p.onWeek(o)}
              accessibilityLabel={`Week ${o + 1}`}
              style={[{ flex: 1, flexDirection: 'row', alignItems: 'center', paddingHorizontal: u(10) }, card, sel ? { borderColor: CYAN, borderWidth: Math.max(2, u(3)), shadowColor: CYAN, shadowOpacity: 0.7, shadowRadius: u(12), shadowOffset: { width: 0, height: 0 } } : null]} accessibilityRole="button">
              <Ionicons name={sel ? 'checkmark-circle' : 'ellipse-outline'} size={u(24)} color={sel ? CYAN : COLORS.mutedDark} />
              <View style={{ marginLeft: u(8) }}>
                <Text style={{ color: sel ? CYAN : COLORS.white, fontSize: u(14), fontWeight: '600' }}>{`Week ${o + 1}`}</Text>
                <Text style={{ color: COLORS.textSoft, fontSize: u(10) }}>{range(o)}</Text>
              </View>
            </TouchableOpacity>
          </Box>
        );
      })}

      <DText x={329} y={595} w={280} size={21} weight="700">{`Week ${plan.weekNumber} Plan`}</DText>
      <DText x={329} y={623} w={280} size={14} color={COLORS.textSoft}>{plan.dateRangeLabelLong}</DText>
      <DText x={655} y={608} w={96} size={14.5} weight="500" align="center">Schedule</DText>
      <Hit x={619} y={598} w={143} h={40} onPress={p.onSchedule} label="Schedule view" />

      {/* timeline */}
      <Box x={270} y={701} w={2} h={606} style={{ backgroundColor: cyanAlpha(0.55) }} />
      {plan.days.slice(0, 7).map((day, i) => {
        const cy = 701 + i * 101.4;
        const f = day.tasks[0];
        const totalMin = day.tasks.reduce((s, t) => s + t.durationMin, 0);
        const status: PlanTask['status'] = day.totalCount > 0 && day.complete ? 'completed' : day.isToday ? 'in-progress' : 'not-started';
        const pl = status === 'completed'
          ? { bg: COLORS.successDim, bd: COLORS.successBright, txt: 'Completed', icon: 'checkmark-circle' as const, ic: COLORS.successBright }
          : status === 'in-progress'
            ? { bg: COLORS.cyanDim, bd: COLORS.cyanSoft, txt: 'In Progress', icon: 'time-outline' as const, ic: CYAN }
            : { bg: COLORS.surfaceArtwork, bd: COLORS.borderSoft, txt: 'Not Started', icon: 'lock-closed-outline' as const, ic: COLORS.textSoft };
        const tags = Array.from(new Set(day.tasks.map((t) => KIND_TAG[t.kind]))).slice(0, 2);
        return (
          <React.Fragment key={day.date}>
            <Box x={263} y={cy - 46} w={505} h={92}>
              <TouchableOpacity style={[{ flex: 1 }, card]} onPress={() => p.onDay(day.date)} accessibilityLabel={`${day.weekday} ${day.dayNum}`} accessibilityRole="button" />
            </Box>
            <Box x={265} y={cy - 6} w={12} h={12} style={{ borderRadius: 999, borderWidth: Math.max(1, u(2)), borderColor: CYAN, backgroundColor: COLORS.background }} />
            <Box x={288} y={cy - 28} w={56} h={56} style={{ borderRadius: 999, borderWidth: Math.max(1, u(2)), borderColor: cyanAlpha(0.7), backgroundColor: COLORS.surfaceArtwork, alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ color: COLORS.white, fontSize: u(21), fontWeight: '700' }}>{day.dayNum}</Text>
              <Text style={{ color: COLORS.textSoft, fontSize: u(10.5) }}>{day.weekday.toUpperCase()}</Text>
            </Box>
            <Box x={352} y={cy - 28} w={56} h={56} style={{ borderRadius: 999, borderWidth: Math.max(1, u(2)), borderColor: cyanAlpha(0.7), backgroundColor: COLORS.surfaceArtwork, alignItems: 'center', justifyContent: 'center' }}>
              <Ionicons name={f ? KIND_ICON[f.kind] : 'moon-outline'} size={u(28)} color={CYAN} />
            </Box>
            <DText x={426} y={cy - 33} w={215} size={14.5} weight="600">
              {f ? (f.title.length > 26 ? `${f.title.slice(0, 25)}…` : f.title) : 'Rest day'}
            </DText>
            {tags.map((t, k) => (
              <Box key={t} x={426 + k * 76} y={cy - 12} w={66} h={26} style={{ borderRadius: u(13), backgroundColor: COLORS.surfaceArtwork, alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ color: COLORS.textSoft, fontSize: u(12) }}>{t}</Text>
              </Box>
            ))}
            {day.tasks.length > 2 ? <DText x={426 + tags.length * 76} y={cy - 9} size={12} color={COLORS.textSoft}>{`+${day.tasks.length - 2}`}</DText> : null}
            <Box x={426} y={cy + 20} w={16} h={16}><Ionicons name="time-outline" size={u(15)} color={COLORS.textOnArtwork} /></Box>
            <DText x={448} y={cy + 20} w={120} size={12.5} color={COLORS.textOnArtwork}>{f ? fmtMin(totalMin) : 'No tasks'}</DText>
            <Box x={640} y={cy - 17} w={108} h={34} style={{ backgroundColor: pl.bg, borderColor: pl.bd, borderWidth: Math.max(1, u(1.5)), borderRadius: u(17), flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
              <Ionicons name={pl.icon} size={u(16)} color={pl.ic} />
              <Text style={{ color: COLORS.white, fontSize: u(12), marginLeft: u(5) }}>{pl.txt}</Text>
            </Box>
            <Box x={754} y={cy - 10} w={12} h={20}><Ionicons name="chevron-forward" size={u(15)} color={COLORS.text} /></Box>
          </React.Fragment>
        );
      })}

      <DText x={327} y={1415} size={16} weight="600" color={CYAN}>Add to Calendar</DText>
      <DText x={327} y={1437} w={270} size={11} lh={14} color={COLORS.textOnArtwork}>Calendar sync is not available yet. Your plan lives on this device.</DText>
      <Box x={607} y={1415} w={151} h={44}>
        <TouchableOpacity
          disabled={p.weekOffset >= plan.maxWeeks - 1}
          onPress={() => p.onWeek(Math.min(plan.maxWeeks - 1, p.weekOffset + 1))}
          accessibilityLabel="Next Week"
          style={{ flex: 1, borderRadius: u(14), backgroundColor: p.weekOffset >= plan.maxWeeks - 1 ? cyanAlpha(0.35) : CYAN, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }} accessibilityRole="button" accessibilityState={{ disabled: !!(p.weekOffset >= plan.maxWeeks - 1) }}>
          <Text style={{ color: COLORS.onCyan, fontSize: u(16), fontWeight: '600' }}>{p.weekOffset >= plan.maxWeeks - 1 ? 'Last week ' : 'Next Week '}</Text>
          <Ionicons name="arrow-forward" size={u(18)} color={COLORS.onCyan} />
        </TouchableOpacity>
      </Box>
      <DText x={336} y={1522} w={200} size={14} color={COLORS.text}>Consistency builds expertise.</DText>
    </>
  );
}

export default function StudyPlanWeek(props: StudyPlanWeekProps) {
  return (
    <DesignCanvas bg={require('../../assets/design/bg-studyplan-week.jpg')} designW={800} designH={1600}>
      <Inner {...props} />
    </DesignCanvas>
  );
}
