/**
 * NurseVerse V3 — normal-sinus-rhythm ECG beat morphology (shared).
 *
 * One source of truth for every ECG line in the app (live-pulse home
 * motif, hero band, Code Blue monitor) so the trace a learner sees
 * decoratively is the same P-QRS-T shape they are taught to read.
 * Pure functions, no React, no colours — callers stroke the path with
 * the locked identity cyan (`COLORS.cyan`, #00E5FF on navy #04101F).
 *
 * Morphology (lead-II style, amplitude normalised so R = 1, baseline
 * = 0, time in seconds from P-wave onset). Intervals/amplitudes sit
 * inside textbook normal limits:
 *
 *   P wave     0.00–0.10 s  small rounded dome, peak 0.14 at 0.05 s
 *                           (P < 0.12 s wide, < 0.25 mV vs ~1 mV R)
 *   PR segment 0.10–0.16 s  flat on the baseline
 *                           (PR interval 0.16 s; normal 0.12–0.20 s)
 *   Q wave     small dip to −0.10 just before R
 *   R wave     tall narrow spike to 1.00
 *   S wave     dip to −0.22 below the baseline after R
 *   QRS total  0.16–0.25 s  = 0.09 s (normal < 0.12 s)
 *   ST segment 0.25–0.34 s  flat, back on the baseline (J point)
 *   T wave     0.34–0.50 s  rounded dome, peak 0.28 at 0.42 s —
 *                           broader and taller than P, far below R
 *   TP segment after 0.50 s flat baseline until the next beat
 *                           (QT = 0.34 s; normal < ~0.44 s)
 *
 * The beat is piecewise-defined rather than a sum of Gaussians: a
 * Gaussian sum leaks tails into the PR/ST segments (they never sit
 * flat) and the R tail swallows the Q dip entirely, so the drawn
 * line showed a pointed bump, a trough *before* the spike and no
 * S or T at all. Piecewise segments guarantee flat PR/ST, a real Q
 * dip before R and a real S dip after it.
 */

export interface EcgLandmark {
  /** Short clinical label: 'P' | 'Q' | 'R' | 'S' | 'T' | segment ends. */
  label: string;
  /** Seconds from P-wave onset. */
  t: number;
  /** Normalised amplitude (R = 1, baseline = 0, below baseline < 0). */
  value: number;
}

/** Normal narrow QRS duration, seconds. */
export const ECG_NORMAL_QRS_SEC = 0.09;

const P_ONSET = 0;
const P_PEAK_T = 0.05;
const P_END = 0.1;
const P_AMP = 0.14;
const QRS_ONSET = 0.16; // PR interval 0.16 s, PR segment 0.06 s flat
const Q_AMP = -0.1;
const R_AMP = 1;
const S_AMP = -0.22;
const ST_SEC = 0.09; // flat ST segment before the T wave rises
const T_WIDTH = 0.16; // broader than the 0.10 s P wave
const T_AMP = 0.28;

/**
 * Landmark times/values for one beat. `qrsWidthSec` stretches only
 * the QRS complex (e.g. 0.16 s for a wide-complex PEA trace); the
 * P wave, PR segment, flat ST segment and T wave keep their normal
 * shape and shift later by the extra QRS width.
 */
export function ecgLandmarks(qrsWidthSec: number = ECG_NORMAL_QRS_SEC): EcgLandmark[] {
  const w = Math.max(0.04, qrsWidthSec);
  const qT = QRS_ONSET + w * (0.015 / ECG_NORMAL_QRS_SEC);
  const rT = QRS_ONSET + w * (0.045 / ECG_NORMAL_QRS_SEC);
  const sT = QRS_ONSET + w * (0.075 / ECG_NORMAL_QRS_SEC);
  const jT = QRS_ONSET + w;
  const tOnset = jT + ST_SEC;
  return [
    { label: 'P onset', t: P_ONSET, value: 0 },
    { label: 'P', t: P_PEAK_T, value: P_AMP },
    { label: 'P end', t: P_END, value: 0 },
    { label: 'QRS onset', t: QRS_ONSET, value: 0 },
    { label: 'Q', t: qT, value: Q_AMP },
    { label: 'R', t: rT, value: R_AMP },
    { label: 'S', t: sT, value: S_AMP },
    { label: 'J point', t: jT, value: 0 },
    { label: 'T onset', t: tOnset, value: 0 },
    { label: 'T', t: tOnset + T_WIDTH / 2, value: T_AMP },
    { label: 'T end', t: tOnset + T_WIDTH, value: 0 },
  ];
}

/** Raised-cosine dome: 0 at both ends, `amp` at the centre, rounded. */
function dome(t: number, onset: number, width: number, amp: number): number {
  const phase = (t - onset) / width;
  if (phase <= 0 || phase >= 1) return 0;
  return amp * 0.5 * (1 - Math.cos(2 * Math.PI * phase));
}

/** Straight line between two landmarks (the sharp QRS limbs). */
function limb(t: number, t0: number, v0: number, t1: number, v1: number): number {
  return v0 + ((v1 - v0) * (t - t0)) / (t1 - t0);
}

/**
 * Normalised ECG amplitude `beatT` seconds after P-wave onset.
 * Exactly 0 on the PR segment, ST segment and TP baseline.
 */
