import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Screen, Glass, Hero, Ring, Pill, UI } from '../ui/kit2';
import type { PlanTask, WeekDayPlan } from '../agents/planAgent';
import type { StudyPlanScheduleProps } from './StudyPlanSchedule';
import { COLORS, CATEGORY } from '../theme';
import StudyPlanPedagogyCard from './StudyPlanPedagogyCard';

/**
 * Study Plan, native v5 layout. Same live plan data as before (real tasks,
 * goals and progress; no clock times because the app stores none).
 */
const CYAN = COLORS.cyan;
const HB = { width: 44, height: 44, borderRadius: 14, backgroundColor: COLORS.glass2, borderWidth: 1, borderColor: UI.line, alignItems: 'center', justifyContent: 'center' } as const;
const SEC = { color: UI.text, fontSize: 17, fontWeight: '800', marginTop: 20, marginBottom: 10 } as const;

const statusInfo = (t: PlanTask) =>
  t.status === 'completed'
    ? { label: 'Completed', on: true }
    : t.status === 'in-progress'
    ? { label: 'In Progress', on: true }
    : { label: 'Not Started', on: false };

function StatB({ icon, v, a, b, tint }: { icon: any; v: number; a: string; b: string; tint: string }) {
  return (
    <Glass style={{ width: '48%', flexGrow: 1, padding: 14 }}>
      <Ionicons name={icon} size={20} color={tint} />
      <Text style={{ color: UI.text, fontSize: 20, fontWeight: '800', marginTop: 6 }}>{String(v)}</Text>
      <Text style={{ color: UI.text, fontSize: 12.5 }}>{a}</Text>
      {b ? <Text style={{ color: UI.muted, fontSize: 11.5 }}>{b}</Text> : null}
    </Glass>
  );
}

