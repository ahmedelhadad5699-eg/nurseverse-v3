import { dayRows, lessonRows, mergeActivityDays, mergeLessonIds } from './progressSync';

describe('lessonRows', () => {
  it('drops blanks and duplicates and keeps the order', () => {
    const rows = lessonRows('user-1', ['L1', ' L2 ', 'L1', '', '  ']);
    expect(rows).toEqual([
      { user_id: 'user-1', lesson_id: 'L1', completed_at: null },
      { user_id: 'user-1', lesson_id: 'L2', completed_at: null },
    ]);
  });

  it('stamps a completion time when one is given', () => {
    const rows = lessonRows('user-1', ['L1'], '2026-12-04T08:00:00.000Z');
    expect(rows[0].completed_at).toBe('2026-12-04T08:00:00.000Z');
  });
});

describe('dayRows', () => {
  it('accepts only YYYY-MM-DD days and carries the lesson count', () => {
    const rows = dayRows('user-1', ['2026-12-04', '2026-12-04', '4 Dec', ''], { '2026-12-04': 3 });
    expect(rows).toEqual([{ user_id: 'user-1', day: '2026-12-04', lessons: 3, minutes: 0 }]);
  });
});

describe('mergeLessonIds', () => {
  it('keeps everything finished on either side', () => {
    expect(mergeLessonIds(['L1', 'L2'], ['L2', 'L3'])).toEqual(['L1', 'L2', 'L3']);
  });

  it('never un-finishes a lesson when the account has none', () => {
    expect(mergeLessonIds(['L1'], [])).toEqual(['L1']);
  });

  it('keeps the account progress on a fresh device', () => {
    expect(mergeLessonIds([], ['L9'])).toEqual(['L9']);
  });
});

describe('mergeActivityDays', () => {
  it('unions and sorts the days', () => {
    expect(mergeActivityDays(['2026-12-02'], ['2026-12-01'])).toEqual(['2026-12-01', '2026-12-02']);
  });
});
