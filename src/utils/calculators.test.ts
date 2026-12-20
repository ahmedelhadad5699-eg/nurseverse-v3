/**
 * NurseVerse V3 — unit tests for src/utils/calculators.ts.
 *
 * Every expected value below was hand-computed from the documented
 * formula (see the comment above each case) and cross-checked against
 * the implementation with a scratch Node run before these tests were
 * written. Functions return `null` for invalid / non-positive /
 * out-of-range inputs — that contract is tested for every function.
 */

import {
  anionGap,
  bmi,
  CALCULATORS,
  correctedCalcium,
  creatinineClearance,
  gcs,
  idealBodyWeight,
  ivDripRate,
  ivDripRateMlPerHr,
  maintenanceFluids,
  map,
  parkland,
} from './calculators';

describe('ivDripRate — (volume mL × drop factor) ÷ time (min)', () => {
  it('1000 mL over 480 min at 20 gtt/mL = 41.7 gtt/min', () => {
    // 1000 × 20 / 480 = 41.666… → 41.7
    expect(ivDripRate(1000, 480, 20)).toBe(41.7);
  });

  it('500 mL over 60 min at 15 gtt/mL = 125 gtt/min', () => {
    expect(ivDripRate(500, 60, 15)).toBe(125);
  });

  it('1000 mL over 60 min at 60 gtt/mL = 1000 gtt/min', () => {
    expect(ivDripRate(1000, 60, 60)).toBe(1000);
  });

  it('returns null for zero / negative / non-finite inputs', () => {
    expect(ivDripRate(0, 480, 20)).toBeNull();
    expect(ivDripRate(1000, 0, 20)).toBeNull();
    expect(ivDripRate(1000, 480, 0)).toBeNull();
    expect(ivDripRate(-1000, 480, 20)).toBeNull();
    expect(ivDripRate(1000, -5, 20)).toBeNull();
    expect(ivDripRate(NaN, 480, 20)).toBeNull();
    expect(ivDripRate(1000, Infinity, 20)).toBeNull();
  });
});

describe('ivDripRateMlPerHr — volume (mL) ÷ time (hr)', () => {
  it('1000 mL over 8 h = 125 mL/hr', () => {
    expect(ivDripRateMlPerHr(1000, 8)).toBe(125);
  });

  it('500 mL over 2 h = 250 mL/hr', () => {
    expect(ivDripRateMlPerHr(500, 2)).toBe(250);
  });

  it('returns null for zero / negative time or volume', () => {
    expect(ivDripRateMlPerHr(0, 8)).toBeNull();
    expect(ivDripRateMlPerHr(1000, 0)).toBeNull();
    expect(ivDripRateMlPerHr(-1000, 8)).toBeNull();
  });
});

describe('bmi — weight (kg) ÷ height (m)²', () => {
  it('70 kg / 175 cm = 22.9, Normal', () => {
    // 70 / 1.75² = 70 / 3.0625 = 22.857… → 22.9
    expect(bmi(70, 175)).toEqual({ value: 22.9, category: 'Normal' });
  });

  it('classifies Underweight below 18.5', () => {
    // 45 / 3.0625 = 14.69… → 14.7
    expect(bmi(45, 175)).toEqual({ value: 14.7, category: 'Underweight' });
  });

  it('18.5 exactly is Normal (boundary)', () => {
    // 56.66 / 3.0625 = 18.5016… → 18.5, not < 18.5
    expect(bmi(56.66, 175)).toEqual({ value: 18.5, category: 'Normal' });
  });

  it('classifies Overweight at 25–29.9', () => {
    // 80 / 3.0625 = 26.12… → 26.1
    expect(bmi(80, 175)).toEqual({ value: 26.1, category: 'Overweight' });
  });

  it('classifies Obese at 30 and above', () => {
    // 95 / 3.0625 = 31.02… → 31
    expect(bmi(95, 175)).toEqual({ value: 31, category: 'Obese' });
    // 91.875 / 3.0625 = 30.0 exactly → Obese
    expect(bmi(91.875, 175)).toEqual({ value: 30, category: 'Obese' });
  });

  it('returns null for zero / negative weight or height', () => {
    expect(bmi(0, 175)).toBeNull();
    expect(bmi(70, 0)).toBeNull();
    expect(bmi(-70, 175)).toBeNull();
    expect(bmi(70, -175)).toBeNull();
  });
});

