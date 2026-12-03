/**
 * NurseVerse V3 — tests for the Clinical Cases data
 * (src/data/clinicalCases.ts). Every case must be built from real
 * content: the DKA case reuses the training-case numbers exactly,
 * and every disease-based case links to a real disease entry.
 */
import {
  CLINICAL_CASES,
  clinicalCaseSetId,
  clinicalCaseSpecialties,
  getClinicalCaseById,
  totalCaseQuestions,
} from './clinicalCases';
import { DKA_PLAN } from './dka';
import { DISEASES } from './diseases';
import { getLessonById } from './catalog';

describe('CLINICAL_CASES — shape', () => {
  it('has at least 6 cases', () => {
    expect(CLINICAL_CASES.length).toBeGreaterThanOrEqual(6);
  });

  it('every case has a unique id, title, specialty, history and 3–4 questions', () => {
    const ids = new Set<string>();
    for (const c of CLINICAL_CASES) {
      expect(c.id.trim()).not.toBe('');
      expect(ids.has(c.id)).toBe(false);
      ids.add(c.id);
      expect(c.title.trim()).not.toBe('');
      expect(c.specialty.trim()).not.toBe('');
      expect(c.history.trim()).not.toBe('');
      expect(c.questions.length).toBeGreaterThanOrEqual(3);
      expect(c.questions.length).toBeLessThanOrEqual(4);
      expect(c.findings.length).toBeGreaterThanOrEqual(1);
    }
  });

  it('every question has exactly 4 options, a valid correctIndex and EN+AR explanations', () => {
    for (const c of CLINICAL_CASES) {
      for (const q of c.questions) {
        expect(q.options).toHaveLength(4);
        expect(Number.isInteger(q.correctIndex)).toBe(true);
        expect(q.correctIndex).toBeGreaterThanOrEqual(0);
        expect(q.correctIndex).toBeLessThan(4);
        expect(q.explanation.trim()).not.toBe('');
        expect(q.explanationAr.trim()).not.toBe('');
      }
    }
  });

  it('every review lesson and disease id resolves to real content', () => {
    for (const c of CLINICAL_CASES) {
      if (c.reviewLessonId) {
        expect(getLessonById(c.reviewLessonId)).toBeDefined();
      }
      if (c.reviewDiseaseId) {
        expect(DISEASES.some((d) => d.id === c.reviewDiseaseId)).toBe(true);
      }
    }
  });

  it('totalCaseQuestions matches the sum of the case question counts', () => {
    const sum = CLINICAL_CASES.reduce((n, c) => n + c.questions.length, 0);
    expect(totalCaseQuestions()).toBe(sum);
    expect(sum).toBeGreaterThan(0);
  });
});

describe('DKA case — reuses the training case numbers exactly', () => {
  const dka = getClinicalCaseById('dka');

  it('exists and links to the DKA lesson and disease', () => {
    expect(dka).toBeDefined();
    expect(dka?.reviewLessonId).toBe('crit-02');
    expect(dka?.reviewDiseaseId).toBe('endo-03');
  });

  it('carries glucose 486, pH 7.18, K+ 5.1 and GCS 13 from DKA_PLAN.case', () => {
    expect(dka?.vitals?.glucoseMgDl).toBe(DKA_PLAN.case.glucoseMgDl);
    expect(dka?.vitals?.glucoseMgDl).toBe(486);
    expect(dka?.vitals?.ph).toBe(DKA_PLAN.case.ph);
    expect(dka?.vitals?.ph).toBe(7.18);
    expect(dka?.vitals?.potassiumMeqL).toBe(DKA_PLAN.case.potassiumMeqL);
    expect(dka?.vitals?.potassiumMeqL).toBe(5.1);
    expect(dka?.vitals?.gcs).toBe(DKA_PLAN.case.gcs);
    expect(dka?.vitals?.gcs).toBe(13);
    expect(dka?.vitals?.bicarbonateMeqL).toBe(10);
    expect(dka?.vitals?.pulsePerMin).toBe(128);
    expect(dka?.vitals?.bloodPressure).toBe('92/58 mmHg');
  });

  it('asks the severity question with Moderate as the answer', () => {
    const q = dka?.questions.find((item) => item.id === 'dka-case-q01');
    expect(q).toBeDefined();
    expect(q?.options[q.correctIndex]).toBe('Moderate');
  });
});

describe('clinicalCases helpers', () => {
  it('clinicalCaseSetId prefixes the case id', () => {
    expect(clinicalCaseSetId('dka')).toBe('case-dka');
  });

  it('getClinicalCaseById returns undefined for an unknown id', () => {
    expect(getClinicalCaseById('no-such-case')).toBeUndefined();
  });

  it('clinicalCaseSpecialties lists each specialty once', () => {
    const specialties = clinicalCaseSpecialties();
    expect(new Set(specialties).size).toBe(specialties.length);
    expect(specialties).toContain('Cardiovascular');
    expect(specialties).toContain('Endocrine & Metabolic');
  });
});