export default function StudyPlanPhone(p: StudyPlanScheduleProps) {
  const dayTasks = p.selectedDay.tasks;
  const todayPct = p.todayDay && p.todayDay.totalCount > 0 ? Math.round((p.todayDay.doneCount / p.todayDay.totalCount) * 100) : 0;
  return (
    <Screen>
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 28 }} showsVerticalScrollIndicator={false} style={{ flex: 1 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 14 }}>
          <Pressable onPress={p.onBack} accessibilityRole="button" accessibilityLabel="Back" style={HB}><Ionicons name="chevron-back" size={22} color={UI.text} /></Pressable>
          <Text style={{ color: UI.text, fontSize: 22, fontWeight: '800', flex: 1 }}>Study Plan</Text>
          <Pressable onPress={p.onBell} accessibilityRole="button" accessibilityLabel="Notifications" style={HB}><Ionicons name="notifications-outline" size={20} color={UI.text} /></Pressable>
        </View>

        <Hero style={{ paddingVertical: 18 }}>
          <Text style={{ color: CYAN, fontSize: 12, fontWeight: '700' }}>Your personalized study plan</Text>
          <Text style={{ color: COLORS.white, fontSize: 20, fontWeight: '800', marginTop: 4 }}>Plan. Learn. Practice. Succeed.</Text>
          <Text style={{ color: COLORS.textSoft, fontSize: 13, lineHeight: 19, marginTop: 6 }}>
            Your smart study plan keeps you on track with your goals, exams and clinical practice.
          </Text>
          <View style={{ marginTop: 12, backgroundColor: COLORS.glass3, borderRadius: 14, padding: 12 }}>
            <Text style={{ color: CYAN, fontSize: 14, fontWeight: '800' }}>{p.banner.title}</Text>
            <Text style={{ color: COLORS.text, fontSize: 12.5, marginTop: 2 }}>{p.banner.sub}</Text>
          </View>
        </Hero>

        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 12 }}>
          <StatB icon="calendar" v={p.stats.studyDays} a="Study Days" b="This Week" tint={COLORS.cyan} />
          <StatB icon="book" v={p.stats.lessons} a="Lessons" b="To Complete" tint={CATEGORY.violet} />
          <StatB icon="document-text" v={p.stats.tests} a="Tests" b="This Month" tint={COLORS.warning} />
          <StatB icon="flame" v={p.stats.streak} a="Day Streak" b="" tint={COLORS.streak} />
        </View>

        {p.pedagogy ? <StudyPlanPedagogyCard {...p.pedagogy} /> : null}

        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 20, marginBottom: 10 }}>
          <Text style={{ color: UI.text, fontSize: 17, fontWeight: '800', flex: 1 }}>Weekly Study Schedule</Text>
          <Pressable onPress={p.onWeekView} accessibilityRole="button" hitSlop={8}><Text style={{ color: CYAN, fontSize: 13, fontWeight: '700' }}>Week view →</Text></Pressable>
        </View>
        <View style={{ flexDirection: 'row', gap: 6 }}>
          {p.plan.days.map((day: WeekDayPlan) => {
            const sel = day.date === p.selectedDay.date;
            return (
              <Pressable
                key={day.date}
                onPress={() => p.onSelectDate(day.date)}
                accessibilityRole="button"
                accessibilityLabel={`${day.weekday} ${day.monthShort} ${day.dayNum}`}
                style={{ flex: 1, alignItems: 'center', paddingVertical: 8, borderRadius: 14, backgroundColor: sel ? CYAN : COLORS.glass2, borderWidth: 1, borderColor: sel ? CYAN : UI.line }}
              >
                <Text style={{ color: sel ? COLORS.onCyan : UI.text, fontSize: 11, fontWeight: '800' }}>{day.weekday}</Text>
                <Text style={{ color: sel ? COLORS.onCyan : UI.muted, fontSize: 11, marginTop: 2 }}>{day.dayNum}</Text>
                <View style={{ width: 7, height: 7, borderRadius: 4, marginTop: 6, backgroundColor: day.complete ? (sel ? COLORS.onCyan : CYAN) : COLORS.borderSoft }} />
              </Pressable>
            );
          })}
        </View>

        <Glass style={{ padding: 14, marginTop: 12, gap: 12 }}>
          {dayTasks.length === 0 ? <Text style={{ color: UI.muted, fontSize: 13 }}>No tasks scheduled for this day.</Text> : null}
          {dayTasks.map((t) => {
            const st = statusInfo(t);
            return (
              <Pressable key={t.id} onPress={() => p.onOpenTask(t)} accessibilityRole="button" style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                <View style={{ flex: 1 }}>
                  <Text numberOfLines={2} style={{ color: UI.text, fontSize: 14, fontWeight: '700' }}>{t.title}</Text>
                  <Text numberOfLines={1} style={{ color: UI.muted, fontSize: 12, marginTop: 2 }}>{`${t.durationMin} min • ${t.levelName ?? `Level ${t.level ?? 1}`}`}</Text>
                </View>
                <Pill on={st.on} label={st.label} />
              </Pressable>
            );
          })}
        </Glass>

        <Text style={SEC}>Upcoming Tasks</Text>
        <Glass style={{ padding: 14, gap: 12 }}>
          {p.upcoming.length === 0 ? <Text style={{ color: UI.muted, fontSize: 13 }}>Nothing upcoming yet.</Text> : null}
          {p.upcoming.slice(0, 4).map((t) => {
            const action = t.kind === 'quiz' ? 'Prepare' : t.kind === 'review' ? 'Study' : 'Start';
            return (
              <View key={t.id} style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                <View style={{ flex: 1 }}>
                  <Text numberOfLines={2} style={{ color: UI.text, fontSize: 14, fontWeight: '700' }}>{t.title}</Text>
                  <Text numberOfLines={1} style={{ color: UI.muted, fontSize: 12, marginTop: 2 }}>{t.subtitle}</Text>
                  <Text style={{ color: UI.muted, fontSize: 11.5, marginTop: 2 }}>{`${t.date === p.selectedDay.date ? 'Today' : p.dayLabel(t.date)} • ${t.durationMin} min`}</Text>
                </View>
                <Pressable onPress={() => p.onOpenTask(t)} accessibilityRole="button" accessibilityLabel={`${action} ${t.title}`}><Pill on label={action} /></Pressable>
              </View>
            );
          })}
        </Glass>

        <Text style={SEC}>Study Goals</Text>
        <Glass style={{ padding: 14 }}>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', rowGap: 14, justifyContent: 'space-around' }}>
            {p.plan.goals.slice(0, 4).map((g) => (
              <View key={g.id} style={{ alignItems: 'center', width: 110 }}>
                <Ring pct={Math.round(g.pct)} size={64} />
                <Text style={{ color: UI.text, fontSize: 12, fontWeight: '700', marginTop: 6, textAlign: 'center' }}>{g.title}</Text>
                <Text style={{ color: UI.muted, fontSize: 11.5 }}>{`${g.done}/${g.target}${g.id === 'streak' ? ' days' : ''}`}</Text>
              </View>
            ))}
          </View>
        </Glass>

        <Text style={SEC}>Today&apos;s Progress</Text>
        <Glass style={{ padding: 14, flexDirection: 'row', alignItems: 'center', gap: 14 }}>
          <Ring pct={todayPct} size={72} />
          <View style={{ flex: 1, gap: 6 }}>
            <Text style={{ color: UI.text, fontSize: 15, fontWeight: '800' }}>{`${p.todayDay?.doneCount ?? 0}/${p.todayDay?.totalCount ?? 0} tasks completed`}</Text>
            {(p.todayDay?.tasks ?? []).slice(0, 5).map((t) => {
              const done = t.status === 'completed';
              return (
                <View key={t.id} style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <Ionicons name={done ? 'checkmark-circle' : 'ellipse-outline'} size={16} color={done ? CYAN : UI.muted} />
                  <Text numberOfLines={1} style={{ color: done ? UI.text : UI.muted, fontSize: 12.5, flex: 1 }}>{t.title}</Text>
                </View>
              );
            })}
            <Text style={{ color: UI.muted, fontSize: 12 }}>Small steps every day lead to big results.</Text>
          </View>
        </Glass>
      </ScrollView>
    </Screen>
  );
}
