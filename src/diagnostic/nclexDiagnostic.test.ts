/**
 * NCLEX readiness diagnostic — bank integrity, scoring, study plan,
 * waitlist validation and local storage.
 */

import { LESSON_INDEX } from '../data/catalog-index';
import { DIAGNOSTIC_CATEGORIES, DIAGNOSTIC_QUESTIONS } from './questions';
import {
  DIAGNOSTIC_RESULT_KEY,
  DIAGNOSTIC_WAITLIST_KEY,
  buildStudyPlan,
  loadDiagnosticResult,
  loadWaitlistEntry,
  readinessBandFor,
  saveDiagnosticResult,
  saveWaitlistEntry,
  scoreDiagnostic,
  validateWaitlist,
} from './logic';
import type { DiagnosticAnswers } from './logic';

const ARABIC = /[\u0600-\u06FF]/;
const lessonIds = new Set(LESSON_INDEX.map((lesson) => lesson.id));

function allCorrect(): DiagnosticAnswers {
  return Object.fromEntries(DIAGNOSTIC_QUESTIONS.map((q) => [q.id, q.correctIndex]));
}

function allWrong(): DiagnosticAnswers {
  return Object.fromEntries(
    DIAGNOSTIC_QUESTIONS.map((q) => [q.id, (q.correctIndex + 1) % q.options.length]),
  );
}

describe('question bank integrity', () => {
  it('has exactly 30 questions, five per category across six categories', () => {
    expect(DIAGNOSTIC_QUESTIONS).toHaveLength(30);
    expect(DIAGNOSTIC_CATEGORIES).toHaveLength(6);
    for (const category of DIAGNOSTIC_CATEGORIES) {
      const inCategory = DIAGNOSTIC_QUESTIONS.filter((q) => q.category === category.id);
      expect(inCategory).toHaveLength(5);
      expect(category.title.length).toBeGreaterThan(0);
      expect(category.titleAr).toMatch(ARABIC);
      expect(category.blurbAr).toMatch(ARABIC);
    }
  });

  it('has unique ids and stems', () => {
    expect(new Set(DIAGNOSTIC_QUESTIONS.map((q) => q.id)).size).toBe(30);
    expect(new Set(DIAGNOSTIC_QUESTIONS.map((q) => q.stem)).size).toBe(30);
  });

  it('every question has four distinct options and a valid answer', () => {
    for (const q of DIAGNOSTIC_QUESTIONS) {
      expect(q.options).toHaveLength(4);
      expect(new Set(q.options).size).toBe(4);
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThan(4);
      for (const option of q.options) expect(option.trim().length).toBeGreaterThan(0);
    }
  });

  it('every question has an English rationale with Arabic underneath', () => {
    for (const q of DIAGNOSTIC_QUESTIONS) {
      expect(q.rationale.trim().length).toBeGreaterThan(40);
      expect(q.rationaleAr.trim().length).toBeGreaterThan(20);
      expect(q.rationaleAr).toMatch(ARABIC);
      expect(q.stem.trim().length).toBeGreaterThan(20);
    }
  });

  it('does not put the correct answer in the same position every time', () => {
    const positions = new Set(DIAGNOSTIC_QUESTIONS.map((q) => q.correctIndex));
    expect(positions.size).toBeGreaterThanOrEqual(3);
  });

  it('every study-plan lesson id is a real NurseVerse lesson', () => {
    for (const q of DIAGNOSTIC_QUESTIONS) {
      expect(lessonIds.has(q.lessonId)).toBe(true);
    }
    for (const category of DIAGNOSTIC_CATEGORIES) {
      expect(category.lessonIds.length).toBeGreaterThanOrEqual(3);
      for (const id of category.lessonIds) expect(lessonIds.has(id)).toBe(true);
    }
  });

  it('copy makes no guarantee promises', () => {
    const bankText = JSON.stringify(DIAGNOSTIC_QUESTIONS).toLowerCase();
    for (const banned of ['guaranteed pass', 'guarantee you will pass', 'guaranteed job', 'guaranteed visa']) {
      expect(bankText).not.toContain(banned);
    }
  });
});

