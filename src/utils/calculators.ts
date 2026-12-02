/**
 * NurseVerse V3 — Clinical calculators.
 *
 * Pure, unit-testable functions. No UI imports, no React.
 * Every function validates its inputs and returns `null` for
 * invalid, negative, zero (where not meaningful) or out-of-range
 * values. Results are rounded to 1–2 decimals.
 */

/** Round to 1 decimal place. */
function round1(n: number): number {
  return Math.round(n * 10) / 10;
}

/** Round to 2 decimal places. */
function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

/** True when `n` is a finite number greater than zero. */
function isPositive(n: number): boolean {
  return typeof n === 'number' && Number.isFinite(n) && n > 0;
}

/** True when `n` is a finite number (zero allowed). */
function isFiniteNumber(n: number): boolean {
  return typeof n === 'number' && Number.isFinite(n);
}

/**
 * IV drip rate.
 * Formula: (volume mL × drop factor gtt/mL) ÷ time (min).
 * Normal: depends on the prescription; commonly 20–125 gtt/min.
 */
export function ivDripRate(
  volumeMl: number,
  timeMin: number,
  dropFactor: number,
): number | null {
  if (!isPositive(volumeMl) || !isPositive(timeMin) || !isPositive(dropFactor)) {
    return null;
  }
  return round1((volumeMl * dropFactor) / timeMin);
}

/**
 * IV infusion rate in mL/hr.
 * Formula: volume (mL) ÷ time (hr).
 * Normal: depends on the prescription; commonly 75–125 mL/hr maintenance.
 */
export function ivDripRateMlPerHr(volumeMl: number, timeHours: number): number | null {
  if (!isPositive(volumeMl) || !isPositive(timeHours)) {
    return null;
  }
  return round1(volumeMl / timeHours);
}

export type BmiCategory = 'Underweight' | 'Normal' | 'Overweight' | 'Obese';

export interface BmiResult {
  value: number;
  category: BmiCategory;
}

/**
 * Body mass index.
 * Formula: weight (kg) ÷ height (m)².
 * Normal range: 18.5–24.9 kg/m² (Underweight <18.5, Overweight 25–29.9,
 * Obese ≥30).
 */
export function bmi(weightKg: number, heightCm: number): BmiResult | null {
  if (!isPositive(weightKg) || !isPositive(heightCm)) {
    return null;
  }
  const heightM = heightCm / 100;
  const value = round1(weightKg / (heightM * heightM));
  const category: BmiCategory =
    value < 18.5 ? 'Underweight' : value < 25 ? 'Normal' : value < 30 ? 'Overweight' : 'Obese';
  return { value, category };
}

export type GcsSeverity = 'Mild (13–15)' | 'Moderate (9–12)' | 'Severe (3–8)';

export interface GcsResult {
  total: number;
  severity: GcsSeverity;
}

/**
 * Glasgow Coma Scale.
 * Formula: Eye (1–4) + Verbal (1–5) + Motor (1–6) = 3–15.
 * Normal: 15. Mild 13–15, Moderate 9–12, Severe 3–8.
 */
export function gcs(eye: number, verbal: number, motor: number): GcsResult | null {
  const valid = (n: number, min: number, max: number): boolean =>
    Number.isInteger(n) && n >= min && n <= max;
  if (!valid(eye, 1, 4) || !valid(verbal, 1, 5) || !valid(motor, 1, 6)) {
    return null;
  }
  const total = eye + verbal + motor;
  const severity: GcsSeverity =
    total >= 13 ? 'Mild (13–15)' : total >= 9 ? 'Moderate (9–12)' : 'Severe (3–8)';
  return { total, severity };
}

/**
 * Anion gap.
 * Formula: Na⁺ − (Cl⁻ + HCO₃⁻), in mEq/L.
 * Normal range: 8–12 mEq/L. High gap suggests metabolic acidosis
 * (e.g. DKA, lactic acidosis, renal failure).
 */
