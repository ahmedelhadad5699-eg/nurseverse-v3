/**
 * NurseVerse V3 — Code Blue vitals model + ECG waveform.
 *
 * A deliberately simple, deterministic teaching model — not a
 * physiological simulator and not clinically validated. It encodes
 * only widely taught qualitative relationships:
 * - ETCO2 rises with effective compressions, falls when they pause,
 *   and jumps abruptly when ROSC occurs.
 * - SpO2 has no reliable reading during arrest; it returns after ROSC.
 * - VF has no organised rate; PEA shows an organised rhythm with no
 *   pulse; ROSC shows sinus rhythm with a pulse.
 */

import { ecgTracePath } from '../utils/ecgWaveform';

export type Rhythm = 'vf' | 'pea' | 'sinus';
export type DisplayRhythm = 'no-monitor' | 'vf' | 'artifact' | 'pea' | 'sinus';

export interface Vitals {
  /** Internal perfusion index 0–100 (teaching model, not displayed raw). */
  perfusion: number;
  /** End-tidal CO2, mmHg. */
  etco2: number;
  /** SpO2 %; null = no reliable reading during arrest. */
  spo2: number | null;
  /** Displayed heart rate; null = no organised rate (VF / no monitor). */
  heartRate: number | null;
}

export const INITIAL_VITALS: Vitals = {
  perfusion: 18,
  etco2: 6,
  spo2: null,
  heartRate: null,
};

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export interface VitalsInput {
  rhythm: Rhythm;
  compressionsOn: boolean;
  ventilating: boolean;
  /** Seconds since last epinephrine dose, or null if none given. */
  secondsSinceEpinephrine: number | null;
}

/** Advance vitals by dt simulation-seconds. Pure and deterministic. */
export function tickVitals(vitals: Vitals, input: VitalsInput, dt: number): Vitals {
  if (dt <= 0) return vitals;
  const epiActive = input.secondsSinceEpinephrine !== null && input.secondsSinceEpinephrine < 180;

  let perfusion = vitals.perfusion;
  if (input.rhythm === 'sinus') {
    perfusion += (92 - perfusion) * Math.min(1, dt * 0.08);
  } else if (input.compressionsOn) {
    const cap = epiActive ? 88 : 78;
    perfusion += Math.min(cap - perfusion, dt * 2.4);
    if (perfusion > cap) perfusion = Math.max(cap, perfusion - dt * 0.5);
  } else {
    perfusion -= dt * 3.2;
  }
  perfusion = clamp(perfusion, 0, 100);

  let etco2Target: number;
  if (input.rhythm === 'sinus') etco2Target = 38;
  else if (input.compressionsOn) etco2Target = 8 + perfusion * 0.2 + (epiActive ? 2 : 0);
  else etco2Target = 4;
  const etco2 = clamp(vitals.etco2 + (etco2Target - vitals.etco2) * Math.min(1, dt * 0.25), 0, 60);

  let spo2: number | null = null;
  if (input.rhythm === 'sinus') {
    const target = input.ventilating ? 96 : 91;
    spo2 = clamp(
      (vitals.spo2 ?? 82) + (target - (vitals.spo2 ?? 82)) * Math.min(1, dt * 0.15),
      50,
      100,
    );
  }

  const heartRate = input.rhythm === 'sinus' ? 92 : input.rhythm === 'pea' ? 38 : null;

  return { perfusion, etco2, spo2, heartRate };
}

/**
 * Deterministic ECG trace as an SVG path. `phase` is seconds of
 * trace time; the screen advances it for a scrolling effect and
 * freezes it when reduced motion is on. Amplitude is normalised to
 * the given height; the trace is stylised for teaching rhythm
 * recognition, not a diagnostic ECG.
 */
export function ecgPath(
  display: DisplayRhythm,
  width: number,
  height: number,
  phase: number,
): string {
  const mid = height / 2;
  const amp = height * 0.42;
  // Organised rhythms use the shared normal-sinus P-QRS-T morphology
  // (src/utils/ecgWaveform.ts): rounded P, flat PR segment, small Q
  // dip, tall narrow R, S below baseline, flat ST segment, rounded
  // broader T. The previous Gaussian-sum complex leaked into the
  // PR/ST segments and its R tail swallowed the Q dip entirely.
  if (display === 'sinus' || display === 'pea') {
    return ecgTracePath({
      width,
      baselineY: mid,
      amplitude: amp,
      phaseSec: phase,
      // Sinus ~92/min with a narrow QRS; PEA slow (~38/min) wide complexes.
      periodSec: display === 'sinus' ? 60 / 92 : 60 / 38,
      secondsAcross: 6,
      qrsWidthSec: display === 'sinus' ? 0.09 : 0.16,
    });
  }
  const points: string[] = [];
  const step = 3;
  for (let x = 0; x <= width; x += step) {
    // 6 seconds of trace across the width.
    const t = phase + (x / width) * 6;
    let y: number;
    switch (display) {
      case 'no-monitor':
        y = 0;
        break;
      case 'vf':
        // Chaotic, irregular fibrillatory baseline — no QRS complexes.
        y =
          Math.sin(t * 23.7) * 0.45 +
          Math.sin(t * 37.3 + 1.7) * 0.32 +
          Math.sin(t * 11.1 + 0.6) * 0.38;
        y = clamp(y, -1, 1);
        break;
      case 'artifact':
        // Compression artifact at ~110/min.
        y = Math.sin(t * ((110 / 60) * Math.PI * 2)) * 0.85;
        break;
      default:
        y = 0;
        break;
    }
    points.push(`${x === 0 ? 'M' : 'L'}${x.toFixed(1)},${(mid - y * amp).toFixed(1)}`);
  }
  return points.join(' ');
}
