import type { WeekPlan } from './planAgent';

/** Real calendar export for the learner's actual weekly study plan. */
function esc(s: string): string {
  return s
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');
}
function fold(line: string): string {
  // RFC 5545: content lines SHOULD NOT exceed 75 octets. Arabic titles are
  // 2 bytes per character in UTF-8, so fold by encoded byte length (never
  // splitting a multi-byte character), not by character count.
  const encoder = new TextEncoder();
  const out: string[] = [];
  let current = '';
  let currentBytes = 0;
  for (const ch of line) {
    const chBytes = encoder.encode(ch).length;
    const limit = out.length === 0 ? 73 : 72; // continuation lines gain a leading space
    if (currentBytes + chBytes > limit && current) {
      out.push(current);
      current = ch;
      currentBytes = chBytes;
    } else {
      current += ch;
      currentBytes += chBytes;
    }
  }
  out.push(current);
  return out.map((part, i) => (i === 0 ? part : ` ${part}`)).join('\r\n');
}
function stamp(d: Date): string {
  return d
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}/, '');
}
function nextDay(date: string): string {
  const d = new Date(`${date}T00:00:00.000Z`);
  d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10).replace(/-/g, '');
}

export function buildStudyPlanIcs(plan: WeekPlan, now: Date = new Date()): string {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//NurseVerse V3//Study Plan//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    `X-WR-CALNAME:${esc(`NurseVerse Study Plan - Week ${plan.weekNumber}`)}`,
  ];
  for (const day of plan.days) {
    if (!day.tasks.length) continue;
    const total = day.tasks.reduce((sum, t) => sum + t.durationMin, 0);
    const details = day.tasks
      .map(
        (t, i) =>
          `${i + 1}. ${t.title}${t.titleAr ? ` / ${t.titleAr}` : ''} (${t.durationMin} min)${t.done ? ' - done' : ''}`,
      )
      .join('\n');
    lines.push(
      'BEGIN:VEVENT',
      `UID:nurseverse-study-${day.date}-week-${plan.weekNumber}@nurseverse.local`,
      `DTSTAMP:${stamp(now)}`,
      `DTSTART;VALUE=DATE:${day.date.replace(/-/g, '')}`,
      `DTEND;VALUE=DATE:${nextDay(day.date)}`,
      `SUMMARY:${esc(`NurseVerse study - ${day.tasks.length} task${day.tasks.length === 1 ? '' : 's'} (${total} min)`)}`,
      `DESCRIPTION:${esc(`${details}\n\nOpen NurseVerse to study.\nافتح NurseVerse للمذاكرة.`)}`,
      'STATUS:CONFIRMED',
      'BEGIN:VALARM',
      'ACTION:DISPLAY',
      `DESCRIPTION:${esc('NurseVerse study time / وقت مذاكرة NurseVerse')}`,
      'TRIGGER:PT9H',
      'END:VALARM',
      'END:VEVENT',
    );
  }
  lines.push('END:VCALENDAR');
  return `${lines.map(fold).join('\r\n')}\r\n`;
}

export function studyPlanIcsFilename(plan: WeekPlan): string {
  return `nurseverse-study-plan-week-${plan.weekNumber}-${plan.weekStart}.ics`;
}

export type DeliverStudyPlanResult =
  | { ok: true; method: 'download' | 'share-sheet'; filename: string; events: number }
  | { ok: false; filename: string; events: number; message: string };

export async function deliverStudyPlanIcs(plan: WeekPlan): Promise<DeliverStudyPlanResult> {
  const events = plan.days.filter((d) => d.tasks.length).length;
  const filename = studyPlanIcsFilename(plan);
  if (!events)
    return { ok: false, filename, events, message: 'No study tasks are planned this week yet.' };
  const ics = buildStudyPlanIcs(plan);
  const doc = (globalThis as { document?: Document }).document;
  if (doc && typeof URL !== 'undefined' && typeof Blob !== 'undefined') {
    try {
      const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
      try {
        const a = doc.createElement('a');
        a.href = url;
        a.download = filename;
        doc.body.appendChild(a);
        a.click();
        a.remove();
      } finally {
        URL.revokeObjectURL(url);
      }
      return { ok: true, method: 'download', filename, events };
    } catch {
      return {
        ok: false,
        filename,
        events,
        message: 'The calendar file could not be downloaded here.',
      };
    }
  }
  try {
    const { Share } = require('react-native') as typeof import('react-native');
    const result = await Share.share({ title: filename, message: ics });
    if (result.action === Share.dismissedAction) {
      return { ok: false, filename, events, message: 'Sharing was dismissed — nothing was sent.' };
    }
    return { ok: true, method: 'share-sheet', filename, events };
  } catch {
    return { ok: false, filename, events, message: 'The calendar file could not be shared here.' };
  }
}
