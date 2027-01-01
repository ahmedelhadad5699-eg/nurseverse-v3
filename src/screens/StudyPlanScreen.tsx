/**
 * NurseVerse V3 — Study Plan screen.
 *
 * Mirrors the reference Study Plan screens (weekly schedule, tasks,
 * goals + the "Level 3 – Week 2" week view) in the locked navy/cyan
 * theme, but every number comes from the real Study Plan agent
 * (src/agents/planAgent.ts) and the real progress store — never the
 * reference's demo persona ("Sarah Ahmed", 5 study days, 12 lessons,
 * 4 tests, 7-day streak, Apr 2025 dates). Differences vs the
 * reference are named in code comments where they occur:
 *
 * - Week numbers are relative (Week 1 = current week) and dates are
 *   the real calendar dates, because the app stores no enrolment
 *   date; the reference's "Apr 21 – Apr 27, 2025" is demo data.
 * - No clock times are shown for tasks (the app stores no times);
 *   rows show the real day ("Today", "Tomorrow", weekday) instead
 *   of the reference's invented "14:00" / "10:00".
 * - "Locked" is 0: every lesson in the app is open, nothing is
 *   locked behind progress.
 * - "Add to Calendar" downloads a real .ics file for this week's plan.
 * - The reference is a desktop layout with a sidebar; this is the
 *   mobile single-column version of the same sections.
 *
 * Route (for the integrator — this file does not register itself):
 *   StudyPlan: { weekOffset?: number; mode?: 'schedule' | 'week' } | undefined
 */

import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { NavigationProp } from '@react-navigation/native';
import type { RootStackParamList, TabParamList } from '../navigation/types';
import { DECK_INDEX, LESSON_INDEX, QUIZ_INDEX, TOTAL_LESSONS } from '../data/lessonIndex';
import { useProgressOptional } from '../state/ProgressContext';
import { dayString, dueCards, dueReviewedOutsideDecks } from '../agents/studyCoach';
import { reviewStats } from '../agents/reviewQueue';
import { MASTERY_GATE, currentMasteryGate, levelMasteryGates } from '../engine/pedagogy';
import { computeStreak, overallProgress } from '../agents/progressAgent';
import {
  buildWeekPlan,
  nextUncompletedLessons,
  todayPlan,
  upcomingTasks,
  weakestQuizSets,
} from '../agents/planAgent';
import type { PlanTask, WeekDayPlan, WeekPlan } from '../agents/planAgent';
import { deliverStudyPlanIcs } from '../agents/studyPlanCalendar';
import { COLORS, FONT_SIZE, RADIUS, SPACING, sharedStyles, TOUCH } from '../theme';
import Card from '../components/Card';
import EmptyState from '../components/EmptyState';
import ProgressRing from '../components/ProgressRing';
import ScreenShell from '../components/ScreenShell';
import SectionHeader from '../components/SectionHeader';
import StudyPlanSchedule from './StudyPlanSchedule';
import StudyPlanWeek from './StudyPlanWeek';
import StudyPlanPhone from './StudyPlanPhone';
import ReminderCard from '../reminders/ReminderCard';
import { isFeatureEnabled } from '../config/featureFlags';

type StudyPlanNavigation = NavigationProp<
  RootStackParamList &
    TabParamList & {
      StudyPlan: { weekOffset?: number; mode?: Mode } | undefined;
      Messages: undefined;
      Notifications: undefined;
    }
>;

interface StudyPlanScreenProps {
  navigation?: StudyPlanNavigation;
  route?: { params?: { weekOffset?: number; mode?: Mode } };
}

type Mode = 'schedule' | 'week' | 'phone';

const KIND_LABEL: Record<PlanTask['kind'], string> = {
  lesson: 'LESSON',
  review: 'REVIEW',
  quiz: 'QUIZ',
};

function StatusPill({ status }: { status: PlanTask['status'] }) {
  const label =
    status === 'completed'
      ? '✓ Completed'
      : status === 'in-progress'
        ? '◉ In Progress'
        : '○ Not Started';
  return (
    <View
      style={[
        styles.pill,
        status === 'completed'
          ? styles.pillDone
          : status === 'in-progress'
            ? styles.pillCurrent
            : styles.pillTodo,
      ]}
    >
      <Text
        style={[
          styles.pillText,
          status === 'completed'
            ? styles.pillTextDone
            : status === 'in-progress'
              ? styles.pillTextCurrent
              : styles.pillTextTodo,
        ]}
        accessibilityLiveRegion="polite"
      >
        {label}
      </Text>
    </View>
  );
}

function StatTile({ value, label, sub }: { value: string; label: string; sub?: string }) {
  return (
    <View style={styles.statTile}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
      {sub ? <Text style={styles.statSub}>{sub}</Text> : null}
    </View>
  );
}

