// Phase 14: the 13 shortest specialty lessons are deepened with bilingual
// extra sections (assessment pearls, red flags, teaching, documentation).
import { describe, expect, it } from '@jest/globals';
import { ALL_LESSONS } from '../catalog';
import { PHASE14_DEEPENING } from './phase14-deepening';

const AR = /[\u0600-\u06FF]/;
const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;

const EXPECTED_IDS = [
  'emerg-01',
  'pharm-01',
  'onc-01',
  'crit-03',
  'cardio-01',
  'cardio-02',
  'anat-02',
  'surg-02',
  'icu-01',
  'crit-01',
  'cardio-03',
  'found-02',
  'onc-02',
];

describe('phase14 deepening (13 shortest specialty lessons)', () => {
  it('covers exactly the 13 lessons, all real catalog ids', () => {
    expect(Object.keys(PHASE14_DEEPENING).sort()).toEqual([...EXPECTED_IDS].sort());
    const catalogIds = new Set(ALL_LESSONS.map((l) => l.id));
    for (const id of EXPECTED_IDS) expect(catalogIds.has(id)).toBe(true);
  });

  it('each lesson gains >=2 bilingual draft sections of meaningful length', () => {
    for (const id of EXPECTED_IDS) {
      const sections = PHASE14_DEEPENING[id].extraSections ?? [];
      expect(sections.length).toBeGreaterThanOrEqual(2);
      const enWords = sections.reduce((a, s) => a + words(s.bodyEn), 0);
      expect(enWords).toBeGreaterThanOrEqual(300);
      for (const s of sections) {
        expect(s.title.length).toBeGreaterThan(10);
        expect(AR.test(s.titleAr ?? '')).toBe(true);
        expect(words(s.bodyEn)).toBeGreaterThanOrEqual(130);
        expect(AR.test(s.bodyAr)).toBe(true);
        expect(words(s.bodyAr)).toBeGreaterThanOrEqual(80);
        expect(s.keyPoints.length).toBeGreaterThanOrEqual(3);
        expect(s.keyPointsAr?.length ?? 0).toBe(s.keyPoints.length);
        expect(s.keyPointsAr?.every((k) => AR.test(k))).toBe(true);
        expect(s.draft).toBe(true);
      }
    }
  });
});