export function anionGap(na: number, cl: number, hco3: number): number | null {
  if (!isFiniteNumber(na) || !isFiniteNumber(cl) || !isFiniteNumber(hco3)) {
    return null;
  }
  if (na < 0 || cl < 0 || hco3 < 0) {
    return null;
  }
  return round1(na - (cl + hco3));
}

/**
 * Creatinine clearance (Cockcroft–Gault).
 * Formula: ((140 − age) × weight kg) ÷ (72 × serum creatinine mg/dL),
 * × 0.85 if female.
 * Normal range: ~90–120 mL/min (declines with age).
 */
export function creatinineClearance(
  age: number,
  weightKg: number,
  serumCr: number,
  isFemale: boolean,
): number | null {
  if (!isPositive(age) || age >= 140 || !isPositive(weightKg) || !isPositive(serumCr)) {
    return null;
  }
  const crCl = ((140 - age) * weightKg) / (72 * serumCr);
  return round1(isFemale ? crCl * 0.85 : crCl);
}

/**
 * Daily maintenance fluids (4-2-1 rule, Holliday–Segar).
 * Formula (per hour): 4 mL/kg for the first 10 kg + 2 mL/kg for the
 * next 10 kg + 1 mL/kg for each kg above 20 kg; × 24 for mL/day.
 * Normal: e.g. 70 kg adult ≈ 2,500 mL/day.
 */
export function maintenanceFluids(weightKg: number): number | null {
  if (!isPositive(weightKg)) {
    return null;
  }
  const perHour =
    4 * Math.min(weightKg, 10) +
    2 * Math.min(Math.max(weightKg - 10, 0), 10) +
    1 * Math.max(weightKg - 20, 0);
  return Math.round(perHour * 24);
}

/**
 * Mean arterial pressure.
 * Formula: (SBP + 2 × DBP) ÷ 3.
 * Normal range: 70–100 mmHg; ≥65 mmHg needed for organ perfusion.
 */
export function map(sbp: number, dbp: number): number | null {
  if (!isPositive(sbp) || !isPositive(dbp) || dbp > sbp) {
    return null;
  }
  return round1((sbp + 2 * dbp) / 3);
}

/**
 * Albumin-corrected calcium.
 * Formula: measured Ca (mg/dL) + 0.8 × (4.0 − albumin g/dL).
 * Normal range: 8.5–10.5 mg/dL.
 */
export function correctedCalcium(measuredCa: number, albumin: number): number | null {
  if (!isPositive(measuredCa) || !isPositive(albumin)) {
    return null;
  }
  return round2(measuredCa + 0.8 * (4 - albumin));
}

export interface ParklandResult {
  /** Total crystalloid volume for the first 24 hours (mL). */
  totalMl24h: number;
  /** Volume to give in the first 8 hours post-burn (mL) — half the total. */
  first8h: number;
}

/**
 * Parkland burn resuscitation formula.
 * Formula: 4 mL × weight (kg) × %TBSA burned (lactated Ringer's).
 * Half the total is given in the first 8 hours post-burn, the rest
 * over the next 16 hours.
 */
export function parkland(weightKg: number, tbsaPercent: number): ParklandResult | null {
  if (!isPositive(weightKg) || !isPositive(tbsaPercent) || tbsaPercent > 100) {
    return null;
  }
  const totalMl24h = Math.round(4 * weightKg * tbsaPercent);
  return { totalMl24h, first8h: Math.round(totalMl24h / 2) };
}

/**
 * Ideal body weight (Devine formula).
 * Formula: men 50 kg + 2.3 kg per inch over 5 ft;
 * women 45.5 kg + 2.3 kg per inch over 5 ft.
 * Normal: compare with actual weight to guide drug dosing.
 */
