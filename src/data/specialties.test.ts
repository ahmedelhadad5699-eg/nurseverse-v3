// NurseVerse V3 — Wave-1 specialty track tests.
// Every track, lesson, question and card in src/data/specialties.ts is
// checked for bilingual completeness and for id collisions with the
// existing core content (lessons, quizzes, flashcards) and the catalog.
import { GERMAN_DECKS } from './german';
import { SPECIALTY_TRACKS, getSpecialtyTrack } from './specialties';
import { ALL_DECKS, ALL_LESSONS, ALL_QUIZ_SETS } from './catalog';
import { LESSONS } from './lessons';
import { QUIZ_SETS } from './quizzes';
import { FLASHCARD_DECKS } from './flashcards';

describe('SPECIALTY_TRACKS — Wave-1 and Wave-2 tracks', () => {
  it('has at least 10 tracks with the expected ids', () => {
    expect(SPECIALTY_TRACKS.length).toBeGreaterThanOrEqual(10);
    const ids = SPECIALTY_TRACKS.map((t) => t.id);
    expect(ids).toEqual(
      expect.arrayContaining([
        'icu', 'emerg', 'peds', 'ob', 'mh', 'comm',
        'surg', 'onc', 'neph', 'home',
      ]),
    );
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('every track has bilingual name, tagline and description plus standards', () => {
    for (const track of SPECIALTY_TRACKS) {
      expect(track.name.trim()).not.toBe('');
      expect(track.nameAr.trim()).not.toBe('');
      expect(track.tagline.trim()).not.toBe('');
      expect(track.taglineAr.trim()).not.toBe('');
      expect(track.description.trim()).not.toBe('');
      expect(track.descriptionAr.trim()).not.toBe('');
      expect(track.standards.length).toBeGreaterThan(0);
      for (const standard of track.standards) expect(standard.trim()).not.toBe('');
    }
  });

  it('every track has exactly 2 lessons, 1 quiz set of 4 and 1 deck of 6', () => {
    for (const track of SPECIALTY_TRACKS) {
      expect(track.lessons).toHaveLength(2);
      expect(track.quizSets).toHaveLength(1);
      expect(track.quizSets[0].questions).toHaveLength(4);
      expect(track.decks).toHaveLength(1);
      expect(track.decks[0].cards).toHaveLength(6);
    }
  });

  it('getSpecialtyTrack finds a track and returns undefined for unknown ids', () => {
    expect(getSpecialtyTrack('icu')?.name).toBe('Critical Care (ICU)');
    expect(getSpecialtyTrack('no-such-track')).toBeUndefined();
  });

  it('totals: 20 lessons, 40 questions, 60 cards', () => {
    const lessons = SPECIALTY_TRACKS.flatMap((t) => t.lessons);
    const questions = SPECIALTY_TRACKS.flatMap((t) =>
      t.quizSets.flatMap((s) => s.questions),
    );
    const cards = SPECIALTY_TRACKS.flatMap((t) => t.decks.flatMap((d) => d.cards));
    expect(lessons).toHaveLength(20);
    expect(questions).toHaveLength(40);
    expect(cards).toHaveLength(60);
  });
});

describe('Specialty lessons — bilingual sections', () => {
  it('every lesson has ≥1 section with non-empty bodyEn/bodyAr', () => {
    for (const track of SPECIALTY_TRACKS) {
      for (const lesson of track.lessons) {
        expect(lesson.id.trim()).not.toBe('');
        expect(lesson.title.trim()).not.toBe('');
        expect(lesson.sections.length).toBeGreaterThanOrEqual(1);
        for (const section of lesson.sections) {
          expect(section.title.trim()).not.toBe('');
          expect(section.bodyEn.trim()).not.toBe('');
          expect(section.bodyAr.trim()).not.toBe('');
          expect(section.keyPoints.length).toBeGreaterThan(0);
        }
      }
    }
  });

  it('every specialty lesson links to its own track quiz set', () => {
    for (const track of SPECIALTY_TRACKS) {
      const setIds = track.quizSets.map((s) => s.id);
      for (const lesson of track.lessons) {
        expect(lesson.quizSetId).toBeDefined();
        expect(setIds).toContain(lesson.quizSetId);
      }
    }
  });
});

describe('Specialty quizzes — valid questions', () => {
  it('every question has correctIndex in range and non-empty explanations', () => {
    for (const track of SPECIALTY_TRACKS) {
      for (const set of track.quizSets) {
        for (const question of set.questions) {
          expect(question.id.trim()).not.toBe('');
          expect(question.question.trim()).not.toBe('');
          expect(question.options).toHaveLength(4);
          for (const option of question.options) expect(option.trim()).not.toBe('');
          expect(Number.isInteger(question.correctIndex)).toBe(true);
          expect(question.correctIndex).toBeGreaterThanOrEqual(0);
          expect(question.correctIndex).toBeLessThan(question.options.length);
          expect(question.explanation.trim()).not.toBe('');
          expect(question.explanationAr.trim()).not.toBe('');
        }
      }
    }
  });

  it('question ids are unique across specialty tracks', () => {
    const ids = SPECIALTY_TRACKS.flatMap((t) =>
      t.quizSets.flatMap((s) => s.questions.map((q) => q.id)),
    );
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe('Specialty flashcards — complete cards', () => {
  it('every card has front/back/backAr', () => {
    for (const track of SPECIALTY_TRACKS) {
      for (const deck of track.decks) {
        for (const card of deck.cards) {
          expect(card.id.trim()).not.toBe('');
          expect(card.front.trim()).not.toBe('');
          expect(card.back.trim()).not.toBe('');
          expect(card.backAr.trim()).not.toBe('');
        }
      }
    }
  });

  it('card ids are unique across specialty tracks', () => {
    const ids = SPECIALTY_TRACKS.flatMap((t) =>
      t.decks.flatMap((d) => d.cards.map((c) => c.id)),
    );
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe('Catalog — no id collisions with existing content', () => {
  it('specialty lesson ids do not collide with core lessons', () => {
    const coreIds = new Set(LESSONS.map((l) => l.id));
    for (const track of SPECIALTY_TRACKS) {
      for (const lesson of track.lessons) {
        expect(coreIds.has(lesson.id)).toBe(false);
      }
    }
  });

  it('specialty quiz and deck ids do not collide with core sets and decks', () => {
    const coreQuizIds = new Set(QUIZ_SETS.map((s) => s.id));
    const coreDeckIds = new Set(FLASHCARD_DECKS.map((d) => d.id));
    for (const track of SPECIALTY_TRACKS) {
      for (const set of track.quizSets) expect(coreQuizIds.has(set.id)).toBe(false);
      for (const deck of track.decks) expect(coreDeckIds.has(deck.id)).toBe(false);
    }
  });

  it('all lesson/quiz/deck ids are unique across the whole catalog', () => {
    const lessonIds = ALL_LESSONS.map((l) => l.id);
    expect(new Set(lessonIds).size).toBe(lessonIds.length);
    expect(ALL_LESSONS.length).toBeGreaterThanOrEqual(LESSONS.length + 20 + 5);

    const quizIds = ALL_QUIZ_SETS.map((s) => s.id);
    expect(new Set(quizIds).size).toBe(quizIds.length);
    expect(ALL_QUIZ_SETS.length).toBeGreaterThanOrEqual(QUIZ_SETS.length + 15);

    const deckIds = ALL_DECKS.map((d) => d.id);
    expect(new Set(deckIds).size).toBe(deckIds.length);
    expect(ALL_DECKS).toHaveLength(FLASHCARD_DECKS.length + GERMAN_DECKS.length + 10);

    const questionIds = ALL_QUIZ_SETS.flatMap((s) => s.questions.map((q) => q.id));
    expect(new Set(questionIds).size).toBe(questionIds.length);
    const cardIds = ALL_DECKS.flatMap((d) => d.cards.map((c) => c.id));
    expect(new Set(cardIds).size).toBe(cardIds.length);
  });
});
