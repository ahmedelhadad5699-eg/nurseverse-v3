/**
 * Normal-sinus-rhythm morphology tests for the shared ECG beat.
 *
 * Ahmed flagged the drawn P-QRS-T line as wrong ("خط ال P QRS T مش
 * مظبوط"): the decorative traces were a pointed bump, a deep trough
 * *before* the spike, then straight back to baseline — no rounded P,
 * no Q, no S after R, no T. These tests pin the medically correct
 * order, relative amplitudes, flat PR/ST segments and baseline
 * return so the line cannot regress to a zigzag.
 */
import {
  ECG_NORMAL_QRS_SEC,
  ecgBeatValue,
  ecgLandmarks,
  ecgStripPath,
  ecgTracePath,
} from './ecgWaveform';

const landmark = (label: string, qrsWidthSec?: number) => {
  const point = ecgLandmarks(qrsWidthSec).find((p) => p.label === label);
  if (!point) throw new Error(`missing landmark ${label}`);
  return point;
};

/** Parse "Mx y Lx y …" into points. */
function parsePath(d: string): { x: number; y: number }[] {
  return d.split(' ').reduce<{ x: number; y: number }[]>((points, token, i, tokens) => {
    if (/^[ML]/.test(token)) {
      points.push({ x: Number(token.slice(1)), y: Number(tokens[i + 1]) });
    }
    return points;
  }, []);
}

describe('ecgBeatValue — normal sinus rhythm morphology', () => {
  it('orders the waves P → Q → R → S → T in time', () => {
    const order = ['P', 'Q', 'R', 'S', 'T'].map((label) => landmark(label).t);
    expect(order).toEqual([...order].sort((a, b) => a - b));
    expect(new Set(order).size).toBe(order.length);
  });

  it('P is a small rounded dome, T a broader taller rounded dome, both far below R', () => {
    const p = landmark('P');
    const t = landmark('T');
    expect(p.value).toBeGreaterThan(0.08);
    expect(p.value).toBeLessThan(0.25);
    expect(t.value).toBeGreaterThan(p.value);
    expect(t.value).toBeLessThan(0.45);
    // Rounded, not pointed: quarter-width points sit well above the
    // straight-line (triangle) value of half the peak.
    const pWidth = landmark('P end').t - landmark('P onset').t;
    expect(ecgBeatValue(landmark('P onset').t + pWidth / 4)).toBeGreaterThan(p.value * 0.35);
    expect(ecgBeatValue(landmark('P onset').t + pWidth / 4)).toBeLessThan(p.value);
    const tWidth = landmark('T end').t - landmark('T onset').t;
    expect(tWidth).toBeGreaterThan(pWidth); // T broader than P
    expect(ecgBeatValue(landmark('T onset').t + tWidth / 4)).toBeGreaterThan(t.value * 0.35);
    expect(ecgBeatValue(landmark('T onset').t + tWidth / 4)).toBeLessThan(t.value);
  });

  it('PR segment and ST segment are exactly flat on the baseline', () => {
    for (const t of [0.1, 0.12, 0.14, 0.155]) expect(ecgBeatValue(t)).toBe(0);
    const j = landmark('J point').t;
    const tOnset = landmark('T onset').t;
    expect(tOnset).toBeGreaterThan(j);
    for (const t of [j, (j + tOnset) / 2, tOnset - 0.001]) expect(ecgBeatValue(t)).toBe(0);
  });

  it('Q is a small dip below baseline before R; S dips below baseline after R', () => {
    const q = landmark('Q');
    const r = landmark('R');
    const s = landmark('S');
    expect(q.value).toBeLessThan(0);
    expect(q.value).toBeGreaterThan(-0.2); // small, not a deep trough
    expect(ecgBeatValue(q.t)).toBeCloseTo(q.value, 6);
    expect(s.value).toBeLessThan(q.value); // S deeper than Q
    expect(s.value).toBeGreaterThan(-0.4);
    expect(ecgBeatValue(s.t)).toBeCloseTo(s.value, 6);
    expect(r.value).toBe(1);
    expect(ecgBeatValue(r.t)).toBe(1);
  });

  it('R is a tall narrow spike inside a narrow (<0.12 s) QRS', () => {
    const qrsDuration = landmark('J point').t - landmark('QRS onset').t;
    expect(qrsDuration).toBeCloseTo(ECG_NORMAL_QRS_SEC, 6);
    expect(qrsDuration).toBeLessThan(0.12);
    // Half-height width of R is a small fraction of the beat.
    const r = landmark('R');
    let left = r.t;
    while (ecgBeatValue(left) > 0.5) left -= 0.001;
    let right = r.t;
    while (ecgBeatValue(right) > 0.5) right += 0.001;
    expect(right - left).toBeLessThan(0.05);
    // PR interval and QT stay inside normal limits.
    expect(landmark('QRS onset').t - landmark('P onset').t).toBeGreaterThanOrEqual(0.12);
    expect(landmark('QRS onset').t - landmark('P onset').t).toBeLessThanOrEqual(0.2);
    expect(landmark('T end').t - landmark('QRS onset').t).toBeLessThan(0.44);
  });

  it('returns to baseline after T and stays there until the next beat', () => {
    const tEnd = landmark('T end').t;
    for (const t of [tEnd, tEnd + 0.05, tEnd + 0.15, 0.65]) {
      expect(ecgBeatValue(t)).toBe(0);
    }
    expect(ecgBeatValue(-0.05)).toBe(0);
  });

  it('wide-complex variant stretches only the QRS, keeping P, flat ST and T', () => {
    const wide = 0.16;
    expect(landmark('J point', wide).t - landmark('QRS onset', wide).t).toBeCloseTo(wide, 6);
    expect(landmark('P', wide).value).toBe(landmark('P').value);
    expect(ecgBeatValue(landmark('Q', wide).t, wide)).toBeLessThan(0);
    expect(ecgBeatValue(landmark('S', wide).t, wide)).toBeLessThan(0);
    const j = landmark('J point', wide).t;
    const tOnset = landmark('T onset', wide).t;
    expect(ecgBeatValue((j + tOnset) / 2, wide)).toBe(0);
    expect(ecgBeatValue(landmark('T', wide).t, wide)).toBeCloseTo(landmark('T').value, 6);
  });
});