describe('scoring and weakness breakdown', () => {
  it('scores a perfect run at 100% with no misses', () => {
    const result = scoreDiagnostic(allCorrect());
    expect(result.correct).toBe(30);
    expect(result.total).toBe(30);
    expect(result.pct).toBe(100);
    expect(result.missedQuestionIds).toEqual([]);
    expect(result.band.id).toBe('strong-foundation');
    for (const score of result.byCategory) {
      expect(score.correct).toBe(5);
      expect(score.pct).toBe(100);
    }
  });

  it('scores an all-wrong run at 0% with every question missed', () => {
    const result = scoreDiagnostic(allWrong());
    expect(result.correct).toBe(0);
    expect(result.pct).toBe(0);
    expect(result.missedQuestionIds).toHaveLength(30);
    expect(result.band.id).toBe('foundations-first');
  });

  it('counts unanswered questions as missed', () => {
    const result = scoreDiagnostic({});
    expect(result.correct).toBe(0);
    expect(result.missedQuestionIds).toHaveLength(30);
  });

  it('orders categories weakest first', () => {
    const answers = allCorrect();
    // Miss all pharmacology, miss two psychosocial.
    for (const q of DIAGNOSTIC_QUESTIONS.filter((item) => item.category === 'pharmacology')) {
      answers[q.id] = (q.correctIndex + 1) % 4;
    }
    const psychosocial = DIAGNOSTIC_QUESTIONS.filter(
      (item) => item.category === 'psychosocial',
    ).slice(0, 2);
    for (const q of psychosocial) answers[q.id] = (q.correctIndex + 1) % 4;

    const result = scoreDiagnostic(answers);
    expect(result.correct).toBe(23);
    expect(result.weakestFirst[0].category).toBe('pharmacology');
    expect(result.weakestFirst[0].pct).toBe(0);
    expect(result.weakestFirst[1].category).toBe('psychosocial');
    expect(result.weakestFirst[1].pct).toBe(60);
    expect(result.weakestFirst[result.weakestFirst.length - 1].pct).toBe(100);
  });

  it('readiness bands are honest ranges, not pass predictions', () => {
    expect(readinessBandFor(100).id).toBe('strong-foundation');
    expect(readinessBandFor(80).id).toBe('strong-foundation');
    expect(readinessBandFor(79).id).toBe('developing');
    expect(readinessBandFor(60).id).toBe('developing');
    expect(readinessBandFor(59).id).toBe('early-stage');
    expect(readinessBandFor(40).id).toBe('early-stage');
    expect(readinessBandFor(39).id).toBe('foundations-first');
    expect(readinessBandFor(0).id).toBe('foundations-first');
    for (const pct of [0, 50, 70, 90]) {
      expect(readinessBandFor(pct).guidanceAr).toMatch(ARABIC);
    }
  });
});

describe('study plan', () => {
  it('targets the three weakest categories with real lessons, missed topics first', () => {
    const answers = allCorrect();
    const pharmacology = DIAGNOSTIC_QUESTIONS.filter((q) => q.category === 'pharmacology');
    for (const q of pharmacology) answers[q.id] = (q.correctIndex + 1) % 4;

    const plan = buildStudyPlan(scoreDiagnostic(answers));
    expect(plan).toHaveLength(3);
    expect(plan[0].category).toBe('pharmacology');
    expect(plan[0].pct).toBe(0);
    // First lesson teaches the first missed pharmacology question.
    expect(plan[0].lessonIds[0]).toBe(pharmacology[0].lessonId);
    for (const step of plan) {
      expect(step.lessonIds.length).toBeGreaterThan(0);
      expect(step.lessonIds.length).toBeLessThanOrEqual(3);
      expect(new Set(step.lessonIds).size).toBe(step.lessonIds.length);
      for (const id of step.lessonIds) expect(lessonIds.has(id)).toBe(true);
      expect(step.focusAr).toMatch(ARABIC);
    }
  });

  it('still produces a maintenance plan after a perfect run', () => {
    const plan = buildStudyPlan(scoreDiagnostic(allCorrect()));
    expect(plan).toHaveLength(3);
    for (const step of plan) {
      expect(step.pct).toBe(100);
      expect(step.lessonIds.length).toBeGreaterThan(0);
    }
  });
});