describe('gcs — Eye (1–4) + Verbal (1–5) + Motor (1–6)', () => {
  it('4 + 5 + 6 = 15, Mild (13–15)', () => {
    expect(gcs(4, 5, 6)).toEqual({ total: 15, severity: 'Mild (13–15)' });
  });

  it('classifies severity bands correctly', () => {
    expect(gcs(1, 1, 1)).toEqual({ total: 3, severity: 'Severe (3–8)' });
    expect(gcs(2, 3, 3)).toEqual({ total: 8, severity: 'Severe (3–8)' });
    expect(gcs(3, 3, 3)).toEqual({ total: 9, severity: 'Moderate (9–12)' });
    expect(gcs(4, 4, 4)).toEqual({ total: 12, severity: 'Moderate (9–12)' });
    expect(gcs(4, 4, 5)).toEqual({ total: 13, severity: 'Mild (13–15)' });
  });

  it('rejects out-of-range components', () => {
    expect(gcs(5, 5, 6)).toBeNull(); // eye max 4
    expect(gcs(0, 5, 6)).toBeNull(); // eye min 1
    expect(gcs(4, 6, 6)).toBeNull(); // verbal max 5
    expect(gcs(4, 0, 6)).toBeNull(); // verbal min 1
    expect(gcs(4, 5, 7)).toBeNull(); // motor max 6
    expect(gcs(4, 5, 0)).toBeNull(); // motor min 1
    expect(gcs(-1, 5, 6)).toBeNull();
  });

  it('rejects non-integer components', () => {
    expect(gcs(4, 4.5, 6)).toBeNull();
    expect(gcs(3.5, 5, 6)).toBeNull();
    expect(gcs(NaN, 5, 6)).toBeNull();
  });
});

describe('anionGap — Na⁺ − (Cl⁻ + HCO₃⁻)', () => {
  it('140 − (104 + 24) = 12', () => {
    expect(anionGap(140, 104, 24)).toBe(12);
  });

  it('140 − (100 + 24) = 16 (high gap)', () => {
    expect(anionGap(140, 100, 24)).toBe(16);
  });

  it('135 − (100 + 22) = 13', () => {
    expect(anionGap(135, 100, 22)).toBe(13);
  });

  it('returns null for negative or non-finite values', () => {
    expect(anionGap(-1, 100, 24)).toBeNull();
    expect(anionGap(140, -100, 24)).toBeNull();
    expect(anionGap(140, 100, -24)).toBeNull();
    expect(anionGap(NaN, 100, 24)).toBeNull();
    expect(anionGap(140, 100, Infinity)).toBeNull();
  });
});

describe('creatinineClearance — Cockcroft–Gault', () => {
  it('65 y, 70 kg, Scr 1.2, male = 60.8 mL/min', () => {
    // ((140 − 65) × 70) / (72 × 1.2) = 5250 / 86.4 = 60.763… → 60.8
    expect(creatinineClearance(65, 70, 1.2, false)).toBe(60.8);
  });

  it('same inputs, female = 51.6 mL/min (× 0.85)', () => {
    // 60.763… × 0.85 = 51.649… → 51.6
    expect(creatinineClearance(65, 70, 1.2, true)).toBe(51.6);
  });

  it('age 139 is accepted, age 140 is not', () => {
    // ((140 − 139) × 70) / 86.4 = 0.810… → 0.8
    expect(creatinineClearance(139, 70, 1.2, false)).toBe(0.8);
    expect(creatinineClearance(140, 70, 1.2, false)).toBeNull();
  });

  it('returns null for zero / negative age, weight or creatinine', () => {
    expect(creatinineClearance(0, 70, 1.2, false)).toBeNull();
    expect(creatinineClearance(65, 0, 1.2, false)).toBeNull();
    expect(creatinineClearance(65, 70, 0, false)).toBeNull();
    expect(creatinineClearance(-5, 70, 1.2, false)).toBeNull();
  });
});

describe('maintenanceFluids — 4-2-1 rule (Holliday–Segar), mL/day', () => {
  it('70 kg adult = 2640 mL/day', () => {
    // per hour: 4×10 + 2×10 + 1×50 = 110 → ×24 = 2640
    expect(maintenanceFluids(70)).toBe(2640);
  });

  it('10 kg child = 960 mL/day (4 mL/kg/hr)', () => {
    expect(maintenanceFluids(10)).toBe(960);
  });

  it('20 kg child = 1440 mL/day (4×10 + 2×10 = 60/hr)', () => {
    expect(maintenanceFluids(20)).toBe(1440);
  });

  it('15 kg child = 1200 mL/day (4×10 + 2×5 = 50/hr)', () => {
    expect(maintenanceFluids(15)).toBe(1200);
  });

  it('5 kg infant = 480 mL/day (4×5 = 20/hr)', () => {
    expect(maintenanceFluids(5)).toBe(480);
  });

  it('returns null for zero / negative weight', () => {
    expect(maintenanceFluids(0)).toBeNull();
    expect(maintenanceFluids(-5)).toBeNull();
  });
});