export function idealBodyWeight(heightCm: number, isFemale: boolean): number | null {
  if (!isPositive(heightCm)) {
    return null;
  }
  const heightIn = heightCm / 2.54;
  const base = isFemale ? 45.5 : 50;
  return round1(base + 2.3 * (heightIn - 60));
}

/* ------------------------------------------------------------------ */
/* Calculator registry — drives the Tools/Calculator screens.          */
/* ------------------------------------------------------------------ */

export interface CalculatorInput {
  key: string;
  label: string;
  unit: string;
  placeholder: string;
}

export interface CalculatorComputeResult {
  value: string;
  detail?: string;
}

export interface CalculatorEntry {
  id: string;
  title: string;
  subtitle: string;
  inputs: CalculatorInput[];
  resultLabel: string;
  normalRange: string;
  formulaNote: string;
  compute: (inputs: Record<string, number>) => CalculatorComputeResult | null;
}

/** Read a numeric input; returns null when missing / not finite. */
function num(inputs: Record<string, number>, key: string): number | null {
  const v = inputs[key];
  return typeof v === 'number' && Number.isFinite(v) ? v : null;
}

/** Require all listed keys to be present numbers, else null. */
function requireNums(
  inputs: Record<string, number>,
  keys: string[],
): Record<string, number> | null {
  const out: Record<string, number> = {};
  for (const key of keys) {
    const v = num(inputs, key);
    if (v === null) {
      return null;
    }
    out[key] = v;
  }
  return out;
}

