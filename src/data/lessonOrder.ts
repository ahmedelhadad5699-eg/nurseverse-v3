/**
 * Lesson order inside each level.
 *
 * The generated curriculum lessons (NV-Lxx-nnn) are already written in teaching
 * order, so their relative order is kept. The 40 older hand-written lessons were
 * appended without a position, so they are placed here:
 *  - ANCHORS puts a lesson right after the lesson it builds on.
 *  - Any other older lesson goes before the level's closing lessons.
 *  - "Clinical Integration..." and "...Review, Exam Preparation..." lessons
 *    always come last.
 * Nothing is added, removed or moved between levels.
 */
type L = { id: string; level: number; title: string };

/** older lesson id -> id of the lesson it follows (same level) */
const ANCHORS: Record<string, string> = {
  'found-02': 'NV-L01-004', // vital signs basics after the professional roles block
  'cardio-01': 'NV-L04-010', // cardiac assessment after auscultating heart sounds
  'cardio-02': 'cardio-01', // ECG after cardiac assessment
  'cardio-03': 'NV-L04-030', // cardiac emergencies after early warning scores
  'pharm-01': 'NV-L05-029', // drug safety before IV and oxygen therapy
};
/** Older lessons listed in teaching order where an explicit order is needed */
const TAIL_ORDER = ['emerg-01', 'crit-01', 'emerg-02', 'crit-03', 'crit-02', 'icu-01', 'icu-02'];

const isCapstone = (t: string) => /^Clinical Integration and Case Synthesis/.test(t) || /Review, Exam Preparation/.test(t);

export function orderLessons<T extends L>(all: T[]): T[] {
  const byLevel = new Map<number, T[]>();
  for (const l of all) byLevel.set(l.level, [...(byLevel.get(l.level) ?? []), l]);
  const out: T[] = [];
  for (const level of [...byLevel.keys()].sort((a, b) => a - b)) {
    const items = byLevel.get(level)!;
    const isNv = (l: T) => /^NV-L\d\d-\d+$/.test(l.id);
    const nv = items.filter(isNv);
    const old = items.filter((l) => !isNv(l));
    const lead = old.filter((l) => l.id === 'found-01' || l.id === 'anat-01' || l.id === 'micro-01' || l.id === 'micro-02' || l.id === 'anat-02');
    const anchored = old.filter((l) => ANCHORS[l.id]);
    const loose = old.filter((l) => !lead.includes(l) && !ANCHORS[l.id]);
    loose.sort((a, b) => {
      const ia = TAIL_ORDER.indexOf(a.id), ib = TAIL_ORDER.indexOf(b.id);
      return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
    });
    const body = nv.filter((l) => !isCapstone(l.title));
    const caps = nv.filter((l) => isCapstone(l.title));
    const seq: T[] = [...lead, ...body];
    // anchored lessons, resolved in passes so a chain (cardio-02 after cardio-01) works
    let pending = [...anchored];
    for (let guard = 0; pending.length && guard < 5; guard++) {
      const rest: T[] = [];
      for (const l of pending) {
        const at = seq.findIndex((x) => x.id === ANCHORS[l.id]);
        if (at < 0) rest.push(l);
        else seq.splice(at + 1, 0, l);
      }
      pending = rest;
    }
    seq.push(...pending, ...loose, ...caps);
    out.push(...seq);
  }
  return out;
}

/** 1-based position of a lesson inside its level, for display */
export function buildLessonNumbers(ordered: L[]): Map<string, number> {
  const n = new Map<string, number>(); const c = new Map<number, number>();
  for (const l of ordered) { const k = (c.get(l.level) ?? 0) + 1; c.set(l.level, k); n.set(l.id, k); }
  return n;
}