export default function StudyPlanScreen({ navigation, route }: StudyPlanScreenProps) {
  const {
    completedLessonIds,
    quizBestScores,
    quizAttempts,
    flashcardMastery,
    activityDays,
    cardReviews,
    reviewItems,
    loaded,
  } = useProgressOptional();

  const today = dayString(new Date());
  const [mode, setMode] = useState<Mode>(route?.params?.mode ?? 'phone');
  const [calendarMessage, setCalendarMessage] = useState('');
  const [weekOffset, setWeekOffset] = useState(route?.params?.weekOffset ?? 0);
  const [selectedDate, setSelectedDate] = useState(today);

  const plan: WeekPlan = useMemo(
    () =>
      buildWeekPlan({
        lessons: LESSON_INDEX,
        decks: DECK_INDEX,
        quizSets: QUIZ_INDEX,
        completedLessonIds,
        cardReviews,
        quizAttempts,
        activityDays,
        today,
        weekOffset,
      }),
    [completedLessonIds, cardReviews, quizAttempts, activityDays, today, weekOffset],
  );

  const streak = useMemo(() => computeStreak(activityDays, today), [activityDays, today]);
  const remainingLessons = useMemo(
    () => nextUncompletedLessons(LESSON_INDEX, completedLessonIds),
    [completedLessonIds],
  );
  const overall = useMemo(
    () =>
      overallProgress({
        completedLessonIds: Array.from(completedLessonIds),
        totalLessons: TOTAL_LESSONS,
        quizBestScores,
        flashcardMastery,
        activityDays,
      }),
    [completedLessonIds, quizBestScores, flashcardMastery, activityDays],
  );

  const activeDaysThisWeek = useMemo(
    () => activityDays.filter((d) => d >= plan.weekStart && d <= plan.weekEnd).length,
    [activityDays, plan.weekStart, plan.weekEnd],
  );
  const testsThisMonth = useMemo(
    () =>
      Object.values(quizAttempts).filter((a) => a.dateISO.slice(0, 7) === today.slice(0, 7)).length,
    [quizAttempts, today],
  );

  // Pedagogy: mastery gates per level + adaptive focus, all from the
  // learner's own progress (src/engine/pedagogy.ts). Advisory only —
  // no lesson is locked behind a gate.
  const pedagogy = useMemo(() => {
    const gates = levelMasteryGates({
      lessons: LESSON_INDEX,
      quizSets: QUIZ_INDEX,
      completedLessonIds,
      quizAttempts: Object.values(quizAttempts),
      reviewItems: Object.values(reviewItems),
      today,
    });
    const weakest = weakestQuizSets(QUIZ_INDEX, quizAttempts, 1)[0];
    return {
      data: {
        gate: currentMasteryGate(gates),
        readyLevels: gates.filter((g) => g.status === 'ready').length,
        totalLevels: gates.length,
        dueReviewCount: reviewStats(reviewItems, today).due,
        dueCardCount:
          dueCards(DECK_INDEX, cardReviews, today).length +
          dueReviewedOutsideDecks(DECK_INDEX, cardReviews, today),
        weakestQuiz:
          weakest && weakest.pct !== null && weakest.pct < MASTERY_GATE.quizMeanPct
            ? { setId: weakest.set.id, title: weakest.set.title, pct: weakest.pct }
            : null,
      },
      onReview: () => navigation?.navigate('Review'),
      onFlashcards: () => navigation?.navigate('Flashcards'),
      onWeakestQuiz: (setId: string) => navigation?.navigate('QuizRunner', { setId }),
    };
  }, [completedLessonIds, quizAttempts, reviewItems, cardReviews, today, navigation]);

  const todayDay: WeekDayPlan | null = useMemo(() => todayPlan(plan, today), [plan, today]);
  const selectedDay: WeekDayPlan =
    plan.days.find((d) => d.date === selectedDate) ?? plan.days[0] ?? todayDay!;
  const upcoming = useMemo(() => upcomingTasks(plan, today, 3), [plan, today]);

  const openTask = (task: PlanTask) => {
    if (task.kind === 'lesson' && task.lessonId) {
      navigation?.navigate('LessonDetail', { lessonId: task.lessonId });
    } else if (task.kind === 'review' && task.deckId) {
      navigation?.navigate('FlashcardDeck', { deckId: task.deckId, reviewOnly: true });
    } else if (task.kind === 'quiz' && task.setId) {
      navigation?.navigate('QuizRunner', { setId: task.setId });
    }
  };

  const taskActionLabel = (task: PlanTask) =>
    task.kind === 'lesson' ? 'Study' : task.kind === 'review' ? 'Review' : 'Start';

  const dayLabel = (date: string) => {
    if (date === today) return 'Today';
    const d = new Date(`${date}T00:00:00.000Z`);
    const t = new Date(`${today}T00:00:00.000Z`);
    if (d.getTime() - t.getTime() === 24 * 60 * 60 * 1000) return 'Tomorrow';
    return d.toLocaleDateString('en-US', { weekday: 'long', timeZone: 'UTC' });
  };

  // Status banner: "On Track" when today already has progress or a live
  // streak; "All done today" when today's tasks are complete.
  const banner =
    todayDay && todayDay.totalCount > 0 && todayDay.doneCount === todayDay.totalCount
      ? { title: 'All done today!', sub: 'Every task for today is complete. Great work.' }
      : todayDay && todayDay.doneCount > 0
        ? { title: 'On Track!', sub: 'Great progress! Keep going!' }
        : streak > 0
          ? { title: 'On Track!', sub: `Your ${streak}-day streak is alive. Keep going!` }
          : { title: 'Your plan is ready', sub: 'Start with today’s first task below.' };

  const weekOptions = Array.from({ length: plan.maxWeeks }, (_, i) => i);

  const renderTaskRow = (task: PlanTask, showDate = false) => (
    <Card key={task.id} style={styles.taskCard} onPress={() => openTask(task)}>
      <View style={styles.taskTop}>
        <Text style={styles.taskKind}>{KIND_LABEL[task.kind]}</Text>
        <StatusPill status={task.status} />
      </View>
      <Text style={styles.taskTitle}>{task.title}</Text>
      <Text style={styles.taskSub}>
        {task.durationMin} min{task.level ? ` · Level ${task.level}` : ''}
        {task.itemCount !== undefined
          ? ` · ${task.itemCount} ${task.kind === 'quiz' ? 'questions' : 'cards'}`
          : ''}
        {showDate ? ` · ${dayLabel(task.date)}` : ''}
      </Text>
      {task.subtitleAr ? <Text style={styles.taskSubAr}>{task.subtitleAr}</Text> : null}
    </Card>
  );

  if ((mode as Mode) === 'phone') {
    return (
      <StudyPlanPhone
        plan={plan}
        selectedDay={selectedDay}
        todayDay={todayDay}
        upcoming={upcoming}
        banner={banner}
        stats={{
          studyDays: activeDaysThisWeek,
          lessons: remainingLessons.length,
          tests: testsThisMonth,
          streak,
        }}
        onSelectDate={setSelectedDate}
        onOpenTask={openTask}
        onBack={() => navigation?.goBack()}
        onBell={() => navigation?.navigate('Notifications')}
        onWeekView={() => setMode('week')}
        dayLabel={dayLabel}
        taskActionLabel={taskActionLabel}
        navigation={navigation as never}
        pedagogy={pedagogy}
        loading={!loaded}
      />
    );
  }

  if ((mode as Mode) === 'schedule') {
    return (
      <StudyPlanSchedule
        plan={plan}
        selectedDay={selectedDay}
        todayDay={todayDay}
        upcoming={upcoming}
        banner={banner}
        stats={{
          studyDays: activeDaysThisWeek,
          lessons: remainingLessons.length,
          tests: testsThisMonth,
          streak,
        }}
        onSelectDate={setSelectedDate}
        onOpenTask={openTask}
        onBack={() => navigation?.goBack()}
        onBell={() => navigation?.navigate('Notifications')}
        onWeekView={() => setMode('week')}
        dayLabel={dayLabel}
        taskActionLabel={taskActionLabel}
        navigation={navigation as never}
        pedagogy={pedagogy}
        loading={!loaded}
      />
    );
  }

  if ((mode as Mode) === 'week') {
    return (
      <StudyPlanWeek
        plan={plan}
        weekOffset={weekOffset}
        overall={overall}
        completedCount={completedLessonIds.size}
        remainingCount={remainingLessons.length}
        onWeek={setWeekOffset}
        onSchedule={() => setMode('schedule')}
        onDay={(date) => {
          setSelectedDate(date);
          setMode('schedule');
        }}
        onBack={() => setMode('schedule')}
        onBell={() => navigation?.navigate('Notifications')}
        navigation={navigation as never}
      />
    );
  }

  return (
    <ScreenShell
      title="Study Plan"
      subtitle="Plan. Learn. Practice. Succeed."
      showBack
      onBack={() => navigation?.goBack()}
      rightAction={
        <TouchableOpacity
          style={styles.bellButton}
          onPress={() => navigation?.navigate('Notifications')}
          accessibilityLabel="Notifications"
          accessibilityRole="button"
        >
          <Text style={styles.bellText}>Notifications ›</Text>
        </TouchableOpacity>
      }
    >
      {/* Mode switch: this week's schedule, or the Level / Week view. */}
      <View style={styles.modeRow}>
        <TouchableOpacity
          style={[styles.modeChip, mode === 'schedule' && styles.modeChipActive]}
          onPress={() => setMode('schedule')}
          accessibilityRole="button"
          accessibilityLabel="Schedule view"
          accessibilityState={{ selected: mode === 'schedule' }}
        >
          <Text style={[styles.modeChipText, mode === 'schedule' && styles.modeChipTextActive]}>
            Schedule
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.modeChip, mode === 'week' && styles.modeChipActive]}
          onPress={() => setMode('week')}
          accessibilityRole="button"
          accessibilityLabel="Week view view"
          accessibilityState={{ selected: mode === 'week' }}
        >
          <Text style={[styles.modeChipText, mode === 'week' && styles.modeChipTextActive]}>
            Week view
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.modeChip, mode === 'phone' && styles.modeChipActive]}
          onPress={() => setMode('phone')}
          accessibilityRole="button"
          accessibilityLabel="Phone view"
          accessibilityState={{ selected: mode === 'phone' }}
        >
          <Text style={[styles.modeChipText, mode === 'phone' && styles.modeChipTextActive]}>
            Phone
          </Text>
        </TouchableOpacity>
      </View>

      {mode === 'schedule' ? (
        <>
          {/* 1 — Hero + status banner (reference: "Your Personalized Study Plan"). */}
          <Text style={styles.heroEyebrow}>Your Personalized</Text>
          <Text style={styles.heroTitle} accessibilityRole="header">
            Study Plan
          </Text>
          <Text style={styles.heroSub}>
            Your smart study plan keeps you on track with your goals, exams and clinical practice.
          </Text>
          <Text style={styles.heroSubAr}>
            خطتك الدراسية الذكية تبقيك على المسار مع أهدافك وامتحاناتك وتدريبك السريري.
          </Text>

          <Card style={styles.bannerCard}>
            <Text style={styles.bannerTitle}>{banner.title}</Text>
            <Text style={styles.bannerSub}>{banner.sub}</Text>
          </Card>

          {/* Phase 22: real local study reminder, permission-gated. */}
          {isFeatureEnabled('studyReminders') ? (
            <View style={{ marginTop: SPACING.md }}>
              <ReminderCard compact />
            </View>
          ) : null}

          {/* 2 — Stat tiles (reference: Study Days / Lessons / Tests / Streak). */}
          <View style={styles.statsGrid}>
            <StatTile value={String(activeDaysThisWeek)} label="Study Days" sub="This Week" />
            <StatTile value={String(remainingLessons.length)} label="Lessons" sub="To Complete" />
            <StatTile value={String(testsThisMonth)} label="Tests" sub="This Month" />
            <StatTile
              value={String(streak)}
              label="Day Streak"
              sub={streak === 1 ? 'day' : 'days'}
            />
          </View>

          {/* 3 — Weekly Study Schedule: day chips + the selected day's tasks. */}
          <SectionHeader
            title="Weekly Study Schedule"
            actionLabel="Week view"
            onAction={() => setMode('week')}
          />
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.dayStrip}>
            {plan.days.map((day) => {
              const selected = day.date === selectedDay.date;
              return (
                <TouchableOpacity
                  key={day.date}
                  style={[
                    styles.dayChip,
                    selected && styles.dayChipSelected,
                    day.isToday && !selected && styles.dayChipToday,
                  ]}
                  onPress={() => setSelectedDate(day.date)}
                  accessibilityRole="button"
                  accessibilityLabel={`${day.weekday} ${day.monthShort} ${day.dayNum}${day.isToday ? ', today' : ''}, ${day.doneCount} of ${day.totalCount} tasks done`}
                  accessibilityState={{ selected }}
                >
                  <Text style={[styles.dayWeekday, selected && styles.dayTextSelected]}>
                    {day.weekday}
                  </Text>
                  <Text style={[styles.dayDate, selected && styles.dayTextSelected]}>
                    {day.monthShort} {day.dayNum}
                  </Text>
                  <Text style={[styles.dayMark, selected && styles.dayTextSelected]}>
                    {day.totalCount > 0 && day.complete ? '✓' : day.totalCount > 0 ? '•' : ' '}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
          {selectedDay.tasks.length === 0 ? (
            <EmptyState
              title="No tasks this day"
              message="Nothing is scheduled for this day — no lessons, reviews or quizzes."
            />
          ) : (
            selectedDay.tasks.map((task) => renderTaskRow(task))
          )}

          {/* 4 — Upcoming Tasks: the next 3 undone tasks, soonest first. */}
          <SectionHeader title="Upcoming Tasks" />
          {upcoming.length === 0 ? (
            <Card>
              <Text style={styles.emptyText}>No upcoming tasks — you&apos;re all caught up.</Text>
              <Text style={styles.emptyTextAr}>لا توجد مهام قادمة — أنت متقدم على خطتك.</Text>
            </Card>
          ) : (
            upcoming.map((task) => (
              <Card key={task.id} style={styles.taskCard} onPress={() => openTask(task)}>
                <View style={styles.upcomingRow}>
                  <View style={styles.upcomingText}>
                    <Text style={styles.taskKind}>{KIND_LABEL[task.kind]}</Text>
                    <Text style={styles.taskTitle}>{task.title}</Text>
                    <Text style={styles.taskSub}>
                      {dayLabel(task.date)} · {task.durationMin} min
                    </Text>
                  </View>
                  <View style={styles.actionButton}>
                    <Text style={styles.actionButtonText}>{taskActionLabel(task)}</Text>
                  </View>
                </View>
              </Card>
            ))
          )}

          {/* 5 — Study Goals: four real progress rings. */}
          <SectionHeader title="Study Goals" />
          <Card>
            <View style={styles.goalsGrid}>
              {plan.goals.map((goal) => (
                <View key={goal.id} style={styles.goalCell}>
                  <ProgressRing progress={goal.pct / 100} size={88} thickness={8} />
                  <Text style={styles.goalTitle}>{goal.title}</Text>
                  <Text style={styles.goalCount}>
                    {goal.done} / {goal.target}
                    {goal.id === 'streak' ? ' days' : ''}
                  </Text>
                  <Text style={styles.goalAr}>{goal.titleAr}</Text>
                </View>
              ))}
            </View>
            {plan.goals.every((g) => g.target === 0) ? (
              <Text style={styles.emptyText}>
                No goals have a target yet — complete a lesson to start one.
              </Text>
            ) : null}
          </Card>

          {/* 6 — Today's Progress: ring + today's real checklist. */}
          <SectionHeader title="Today's Progress" />
          <Card>
            <View style={styles.todayRow}>
              <ProgressRing
                progress={
                  todayDay && todayDay.totalCount > 0 ? todayDay.doneCount / todayDay.totalCount : 0
                }
                size={112}
                thickness={10}
                label={todayDay ? `${todayDay.doneCount}/${todayDay.totalCount}` : '0/0'}
                subLabel="tasks completed"
              />
              <View style={styles.todayList}>
                {todayDay && todayDay.tasks.length > 0 ? (
                  todayDay.tasks.map((task) => (
                    <TouchableOpacity
                      key={task.id}
                      style={styles.checkRow}
                      onPress={() => openTask(task)}
                      accessibilityRole="button"
                    >
                      <Text style={[styles.checkBox, task.done && styles.checkBoxDone]}>
                        {task.done ? '✓' : '○'}
                      </Text>
                      <Text style={[styles.checkLabel, task.done && styles.checkLabelDone]}>
                        {task.title}
                      </Text>
                    </TouchableOpacity>
                  ))
                ) : (
                  <Text style={styles.emptyText}>No tasks today — all caught up.</Text>
                )}
              </View>
            </View>
            <Text style={styles.motivation}>Small steps every day lead to big results.</Text>
            <Text style={styles.motivationAr}>خطوات صغيرة كل يوم تؤدي إلى نتائج كبيرة.</Text>
          </Card>
        </>
      ) : (
        <>
          {/* Week view — reference "Level 3 – Week 2". */}
          <Text style={styles.heroEyebrow}>Your Personalized Study Plan</Text>
          <Text style={styles.heroTitle}>
            Level {plan.level} – Week {plan.weekNumber}
          </Text>
          <Text style={styles.heroSub}>
            Stay consistent. Small steps every day lead to big goals.
          </Text>
          <Text style={styles.heroSubAr}>
            حافظ على الاستمرارية. خطوات صغيرة كل يوم تقود إلى أهداف كبيرة.
          </Text>

          {/* Overall progress (app-wide, weighted — see progressAgent). */}
          <Card style={styles.overallCard}>
            <Text style={styles.overallLabel}>Overall Progress</Text>
            <View style={styles.overallRow}>
              <View
                style={styles.barTrack}
                accessible
                accessibilityRole="progressbar"
                accessibilityLabel="Overall study progress"
                accessibilityValue={{ min: 0, max: 100, now: overall, text: `${overall}%` }}
              >
                <View style={[styles.barFill, { width: `${overall}%` }]} />
              </View>
              <Text style={styles.overallPct}>{overall}%</Text>
            </View>
            <Text style={styles.overallSub}>
              {completedLessonIds.size} of {LESSON_INDEX.length} lessons complete · this week{' '}
              {plan.overallPct}% done ({plan.doneTasks}/{plan.totalTasks} tasks)
            </Text>
          </Card>

          {/* Week stats (reference: Weeks Total / Completed / Remaining / Locked). */}
          <View style={styles.statsGrid}>
            <StatTile value={String(plan.maxWeeks)} label="Weeks Total" sub="in your plan" />
            <StatTile value={String(completedLessonIds.size)} label="Completed" sub="lessons" />
            <StatTile value={String(remainingLessons.length)} label="Remaining" sub="lessons" />
            <StatTile value="0" label="Locked" sub="all lessons open" />
          </View>

          {/* Week picker (reference: Week 1 / Week 2 / Week 3 chips). */}
          <View style={styles.weekPickerRow}>
            <TouchableOpacity
              style={styles.weekArrow}
              disabled={weekOffset <= 0}
              onPress={() => setWeekOffset((w) => Math.max(0, w - 1))}
              accessibilityRole="button"
              accessibilityState={{ disabled: !!(weekOffset <= 0) }}
            >
              <Text style={[styles.weekArrowText, weekOffset <= 0 && styles.dimmed]}>‹</Text>
            </TouchableOpacity>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.weekChips}>
              {weekOptions.map((offset) => {
                const start = new Date(`${plan.weekStart}T00:00:00.000Z`);
                const monday = new Date(
                  start.getTime() + (offset - weekOffset) * 7 * 24 * 60 * 60 * 1000,
                );
                const sunday = new Date(monday.getTime() + 6 * 24 * 60 * 60 * 1000);
                const fmt = (d: Date) =>
                  d.toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    timeZone: 'UTC',
                  });
                const selected = offset === weekOffset;
                return (
                  <TouchableOpacity
                    key={offset}
                    style={[styles.weekChip, selected && styles.weekChipSelected]}
                    onPress={() => setWeekOffset(offset)}
                    accessibilityRole="button"
                  >
                    <Text style={[styles.weekChipTitle, selected && styles.weekChipTextSelected]}>
                      {selected ? '✓ ' : ''}Week {offset + 1}
                    </Text>
                    <Text style={[styles.weekChipSub, selected && styles.weekChipTextSelected]}>
                      {fmt(monday)} – {fmt(sunday)}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
            <TouchableOpacity
              style={styles.weekArrow}
              disabled={weekOffset >= plan.maxWeeks - 1}
              onPress={() => setWeekOffset((w) => Math.min(plan.maxWeeks - 1, w + 1))}
              accessibilityRole="button"
              accessibilityState={{ disabled: !!(weekOffset >= plan.maxWeeks - 1) }}
            >
              <Text
                style={[styles.weekArrowText, weekOffset >= plan.maxWeeks - 1 && styles.dimmed]}
              >
                ›
              </Text>
            </TouchableOpacity>
          </View>

          {/* Week plan timeline: one row per day. */}
          <SectionHeader title={`Week ${plan.weekNumber} Plan`} />
          <Text style={styles.weekRange}>{plan.dateRangeLabelLong}</Text>
          <View style={styles.timeline}>
            {plan.days.map((day, i) => {
              const first = day.tasks[0];
              const totalMin = day.tasks.reduce((s, t) => s + t.durationMin, 0);
              const dayStatus: PlanTask['status'] =
                day.totalCount > 0 && day.complete
                  ? 'completed'
                  : day.isToday
                    ? 'in-progress'
                    : 'not-started';
              return (
                <View key={day.date} style={styles.timelineRow}>
                  <View style={styles.timelineRail}>
                    <View style={[styles.timelineDot, day.isToday && styles.timelineDotToday]}>
                      <Text style={styles.timelineDotText}>{day.dayNum}</Text>
                    </View>
                    {i < plan.days.length - 1 ? <View style={styles.timelineLine} /> : null}
                  </View>
                  <Card
                    style={styles.timelineCard}
                    onPress={() => {
                      setSelectedDate(day.date);
                      setMode('schedule');
                    }}
                  >
                    <View style={styles.taskTop}>
                      <Text style={styles.taskKind}>
                        {day.weekday.toUpperCase()} · {day.monthShort} {day.dayNum}
                      </Text>
                      <StatusPill status={dayStatus} />
                    </View>
                    <Text style={styles.taskTitle}>
                      {first ? first.title : 'Rest day — nothing scheduled'}
                    </Text>
                    {first ? (
                      <Text style={styles.taskSub}>
                        {day.tasks.length > 1 ? `${day.tasks.length} tasks · ` : ''}
                        {totalMin} min
                        {first.level ? ` · Level ${first.level}` : ''}
                      </Text>
                    ) : (
                      <Text style={styles.taskSub}>No lessons, reviews or quizzes planned.</Text>
                    )}
                  </Card>
                </View>
              );
            })}
          </View>

          {/* Add to Calendar + Next Week (reference footer card). */}
          <Card style={styles.calendarCard}>
            <Text style={styles.calendarTitle}>Add to Calendar</Text>
            <Text style={styles.calendarSub}>
              Download this week&apos;s real plan as a calendar file with a 9 AM reminder each study
              day.
            </Text>
            <TouchableOpacity
              style={[sharedStyles.primaryButton, styles.nextWeekButton]}
              onPress={async () => {
                const r = await deliverStudyPlanIcs(plan);
                setCalendarMessage(
                  r.ok ? `Calendar file ready: ${r.filename} (${r.events} study days).` : r.message,
                );
              }}
              accessibilityRole="button"
              accessibilityLabel="Download calendar file for this week"
            >
              <Text style={sharedStyles.primaryButtonText}>Download .ics</Text>
            </TouchableOpacity>
            {calendarMessage ? <Text style={styles.calendarSub}>{calendarMessage}</Text> : null}
            <TouchableOpacity
              style={[sharedStyles.primaryButton, styles.nextWeekButton]}
              disabled={weekOffset >= plan.maxWeeks - 1}
              onPress={() => setWeekOffset((w) => Math.min(plan.maxWeeks - 1, w + 1))}
              accessibilityRole="button"
              accessibilityState={{ disabled: !!(weekOffset >= plan.maxWeeks - 1) }}
            >
              <Text style={sharedStyles.primaryButtonText}>
                {weekOffset >= plan.maxWeeks - 1 ? 'Last planned week' : 'Next Week →'}
              </Text>
            </TouchableOpacity>
          </Card>
          <Text style={styles.quote}>Consistency builds expertise.</Text>
          <Text style={styles.quoteAr}>الاستمرارية تبني الخبرة.</Text>
        </>
      )}
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  bellButton: {
    minHeight: 44,
    justifyContent: 'center',
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
  },
  bellText: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
  },
  modeRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  modeChip: {
    flex: 1,
    minHeight: 44,
    justifyContent: 'center',
    paddingVertical: SPACING.md,
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
  },
  modeChipActive: {
    backgroundColor: COLORS.cyan,
    borderColor: COLORS.cyan,
  },
  modeChipText: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
  },
  modeChipTextActive: {
    color: COLORS.background,
  },
  heroEyebrow: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
  },
  heroTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.xxl,
    fontWeight: '800',
    marginTop: SPACING.xxs,
  },
  heroSub: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.md,
    lineHeight: 22,
    marginTop: SPACING.sm,
  },
  heroSubAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    marginTop: SPACING.xs,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  bannerCard: {
    marginTop: SPACING.lg,
    borderColor: COLORS.cyan,
    backgroundColor: COLORS.surface2,
  },
  bannerTitle: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.lg,
    fontWeight: '800',
  },
  bannerSub: {
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
    marginTop: SPACING.xs,
    lineHeight: 20,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginTop: SPACING.lg,
  },
  statTile: {
    flex: 1,
    minWidth: '47%',
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    alignItems: 'center',
  },
  statValue: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.xxl,
    fontWeight: '800',
  },
  statLabel: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
    marginTop: SPACING.xxs,
  },
  statSub: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.xs,
    marginTop: SPACING.xxs,
  },
  dayStrip: {
    marginHorizontal: -SPACING.lg,
    paddingHorizontal: SPACING.lg,
  },
  dayChip: {
    minHeight: TOUCH.min,
    justifyContent: 'center',
    width: 64,
    paddingVertical: SPACING.sm,
    marginRight: SPACING.sm,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
  },
  dayChipSelected: {
    backgroundColor: COLORS.cyan,
    borderColor: COLORS.cyan,
  },
  dayChipToday: {
    borderColor: COLORS.cyan,
  },
  dayWeekday: {
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
  },
  dayDate: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.xs,
    marginTop: SPACING.xxs,
  },
  dayMark: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '800',
    marginTop: SPACING.xxs,
    height: 18,
  },
  dayTextSelected: {
    color: COLORS.background,
  },
  taskCard: {
    marginBottom: SPACING.sm,
  },
  taskTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  taskKind: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.xs,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  taskTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
    marginTop: SPACING.xs,
    lineHeight: 21,
  },
  taskSub: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    marginTop: SPACING.xs,
    lineHeight: 19,
  },
  taskSubAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    marginTop: SPACING.xs,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  pill: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.pill,
    borderWidth: 1,
  },
  pillDone: {
    backgroundColor: COLORS.successDim,
    borderColor: COLORS.success,
  },
  pillCurrent: {
    backgroundColor: COLORS.cyanDim,
    borderColor: COLORS.cyan,
  },
  pillTodo: {
    backgroundColor: COLORS.surface2,
    borderColor: COLORS.borderSoft,
  },
  pillText: {
    fontSize: FONT_SIZE.xs,
    fontWeight: '700',
  },
  pillTextDone: {
    color: COLORS.success,
  },
  pillTextCurrent: {
    color: COLORS.cyan,
  },
  pillTextTodo: {
    color: COLORS.muted,
  },
  upcomingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  upcomingText: {
    flex: 1,
    marginRight: SPACING.md,
  },
  actionButton: {
    minHeight: TOUCH.min,
    justifyContent: 'center',
    backgroundColor: COLORS.cyan,
    borderRadius: RADIUS.pill,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
  },
  actionButtonText: {
    color: COLORS.background,
    fontSize: FONT_SIZE.sm,
    fontWeight: '800',
  },
  goalsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  goalCell: {
    width: '50%',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
  },
  goalTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    marginTop: SPACING.sm,
    textAlign: 'center',
  },
  goalCount: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    marginTop: SPACING.xxs,
  },
  goalAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.xs,
    marginTop: SPACING.xxs,
  },
  todayRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  todayList: {
    flex: 1,
    marginLeft: SPACING.lg,
  },
  checkRow: {
    minHeight: TOUCH.min,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
  },
  checkBox: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.lg,
    width: 26,
  },
  checkBoxDone: {
    color: COLORS.success,
  },
  checkLabel: {
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
    flex: 1,
    lineHeight: 19,
  },
  checkLabelDone: {
    color: COLORS.muted,
    textDecorationLine: 'line-through',
  },
  motivation: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '600',
    marginTop: SPACING.lg,
    textAlign: 'center',
  },
  motivationAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    marginTop: SPACING.xs,
    textAlign: 'center',
  },
  emptyText: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
  },
  emptyTextAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    marginTop: SPACING.xs,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  overallCard: {
    marginTop: SPACING.lg,
  },
  overallLabel: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
  },
  overallRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SPACING.sm,
  },
  barTrack: {
    flex: 1,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.surface3,
    overflow: 'hidden',
  },
  barFill: {
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.cyan,
  },
  overallPct: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.lg,
    fontWeight: '800',
    marginLeft: SPACING.md,
  },
  overallSub: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    marginTop: SPACING.sm,
    lineHeight: 19,
  },
  weekPickerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SPACING.md,
  },
  weekArrow: {
    minHeight: TOUCH.min,
    minWidth: TOUCH.min,
    justifyContent: 'center',
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.sm,
  },
  weekArrowText: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.xxl,
    fontWeight: '800',
  },
  dimmed: {
    color: COLORS.mutedDark,
  },
  weekChips: {
    flex: 1,
  },
  weekChip: {
    minHeight: TOUCH.min,
    justifyContent: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    marginRight: SPACING.sm,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
  },
  weekChipSelected: {
    backgroundColor: COLORS.cyan,
    borderColor: COLORS.cyan,
  },
  weekChipTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
  },
  weekChipSub: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.xs,
    marginTop: SPACING.xxs,
  },
  weekChipTextSelected: {
    color: COLORS.background,
  },
  weekRange: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    marginTop: -SPACING.xs,
    marginBottom: SPACING.sm,
  },
  timeline: {
    marginTop: SPACING.sm,
  },
  timelineRow: {
    flexDirection: 'row',
  },
  timelineRail: {
    width: 48,
    alignItems: 'center',
  },
  timelineDot: {
    width: 40,
    height: 40,
    borderRadius: RADIUS.xl,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timelineDotToday: {
    borderColor: COLORS.cyan,
    backgroundColor: COLORS.cyanDim,
  },
  timelineDotText: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '800',
  },
  timelineLine: {
    flex: 1,
    width: 2,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.xxs,
    minHeight: 12,
  },
  timelineCard: {
    flex: 1,
    marginBottom: SPACING.md,
    marginLeft: SPACING.sm,
  },
  calendarCard: {
    marginTop: SPACING.md,
  },
  calendarTitle: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.md,
    fontWeight: '800',
  },
  calendarSub: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    marginTop: SPACING.xs,
  },
  nextWeekButton: {
    marginTop: SPACING.md,
  },
  quote: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.md,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: SPACING.xl,
  },
  quoteAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    textAlign: 'center',
    marginTop: SPACING.xs,
  },
});
