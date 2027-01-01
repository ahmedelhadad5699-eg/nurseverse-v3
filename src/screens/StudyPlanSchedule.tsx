import React from 'react';
import { ActivityIndicator, Pressable, ScrollView, Text, View } from 'react-native';
import type { ViewStyle } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Screen, Glass, Hero, Ring, Pill, UI } from '../ui/kit2';
import type { PlanTask, WeekDayPlan, WeekPlan } from '../agents/planAgent';
import StudyPlanPedagogyCard from './StudyPlanPedagogyCard';
import type { StudyPlanPedagogyCardProps } from './StudyPlanPedagogyCard';
import {
  BREAKPOINTS,
  COLORS,
  CATEGORY,
  CONTENT_WIDTH,
  FONT_SIZE,
  RADIUS,
  SPACING,
  TOUCH,
  TYPE,
  cyanAlpha,
  useResponsive,
} from '../theme';

/**
 * Study Plan schedule — responsive native layout (replaces the pictured
 * DesignCanvas modes, whose 900px artwork scaled body text to ~5px on a
 * phone). Same real plan data and callbacks as before; only presentation
 * changed:
 * - phone (<768): stacked full-width day cards, every task listed;
 * - tablet (768–1023): two-column day-card grid;
 * - desktop (>=1024): seven-column week table with a sticky header row
 *   (position: sticky on RN-web; native simply ignores it).
 * Body text is never below FONT_SIZE.sm (13), touch targets are >=44,
 * today/selected/completed are labelled in words (never colour-only),
 * and Arabic sits underneath its English, right-aligned RTL, unclipped
 * (no fixed heights / single-line truncation on bilingual text).
 */
const CYAN = COLORS.cyan;

export type ScheduleLayout = 'stacked' | 'grid' | 'table';

/** Pure breakpoint decision, exported so widths can be unit-tested. */
export function scheduleLayoutForWidth(width: number): ScheduleLayout {
  if (width >= BREAKPOINTS.desktop) return 'table';
  if (width >= BREAKPOINTS.tablet) return 'grid';
  return 'stacked';
}

/** Web-only sticky header; a no-op on native. */
const STICKY = { position: 'sticky', top: 0, zIndex: 5 } as unknown as ViewStyle;

const KIND_LABEL: Record<PlanTask['kind'], string> = {
  lesson: 'Lesson',
  review: 'Review',
  quiz: 'Quiz',
};
const KIND_ICON: Record<PlanTask['kind'], keyof typeof Ionicons.glyphMap> = {
  lesson: 'book-outline',
  review: 'albums-outline',
  quiz: 'document-text-outline',
};
const WEEKDAY_AR: Record<string, string> = {
  Mon: 'الاثنين',
  Tue: 'الثلاثاء',
  Wed: 'الأربعاء',
  Thu: 'الخميس',
  Fri: 'الجمعة',
  Sat: 'السبت',
  Sun: 'الأحد',
};

export const taskStatusLabel = (t: PlanTask): string =>
  t.status === 'completed'
    ? 'Completed'
    : t.status === 'in-progress'
      ? 'In Progress'
      : 'Not Started';

/** Day completion in words, e.g. "Completed", "2 of 3 done", "No tasks". */
export function dayStatusLabel(day: WeekDayPlan): string {
  if (day.totalCount === 0) return 'No tasks';
  if (day.complete) return 'Completed';
  return `${day.doneCount} of ${day.totalCount} done`;
}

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
  /** Mastery gate + adaptive focus, rendered under the stats when present. */
  pedagogy?: StudyPlanPedagogyCardProps;
  /** True while saved progress is still loading; shows a loading card, not an empty plan. */
  loading?: boolean;
  dayLabel: (date: string) => string;
  taskActionLabel: (t: PlanTask) => string;
  navigation?: {
    navigate: (n: string, p?: object) => void;
    setOptions?: (o: object) => void;
    getParent?: () => { setOptions?: (o: object) => void } | undefined;
  };
}

/** Arabic explanation under its English line: RTL, right-aligned, wraps. */
export function ArabicUnder({ children }: { children: string }) {
  return (
    <Text
      style={{
        ...TYPE.arabic,
        alignSelf: 'stretch',
        flexShrink: 1,
        minWidth: 0,
        marginTop: SPACING.xxs,
      }}
    >
      {children}
    </Text>
  );
}

