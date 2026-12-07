import {
  MAX_ANSWER_CHARS,
  MAX_REFLECTIONS_PER_SCENARIO,
  applySimulationReflection,
  cleanReflectionAnswers,
  latestReflection,
  sanitizeSimulationReflections,
} from './reflection';
import type { SimulationReflection } from './reflection';

const entry = (savedAtISO: string, text = 'Called for help early'): SimulationReflection => ({
  scenarioId: 'sepsis',
  answers: { 'went-well': text },
  score: 80,
  maxScore: 100,
  outcome: 'stabilising',
  savedAtISO,
});

describe('cleanReflectionAnswers', () => {
  it('trims, caps, and drops empty or unknown answers', () => {
    const cleaned = cleanReflectionAnswers({
      'went-well': '  Recognised the bundle  ',
      hardest: '   ',
      'next-time': 'x'.repeat(MAX_ANSWER_CHARS + 50),
      bogus: 'nope',
    });
    expect(cleaned?.['went-well']).toBe('Recognised the bundle');
    expect(cleaned?.hardest).toBeUndefined();
    expect(cleaned?.['next-time']).toHaveLength(MAX_ANSWER_CHARS);
    expect(cleaned).not.toHaveProperty('bogus');
  });

  it('returns null when nothing usable remains', () => {
    expect(cleanReflectionAnswers({})).toBeNull();
    expect(cleanReflectionAnswers(null)).toBeNull();
    expect(cleanReflectionAnswers('text')).toBeNull();
  });
});

describe('applySimulationReflection', () => {
  it('stores newest first and caps history per scenario', () => {
    let store = applySimulationReflection({}, entry('2026-12-01T10:00:00.000Z', 'first'));
    store = applySimulationReflection(store, entry('2026-12-02T10:00:00.000Z', 'second'));
    expect(latestReflection(store, 'sepsis')?.answers['went-well']).toBe('second');
    for (let i = 0; i < MAX_REFLECTIONS_PER_SCENARIO + 2; i += 1) {
      store = applySimulationReflection(store, entry(`2026-12-0${3 + i}T10:00:00.000Z`, `r${i}`));
    }
    expect(store.sepsis).toHaveLength(MAX_REFLECTIONS_PER_SCENARIO);
  });

  it('ignores empty reflections without changing the store', () => {
    const store = applySimulationReflection({}, entry('2026-12-01T10:00:00.000Z'));
    const empty = { ...entry('2026-12-02T10:00:00.000Z'), answers: { hardest: '  ' } };
    expect(applySimulationReflection(store, empty)).toBe(store);
  });
});

describe('sanitizeSimulationReflections', () => {
  it('loads legacy/missing payloads as empty', () => {
    expect(sanitizeSimulationReflections(undefined)).toEqual({});
    expect(sanitizeSimulationReflections(null)).toEqual({});
    expect(sanitizeSimulationReflections([])).toEqual({});
  });

  it('drops unknown scenarios and malformed entries, keeps valid ones', () => {
    const cleaned = sanitizeSimulationReflections({
      sepsis: [entry('2026-12-01T10:00:00.000Z'), { answers: {} }, 'junk'],
      'not-a-scenario': [entry('2026-12-01T10:00:00.000Z')],
      'code-blue': [{ ...entry('2026-12-01T10:00:00.000Z'), scenarioId: 'code-blue', score: 999 }],
    });
    expect(cleaned.sepsis).toHaveLength(1);
    expect(cleaned).not.toHaveProperty('not-a-scenario');
    // Score is clamped to the max, never trusted as-is.
    expect(cleaned['code-blue']?.[0].score).toBe(100);
  });
});