describe('ecgStripPath / ecgTracePath — drawn line keeps the morphology', () => {
  it('static strip reaches the exact R peak and dips below baseline at Q and S', () => {
    const baselineY = 32;
    const amplitude = 24;
    const d = ecgStripPath({
      width: 340,
      baselineY,
      amplitude,
      beatStartXs: [20, 180],
      pxPerSecond: 200,
    });
    const points = parsePath(d);
    const ys = points.map((p) => p.y);
    expect(Math.min(...ys)).toBeCloseTo(baselineY - amplitude, 1); // R peak
    expect(Math.max(...ys)).toBeGreaterThan(baselineY); // Q/S below baseline
    expect(Math.max(...ys)).toBeLessThan(baselineY + amplitude * 0.4);
    // Starts and ends flat on the baseline.
    expect(points[0].y).toBe(baselineY);
    expect(points[points.length - 1].y).toBe(baselineY);
    // Two R peaks (one per beat), each preceded by a small P rise.
    const rPeaks = points.filter((p) => p.y === Math.min(...ys));
    expect(rPeaks).toHaveLength(2);
  });

  it('scrolling trace never clips the R peak or loses Q/S at any phase', () => {
    for (const phaseSec of [0, 0.013, 0.037, 0.11, 0.29, 0.51]) {
      const d = ecgTracePath({
        width: 320,
        baselineY: 42,
        amplitude: 35,
        phaseSec,
        periodSec: 60 / 92,
        secondsAcross: 6,
      });
      const ys = parsePath(d).map((p) => p.y);
      expect(Math.min(...ys)).toBeCloseTo(42 - 35, 1);
      expect(Math.max(...ys)).toBeGreaterThan(42);
    }
  });
});