describe('map — (SBP + 2 × DBP) ÷ 3', () => {
  it('120/80 = 93.3 mmHg', () => {
    // (120 + 160) / 3 = 93.333… → 93.3
    expect(map(120, 80)).toBe(93.3);
  });

  it('90/60 = 70 mmHg', () => {
    expect(map(90, 60)).toBe(70);
  });

  it('140/90 = 106.7 mmHg', () => {
    // (140 + 180) / 3 = 106.666… → 106.7
    expect(map(140, 90)).toBe(106.7);
  });

  it('returns null when DBP > SBP or values are not positive', () => {
    expect(map(80, 120)).toBeNull();
    expect(map(0, 80)).toBeNull();
    expect(map(120, 0)).toBeNull();
    expect(map(-120, 80)).toBeNull();
    expect(map(120, -80)).toBeNull();
  });
});

describe('correctedCalcium — Ca + 0.8 × (4.0 − albumin)', () => {
  it('Ca 8.0 with albumin 3.0 = 8.8 mg/dL', () => {
    // 8.0 + 0.8 × 1.0 = 8.8
    expect(correctedCalcium(8.0, 3.0)).toBe(8.8);
  });

  it('Ca 7.5 with albumin 2.0 = 9.1 mg/dL', () => {
    // 7.5 + 0.8 × 2.0 = 9.1
    expect(correctedCalcium(7.5, 2.0)).toBe(9.1);
  });

  it('albumin 4.0 leaves calcium unchanged', () => {
    expect(correctedCalcium(9.0, 4.0)).toBe(9.0);
  });

  it('returns null for zero / negative inputs', () => {
    expect(correctedCalcium(0, 3.0)).toBeNull();
    expect(correctedCalcium(8.0, 0)).toBeNull();
    expect(correctedCalcium(-8.0, 3.0)).toBeNull();
  });
});

describe('parkland — 4 mL × weight (kg) × %TBSA', () => {
  it('70 kg × 40% = 11200 mL/24h, 5600 mL in first 8 h', () => {
    expect(parkland(70, 40)).toEqual({ totalMl24h: 11200, first8h: 5600 });
  });

  it('50 kg × 20% = 4000 mL/24h, 2000 mL in first 8 h', () => {
    expect(parkland(50, 20)).toEqual({ totalMl24h: 4000, first8h: 2000 });
  });

  it('100% TBSA is accepted', () => {
    expect(parkland(70, 100)).toEqual({ totalMl24h: 28000, first8h: 14000 });
  });

  it('returns null for zero / negative weight, zero TBSA or TBSA > 100', () => {
    expect(parkland(0, 40)).toBeNull();
    expect(parkland(70, 0)).toBeNull();
    expect(parkland(70, 101)).toBeNull();
    expect(parkland(-70, 40)).toBeNull();
  });
});

describe('idealBodyWeight — Devine formula', () => {
  it('male, 175 cm = 70.5 kg', () => {
    // 175 cm = 68.8976 in; 50 + 2.3 × 8.8976 = 70.4646 → 70.5
    expect(idealBodyWeight(175, false)).toBe(70.5);
  });

  it('female, 165 cm = 56.9 kg', () => {
    // 165 cm = 64.9606 in; 45.5 + 2.3 × 4.9606 = 56.909 → 56.9
    expect(idealBodyWeight(165, true)).toBe(56.9);
  });

  it('exactly 5 ft (152.4 cm) gives the base weight', () => {
    expect(idealBodyWeight(152.4, false)).toBe(50);
    expect(idealBodyWeight(152.4, true)).toBe(45.5);
  });

  it('male, 180 cm = 75 kg', () => {
    // 180 cm = 70.8661 in; 50 + 2.3 × 10.8661 = 74.992 → 75
    expect(idealBodyWeight(180, false)).toBe(75);
  });

  it('returns null for zero / negative height', () => {
    expect(idealBodyWeight(0, false)).toBeNull();
    expect(idealBodyWeight(-175, true)).toBeNull();
  });
});