export const CALCULATORS: CalculatorEntry[] = [
  {
    id: 'iv-drip',
    title: 'IV Drip Rate',
    subtitle: 'Drops per minute for an IV infusion',
    inputs: [
      { key: 'volumeMl', label: 'Volume', unit: 'mL', placeholder: 'e.g. 1000' },
      { key: 'timeMin', label: 'Time', unit: 'min', placeholder: 'e.g. 480' },
      { key: 'dropFactor', label: 'Drop factor', unit: 'gtt/mL', placeholder: 'e.g. 20' },
    ],
    resultLabel: 'Drip rate',
    normalRange: 'Depends on prescription (commonly 20–125 gtt/min)',
    formulaNote: '(Volume mL × drop factor) ÷ time (min)',
    compute: (inputs) => {
      const v = requireNums(inputs, ['volumeMl', 'timeMin', 'dropFactor']);
      if (!v) return null;
      const result = ivDripRate(v.volumeMl, v.timeMin, v.dropFactor);
      if (result === null) return null;
      const mlPerHr = ivDripRateMlPerHr(v.volumeMl, v.timeMin / 60);
      return {
        value: `${result} gtt/min`,
        detail: mlPerHr !== null ? `≈ ${mlPerHr} mL/hr` : undefined,
      };
    },
  },
  {
    id: 'bmi',
    title: 'BMI',
    subtitle: 'Body mass index and weight category',
    inputs: [
      { key: 'weightKg', label: 'Weight', unit: 'kg', placeholder: 'e.g. 70' },
      { key: 'heightCm', label: 'Height', unit: 'cm', placeholder: 'e.g. 175' },
    ],
    resultLabel: 'BMI',
    normalRange: '18.5–24.9 kg/m²',
    formulaNote: 'Weight (kg) ÷ height (m)²',
    compute: (inputs) => {
      const v = requireNums(inputs, ['weightKg', 'heightCm']);
      if (!v) return null;
      const result = bmi(v.weightKg, v.heightCm);
      if (result === null) return null;
      return { value: `${result.value} kg/m²`, detail: result.category };
    },
  },
  {
    id: 'gcs',
    title: 'Glasgow Coma Scale',
    subtitle: 'Level of consciousness score (3–15)',
    inputs: [
      { key: 'eye', label: 'Eye response', unit: '1–4', placeholder: '1–4' },
      { key: 'verbal', label: 'Verbal response', unit: '1–5', placeholder: '1–5' },
      { key: 'motor', label: 'Motor response', unit: '1–6', placeholder: '1–6' },
    ],
    resultLabel: 'GCS total',
    normalRange: '15 (Mild 13–15, Moderate 9–12, Severe 3–8)',
    formulaNote: 'Eye (1–4) + Verbal (1–5) + Motor (1–6)',
    compute: (inputs) => {
      const v = requireNums(inputs, ['eye', 'verbal', 'motor']);
      if (!v) return null;
      const result = gcs(v.eye, v.verbal, v.motor);
      if (result === null) return null;
      return { value: `${result.total} / 15`, detail: result.severity };
    },
  },
  {
    id: 'anion-gap',
    title: 'Anion Gap',
    subtitle: 'Unmeasured anions — metabolic acidosis workup',
    inputs: [
      { key: 'na', label: 'Sodium (Na⁺)', unit: 'mEq/L', placeholder: 'e.g. 140' },
      { key: 'cl', label: 'Chloride (Cl⁻)', unit: 'mEq/L', placeholder: 'e.g. 100' },
      { key: 'hco3', label: 'Bicarbonate (HCO₃⁻)', unit: 'mEq/L', placeholder: 'e.g. 24' },
    ],
    resultLabel: 'Anion gap',
    normalRange: '8–12 mEq/L',
    formulaNote: 'Na⁺ − (Cl⁻ + HCO₃⁻)',
    compute: (inputs) => {
      const v = requireNums(inputs, ['na', 'cl', 'hco3']);
      if (!v) return null;
      const result = anionGap(v.na, v.cl, v.hco3);
      if (result === null) return null;
      return {
        value: `${result} mEq/L`,
        detail: result > 12 ? 'High — consider metabolic acidosis' : 'Within normal range',
      };
    },
  },
  {
    id: 'creatinine-clearance',
    title: 'Creatinine Clearance',
    subtitle: 'Cockcroft–Gault kidney function estimate',
    inputs: [
      { key: 'age', label: 'Age', unit: 'years', placeholder: 'e.g. 65' },
      { key: 'weightKg', label: 'Weight', unit: 'kg', placeholder: 'e.g. 70' },
      { key: 'serumCr', label: 'Serum creatinine', unit: 'mg/dL', placeholder: 'e.g. 1.2' },
      { key: 'isFemale', label: 'Female? (1 = yes, 0 = no)', unit: '', placeholder: '0 or 1' },
    ],
    resultLabel: 'Creatinine clearance',
    normalRange: '90–120 mL/min',
    formulaNote: '((140 − age) × kg) ÷ (72 × Scr), × 0.85 if female',
    compute: (inputs) => {
      const v = requireNums(inputs, ['age', 'weightKg', 'serumCr']);
      if (!v) return null;
      const isFemale = inputs.isFemale === 1;
      const result = creatinineClearance(v.age, v.weightKg, v.serumCr, isFemale);
      if (result === null) return null;
      return {
        value: `${result} mL/min`,
        detail: result >= 90 ? 'Normal' : result >= 60 ? 'Mildly decreased' : 'Decreased — review dosing',
      };
    },
  },
  {
    id: 'maintenance-fluids',
    title: 'Maintenance Fluids',
    subtitle: 'Daily fluid needs by the 4-2-1 rule',
    inputs: [
      { key: 'weightKg', label: 'Weight', unit: 'kg', placeholder: 'e.g. 70' },
    ],
    resultLabel: 'Maintenance fluids',
    normalRange: '≈ 2,640 mL/day for a 70 kg adult',
    formulaNote: '4 mL/kg (first 10 kg) + 2 mL/kg (next 10 kg) + 1 mL/kg (rest), × 24 h',
    compute: (inputs) => {
      const v = requireNums(inputs, ['weightKg']);
      if (!v) return null;
      const result = maintenanceFluids(v.weightKg);
      if (result === null) return null;
      return { value: `${result} mL/day`, detail: `≈ ${Math.round(result / 24)} mL/hr` };
    },
  },
  {
    id: 'map',
    title: 'Mean Arterial Pressure',
    subtitle: 'Average pressure driving organ perfusion',
    inputs: [
      { key: 'sbp', label: 'Systolic BP', unit: 'mmHg', placeholder: 'e.g. 120' },
      { key: 'dbp', label: 'Diastolic BP', unit: 'mmHg', placeholder: 'e.g. 80' },
    ],
    resultLabel: 'MAP',
    normalRange: '70–100 mmHg (≥65 mmHg for perfusion)',
    formulaNote: '(SBP + 2 × DBP) ÷ 3',
    compute: (inputs) => {
      const v = requireNums(inputs, ['sbp', 'dbp']);
      if (!v) return null;
      const result = map(v.sbp, v.dbp);
      if (result === null) return null;
      return {
        value: `${result} mmHg`,
        detail: result < 65 ? 'Low — perfusion at risk' : 'Adequate for perfusion',
      };
    },
  },
  {
    id: 'corrected-calcium',
    title: 'Corrected Calcium',
    subtitle: 'Calcium adjusted for low albumin',
    inputs: [
      { key: 'measuredCa', label: 'Measured calcium', unit: 'mg/dL', placeholder: 'e.g. 8.0' },
      { key: 'albumin', label: 'Albumin', unit: 'g/dL', placeholder: 'e.g. 3.0' },
    ],
    resultLabel: 'Corrected calcium',
    normalRange: '8.5–10.5 mg/dL',
    formulaNote: 'Measured Ca + 0.8 × (4.0 − albumin)',
    compute: (inputs) => {
      const v = requireNums(inputs, ['measuredCa', 'albumin']);
      if (!v) return null;
      const result = correctedCalcium(v.measuredCa, v.albumin);
      if (result === null) return null;
      return { value: `${result} mg/dL` };
    },
  },
  {
    id: 'parkland',
    title: 'Parkland Formula',
    subtitle: 'Burn resuscitation fluid for 24 hours',
    inputs: [
      { key: 'weightKg', label: 'Weight', unit: 'kg', placeholder: 'e.g. 70' },
      { key: 'tbsaPercent', label: '% TBSA burned', unit: '%', placeholder: 'e.g. 40' },
    ],
    resultLabel: '24-hour fluid total',
    normalRange: 'Lactated Ringer’s; half in the first 8 h post-burn',
    formulaNote: '4 mL × weight (kg) × %TBSA',
    compute: (inputs) => {
      const v = requireNums(inputs, ['weightKg', 'tbsaPercent']);
      if (!v) return null;
      const result = parkland(v.weightKg, v.tbsaPercent);
      if (result === null) return null;
      return {
        value: `${result.totalMl24h.toLocaleString('en-US')} mL / 24 h`,
        detail: `${result.first8h.toLocaleString('en-US')} mL in the first 8 hours`,
      };
    },
  },
  {
    id: 'ideal-body-weight',
    title: 'Ideal Body Weight',
    subtitle: 'Devine formula — guides drug dosing',
    inputs: [
      { key: 'heightCm', label: 'Height', unit: 'cm', placeholder: 'e.g. 175' },
      { key: 'sex', label: 'Sex (0 = male, 1 = female)', unit: '', placeholder: '0 or 1' },
    ],
    resultLabel: 'Ideal body weight',
    normalRange: 'Compare with actual weight to guide dosing',
    formulaNote: 'Men: 50 kg + 2.3 kg/inch over 5 ft; Women: 45.5 kg + 2.3 kg/inch over 5 ft',
    compute: (inputs) => {
      const v = requireNums(inputs, ['heightCm', 'sex']);
      if (!v || (v.sex !== 0 && v.sex !== 1)) return null;
      const result = idealBodyWeight(v.heightCm, v.sex === 1);
      if (result === null) return null;
      return { value: `${result} kg` };
    },
  },
];