export function ecgBeatValue(beatT: number, qrsWidthSec: number = ECG_NORMAL_QRS_SEC): number {
  const lm = ecgLandmarks(qrsWidthSec);
  const at = (label: string) => lm.find((point) => point.label === label) as EcgLandmark;
  const qrsOnset = at('QRS onset');
  const q = at('Q');
  const r = at('R');
  const s = at('S');
  const j = at('J point');
  const tOnset = at('T onset');

  if (beatT < P_ONSET) return 0;
  if (beatT < P_END) return dome(beatT, P_ONSET, P_END - P_ONSET, P_AMP);
  if (beatT < qrsOnset.t) return 0; // PR segment — flat
  if (beatT < q.t) return limb(beatT, qrsOnset.t, 0, q.t, q.value);
  if (beatT < r.t) return limb(beatT, q.t, q.value, r.t, r.value);
  if (beatT < s.t) return limb(beatT, r.t, r.value, s.t, s.value);
  if (beatT < j.t) return limb(beatT, s.t, s.value, j.t, 0);
  if (beatT < tOnset.t) return 0; // ST segment — flat on baseline
  if (beatT < tOnset.t + T_WIDTH) return dome(beatT, tOnset.t, T_WIDTH, T_AMP);
  return 0; // TP baseline until the next beat
}

const fmt = (n: number) => Number(n.toFixed(2)).toString();

function pathFromSamples(
  samples: { x: number; value: number }[],
  baselineY: number,
  amplitude: number,
): string {
  return samples
    .map(
      (sample, i) =>
        `${i === 0 ? 'M' : 'L'}${fmt(sample.x)} ${fmt(baselineY - sample.value * amplitude)}`,
    )
    .join(' ');
}

export interface EcgStripOptions {
  /** Total strip width in SVG units. */
  width: number;
  /** Y of the isoelectric baseline. */
  baselineY: number;
  /** SVG units from baseline to R peak. */
  amplitude: number;
  /** X position of each beat's P-wave onset. */
  beatStartXs: number[];
  /** Horizontal time scale, SVG units per second. */
  pxPerSecond: number;
  qrsWidthSec?: number;
}

/**
 * Static strip with whole beats placed at given x positions (home
 * motif, hero band). Landmark x positions are always sampled, so the
 * Q dip, R peak and S dip land exactly even between pixel steps.
 */
export function ecgStripPath(options: EcgStripOptions): string {
  const { width, baselineY, amplitude, beatStartXs, pxPerSecond } = options;
  const qrsWidthSec = options.qrsWidthSec ?? ECG_NORMAL_QRS_SEC;
  const xs = new Set<number>([0, width]);
  for (let x = 0; x <= width; x += 2) xs.add(x);
  for (const startX of beatStartXs) {
    for (const point of ecgLandmarks(qrsWidthSec)) {
      const x = startX + point.t * pxPerSecond;
      if (x >= 0 && x <= width) xs.add(x);
    }
  }
  const samples = [...xs]
    .sort((a, b) => a - b)
    .map((x) => {
      let value = 0;
      for (const startX of beatStartXs) {
        value += ecgBeatValue((x - startX) / pxPerSecond, qrsWidthSec);
      }
      return { x, value };
    });
  return pathFromSamples(samples, baselineY, amplitude);
}

export interface EcgTraceOptions {
  width: number;
  baselineY: number;
  amplitude: number;
  /** Seconds of trace time already scrolled past the left edge. */
  phaseSec: number;
  /** Seconds per beat (60 / rate). */
  periodSec: number;
  /** Seconds of trace shown across the width. */
  secondsAcross: number;
  qrsWidthSec?: number;
}

/**
 * Scrolling monitor trace. Samples every pixel plus every landmark
 * of every beat in view, so the narrow QRS (0.09 s) is never aliased
 * away or clipped by the sampling grid at any scroll phase.
 */
export function ecgTracePath(options: EcgTraceOptions): string {
  const { width, baselineY, amplitude, phaseSec, periodSec, secondsAcross } = options;
  const qrsWidthSec = options.qrsWidthSec ?? ECG_NORMAL_QRS_SEC;
  const pxPerSecond = width / secondsAcross;
  const xs = new Set<number>([0, width]);
  for (let x = 0; x <= width; x += 1) xs.add(x);
  const firstBeat = Math.floor(phaseSec / periodSec) - 1;
  const lastBeat = Math.ceil((phaseSec + secondsAcross) / periodSec) + 1;
  for (let beat = firstBeat; beat <= lastBeat; beat += 1) {
    const beatStartSec = beat * periodSec;
    for (const point of ecgLandmarks(qrsWidthSec)) {
      const x = (beatStartSec + point.t - phaseSec) * pxPerSecond;
      if (x >= 0 && x <= width) xs.add(x);
    }
  }
  const samples = [...xs]
    .sort((a, b) => a - b)
    .map((x) => {
      const t = phaseSec + x / pxPerSecond;
      const beatT = ((t % periodSec) + periodSec) % periodSec;
      return { x, value: ecgBeatValue(beatT, qrsWidthSec) };
    });
  return pathFromSamples(samples, baselineY, amplitude);
}