describe('CALCULATORS registry — drives the Calculator screens', () => {
  it('has 9 entries with unique ids', () => {
    const ids = CALCULATORS.map((c) => c.id);
    expect(CALCULATORS).toHaveLength(10);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('every entry has non-empty metadata and at least one input', () => {
    for (const calc of CALCULATORS) {
      expect(calc.id.trim()).not.toBe('');
      expect(calc.title.trim()).not.toBe('');
      expect(calc.subtitle.trim()).not.toBe('');
      expect(calc.resultLabel.trim()).not.toBe('');
      expect(calc.normalRange.trim()).not.toBe('');
      expect(calc.formulaNote.trim()).not.toBe('');
      expect(calc.inputs.length).toBeGreaterThan(0);
      for (const input of calc.inputs) {
        expect(input.key.trim()).not.toBe('');
        expect(input.label.trim()).not.toBe('');
      }
    }
  });

  it('every entry returns null when a required input is missing or NaN', () => {
    for (const calc of CALCULATORS) {
      expect(calc.compute({})).toBeNull();
      const nanInputs: Record<string, number> = {};
      for (const input of calc.inputs) nanInputs[input.key] = NaN;
      expect(calc.compute(nanInputs)).toBeNull();
    }
  });

  it('iv-drip compute matches the standalone function', () => {
    const calc = CALCULATORS.find((c) => c.id === 'iv-drip');
    expect(calc?.compute({ volumeMl: 1000, timeMin: 480, dropFactor: 20 })).toEqual({
      value: '41.7 gtt/min',
      detail: '≈ 125 mL/hr',
    });
  });

  it('bmi compute returns value + category', () => {
    const calc = CALCULATORS.find((c) => c.id === 'bmi');
    expect(calc?.compute({ weightKg: 70, heightCm: 175 })).toEqual({
      value: '22.9 kg/m²',
      detail: 'Normal',
    });
  });

  it('gcs compute returns total + severity', () => {
    const calc = CALCULATORS.find((c) => c.id === 'gcs');
    expect(calc?.compute({ eye: 4, verbal: 5, motor: 6 })).toEqual({
      value: '15 / 15',
      detail: 'Mild (13–15)',
    });
  });

  it('anion-gap compute flags a high gap', () => {
    const calc = CALCULATORS.find((c) => c.id === 'anion-gap');
    expect(calc?.compute({ na: 140, cl: 104, hco3: 24 })).toEqual({
      value: '12 mEq/L',
      detail: 'Within normal range',
    });
    expect(calc?.compute({ na: 140, cl: 100, hco3: 24 })).toEqual({
      value: '16 mEq/L',
      detail: 'High — consider metabolic acidosis',
    });
  });

  it('creatinine-clearance compute applies the 0.85 female factor', () => {
    const calc = CALCULATORS.find((c) => c.id === 'creatinine-clearance');
    expect(calc?.compute({ age: 65, weightKg: 70, serumCr: 1.2, isFemale: 0 })).toEqual({
      value: '60.8 mL/min',
      detail: 'Mildly decreased',
    });
    expect(calc?.compute({ age: 65, weightKg: 70, serumCr: 1.2, isFemale: 1 })).toEqual({
      value: '51.6 mL/min',
      detail: 'Decreased — review dosing',
    });
  });

  it('maintenance-fluids compute returns mL/day + mL/hr', () => {
    const calc = CALCULATORS.find((c) => c.id === 'maintenance-fluids');
    expect(calc?.compute({ weightKg: 70 })).toEqual({
      value: '2640 mL/day',
      detail: '≈ 110 mL/hr',
    });
  });

  it('map compute flags low perfusion', () => {
    const calc = CALCULATORS.find((c) => c.id === 'map');
    expect(calc?.compute({ sbp: 120, dbp: 80 })).toEqual({
      value: '93.3 mmHg',
      detail: 'Adequate for perfusion',
    });
    expect(calc?.compute({ sbp: 80, dbp: 50 })).toEqual({
      value: '60 mmHg',
      detail: 'Low — perfusion at risk',
    });
  });

  it('corrected-calcium compute returns the adjusted value', () => {
    const calc = CALCULATORS.find((c) => c.id === 'corrected-calcium');
    expect(calc?.compute({ measuredCa: 8.0, albumin: 3.0 })).toEqual({
      value: '8.8 mg/dL',
    });
  });

  it('parkland compute formats thousands with commas', () => {
    const calc = CALCULATORS.find((c) => c.id === 'parkland');
    expect(calc?.compute({ weightKg: 70, tbsaPercent: 40 })).toEqual({
      value: '11,200 mL / 24 h',
      detail: '5,600 mL in the first 8 hours',
    });
  });

  it('ideal-body-weight compute uses Devine (0 = male, 1 = female)', () => {
    const calc = CALCULATORS.find((c) => c.id === 'ideal-body-weight');
    expect(calc?.compute({ heightCm: 175, sex: 0 })).toEqual({ value: '70.5 kg' });
    expect(calc?.compute({ heightCm: 175, sex: 1 })).toEqual({ value: '66 kg' });
    expect(calc?.compute({ heightCm: 175, sex: 2 })).toBeNull();
  });
});
