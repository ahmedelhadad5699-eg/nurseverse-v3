/**
 * Platform audit — one honest table over every engine and content set.
 * Counts real vs placeholder content and validates structural integrity.
 */
import { CURRICULUM_LESSONS, CURRICULUM_LEVELS } from './curriculum';
import { LESSONS } from './lessons';
import { QUIZ_SETS } from './quizzes';
import { FLASHCARD_DECKS } from './flashcards';
import { DISEASES } from './diseases';
import { SPECIALTY_TRACKS } from './specialties';
import { ALL_LESSONS, ALL_QUIZ_SETS, ALL_DECKS } from './catalog';
import { STORE_PRODUCTS } from './store';
import { CLINICAL_CASES } from './clinicalCases';
import { SIMULATIONS } from './simulations';
import { CALCULATORS } from '../utils/calculators';

describe('PLATFORM AUDIT — honest counts', () => {
  it('prints the audit table', () => {
    const draft = CURRICULUM_LESSONS.filter((l) => l.status === 'draft').length;
    const fullCore = LESSONS.length;
    const fullSpec = ALL_LESSONS.length - LESSONS.length;
    const qCount = ALL_QUIZ_SETS.reduce((s, q) => s + q.questions.length, 0);
    const cCount = ALL_DECKS.reduce((s, d) => s + d.cards.length, 0);
    const table = [
      ['ENGINE', 'STATUS'],
      ['Curriculum index', `${CURRICULUM_LESSONS.length} lessons indexed across ${CURRICULUM_LEVELS.length} levels (${draft} draft outlines)`],
      ['Full lesson content', `${ALL_LESSONS.length} real lessons (${fullCore} core + ${fullSpec} specialty)`],
      ['Quiz engine', `${ALL_QUIZ_SETS.length} sets / ${qCount} questions`],
      ['Flashcards', `${ALL_DECKS.length} decks / ${cCount} cards`],
      ['Disease library', `${DISEASES.length} diseases`],
      ['Calculators', `${CALCULATORS.length}`],
      ['Specialty tracks', `${SPECIALTY_TRACKS.length}`],
      ['Store items', `${STORE_PRODUCTS.length}`],
      ['Clinical cases', `${CLINICAL_CASES.length}`],
      ['Simulations', `${SIMULATIONS.length}`],
    ];
    // eslint-disable-next-line no-console
    console.log('\n' + table.map((r) => r.join(' | ')).join('\n') + '\n');
    expect(CURRICULUM_LESSONS.length).toBe(718);
  });

  it('every index lesson has id, title, level and domain', () => {
    for (const l of CURRICULUM_LESSONS) {
      expect(l.id).toMatch(/^NV-L\d{2}-\d{3}$/);
      expect(l.title.length).toBeGreaterThan(3);
      expect(l.level).toBeGreaterThanOrEqual(1);
      expect(l.level).toBeLessThanOrEqual(18);
      expect(l.domainIds.length).toBeGreaterThan(0);
    }
  });

  it('every full lesson has real sections with real text (no placeholders)', () => {
    for (const l of ALL_LESSONS) {
      expect(l.sections.length).toBeGreaterThanOrEqual(2);
      const body = l.sections.map((s) => s.bodyEn).join(' ');
      expect(body.length).toBeGreaterThan(500);
      expect(body).not.toMatch(/lorem ipsum|TODO|placeholder/i);
      expect(l.subtitleAr && l.subtitleAr.length).toBeGreaterThan(2);
      for (const sec of l.sections) {
        expect(sec.bodyAr.length).toBeGreaterThan(50);
      }
      expect(l.durationMin).toBeGreaterThanOrEqual(5);
    }
  });

  it('every quiz question has 4 options, exactly 1 correct, and a rationale', () => {
    for (const set of ALL_QUIZ_SETS) {
      expect(set.questions.length).toBeGreaterThanOrEqual(4);
      for (const q of set.questions) {
        expect(q.options).toHaveLength(4);
        expect(q.correctIndex).toBeGreaterThanOrEqual(0);
        expect(q.correctIndex).toBeLessThan(4);
        expect(q.explanation.length).toBeGreaterThan(10);
        expect(q.explanationAr.length).toBeGreaterThan(5);
      }
    }
  });

  it('every flashcard has front and back in EN and AR', () => {
    for (const deck of ALL_DECKS) {
      expect(deck.cards.length).toBeGreaterThanOrEqual(6);
      for (const c of deck.cards) {
        expect(c.front.length).toBeGreaterThan(1);
        expect(c.back.length).toBeGreaterThan(0);
        expect(c.backAr.length).toBeGreaterThan(1);
      }
    }
  });

  it('every disease entry has name, system and distinctive presentations', () => {
    for (const d of DISEASES) {
      expect(d.name.length).toBeGreaterThan(3);
      expect(d.nameAr.length).toBeGreaterThan(2);
      expect(d.system.length).toBeGreaterThan(2);
      expect(d.presentations.length).toBeGreaterThanOrEqual(1);
      expect(d.ar.length).toBeGreaterThan(10);
    }
  });
});
