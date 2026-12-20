import { ALL_LESSONS, ALL_QUIZ_SETS } from '../data/catalog';
import {
  buildQuestionIndex,
  coverageAudit,
  observedDifficulty,
  pickRound,
  recordRound,
} from './questionEngine';

const index = buildQuestionIndex(ALL_QUIZ_SETS, ALL_LESSONS);

describe('question engine', () => {
  it('indexes every question once', () => {
    const total = ALL_QUIZ_SETS.reduce((n, s) => n + s.questions.length, 0);
    expect(index.length).toBe(total);
  });
  it('picks wrong-before first, then unseen, with no repeats', () => {
    const set = ALL_QUIZ_SETS[0];
    const cands = index.filter((q) => q.setId === set.id);
    const ids = cands.map((c) => c.question.id);
    const history = {
      [ids[3]]: { seen: 1, wrong: 1, lastISO: '2026-12-01' },
      [ids[0]]: { seen: 2, wrong: 0, lastISO: '2026-12-02' },
    };
    const round = pickRound(cands, { size: 5, history });
    expect(round[0].question.id).toBe(ids[3]);
    expect(round[round.length - 1].question.id === ids[0]).toBe(false);
    expect(new Set(round.map((r) => r.question.id)).size).toBe(round.length);
    const second = pickRound(cands, {
      size: 5,
      history,
      excludeIds: round.map((r) => r.question.id),
    });
    for (const r of second)
      expect(round.find((x) => x.question.id === r.question.id)).toBeUndefined();
  });
  it('records rounds and derives difficulty only from answers', () => {
    expect(observedDifficulty(undefined)).toBe('unrated');
    let h = {};
    for (let i = 0; i < 3; i += 1) h = recordRound(h, [{ id: 'x', correct: false }], '2026-12-05');
    expect(observedDifficulty((h as never)['x'])).toBe('hard');
  });
  it('audits coverage', () => {
    const rep = coverageAudit(index, ALL_LESSONS);
    expect(rep.lessons).toBe(ALL_LESSONS.length);
    expect(rep.questions).toBe(index.length);
  });
});