function Badge({ label, tone }: { label: string; tone: 'today' | 'done' | 'plain' }) {
  const fg = tone === 'done' ? COLORS.success : tone === 'today' ? CYAN : UI.muted;
  return (
    <View
      style={{
        borderWidth: 1,
        borderColor: fg,
        borderRadius: RADIUS.pill,
        paddingHorizontal: SPACING.sm,
        paddingVertical: SPACING.xxs,
        backgroundColor: tone === 'today' ? COLORS.cyanDim : COLORS.glass1,
        flexShrink: 1,
      }}
    >
      <Text style={{ color: fg, fontSize: FONT_SIZE.sm, fontWeight: '800' }}>{label}</Text>
    </View>
  );
}

export function ScheduleTaskRow({
  task,
  onOpenTask,
  compact,
}: {
  task: PlanTask;
  onOpenTask?: (t: PlanTask) => void;
  /** Table-column variant: icon above text so narrow columns never squeeze. */
  compact?: boolean;
}) {
  const status = taskStatusLabel(task);
  const meta = `${KIND_LABEL[task.kind]} · ${task.durationMin} min${
    task.level ? ` · Level ${task.level}` : ''
  }${
    task.itemCount !== undefined
      ? ` · ${task.itemCount} ${task.kind === 'quiz' ? 'questions' : 'cards'}`
      : ''
  }`;
  const body = (
    <>
      <View
        style={{
          width: 40,
          height: 40,
          borderRadius: RADIUS.pill,
          borderWidth: 1,
          borderColor: cyanAlpha(0.55),
          backgroundColor: COLORS.glass2,
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        <Ionicons name={KIND_ICON[task.kind]} size={20} color={CYAN} />
      </View>
      <View style={{ flex: 1, flexBasis: compact ? '100%' : 180, minWidth: 0 }}>
        <Text style={{ color: UI.text, fontSize: FONT_SIZE.md, lineHeight: 21, fontWeight: '700' }}>
          {task.title}
        </Text>
        {task.titleAr ? <ArabicUnder>{task.titleAr}</ArabicUnder> : null}
        <Text
          style={{
            color: UI.muted,
            fontSize: FONT_SIZE.sm,
            lineHeight: 19,
            marginTop: SPACING.xxs,
          }}
        >
          {meta}
        </Text>
        {task.subtitleAr ? <ArabicUnder>{task.subtitleAr}</ArabicUnder> : null}
      </View>
      <Pill on={task.status !== 'not-started'} label={status} />
    </>
  );
  const style: ViewStyle = {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: SPACING.md,
    minHeight: TOUCH.min,
    paddingVertical: SPACING.sm,
    minWidth: 0,
    maxWidth: '100%',
  };
  if (!onOpenTask) return <View style={style}>{body}</View>;
  return (
    <Pressable
      onPress={() => onOpenTask(task)}
      accessibilityRole="button"
      accessibilityLabel={`${task.title}, ${status}, ${task.durationMin} minutes`}
      style={style}
    >
      {body}
    </Pressable>
  );
}

/**
 * Day-strip calendar: the plan week as seven tappable day chips. Each chip
 * states its real status in words (Today, Completed, 2 of 3 done, No tasks);
 * the selected day is outlined, never shown by colour alone. Scrolls
 * sideways on phone. Arabic weekday sits under the English, RTL.
 */
export function DayStrip({
  days,
  selectedDate,
  onSelectDay,
}: {
  days: WeekDayPlan[];
  selectedDate: string;
  onSelectDay: (date: string) => void;
}) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ gap: SPACING.sm, paddingVertical: SPACING.xs }}
      accessibilityLabel="Day strip"
      style={{ marginBottom: SPACING.md, minWidth: 0 }}
    >
      {days.map((d) => {
        const selected = d.date === selectedDate;
        const status = dayStatusLabel(d);
        return (
          <Pressable
            key={d.date}
            onPress={() => onSelectDay(d.date)}
            accessibilityRole="button"
            accessibilityLabel={`${d.weekday} ${d.monthShort} ${d.dayNum}${d.isToday ? ', today' : ''}, ${status}`}
            accessibilityState={{ selected }}
            style={{
              minWidth: 92,
              minHeight: TOUCH.min,
              paddingHorizontal: SPACING.sm,
              paddingVertical: SPACING.sm,
              borderRadius: RADIUS.md,
              borderWidth: selected ? 2 : 1,
              borderColor: selected ? CYAN : cyanAlpha(0.35),
              backgroundColor: selected ? cyanAlpha(0.14) : COLORS.surfaceArtwork,
              alignItems: 'center',
              gap: SPACING.xxs,
            }}
          >
            <Text
              style={{
                color: selected ? CYAN : UI.text,
                fontSize: FONT_SIZE.sm,
                lineHeight: 19,
                fontWeight: '800',
              }}
            >
              {d.weekday}
            </Text>
            <Text
              style={{
                color: UI.muted,
                fontSize: FONT_SIZE.sm,
                lineHeight: 19,
                writingDirection: 'rtl',
                textAlign: 'center',
              }}
            >
              {WEEKDAY_AR[d.weekday] ?? ''}
            </Text>
            <Text
              style={{
                color: UI.text,
                fontSize: FONT_SIZE.md,
                lineHeight: 21,
                fontWeight: '700',
              }}
            >
              {d.monthShort} {d.dayNum}
            </Text>
            <Text
              style={{
                color: d.isToday ? CYAN : UI.muted,
                fontSize: FONT_SIZE.sm,
                lineHeight: 19,
                textAlign: 'center',
              }}
            >
              {d.isToday ? `Today · ${status}` : status}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

function DayHeader({
  day,
  selected,
  onSelectDay,
  footerLabel,
}: {
  day: WeekDayPlan;
  selected?: boolean;
  onSelectDay: (date: string) => void;
  footerLabel?: string;
}) {
  const totalMin = day.tasks.reduce((s, t) => s + t.durationMin, 0);
  return (
    <Pressable
      onPress={() => onSelectDay(day.date)}
      accessibilityRole="button"
      accessibilityState={{ selected: !!selected }}
      accessibilityLabel={`${day.weekday} ${day.monthShort} ${day.dayNum}${
        day.isToday ? ', today' : ''
      }${selected ? ', selected' : ''}, ${dayStatusLabel(day)}`}
      style={{ minHeight: TOUCH.min, minWidth: 0, justifyContent: 'center', gap: SPACING.xs }}
    >
      <View
        style={{
          flexDirection: 'row',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: SPACING.sm,
          minWidth: 0,
        }}
      >
        <Text
          style={{
            color: UI.text,
            fontSize: FONT_SIZE.lg,
            lineHeight: 24,
            fontWeight: '800',
            flexShrink: 1,
          }}
        >
          {`${day.weekday} ${day.monthShort} ${day.dayNum}`}
        </Text>
        {day.isToday ? <Badge label="Today" tone="today" /> : null}
        {selected ? <Badge label="Selected" tone="plain" /> : null}
        {day.totalCount > 0 && day.complete ? <Badge label="Completed" tone="done" /> : null}
      </View>
      {WEEKDAY_AR[day.weekday] ? <ArabicUnder>{WEEKDAY_AR[day.weekday]}</ArabicUnder> : null}
      <Text style={{ color: UI.muted, fontSize: FONT_SIZE.sm, lineHeight: 19 }}>
        {day.totalCount === 0
          ? 'No tasks scheduled.'
          : `${dayStatusLabel(day)} · ${day.totalCount} task${day.totalCount === 1 ? '' : 's'} · ${totalMin} min`}
        {footerLabel ? ` · ${footerLabel}` : ''}
      </Text>
    </Pressable>
  );
}

function DayTasks({
  day,
  onOpenTask,
  compact,
}: {
  day: WeekDayPlan;
  onOpenTask?: (t: PlanTask) => void;
  compact?: boolean;
}) {
  if (day.tasks.length === 0) {
    return (
      <View style={{ minWidth: 0 }}>
        <Text style={{ color: UI.muted, fontSize: FONT_SIZE.sm, lineHeight: 20 }}>
          Rest day — nothing scheduled: no lessons, reviews or quizzes.
        </Text>
        <ArabicUnder>يوم راحة — لا توجد مهام مجدولة في هذا اليوم.</ArabicUnder>
      </View>
    );
  }
  return (
    <View style={{ gap: SPACING.xs, minWidth: 0 }}>
      {day.tasks.map((t) => (
        <ScheduleTaskRow key={t.id} task={t} onOpenTask={onOpenTask} compact={compact} />
      ))}
    </View>
  );
}

/**
 * The week itself: stacked day cards on phone, a two-column grid on
 * tablet, and a seven-column table (sticky header row) on desktop.
 * Shared by the schedule and week screens so both stay readable.
 */
export function ResponsiveWeekSchedule({
  days,
  selectedDate,
  onSelectDay,
  onOpenTask,
  dayFooterLabel,
}: {
  days: WeekDayPlan[];
  selectedDate?: string;
  onSelectDay: (date: string) => void;
  onOpenTask?: (t: PlanTask) => void;
  dayFooterLabel?: string;
}) {
  const { width } = useResponsive();
  const layout = scheduleLayoutForWidth(width);

  if (layout === 'table') {
    return (
      <Glass style={{ padding: SPACING.sm, minWidth: 0, maxWidth: '100%' }}>
        <View
          style={[
            STICKY,
            {
              flexDirection: 'row',
              backgroundColor: COLORS.surface,
              borderBottomWidth: 1,
              borderBottomColor: COLORS.border,
              paddingVertical: SPACING.sm,
            },
          ]}
        >
          {days.map((day) => (
            <View key={day.date} style={{ flex: 1, minWidth: 0, paddingHorizontal: SPACING.sm }}>
              <DayHeader
                day={day}
                selected={day.date === selectedDate}
                onSelectDay={onSelectDay}
                footerLabel={dayFooterLabel}
              />
            </View>
          ))}
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'stretch' }}>
          {days.map((day) => {
            const selected = day.date === selectedDate;
            return (
              <View
                key={day.date}
                style={{
                  flex: 1,
                  minWidth: 0,
                  padding: SPACING.sm,
                  borderLeftWidth: 1,
                  borderLeftColor: COLORS.borderSoft,
                  backgroundColor: selected
                    ? COLORS.cyanDim
                    : day.isToday
                      ? COLORS.glass1
                      : 'transparent',
                }}
              >
                <DayTasks day={day} onOpenTask={onOpenTask} compact />
              </View>
            );
          })}
        </View>
      </Glass>
    );
  }

  return (
    <View
      style={{
        flexDirection: layout === 'grid' ? 'row' : 'column',
        flexWrap: layout === 'grid' ? 'wrap' : 'nowrap',
        gap: SPACING.md,
        minWidth: 0,
        maxWidth: '100%',
      }}
    >
      {days.map((day) => {
        const selected = day.date === selectedDate;
        return (
          <Glass
            key={day.date}
            glow={selected || day.isToday}
            style={{
              padding: SPACING.lg,
              gap: SPACING.md,
              minWidth: 0,
              ...(layout === 'grid'
                ? { flexBasis: '48%', flexGrow: 1, maxWidth: '49%' as const }
                : { width: '100%' as const, maxWidth: '100%' as const }),
              ...(selected ? { borderColor: CYAN, borderWidth: 2 } : null),
            }}
          >
            <DayHeader
              day={day}
              selected={selected}
              onSelectDay={onSelectDay}
              footerLabel={dayFooterLabel}
            />
            <DayTasks day={day} onOpenTask={onOpenTask} />
          </Glass>
        );
      })}
    </View>
  );
}

const HB = {
  width: TOUCH.min,
  height: TOUCH.min,
  borderRadius: 14,
  backgroundColor: COLORS.glass2,
  borderWidth: 1,
  borderColor: UI.line,
  alignItems: 'center',
  justifyContent: 'center',
} as const;
const SEC = {
  color: UI.text,
  fontSize: FONT_SIZE.lg,
  lineHeight: 24,
  fontWeight: '800',
  marginTop: SPACING.xl,
  marginBottom: SPACING.md,
} as const;

function StatB({
  icon,
  v,
  a,
  b,
  tint,
  basis,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  v: number;
  a: string;
  b: string;
  tint: string;
  basis: string;
}) {
  return (
    <Glass style={{ flexBasis: basis as never, flexGrow: 1, minWidth: 0, padding: SPACING.lg }}>
      <Ionicons name={icon} size={20} color={tint} />
      <Text
        style={{
          color: UI.text,
          fontSize: FONT_SIZE.xl,
          lineHeight: 28,
          fontWeight: '800',
          marginTop: SPACING.sm,
        }}
      >
        {String(v)}
      </Text>
      <Text style={{ color: UI.text, fontSize: FONT_SIZE.sm, lineHeight: 19 }}>{a}</Text>
      {b ? (
        <Text style={{ color: UI.muted, fontSize: FONT_SIZE.sm, lineHeight: 19 }}>{b}</Text>
      ) : null}
    </Glass>
  );
}

export default function StudyPlanSchedule(p: StudyPlanScheduleProps) {
  const { width, gutter } = useResponsive(CONTENT_WIDTH.wide);
  const layout = scheduleLayoutForWidth(width);
  const statBasis = layout === 'table' ? '23%' : '47%';
  const todayPct =
    p.todayDay && p.todayDay.totalCount > 0
      ? Math.round((p.todayDay.doneCount / p.todayDay.totalCount) * 100)
      : 0;
  return (
    <Screen contentWidth={CONTENT_WIDTH.wide}>
      <ScrollView
        contentContainerStyle={{ padding: gutter, paddingBottom: SPACING.xxxl, minWidth: 0 }}
        showsVerticalScrollIndicator={false}
        style={{ flex: 1 }}
      >
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: SPACING.md,
            marginBottom: SPACING.lg,
            minWidth: 0,
          }}
        >
          <Pressable
            onPress={p.onBack}
            accessibilityRole="button"
            accessibilityLabel="Back"
            style={HB}
          >
            <Ionicons name="chevron-back" size={22} color={UI.text} />
          </Pressable>
          <Text
            style={{
              color: UI.text,
              fontSize: FONT_SIZE.xl,
              lineHeight: 28,
              fontWeight: '800',
              flex: 1,
              minWidth: 0,
            }}
          >
            Study Plan
          </Text>
          <Pressable
            onPress={p.onBell}
            accessibilityRole="button"
            accessibilityLabel="Notifications"
            style={HB}
          >
            <Ionicons name="notifications-outline" size={20} color={UI.text} />
          </Pressable>
        </View>

        <Hero style={{ paddingVertical: SPACING.xl }}>
          <Text style={{ ...TYPE.heroSmall, color: CYAN, fontWeight: '700' }}>
            Your personalized study plan
          </Text>
          <Text style={{ ...TYPE.heroTitle, marginTop: SPACING.xs }}>
            Plan. Learn. Practice. Succeed.
          </Text>
          <Text style={{ ...TYPE.heroSmall, marginTop: SPACING.sm }}>
            Your smart study plan keeps you on track with your goals, exams and clinical practice.
          </Text>
          <View
            style={{
              marginTop: SPACING.md,
              backgroundColor: COLORS.surfaceArtwork,
              borderWidth: 1,
              borderColor: cyanAlpha(0.35),
              borderRadius: RADIUS.lg,
              padding: SPACING.md,
              minWidth: 0,
            }}
          >
            <Text style={{ ...TYPE.title, color: CYAN, fontWeight: '800' }}>{p.banner.title}</Text>
            <Text style={{ ...TYPE.heroSmall, color: COLORS.text, marginTop: SPACING.xxs }}>
              {p.banner.sub}
            </Text>
          </View>
        </Hero>

        <View
          style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            gap: SPACING.md,
            marginTop: SPACING.md,
            minWidth: 0,
          }}
        >
          <StatB
            icon="calendar"
            v={p.stats.studyDays}
            a="Study Days"
            b="This Week"
            tint={COLORS.cyan}
            basis={statBasis}
          />
          <StatB
            icon="book"
            v={p.stats.lessons}
            a="Lessons"
            b="To Complete"
            tint={CATEGORY.violet}
            basis={statBasis}
          />
          <StatB
            icon="document-text"
            v={p.stats.tests}
            a="Tests"
            b="This Month"
            tint={COLORS.warning}
            basis={statBasis}
          />
          <StatB
            icon="flame"
            v={p.stats.streak}
            a="Day Streak"
            b=""
            tint={COLORS.streak}
            basis={statBasis}
          />
        </View>

        {p.pedagogy ? <StudyPlanPedagogyCard {...p.pedagogy} /> : null}

        <View
          style={[
            layout === 'stacked' ? null : STICKY,
            {
              flexDirection: 'row',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: SPACING.sm,
              marginTop: SPACING.xl,
              marginBottom: SPACING.md,
              backgroundColor: COLORS.background,
              paddingVertical: SPACING.xs,
              minWidth: 0,
            },
          ]}
        >
          <View style={{ flex: 1, flexBasis: 200, minWidth: 0 }}>
            <Text
              style={{ color: UI.text, fontSize: FONT_SIZE.lg, lineHeight: 24, fontWeight: '800' }}
              accessibilityRole="header"
            >
              Weekly Study Schedule
            </Text>
            <ArabicUnder>الجدول الأسبوعي للدراسة</ArabicUnder>
          </View>
          <Pressable
            onPress={p.onWeekView}
            accessibilityRole="button"
            accessibilityLabel="Week view"
            style={{
              minHeight: TOUCH.min,
              minWidth: TOUCH.min,
              justifyContent: 'center',
              paddingHorizontal: SPACING.sm,
            }}
          >
            <Text
              style={{ color: CYAN, fontSize: FONT_SIZE.sm, lineHeight: 19, fontWeight: '700' }}
            >
              Week view →
            </Text>
          </Pressable>
        </View>

        {p.loading ? (
          <Glass
            style={{ padding: SPACING.lg, gap: SPACING.sm, minWidth: 0, alignItems: 'center' }}
          >
            <ActivityIndicator color={CYAN} />
            <Text
              accessibilityRole="text"
              style={{ color: UI.text, fontSize: FONT_SIZE.md, lineHeight: 21, fontWeight: '700' }}
            >
              Loading your study plan...
            </Text>
            <Text
              style={{
                color: UI.muted,
                fontSize: FONT_SIZE.sm,
                lineHeight: 20,
                writingDirection: 'rtl',
                textAlign: 'center',
              }}
            >
              جارٍ تحميل خطتك الدراسية...
            </Text>
          </Glass>
        ) : (
          <>
            <DayStrip
              days={p.plan.days}
              selectedDate={p.selectedDay.date}
              onSelectDay={p.onSelectDate}
            />
            {p.plan.days.every((d) => d.totalCount === 0) ? (
              <Glass
                style={{
                  padding: SPACING.lg,
                  gap: SPACING.xs,
                  minWidth: 0,
                  marginBottom: SPACING.md,
                }}
              >
                <Text
                  style={{
                    color: UI.text,
                    fontSize: FONT_SIZE.md,
                    lineHeight: 21,
                    fontWeight: '700',
                  }}
                >
                  Nothing is scheduled this week yet.
                </Text>
                <Text style={{ color: UI.muted, fontSize: FONT_SIZE.sm, lineHeight: 20 }}>
                  Lessons, reviews and quizzes will show here as they are planned.
                </Text>
                <ArabicUnder>لا توجد مهام مجدولة لهذا الأسبوع بعد.</ArabicUnder>
              </Glass>
            ) : null}
            <ResponsiveWeekSchedule
              days={p.plan.days}
              selectedDate={p.selectedDay.date}
              onSelectDay={p.onSelectDate}
              onOpenTask={p.onOpenTask}
            />
          </>
        )}

        <Text style={SEC} accessibilityRole="header">
          Upcoming Tasks
        </Text>
        <Glass style={{ padding: SPACING.lg, gap: SPACING.md, minWidth: 0 }}>
          {p.upcoming.length === 0 ? (
            <Text style={{ color: UI.muted, fontSize: FONT_SIZE.sm, lineHeight: 20 }}>
              No upcoming tasks. You are all caught up.
            </Text>
          ) : null}
          {p.upcoming.map((t) => {
            const action = p.taskActionLabel(t);
            return (
              <View
                key={t.id}
                style={{
                  flexDirection: 'row',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  gap: SPACING.md,
                  minWidth: 0,
                }}
              >
                <View style={{ flex: 1, flexBasis: 200, minWidth: 0 }}>
                  <Text
                    style={{
                      color: UI.text,
                      fontSize: FONT_SIZE.md,
                      lineHeight: 21,
                      fontWeight: '700',
                    }}
                  >
                    {t.title}
                  </Text>
                  {t.titleAr ? <ArabicUnder>{t.titleAr}</ArabicUnder> : null}
                  <Text
                    style={{
                      color: UI.muted,
                      fontSize: FONT_SIZE.sm,
                      lineHeight: 19,
                      marginTop: SPACING.xxs,
                    }}
                  >
                    {t.subtitle}
                  </Text>
                  {t.subtitleAr ? <ArabicUnder>{t.subtitleAr}</ArabicUnder> : null}
                  <Text
                    style={{
                      color: UI.muted,
                      fontSize: FONT_SIZE.sm,
                      lineHeight: 19,
                      marginTop: SPACING.xxs,
                    }}
                  >
                    {`${p.dayLabel(t.date)} · ${t.durationMin} min · ${taskStatusLabel(t)}`}
                  </Text>
                </View>
                <Pressable
                  onPress={() => p.onOpenTask(t)}
                  accessibilityRole="button"
                  accessibilityLabel={`${action} ${t.title}`}
                  style={{ minHeight: TOUCH.min, minWidth: TOUCH.min, justifyContent: 'center' }}
                >
                  <Pill on label={action} />
                </Pressable>
              </View>
            );
          })}
        </Glass>

        <Text style={SEC} accessibilityRole="header">
          Study Goals
        </Text>
        <Glass style={{ padding: SPACING.lg, minWidth: 0 }}>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.lg, minWidth: 0 }}>
            {p.plan.goals.slice(0, 4).map((g) => (
              <View
                key={g.id}
                style={{
                  alignItems: 'center',
                  flexBasis: layout === 'table' ? '23%' : '47%',
                  flexGrow: 1,
                  minWidth: 0,
                }}
              >
                <Ring pct={Math.round(g.pct)} size={64} />
                <Text
                  style={{
                    color: UI.text,
                    fontSize: FONT_SIZE.sm,
                    lineHeight: 19,
                    fontWeight: '700',
                    marginTop: SPACING.sm,
                    textAlign: 'center',
                  }}
                >
                  {g.title}
                </Text>
                {g.titleAr ? <ArabicUnder>{g.titleAr}</ArabicUnder> : null}
                <Text style={{ color: UI.muted, fontSize: FONT_SIZE.sm, lineHeight: 19 }}>
                  {`${g.done}/${g.target}${g.id === 'streak' ? ' days' : ''}`}
                </Text>
              </View>
            ))}
          </View>
        </Glass>

        <Text style={SEC} accessibilityRole="header">
          Today&apos;s Progress
        </Text>
        <Glass style={{ padding: SPACING.lg, minWidth: 0 }}>
          <View
            style={{
              flexDirection: 'row',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: SPACING.lg,
              minWidth: 0,
            }}
          >
            <Ring pct={todayPct} size={72} />
            <View style={{ flex: 1, flexBasis: 220, minWidth: 0, gap: SPACING.sm }}>
              <Text
                style={{
                  color: UI.text,
                  fontSize: FONT_SIZE.md,
                  lineHeight: 21,
                  fontWeight: '800',
                }}
              >
                {`${p.todayDay?.doneCount ?? 0}/${p.todayDay?.totalCount ?? 0} tasks completed`}
              </Text>
              {(p.todayDay?.tasks ?? []).map((t) => {
                const done = t.status === 'completed';
                return (
                  <View
                    key={t.id}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'flex-start',
                      gap: SPACING.sm,
                      minWidth: 0,
                    }}
                  >
                    <Ionicons
                      name={done ? 'checkmark-circle' : 'ellipse-outline'}
                      size={18}
                      color={done ? COLORS.success : UI.muted}
                    />
                    <Text
                      style={{
                        color: done ? UI.text : UI.muted,
                        fontSize: FONT_SIZE.sm,
                        lineHeight: 20,
                        flex: 1,
                        minWidth: 0,
                      }}
                    >
                      {`${t.title} — ${taskStatusLabel(t)}`}
                    </Text>
                  </View>
                );
              })}
              <Text style={{ color: UI.muted, fontSize: FONT_SIZE.sm, lineHeight: 20 }}>
                Small steps every day lead to big results.
              </Text>
            </View>
          </View>
        </Glass>
      </ScrollView>
    </Screen>
  );
}
