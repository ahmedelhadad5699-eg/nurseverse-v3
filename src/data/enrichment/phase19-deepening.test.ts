// Phase 19: the next 12 shortest lessons catalog-wide (369-374 EN
// words after Phase 15, measured on the merged catalog learners
// actually read) plus the 6 safety-critical thin lessons from the
// 2026-12-08 content audit each gain a bilingual extra section.
import { describe, expect, it } from '@jest/globals';
import { ALL_LESSONS } from '../catalog';
import { PHASE19_DEEPENING } from './phase19-deepening';

const AR = /[\u0600-\u06FF]/;
const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;

const EXPECTED_IDS = [
  'NV-L10-003',
  'NV-L05-044',
  'NV-L05-019',
  'NV-L08-003',
  'NV-L08-031',
  'NV-L10-011',
  'NV-L05-009',
  'NV-L06-041',
  'NV-L10-032',
  'NV-L01-002',
  'NV-L05-039',
  'NV-L08-026',
  // Safety-critical six (content audit).
  'NV-L04-029',
  'NV-L04-005',
  'NV-L04-022',
  'NV-L04-033',
  'NV-L05-042',
  'NV-L16-004',
];

describe('phase19 deepening (12 shortest + 6 safety-critical)', () => {
  it('covers exactly the 18 lessons, all real catalog ids', () => {
    expect(Object.keys(PHASE19_DEEPENING).sort()).toEqual(
      [...EXPECTED_IDS].sort(),
    );
    const catalogIds = new Set(ALL_LESSONS.map((l) => l.id));
    for (const id of EXPECTED_IDS) expect(catalogIds.has(id)).toBe(true);
  });

  it('each lesson gains a bilingual draft section of meaningful length', () => {
    for (const id of EXPECTED_IDS) {
      const sections = PHASE19_DEEPENING[id].extraSections ?? [];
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

  it('no lesson in the merged catalog is left under 374 EN words', () => {
    const thinnest = ALL_LESSONS.map((l) => ({
      id: l.id,
      en: l.sections.reduce((a, s) => a + words(s.bodyEn), 0),
    })).sort((a, b) => a.en - b.en)[0];
    expect(thinnest.en).toBeGreaterThanOrEqual(374);
  });
});
