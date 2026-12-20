/**
 * Mind map after every lesson (owner directive 2026-12-11): derivation
 * is verbatim from the lesson, and every openable lesson in the real
 * catalog produces a non-empty map.
 */
import { ALL_LESSONS } from '../data/catalog';
import { lessonMindMap } from './lessonMindMap';
import type { Lesson } from '../data/types';

const fixture = {
  id: 'NV-L99-001',
  title: 'Fixture Lesson',
  subtitleAr: 'درس تجريبي',
  sections: [
    {
      title: 'First',
      titleAr: 'الأول',
      bodyEn: 'x',
      bodyAr: 'x',
      keyPoints: ['Point one', 'Point two', 'Point three', 'Point four'],
      keyPointsAr: ['نقطة واحد', 'نقطة اثنان', 'نقطة ثلاث', 'نقطة أربع'],
    },
    { title: 'Empty', bodyEn: 'x', bodyAr: 'x', keyPoints: [] },
  ],
  caseStudy: { escalate: [{ en: 'Call for help', ar: 'اطلب المساعدة' }] },
} as unknown as Lesson;

describe('lesson mind map', () => {
  it('derives center, section branches (max 3 nodes) and escalate verbatim', () => {
    const map = lessonMindMap(fixture);
    expect(map.center).toEqual({ en: 'Fixture Lesson', ar: 'درس تجريبي' });
    expect(map.branches).toHaveLength(2);
    expect(map.branches[0].title).toEqual({ en: 'First', ar: 'الأول' });
    expect(map.branches[0].nodes).toHaveLength(3);
    expect(map.branches[0].nodes[0]).toEqual({ en: 'Point one', ar: 'نقطة واحد' });
    expect(map.branches[1].kind).toBe('escalate');
    expect(map.branches[1].nodes[0].en).toBe('Call for help');
  });

  it('every openable lesson has a non-empty mind map', () => {
    expect(ALL_LESSONS.length).toBeGreaterThan(700);
    const missing = ALL_LESSONS.filter((lesson) => lessonMindMap(lesson).branches.length === 0);
    expect(missing.map((l) => l.id)).toEqual([]);
  });
});
