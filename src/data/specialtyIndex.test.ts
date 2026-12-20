// Parity guard for the bundle-split specialty index: every field the
// entry/lazy-list screens render from SPECIALTY_TRACK_INDEX must match
// the real tracks in specialties.ts, in the same order. If a track is
// added or edited, this fails until the index is regenerated.
import { SPECIALTY_TRACKS } from './specialties';
import { SPECIALTY_TRACK_INDEX } from './specialtyIndex';
import { LESSON_INDEX } from './lessonIndex';

describe('specialtyIndex parity with SPECIALTY_TRACKS', () => {
  it('covers every track, in order, with identical metadata', () => {
    expect(SPECIALTY_TRACK_INDEX).toHaveLength(SPECIALTY_TRACKS.length);
    SPECIALTY_TRACKS.forEach((track, i) => {
      const meta = SPECIALTY_TRACK_INDEX[i];
      expect(meta.id).toBe(track.id);
      expect(meta.name).toBe(track.name);
      expect(meta.nameAr).toBe(track.nameAr);
      expect(meta.tagline).toBe(track.tagline);
      expect(meta.taglineAr).toBe(track.taglineAr);
      expect(meta.description).toBe(track.description);
      expect(meta.standards).toEqual(track.standards);
      expect(meta.lessonCount).toBe(track.lessons.length);
      expect(meta.quizCount).toBe(track.quizSets.length);
      expect(meta.deckCount).toBe(track.decks.length);
      expect(meta.cardCount).toBe(track.decks.reduce((n, d) => n + d.cards.length, 0));
      expect(meta.questionCount).toBe(
        track.quizSets.reduce((n, s) => n + s.questions.length, 0),
      );
      // Level/sectionCount match the catalog lesson the learner
      // actually opens (levelFix + enrichment), not the raw track.
      const catalogById = new Map(LESSON_INDEX.map((l) => [l.id, l]));
      expect(meta.lessons).toEqual(
        track.lessons.map((l) => ({
          id: l.id,
          title: l.title,
          level: catalogById.get(l.id)?.level,
          durationMin: l.durationMin,
          sectionCount: catalogById.get(l.id)?.sectionCount,
        })),
      );
      expect(meta.quizSets).toEqual(
        track.quizSets.map((s) => ({
          id: s.id,
          title: s.title,
          questionCount: s.questions.length,
        })),
      );
    });
  });
});
