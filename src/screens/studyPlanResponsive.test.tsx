/**
 * Study Plan schedule readability: responsive layout decision at the
 * audited widths, labelled today/completed state (never colour-only),
 * Arabic underneath RTL, and no body text below 13 in the rendered
 * schedule/week screens. Fixture plan is test data only.
 */
import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
// @ts-expect-error — react-test-renderer has no bundled type declarations.
import TestRenderer from 'react-test-renderer';
import type { TestNode, TestRendererHandle } from '../test-utils/testTypes';
import StudyPlanSchedule, { scheduleLayoutForWidth } from './StudyPlanSchedule';
import StudyPlanWeek from './StudyPlanWeek';
import type { PlanTask, WeekDayPlan, WeekPlan } from '../agents/planAgent';

const task = (over: Partial<PlanTask>): PlanTask => ({
  id: 't1',
  kind: 'lesson',
  date: '2026-12-07',
  title: 'Cardiac assessment basics',
  titleAr: 'أساسيات تقييم القلب',
  subtitle: 'Foundations',
  subtitleAr: 'الأساسيات',
  durationMin: 25,
  level: 1,
  done: false,
  status: 'not-started',
  ...over,
});

const day = (over: Partial<WeekDayPlan>): WeekDayPlan => ({
  date: '2026-12-07',
  weekday: 'Mon',
  dayNum: 7,
  monthShort: 'Dec',
  isToday: false,
  isPast: false,
  tasks: [],
  doneCount: 0,
  totalCount: 0,
  complete: false,
  ...over,
});

const todayTask = task({ id: 'done1', status: 'completed', done: true });
const days: WeekDayPlan[] = [
  day({
    isToday: true,
    tasks: [todayTask],
    doneCount: 1,
    totalCount: 1,
    complete: true,
  }),
  day({
    date: '2026-12-08',
    weekday: 'Tue',
    dayNum: 8,
    tasks: [task({ id: 't2' })],
    totalCount: 1,
  }),
  day({ date: '2026-12-09', weekday: 'Wed', dayNum: 9 }),
  day({ date: '2026-12-10', weekday: 'Thu', dayNum: 10 }),
  day({ date: '2026-12-11', weekday: 'Fri', dayNum: 11 }),
  day({ date: '2026-12-12', weekday: 'Sat', dayNum: 12 }),
  day({ date: '2026-12-13', weekday: 'Sun', dayNum: 13 }),
];

const plan: WeekPlan = {
  weekOffset: 0,
  weekNumber: 1,
  weekStart: '2026-12-07',
  weekEnd: '2026-12-13',
  dateRangeLabel: 'Dec 7 – Dec 13',
  dateRangeLabelLong: 'Dec 7 – Dec 13, 2026',
  level: 1,
  levelName: 'Foundations',
  days,
  totalTasks: 2,
  doneTasks: 1,
  overallPct: 50,
  goals: [
    {
      id: 'lessons',
      title: 'Complete Weekly Goal',
      titleAr: 'إكمال هدف الأسبوع',
      done: 1,
      target: 5,
      pct: 20,
    },
  ],
  maxWeeks: 4,
};

function render(element: React.ReactElement) {
  let renderer: TestRendererHandle | null = null;
  TestRenderer.act(() => {
    renderer = TestRenderer.create(element);
  });
  return renderer as unknown as TestRendererHandle;
}

function allText(root: TestNode): string {
  const out: string[] = [];
  const walk = (node: unknown): void => {
    if (typeof node === 'string' || typeof node === 'number') out.push(String(node));
    else if (Array.isArray(node)) node.forEach(walk);
    else if (node && typeof node === 'object') {
      const props = (node as { props?: { children?: unknown } }).props;
      if (props && 'children' in props) walk(props.children);
    }
  };
  for (const n of root.findAllByType(Text)) walk(n.props.children);
  return out.join(' ');
}

function expectReadableFonts(root: TestNode) {
  for (const n of root.findAllByType(Text)) {
    const style = StyleSheet.flatten<Record<string, unknown>>(n.props.style) ?? {};
    if (typeof style.fontSize === 'number') {
      expect(style.fontSize).toBeGreaterThanOrEqual(13);
    }
  }
}

