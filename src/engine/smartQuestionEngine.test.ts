import {
  abilityBand,
  chooseNextQuestion,
  estimateDifficulty,
  initialAbility,
  recommendNextSet,
  successProbability,
  updateAbility,
} from './smartQuestionEngine';
import type { QuizQuestion } from '../data/types';

const q = (id: string, extra: Partial<QuizQuestion> = {}): QuizQuestion => ({
  id,
  question: 'Which action should the nurse take first for this patient?',
  options: ['Assess the patient', 'Document later', 'Wait and see', 'Ask the family'],
  correctIndex: 0,
  explanation: 'Assessment comes first.',
  explanationAr: 'التقييم أولاً.',
  ...extra,
});

describe('smart adaptive question engine', () => {
  it('starts at zero with no evidence and shrinks thin samples', () => {
    expect(initialAbility([])).toBe(0);
    expect(initialAbility([{ score: 1, total: 1 }])).toBeLessThan(0.6);
    expect(initialAbility([{ score: 95, total: 100 }])).toBeGreaterThan(1.5);
    expect(initialAbility([{ score: 10, total: 100 }])).toBeLessThan(-1.5);
  });

  it('updates ability by correctness and confidence', () => {
    const base = updateAbility(0, 0, true, null);
    expect(base).toBeGreaterThan(0);
    expect(updateAbility(0, 0, false, null)).toBeLessThan(0);
    // Confident error hurts more; guessed-correct helps less.
    expect(updateAbility(0, 0, false, 'sure')).toBeLessThan(updateAbility(0, 0, false, null));
    expect(updateAbility(0, 0, true, 'guessing')).toBeLessThan(base);
    expect(updateAbility(2.4, -2, true, 'sure')).toBeLessThanOrEqual(2.5);
  });

  it('estimates difficulty from visible features only', () => {
    const plain = estimateDifficulty(q('a'), 5);
    const hard = estimateDifficulty(
      q('qexp-lesson-esc-0', {
        vignette: 'A deteriorating patient with several competing findings and a long history.',
        question:
          'Which finding is NOT expected and should make the nurse escalate immediately for urgent senior help now?',
      }),
      14,
    );
    expect(hard).toBeGreaterThan(plain);
    expect(successProbability(1, 0)).toBeGreaterThan(successProbability(0, 0));
    expect(abilityBand(2).en).toBe('Advanced');
    expect(abilityBand(-2).ar.length).toBeGreaterThan(0);
  });

  it('prioritises missed, then fragile, then due, then new questions', () => {
    const candidates = [q('new-1'), q('due-1'), q('fragile-1'), q('wrong-1')];
    const opts = {
      ability: 0,
      wrongIds: ['wrong-1'],
      fragileIds: ['fragile-1'],
      dueIds: ['due-1'],
      seenIds: ['due-1', 'fragile-1', 'wrong-1'],
    };
    expect(chooseNextQuestion(candidates, opts)?.question.id).toBe('wrong-1');
    expect(chooseNextQuestion(candidates.slice(0, 3), opts)?.question.id).toBe('fragile-1');
    expect(chooseNextQuestion(candidates.slice(0, 2), opts)?.question.id).toBe('due-1');
    const fresh = chooseNextQuestion([q('new-1')], { ability: 0 });
    expect(fresh?.reasonAr).toContain('اختيار ذكي');
  });

  it('adapts: strong learners get harder picks than struggling learners', () => {
    const easy = q('qexp-lesson-sec-0', { question: 'Which section is this?' });
    const hard = q('qexp-lesson-esc-0', {
      vignette: 'Complex deteriorating patient.',
      question:
        'Which finding requires immediate escalation rather than routine observation and documentation?',
    });
    const strong = chooseNextQuestion([easy, hard], {
      ability: 1.6,
      level: 14,
      seenIds: [easy.id, hard.id],
    });
    const weak = chooseNextQuestion([easy, hard], {
      ability: -1.6,
      level: 14,
      seenIds: [easy.id, hard.id],
    });
    expect(strong?.question.id).toBe(hard.id);
    expect(weak?.question.id).toBe(easy.id);
  });

  it('recommends due, weakest, then unseen sets from real attempts', () => {
    const sets = [
      { id: 'a', title: 'A', level: 1 },
      { id: 'b', title: 'B', level: 2 },
      { id: 'c', title: 'C', level: 3 },
    ];
    expect(recommendNextSet(sets, {}, ['b'])?.setId).toBe('b');
    expect(
      recommendNextSet(sets, { a: { score: 9, total: 10 }, b: { score: 4, total: 10 } })?.setId,
    ).toBe('b');
    expect(recommendNextSet(sets, { a: { score: 10, total: 10 } })?.setId).toBe('b');
    expect(recommendNextSet([], {})).toBeUndefined();
  });
});
