// Phase 20: the next 12 shortest lessons catalog-wide (374-379 EN
// words after Phase 19, measured on the merged catalog) each gain a
// bilingual extra section, delivered through enrichment/apply.ts.
import { describe, expect, it } from '@jest/globals';
import { ALL_LESSONS } from '../catalog';
import { PHASE20_DEEPENING } from './phase20-deepening';

const AR = /[\u0600-\u06FF]/;
const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;

const EXPECTED_IDS = [
  'NV-L09-019',
  'NV-L10-023',
  'NV-L06-020',
  'NV-L06-036',
  'NV-L07-031',
  'NV-L08-030',
  'NV-L09-029',
  'NV-L06-011',
  'NV-L06-033',
  'NV-L08-018',
  'NV-L05-029',
  'NV-L10-033',
];

describe('phase20 deepening (next 12 shortest)', () => {
  it('covers exactly the 12 lessons, all real catalog ids', () => {
    expect(Object.keys(PHASE20_DEEPENING).sort()).toEqual(
      [...EXPECTED_IDS].sort(),
    );
    const catalogIds = new Set(ALL_LESSONS.map((l) => l.id));
    for (const id of EXPECTED_IDS) expect(catalogIds.has(id)).toBe(true);
  });

  it('each lesson gains a bilingual draft section of meaningful length', () => {
    for (const id of EXPECTED_IDS) {
      const sections = PHASE20_DEEPENING[id].extraSections ?? [];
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
        expect(s.bodyEn).not.toMatch(/\b\d+(\.\d+)?\s?(mg|mcg|ml|units?)\b/i);
      }
    }
  });

  it('merged catalog lessons now carry 5+ sections and >500 EN words', () => {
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

  it('no lesson in the merged catalog is left under 379 EN words', () => {
    const thinnest = ALL_LESSONS.map((l) => ({
      id: l.id,
      en: l.sections.reduce((a, s) => a + words(s.bodyEn), 0),
    })).sort((a, b) => a.en - b.en)[0];
    expect(thinnest.en).toBeGreaterThanOrEqual(379);
  });
});