describe('waitlist validation', () => {
  const valid = {
    country: 'Egypt',
    yearsExperience: '4',
    englishLevel: 'Upper-intermediate (B2)',
    targetDestination: 'Canada',
  };

  it('accepts a complete entry and trims/parses it', () => {
    const check = validateWaitlist({ ...valid, country: '  Egypt  ' });
    expect(check.valid).toBe(true);
    expect(check.errors).toEqual({});
    expect(check.entry).toEqual({
      country: 'Egypt',
      yearsExperience: 4,
      englishLevel: 'Upper-intermediate (B2)',
      targetDestination: 'Canada',
    });
  });

  it('accepts 0 years for a student', () => {
    expect(validateWaitlist({ ...valid, yearsExperience: '0' }).valid).toBe(true);
  });

  it('rejects missing or invalid fields with per-field errors', () => {
    const check = validateWaitlist({
      country: ' ',
      yearsExperience: 'abc',
      englishLevel: '',
      targetDestination: 'Mars',
    });
    expect(check.valid).toBe(false);
    expect(check.entry).toBeNull();
    expect(check.errors.country).toBeTruthy();
    expect(check.errors.yearsExperience).toBeTruthy();
    expect(check.errors.englishLevel).toBeTruthy();
    expect(check.errors.targetDestination).toBeTruthy();
  });

  it('rejects out-of-range and fractional experience', () => {
    expect(validateWaitlist({ ...valid, yearsExperience: '-1' }).valid).toBe(false);
    expect(validateWaitlist({ ...valid, yearsExperience: '61' }).valid).toBe(false);
    expect(validateWaitlist({ ...valid, yearsExperience: '2.5' }).valid).toBe(false);
    expect(validateWaitlist({ ...valid, yearsExperience: '' }).valid).toBe(false);
  });
});

describe('local storage', () => {
  function memoryStorage() {
    const map = new Map<string, string>();
    return {
      map,
      getItem: async (key: string) => map.get(key) ?? null,
      setItem: async (key: string, value: string) => {
        map.set(key, value);
      },
    };
  }

  it('round-trips the last result', async () => {
    const storage = memoryStorage();
    const answers = allCorrect();
    const result = scoreDiagnostic(answers);
    const saved = await saveDiagnosticResult(
      result,
      answers,
      storage,
      new Date('2026-12-06T10:00:00.000Z'),
    );
    expect(storage.map.has(DIAGNOSTIC_RESULT_KEY)).toBe(true);
    const loaded = await loadDiagnosticResult(storage);
    expect(loaded).toEqual(saved);
    expect(loaded?.pct).toBe(100);
  });

  it('round-trips the waitlist entry', async () => {
    const storage = memoryStorage();
    const saved = await saveWaitlistEntry(
      {
        country: 'Egypt',
        yearsExperience: 4,
        englishLevel: 'Upper-intermediate (B2)',
        targetDestination: 'Canada',
      },
      storage,
      new Date('2026-12-06T10:00:00.000Z'),
    );
    expect(storage.map.has(DIAGNOSTIC_WAITLIST_KEY)).toBe(true);
    expect(await loadWaitlistEntry(storage)).toEqual(saved);
  });

  it('returns null for missing or corrupt stored data', async () => {
    const storage = memoryStorage();
    expect(await loadDiagnosticResult(storage)).toBeNull();
    expect(await loadWaitlistEntry(storage)).toBeNull();
    storage.map.set(DIAGNOSTIC_RESULT_KEY, 'not json');
    storage.map.set(DIAGNOSTIC_WAITLIST_KEY, '{"country":123}');
    expect(await loadDiagnosticResult(storage)).toBeNull();
    expect(await loadWaitlistEntry(storage)).toBeNull();
  });
});
