/**
 * Phase 21 lesson flashcards: derivation is verbatim from the lesson's
 * own bilingual key points, ids are stable, misaligned sections are
 * skipped (never half-translated), and real catalog coverage is
 * measured so the review doc can quote it honestly.
 */
import { ALL_LESSONS } from './catalog';
import {
  lessonDeckId,
  lessonFlashcardDeck,
  lessonIdFromDeckId,
} from './lessonFlashcards';
import type { Lesson } from './types';

const fixture = {
  id: 'NV-L99-001',
  title: 'Fixture Lesson',
  subtitle: 'Sub',
  subtitleAr: 'عنوان فرعي',
  sections: [
    {
      title: 'First',
      titleAr: 'الأول',
      bodyEn: 'x',
      bodyAr: 'x',
      keyPoints: ['Point one', 'Point two'],
      keyPointsAr: ['نقطة واحد', 'نقطة اثنان'],
    },
    {
      title: 'Misaligned',
      bodyEn: 'x',
      bodyAr: 'x',
      keyPoints: ['Only English'],
      keyPointsAr: [],
    },
    { title: 'Empty', bodyEn: 'x', bodyAr: 'x', keyPoints: [] },
  ],
} as unknown as Lesson;

describe('Phase 21 lesson-derived flashcards', () => {
  it('derives verbatim bilingual cards with stable ids, skipping bad sections', () => {
    const { deck, skippedSections } = lessonFlashcardDeck(fixture);
    expect(deck.id).toBe('lesson:NV-L99-001');
    expect(skippedSections).toBe(2);
    // 1 section list card + 2 per-key-point cloze cards.
    expect(deck.cards).toHaveLength(3);
    expect(deck.cards[0].id).toBe('lfc-NV-L99-001-0');
    expect(deck.cards[0].back).toContain('Point one');
    expect(deck.cards[0].backAr).toContain('نقطة واحد');
    expect(lessonIdFromDeckId(deck.id)).toBe('NV-L99-001');
    expect(lessonIdFromDeckId('deck-dka')).toBeNull();
    expect(lessonDeckId('NV-L01-001')).toBe('lesson:NV-L01-001');
  });

  it('covers the real catalog: nearly every lesson yields cards', () => {
    let lessonsWithCards = 0;
    let totalCards = 0;
    let totalSkipped = 0;
    const ids = new Set<string>();
    for (const lesson of ALL_LESSONS) {
      const { deck, skippedSections } = lessonFlashcardDeck(lesson);
      if (deck.cards.length > 0) lessonsWithCards += 1;
      totalCards += deck.cards.length;
      totalSkipped += skippedSections;
      for (const card of deck.cards) {
        expect(ids.has(card.id)).toBe(false);
        ids.add(card.id);
        expect(card.back.length).toBeGreaterThan(10);
        expect(card.backAr.length).toBeGreaterThan(5);
      }
    }
    // Phase 21: 3,048 section cards. Expansion 2026-12-11 adds one
    // cloze card per bilingual key point (9,234), the case self-check
    // cards (2,253) and escalation/mistakes/steps list cards
    // (751 each): 16,788 lesson cards, +8 from the ICU ventilator lesson deepening (ABCDEF bundle + weaning sections, 2026-12-11) = 16,796. crit-02 (DKA) has no
    // Arabic key points but now yields case cards, so every lesson
    // has a deck; 44 sections are still skipped for key points.
    expect(ALL_LESSONS.length).toBe(751);
    expect(lessonsWithCards).toBe(751);
    expect(totalCards).toBe(16796);
    expect(totalSkipped).toBe(44);
  });
});
