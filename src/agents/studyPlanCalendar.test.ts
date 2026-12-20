import { buildStudyPlanIcs, studyPlanIcsFilename } from './studyPlanCalendar';
import type { WeekPlan } from './planAgent';

const plan = {
  weekOffset: 0,
  weekNumber: 2,
  weekStart: '2026-12-21',
  weekEnd: '2026-12-27',
  dateRangeLabel: 'Dec 21 – Dec 27',
  dateRangeLabelLong: 'Dec 21 – Dec 27, 2026',
  level: 1,
  levelName: 'Foundations',
  totalTasks: 1,
  doneTasks: 0,
  overallPct: 0,
  goals: [],
  maxWeeks: 3,
  days: [
    {
      date: '2026-12-21',
      weekday: 'Mon',
      dayNum: 21,
      monthShort: 'Dec',
      isToday: false,
      isPast: false,
      doneCount: 0,
      totalCount: 1,
      complete: false,
      tasks: [
        {
          id: 't1',
          kind: 'lesson',
          date: '2026-12-21',
          title: 'Vital signs, part 1',
          titleAr: 'العلامات الحيوية',
          subtitle: '',
          durationMin: 30,
          done: false,
          status: 'not-started',
        },
      ],
    },
    {
      date: '2026-12-22',
      weekday: 'Tue',
      dayNum: 22,
      monthShort: 'Dec',
      isToday: false,
      isPast: false,
      doneCount: 0,
      totalCount: 0,
      complete: false,
      tasks: [],
    },
  ],
} as WeekPlan;

describe('study plan calendar export', () => {
  it('builds one all-day event per planned day with reminder', () => {
    const ics = buildStudyPlanIcs(plan, new Date('2026-12-18T00:00:00Z'));
    expect(ics).toContain('BEGIN:VCALENDAR');
    expect(ics.match(/BEGIN:VEVENT/g)).toHaveLength(1);
    expect(ics).toContain('DTSTART;VALUE=DATE:20261221');
    expect(ics).toContain('DTEND;VALUE=DATE:20261222');
    expect(ics).toContain('TRIGGER:PT9H');
    expect(ics).toContain('Vital signs\\, part 1');
    expect(ics).toContain('العلامات الحيوية');
  });
  it('folds long Arabic lines within 75 UTF-8 octets (RFC 5545)', () => {
    const longAr =
      'رعاية المريض في وحدة العناية المركزة وتقييم العلامات الحيوية والتنفس والدورة الدموية بشكل كامل ودقيق';
    const p = {
      ...plan,
      days: [{ ...plan.days[0], tasks: [{ ...plan.days[0].tasks[0], titleAr: longAr }] }],
    } as WeekPlan;
    const ics = buildStudyPlanIcs(p, new Date('2026-12-18T00:00:00Z'));
    const enc = new TextEncoder();
    for (const line of ics.split('\r\n')) {
      expect(enc.encode(line).length).toBeLessThanOrEqual(75);
    }
    // Unfolding (removing CRLF + leading space) restores the full title.
    expect(ics.replace(/\r\n /g, '')).toContain(longAr);
  });
  it('names the file by week and start date', () => {
    expect(studyPlanIcsFilename(plan)).toBe('nurseverse-study-plan-week-2-2026-12-21.ics');
  });
});
