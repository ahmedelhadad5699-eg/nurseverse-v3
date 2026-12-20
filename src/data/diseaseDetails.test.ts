import { DISEASES } from './diseases';
import { DISEASE_DETAILS } from './diseaseDetails';

const ARABIC = /[\u0600-\u06FF]/;
// No invented doses: medicine quantities/units must never appear in detail text.
const DOSE = /\b\d+(\.\d+)?\s?(mg|mcg|µg|g|ml|units?|iu)\b/i;

describe('DISEASE_DETAILS — complete bilingual detail for every disease', () => {
  it('covers exactly the 222 disease ids, no missing and no orphans', () => {
    expect(DISEASES).toHaveLength(222);
    expect(Object.keys(DISEASE_DETAILS).sort()).toEqual(
      DISEASES.map((d) => d.id).sort(),
    );
  });

  it('every disease has signs, nursing management and an exam tip, English first with Arabic underneath', () => {
    for (const disease of DISEASES) {
      const detail = DISEASE_DETAILS[disease.id];
      expect(detail).toBeDefined();
      expect(detail.signs.length).toBeGreaterThanOrEqual(3);
      expect(detail.management.length).toBeGreaterThanOrEqual(3);
      for (const line of [...detail.signs, ...detail.management, detail.examTip]) {
        expect(line[0].trim().length).toBeGreaterThan(10);
        expect(line[1].trim().length).toBeGreaterThan(5);
        expect(ARABIC.test(line[1])).toBe(true);
        expect(DOSE.test(line[0])).toBe(false);
        expect(DOSE.test(line[1])).toBe(false);
      }
    }
  });

  it('every disease, STEMI included, fits the same 3-step memory pattern (recognize -> act -> exam pattern)', () => {
    for (const disease of DISEASES) {
      const detail = DISEASE_DETAILS[disease.id];
      // Recognize: distinctive presentation EN + Arabic underneath
      expect(disease.presentations.length).toBeGreaterThanOrEqual(1);
      expect(disease.presentations.join(' ').trim().length).toBeGreaterThan(10);
      expect(ARABIC.test(disease.ar)).toBe(true);
      expect(ARABIC.test(disease.nameAr)).toBe(true);
      // Act first: first management line bilingual; Exam pattern bilingual
      expect(ARABIC.test(detail.management[0][1])).toBe(true);
      expect(ARABIC.test(detail.examTip[1])).toBe(true);
    }
  });

  it('STEMI keeps its approved complete structure', () => {
    const stemi = DISEASE_DETAILS['cv-01'];
    expect(stemi.signs.map((l) => l[0]).join(' ')).toMatch(/ST elevation/);
    expect(stemi.management.map((l) => l[0]).join(' ')).toMatch(/reperfusion/i);
    expect(stemi.examTip[0]).toMatch(/STEMI/);
  });
});
