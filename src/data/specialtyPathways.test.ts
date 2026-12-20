import { SPECIALTY_PATHWAYS, pathwayLessonIds } from './specialtyPathways';
import { SPECIALTY_PATHWAY_COUNTS } from './specialtyPathwayCounts';
import { ICU_PATHWAY_LESSON_IDS } from './icuPathway';
import { SPECIALTY_PATHWAY_LESSON_IDS } from './specialtyPathwayIds';
import { LESSON_INDEX } from './lessonIndex';

const TRACKS = ['emerg', 'peds', 'ob', 'mh', 'comm', 'surg', 'onc', 'neph', 'home'];

describe('specialty pathways (all 10 tracks complete)', () => {
  it('covers the 9 non-ICU tracks; ICU pathway exists separately', () => {
    expect(Object.keys(SPECIALTY_PATHWAYS).sort()).toEqual([...TRACKS].sort());
    expect(ICU_PATHWAY_LESSON_IDS.length).toBe(SPECIALTY_PATHWAY_COUNTS.icu);
  });

  it('light pathway-id module matches the real pathways exactly', () => {
    expect(SPECIALTY_PATHWAY_LESSON_IDS.icu).toEqual(ICU_PATHWAY_LESSON_IDS);
    for (const trackId of TRACKS) {
      expect(SPECIALTY_PATHWAY_LESSON_IDS[trackId]).toEqual(
        pathwayLessonIds(SPECIALTY_PATHWAYS[trackId]),
      );
    }
  });

  it('every pathway lesson is a real openable lesson with pinned title', () => {
    const byId = new Map(LESSON_INDEX.map((l) => [l.id, l.title]));
    for (const trackId of TRACKS) {
      const pathway = SPECIALTY_PATHWAYS[trackId];
      const ids = pathwayLessonIds(pathway);
      expect(new Set(ids).size).toBe(ids.length);
      expect(ids.length).toBe(SPECIALTY_PATHWAY_COUNTS[trackId]);
      expect(ids.length).toBeGreaterThanOrEqual(20);
      expect(pathway.stages.length).toBeGreaterThanOrEqual(7);
      for (const stage of pathway.stages) {
        expect(stage.titleAr.length).toBeGreaterThan(0);
        expect(stage.goalAr.length).toBeGreaterThan(0);
        expect(stage.lessons.length).toBeGreaterThan(0);
        for (const lesson of stage.lessons) {
          expect(byId.get(lesson.id)).toBe(lesson.title);
        }
      }
      // The track's own 2 specialty lessons are inside its pathway.
      expect(ids).toContain(`${trackId}-01`);
      expect(ids).toContain(`${trackId}-02`);
    }
  });
});
