/**
 * NurseVerse V3 — data-integrity tests for src/data/*.
 *
 * Covers the data modules:
 *  - DISEASES / SYSTEMS / diseasesBySystem (src/data/diseases.ts)
 *  - QUIZ_SETS (src/data/quizzes.ts)
 *  - DKA_PLAN (src/data/dka.ts)
 *  - LESSONS (src/data/lessons.ts)
 *  - FLASHCARD_DECKS (src/data/flashcards.ts)
 *  - FORUM_POSTS / FORUM_STATS (src/data/forum.ts)
 *  - STORE_PRODUCTS / STORE_CATEGORIES (src/data/store.ts)
 */

import { DISEASES, SYSTEMS, diseasesBySystem } from './diseases';
import { QUIZ_SETS } from './quizzes';
import { DKA_PLAN } from './dka';
import { LESSONS } from './lessons';
import { FLASHCARD_DECKS } from './flashcards';
import { FORUM_POSTS, FORUM_STATS } from './forum';
import { STORE_CATEGORIES, STORE_PRODUCTS } from './store';

describe('DISEASES — 222 diseases, 12 systems', () => {
  it('has exactly 222 entries', () => {
    expect(DISEASES).toHaveLength(222);
  });

  it('SYSTEMS lists exactly 12 systems', () => {
    expect(SYSTEMS).toHaveLength(12);
  });

  it('covers exactly 12 distinct systems, all present in SYSTEMS', () => {
    const distinct = new Set(DISEASES.map((d) => d.system));
    expect(distinct.size).toBe(12);
    for (const system of distinct) {
      expect(SYSTEMS).toContain(system);
    }
    // Every system in SYSTEMS has at least one disease.
    for (const system of SYSTEMS) {
      expect(diseasesBySystem(system).length).toBeGreaterThan(0);
    }
  });

  it('every disease has a non-empty id, name, nameAr, system and ar text', () => {
    for (const disease of DISEASES) {
      expect(disease.id.trim()).not.toBe('');
      expect(disease.name.trim()).not.toBe('');
      expect(disease.nameAr.trim()).not.toBe('');
      expect(disease.system.trim()).not.toBe('');
      expect(disease.ar.trim()).not.toBe('');
    }
  });

  it('every disease has 1–2 non-empty distinctive presentations', () => {
    for (const disease of DISEASES) {
      expect(disease.presentations.length).toBeGreaterThanOrEqual(1);
      expect(disease.presentations.length).toBeLessThanOrEqual(2);
      for (const presentation of disease.presentations) {
        expect(presentation.trim()).not.toBe('');
      }
    }
  });

  it('disease ids are unique', () => {
    const ids = DISEASES.map((d) => d.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('diseasesBySystem returns only that system (spot check: Cardiovascular = 22)', () => {
    const cardio = diseasesBySystem('Cardiovascular');
    expect(cardio).toHaveLength(22);
    expect(cardio.every((d) => d.system === 'Cardiovascular')).toBe(true);
    expect(diseasesBySystem('No Such System')).toEqual([]);
  });
});

describe('QUIZ_SETS — question integrity', () => {
  it('has 3 sets totalling 30 questions (12 + 8 + 10)', () => {
    expect(QUIZ_SETS).toHaveLength(3);
    expect(QUIZ_SETS.map((s) => s.questions.length)).toEqual([12, 8, 10]);
    const total = QUIZ_SETS.reduce((n, s) => n + s.questions.length, 0);
    expect(total).toBe(30);
  });

  it('every set has a non-empty id, title, description and category', () => {
    for (const set of QUIZ_SETS) {
      expect(set.id.trim()).not.toBe('');
      expect(set.title.trim()).not.toBe('');
      expect(set.description.trim()).not.toBe('');
      expect(set.category.trim()).not.toBe('');
      expect(set.questions.length).toBeGreaterThan(0);
    }
  });

  it('every question has exactly 4 non-empty options', () => {
    for (const set of QUIZ_SETS) {
      for (const question of set.questions) {
        expect(question.options).toHaveLength(4);
        for (const option of question.options) {
          expect(option.trim()).not.toBe('');
        }
      }
    }
  });

  it('every question has a valid correctIndex (integer 0–3)', () => {
    for (const set of QUIZ_SETS) {
      for (const question of set.questions) {
        expect(Number.isInteger(question.correctIndex)).toBe(true);
        expect(question.correctIndex).toBeGreaterThanOrEqual(0);
        expect(question.correctIndex).toBeLessThan(4);
      }
    }
  });

  it('every question has a non-empty question and explanation', () => {
    for (const set of QUIZ_SETS) {
      for (const question of set.questions) {
        expect(question.id.trim()).not.toBe('');
        expect(question.question.trim()).not.toBe('');
        expect(question.explanation.trim()).not.toBe('');
        expect(question.explanationAr.trim()).not.toBe('');
      }
    }
  });

  it('question ids are unique across all sets', () => {
    const ids = QUIZ_SETS.flatMap((s) => s.questions.map((q) => q.id));
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe('DKA_PLAN — nursing care plan integrity', () => {
  it('has exactly 6 NANDA diagnoses in priority order 1–6', () => {
    expect(DKA_PLAN.diagnoses).toHaveLength(6);
    expect(DKA_PLAN.diagnoses.map((d) => d.priority)).toEqual([1, 2, 3, 4, 5, 6]);
  });

  it('safety warning mentions potassium (insulin must wait for K⁺)', () => {
    expect(DKA_PLAN.safetyWarning.en).toMatch(/potassium/i);
    expect(DKA_PLAN.safetyWarning.ar).toContain('البوتاسيوم');
  });

  it('training case matches the source file (glucose 486, pH 7.18, moderate)', () => {
    expect(DKA_PLAN.case.glucoseMgDl).toBe(486);
    expect(DKA_PLAN.case.ph).toBe(7.18);
    expect(DKA_PLAN.case.bicarbonateMeqL).toBe(10);
    expect(DKA_PLAN.case.severity).toBe('Moderate');
    expect(DKA_PLAN.case.gcs).toBe(13);
    expect(DKA_PLAN.case.potassiumMeqL).toBe(5.1);
  });

  it('every diagnosis has a label, related-to, goals and interventions', () => {
    for (const diagnosis of DKA_PLAN.diagnoses) {
      expect(diagnosis.diagnosis.trim()).not.toBe('');
      expect(diagnosis.priorityLabel.trim()).not.toBe('');
      expect(diagnosis.relatedTo.trim()).not.toBe('');
      expect(diagnosis.goals.length).toBeGreaterThan(0);
      expect(diagnosis.interventions.length).toBeGreaterThan(0);
      expect(diagnosis.rationale.trim()).not.toBe('');
      for (const goal of diagnosis.goals) expect(goal.trim()).not.toBe('');
      for (const step of diagnosis.interventions) expect(step.trim()).not.toBe('');
    }
  });

  it('has a non-empty hourly monitoring table and first-hour checklist', () => {
    expect(DKA_PLAN.monitoringTable.length).toBeGreaterThan(0);
    for (const row of DKA_PLAN.monitoringTable) {
      expect(row.parameter.trim()).not.toBe('');
      expect(row.frequency.trim()).not.toBe('');
      expect(row.action.trim()).not.toBe('');
    }
    expect(DKA_PLAN.firstHourChecklist.length).toBeGreaterThan(0);
  });

  it('has assessment, resolution criteria, complications and SBAR', () => {
    expect(DKA_PLAN.assessmentABCDE.length).toBeGreaterThan(0);
    expect(DKA_PLAN.resolutionCriteria.length).toBeGreaterThan(0);
    expect(DKA_PLAN.complications.length).toBeGreaterThan(0);
    expect(DKA_PLAN.sbar.situation.trim()).not.toBe('');
    expect(DKA_PLAN.sbar.recommendation.trim()).not.toBe('');
    expect(DKA_PLAN.redFlags.en.trim()).not.toBe('');
  });
});

describe('LESSONS — ≥8 lessons across 5 levels', () => {
  it('has 13 lessons (≥8) across exactly 5 levels (1–5)', () => {
    expect(LESSONS.length).toBeGreaterThanOrEqual(8);
    expect(LESSONS).toHaveLength(13);
    const levels = new Set(LESSONS.map((l) => l.level));
    expect([...levels].sort()).toEqual([1, 2, 3, 4, 5]);
    // Every level has at least one lesson.
    for (const level of [1, 2, 3, 4, 5]) {
      expect(LESSONS.filter((l) => l.level === level).length).toBeGreaterThan(0);
    }
  });

  it('every lesson has a non-empty id, level name, unit, title and duration', () => {
    for (const lesson of LESSONS) {
      expect(lesson.id.trim()).not.toBe('');
      expect(lesson.levelName.trim()).not.toBe('');
      expect(lesson.unit.trim()).not.toBe('');
      expect(lesson.title.trim()).not.toBe('');
      expect(lesson.durationMin).toBeGreaterThan(0);
    }
  });

  it('every lesson has ≥1 section with bilingual body and key points', () => {
    for (const lesson of LESSONS) {
      expect(lesson.sections.length).toBeGreaterThan(0);
      for (const section of lesson.sections) {
        expect(section.title.trim()).not.toBe('');
        expect(section.bodyEn.trim()).not.toBe('');
        expect(section.bodyAr.trim()).not.toBe('');
        expect(section.keyPoints.length).toBeGreaterThan(0);
        for (const point of section.keyPoints) expect(point.trim()).not.toBe('');
      }
    }
  });

  it('lesson ids are unique', () => {
    const ids = LESSONS.map((l) => l.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe('FLASHCARD_DECKS — 5 decks totalling 62 cards', () => {
  it('has exactly 5 decks totalling 62 cards', () => {
    expect(FLASHCARD_DECKS).toHaveLength(5);
    const total = FLASHCARD_DECKS.reduce((n, d) => n + d.cards.length, 0);
    expect(total).toBe(62);
  });

  it('every deck has a non-empty id, title and description and ≥1 card', () => {
    for (const deck of FLASHCARD_DECKS) {
      expect(deck.id.trim()).not.toBe('');
      expect(deck.title.trim()).not.toBe('');
      expect(deck.description.trim()).not.toBe('');
      expect(deck.cards.length).toBeGreaterThan(0);
    }
  });

  it('every card has a non-empty id, front, back and Arabic back', () => {
    for (const deck of FLASHCARD_DECKS) {
      for (const card of deck.cards) {
        expect(card.id.trim()).not.toBe('');
        expect(card.front.trim()).not.toBe('');
        expect(card.back.trim()).not.toBe('');
        expect(card.backAr.trim()).not.toBe('');
      }
    }
  });

  it('deck ids and card ids are unique', () => {
    const deckIds = FLASHCARD_DECKS.map((d) => d.id);
    expect(new Set(deckIds).size).toBe(deckIds.length);
    const cardIds = FLASHCARD_DECKS.flatMap((d) => d.cards.map((c) => c.id));
    expect(new Set(cardIds).size).toBe(cardIds.length);
  });
});

describe('FORUM — 8 posts + stats', () => {
  it('has exactly 8 posts', () => {
    expect(FORUM_POSTS).toHaveLength(8);
  });

  it('every post has a non-empty id, author, role, title and body, and ≥1 tag', () => {
    for (const post of FORUM_POSTS) {
      expect(post.id.trim()).not.toBe('');
      expect(post.author.trim()).not.toBe('');
      expect(post.role.trim()).not.toBe('');
      expect(post.title.trim()).not.toBe('');
      expect(post.body.trim()).not.toBe('');
      expect(post.likes).toBeGreaterThanOrEqual(0);
      expect(post.comments).toBeGreaterThanOrEqual(0);
      expect(post.tags.length).toBeGreaterThan(0);
      for (const tag of post.tags) expect(tag.trim()).not.toBe('');
    }
  });

  it('post ids are unique', () => {
    const ids = FORUM_POSTS.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('stats have positive totals and non-empty trending topics and groups', () => {
    expect(FORUM_STATS.totalPosts).toBeGreaterThan(0);
    expect(FORUM_STATS.totalMembers).toBeGreaterThan(0);
    expect(FORUM_STATS.todaysActivity).toBeGreaterThanOrEqual(0);
    expect(FORUM_STATS.trendingTopics.length).toBeGreaterThan(0);
    for (const topic of FORUM_STATS.trendingTopics) {
      expect(topic.tag.trim()).not.toBe('');
      expect(topic.posts.trim()).not.toBe('');
    }
    expect(FORUM_STATS.popularGroups.length).toBeGreaterThan(0);
    for (const group of FORUM_STATS.popularGroups) {
      expect(group.name.trim()).not.toBe('');
      expect(group.members.trim()).not.toBe('');
    }
  });
});

describe('STORE — 24 reference product types + 8 categories (Phase 4)', () => {
  it('has exactly 24 products and 8 categories, 3 product types each', () => {
    expect(STORE_PRODUCTS).toHaveLength(24);
    expect(STORE_CATEGORIES).toHaveLength(8);
    for (const category of STORE_CATEGORIES) {
      expect(STORE_PRODUCTS.filter((p) => p.category === category)).toHaveLength(3);
    }
  });

  it('every category name is non-empty and unique', () => {
    for (const category of STORE_CATEGORIES) {
      expect(category.trim()).not.toBe('');
    }
    expect(new Set(STORE_CATEGORIES).size).toBe(STORE_CATEGORIES.length);
  });

  it('every product is bilingual, generic and honestly not for sale', () => {
    for (const product of STORE_PRODUCTS) {
      expect(product.id.trim()).not.toBe('');
      expect(product.name.trim()).not.toBe('');
      expect(product.nameAr.trim()).not.toBe('');
      expect(product.description.trim()).not.toBe('');
      expect(product.descriptionAr.trim()).not.toBe('');
      expect(product.category.trim()).not.toBe('');
      expect(product.unit.trim()).not.toBe('');
      expect(product.referencePrice).toBeGreaterThan(0);
      expect(product.priceStatus).toBe('reference-not-for-sale');
      expect(product.availability).toBe('not-for-sale');
      // No invented brands/ratings/reviews/discounts may return.
      const extra = product as unknown as Record<string, unknown>;
      expect(extra.rating).toBeUndefined();
      expect(extra.reviews).toBeUndefined();
      expect(extra.originalPrice).toBeUndefined();
      expect(extra.brand).toBeUndefined();
    }
  });

  it('product ids are unique and every product category is a listed category', () => {
    const ids = STORE_PRODUCTS.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const product of STORE_PRODUCTS) {
      expect(STORE_CATEGORIES).toContain(product.category);
    }
  });
});
