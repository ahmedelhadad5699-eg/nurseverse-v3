// Phase 15: the 12 shortest lessons catalog-wide (360-369 EN words
// after Phase 14) are deepened with a bilingual extra section each,
// merged into the catalog so every one now carries 5 sections.
import { describe, expect, it } from '@jest/globals';
import { ALL_LESSONS } from '../catalog';
import { PHASE15_DEEPENING } from './phase15-deepening';

const AR = /[\u0600-\u06FF]/;
const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;

const EXPECTED_IDS = [
  'NV-L10-002',
  'NV-L05-033',
  'NV-L06-008',
  'NV-L06-035',
  'NV-L08-020',
  'NV-L06-012',
  'NV-L07-027',
  'NV-L08-027',
  'NV-L10-020',
  'NV-L06-034',
  'NV-L08-024',
  'NV-L07-005',
];

describe('phase15 deepening (12 shortest lessons catalog-wide)', () => {
  it('covers exactly the 12 lessons, all real catalog ids', () => {
    expect(Object.keys(PHASE15_DEEPENING).sort()).toEqual([...EXPECTED_IDS].sort());
    const catalogIds = new Set(ALL_LESSONS.map((l) => l.id));
    for (const id of EXPECTED_IDS) expect(catalogIds.has(id)).toBe(true);
  });

  it('each lesson gains a bilingual draft section of meaningful length', () => {
    for (const id of EXPECTED_IDS) {
      const sections = PHASE15_DEEPENING[id].extraSections ?? [];
      expect(sections.length).toBeGreaterThanOrEqual(1);
      for (const s of sections) {
        expect(s.title.length).toBeGreaterThan(10);
        expect(AR.test(s.titleAr ?? '')).toBe(true);
        expect(words(s.bodyEn)).toBeGreaterThanOrEqual(140);
        expect(AR.test(s.bodyAr)).toBe(true);
        expect(words(s.bodyAr)).toBeGreaterThanOrEqual(90);
        expect(s.keyPoints.length).toBeGreaterThanOrEqual(3);
        expect(s.keyPointsAr?.length ?? 0).toBe(s.keyPoints.length);
        expect(s.keyPointsAr?.every((k) => AR.test(k))).toBe(true);
        expect(s.draft).toBe(true);
      }
    }
  });

  it('merged catalog lessons now carry 5 sections and >500 EN words', () => {
    for (const id of EXPECTED_IDS) {
      const lesson = ALL_LESSONS.find((l) => l.id === id);
      expect(lesson).toBeDefined();
      expect(lesson?.sections.length).toBeGreaterThanOrEqual(5);
      const enWords = (lesson?.sections ?? []).reduce(
        (a, s) => a + words(s.bodyEn),
        0,
      );
      expect(enWords).toBeGreaterThan(500);
    }
  });

  it('no lesson in the catalog is left under 360 EN words of section body', () => {
    const thinnest = ALL_LESSONS.map((l) => ({
      id: l.id,
      en: l.sections.reduce((a, s) => a + words(s.bodyEn), 0),
    })).sort((a, b) => a.en - b.en)[0];
    expect(thinnest.en).toBeGreaterThanOrEqual(360);
  });
});
