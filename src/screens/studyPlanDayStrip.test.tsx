/**
 * Study Plan day strip, loading and empty states. Fixture values are test
 * data only; the screen itself always reads the learner's real plan.
 */
import React from 'react';
// @ts-expect-error — react-test-renderer has no bundled type declarations.
import TestRenderer from 'react-test-renderer';
import type { TestRendererHandle } from '../test-utils/testTypes';
import StudyPlanSchedule from './StudyPlanSchedule';
import type { StudyPlanScheduleProps } from './StudyPlanSchedule';
import type { WeekDayPlan, WeekPlan } from '../agents/planAgent';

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

const WEEK: WeekDayPlan[] = [
  day({ isToday: true, totalCount: 2, doneCount: 1 }),
  day({ date: '2026-12-08', weekday: 'Tue', dayNum: 8, totalCount: 1 }),
  day({ date: '2026-12-09', weekday: 'Wed', dayNum: 9 }),
  day({ date: '2026-12-10', weekday: 'Thu', dayNum: 10 }),
  day({ date: '2026-12-11', weekday: 'Fri', dayNum: 11 }),
  day({ date: '2026-12-12', weekday: 'Sat', dayNum: 12 }),
  day({ date: '2026-12-13', weekday: 'Sun', dayNum: 13 }),
];

const plan = (days: WeekDayPlan[]): WeekPlan => ({
  weekOffset: 0,
  weekNumber: 1,
  weekStart: '2026-12-07',
  weekEnd: '2026-12-13',
  dateRangeLabel: 'Dec 7 – Dec 13',
  dateRangeLabelLong: 'Dec 7 – Dec 13, 2026',
  level: 1,
  levelName: 'Foundations',
  days,
  totalTasks: days.reduce((s, d) => s + d.totalCount, 0),
  doneTasks: days.reduce((s, d) => s + d.doneCount, 0),
  overallPct: 0,
  goals: [],
  maxWeeks: 4,
});

function props(over: Partial<StudyPlanScheduleProps> = {}): StudyPlanScheduleProps {
  const days = WEEK;
  return {
    plan: plan(days),
    selectedDay: days[0],
    todayDay: days[0],
    upcoming: [],
    banner: { title: 'On Track', sub: 'Keep going.' },
    stats: { studyDays: 1, lessons: 0, tests: 0, streak: 0 },
    onSelectDate: jest.fn(),
    onOpenTask: jest.fn(),
    onBack: jest.fn(),
    onBell: jest.fn(),
    onWeekView: jest.fn(),
    dayLabel: (d: string) => d,
    taskActionLabel: () => 'Start',
    ...over,
  };
}

function render(element: React.ReactElement) {
  let renderer: TestRendererHandle | null = null;
  TestRenderer.act(() => {
    renderer = TestRenderer.create(element);
  });
  return renderer as unknown as TestRendererHandle;
}

function texts(r: TestRendererHandle): string {
  return r.root
    .findAll(() => true)
    .flatMap((n: { props: { children?: unknown } }) =>
      typeof n.props.children === 'string' ? [n.props.children] : [],
    )
    .join(' | ');
}

describe('Study Plan day strip', () => {
  it('shows seven day chips with status in words and marks today', () => {
    const r = render(<StudyPlanSchedule {...props()} />);
    const chips = r.root.findAll(
      (n: { props: { accessibilityLabel?: unknown; onPress?: unknown } }) =>
        typeof n.props.accessibilityLabel === 'string' &&
        typeof n.props.onPress === 'function' &&
        /, (today|\d+ of \d+ done|Completed|No tasks)/.test(n.props.accessibilityLabel as string),
    );
    const labels = chips.map(
      (c: { props: { accessibilityLabel: string } }) => c.props.accessibilityLabel,
    );
    expect(labels.length).toBeGreaterThanOrEqual(7);
    expect(labels.some((l: string) => l.startsWith('Mon Dec 7, today, 1 of 2 done'))).toBe(true);
    expect(labels.some((l: string) => l.startsWith('Tue Dec 8'))).toBe(true);
  });

  it('calls onSelectDate with the tapped day', () => {
    const p = props();
    const r = render(<StudyPlanSchedule {...p} />);
    const tue = r.root.findAll(
      (n: { props: { accessibilityLabel?: unknown; onPress?: unknown } }) =>
        typeof n.props.accessibilityLabel === 'string' &&
        (n.props.accessibilityLabel as string).startsWith('Tue Dec 8') &&
        typeof n.props.onPress === 'function',
    )[0];
    TestRenderer.act(() => {
      (tue.props.onPress as () => void)();
    });
    expect(p.onSelectDate).toHaveBeenCalledWith('2026-12-08');
  });

  it('shows a loading card instead of the plan while progress loads', () => {
    const r = render(<StudyPlanSchedule {...props({ loading: true })} />);
    const all = texts(r);
    expect(all).toContain('Loading your study plan');
    const chips = r.root.findAll(
      (n: { props: { accessibilityLabel?: unknown } }) =>
        n.props.accessibilityLabel === 'Day strip',
    );
    expect(chips.length).toBe(0);
  });

  it('shows an empty-week message when nothing is scheduled', () => {
    const empty = WEEK.map((d) => ({ ...d, totalCount: 0, doneCount: 0, tasks: [] }));
    const r = render(
      <StudyPlanSchedule
        {...props({ plan: plan(empty), selectedDay: empty[0], todayDay: empty[0] })}
      />,
    );
    expect(texts(r)).toContain('Nothing is scheduled this week yet.');
  });
});