describe('scheduleLayoutForWidth', () => {
  it('stacks on phones, grids on tablet, tables on desktop', () => {
    expect(scheduleLayoutForWidth(320)).toBe('stacked');
    expect(scheduleLayoutForWidth(390)).toBe('stacked');
    expect(scheduleLayoutForWidth(768)).toBe('grid');
    expect(scheduleLayoutForWidth(1440)).toBe('table');
  });
});

describe('StudyPlanSchedule (responsive)', () => {
  it('labels today/selected/completed, shows Arabic RTL, keeps fonts >=13 and callbacks wired', () => {
    const onSelectDate = jest.fn();
    const onOpenTask = jest.fn();
    const r = render(
      <StudyPlanSchedule
        plan={plan}
        selectedDay={days[0]}
        todayDay={days[0]}
        upcoming={[task({ id: 'up1', date: '2026-12-08' })]}
        banner={{ title: 'On Track!', sub: 'Great progress!' }}
        stats={{ studyDays: 1, lessons: 10, tests: 0, streak: 1 }}
        onSelectDate={onSelectDate}
        onOpenTask={onOpenTask}
        onBack={() => {}}
        onBell={() => {}}
        onWeekView={() => {}}
        dayLabel={(d) => (d === days[0].date ? 'Today' : 'Tomorrow')}
        taskActionLabel={() => 'Study'}
      />,
    );
    const joined = allText(r.root);
    expect(joined).toMatch(/Weekly Study Schedule/);
    expect(joined).toMatch(/Today/);
    expect(joined).toMatch(/Selected/);
    expect(joined).toMatch(/Completed/);
    expect(joined).toMatch(/أساسيات تقييم القلب/);
    expect(joined).toMatch(/الجدول الأسبوعي للدراسة/);
    expectReadableFonts(r.root);

    // Arabic lines are right-aligned RTL, not clipped LTR.
    const arabic = r.root
      .findAllByType(Text)
      .filter((n: TestNode) => JSON.stringify(n.props.children).includes('أساسيات'));
    expect(arabic.length).toBeGreaterThan(0);
    for (const n of arabic) {
      const style = StyleSheet.flatten<Record<string, unknown>>(n.props.style);
      expect(style.textAlign).toBe('right');
      expect(style.writingDirection).toBe('rtl');
      expect(n.props.numberOfLines).toBeUndefined();
    }

    // Day header and task rows are real pressables with the real callbacks.
    const pressables = r.root.findAllByType(Pressable);
    const tue = pressables.find((n: TestNode) =>
      String(n.props.accessibilityLabel ?? '').startsWith('Tue Dec 8'),
    );
    expect(tue).toBeTruthy();
    TestRenderer.act(() => tue!.props.onPress());
    expect(onSelectDate).toHaveBeenCalledWith('2026-12-08');

    const taskRow = pressables.find((n: TestNode) =>
      String(n.props.accessibilityLabel ?? '').includes('Completed, 25 minutes'),
    );
    expect(taskRow).toBeTruthy();
    TestRenderer.act(() => taskRow!.props.onPress());
    expect(onOpenTask).toHaveBeenCalledWith(expect.objectContaining({ id: 'done1' }));
    r.unmount();
  });
});

describe('StudyPlanWeek (responsive)', () => {
  it('keeps week picker, labelled days and readable fonts', () => {
    const onDay = jest.fn();
    const r = render(
      <StudyPlanWeek
        plan={plan}
        weekOffset={0}
        overall={50}
        completedCount={1}
        remainingCount={10}
        onWeek={() => {}}
        onSchedule={() => {}}
        onDay={onDay}
        onBack={() => {}}
        onBell={() => {}}
      />,
    );
    const joined = allText(r.root);
    expect(joined).toMatch(/Level 1 –\s+Week 1/);
    expect(joined).toMatch(/Overall Progress/);
    expect(joined).toMatch(/Today/);
    expect(joined).toMatch(/Completed/);
    expect(joined).toMatch(/Open day/);
    expect(joined).toMatch(/Add to Calendar/);
    expect(joined).toMatch(/Next Week/);
    expectReadableFonts(r.root);

    const mon = r.root
      .findAllByType(Pressable)
      .find((n: TestNode) => String(n.props.accessibilityLabel ?? '').startsWith('Mon Dec 7'));
    expect(mon).toBeTruthy();
    TestRenderer.act(() => mon!.props.onPress());
    expect(onDay).toHaveBeenCalledWith('2026-12-07');
    r.unmount();
  });
});
