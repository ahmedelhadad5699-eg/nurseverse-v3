import { askTutor, extractiveAnswer, TUTOR_SYSTEM_PROMPT } from './tutor';
import { ALL_LESSONS, ALL_QUIZ_SETS } from '../data/catalog';
import { registerLevel, resetContentCache } from '../content/repository';
import { buildIndex, resetIndex, searchContent, tokenize } from './retrieval';
import { configuredProviders, isAiConfigured } from './config';
import { availableProviders } from './providers';

describe('AI engine — retrieval', () => {
  beforeEach(() => {
    resetIndex();
    resetContentCache();
    // Real content, served from the legacy chunk so the test never loads a
    // dynamic chunk; every curriculum level is registered empty.
    registerLevel(0, { lessons: ALL_LESSONS, quizzes: ALL_QUIZ_SETS });
    for (let level = 1; level <= 18; level += 1) {
      registerLevel(level, { lessons: [], quizzes: [] });
    }
  });

  it('tokenizes and drops stop words', () => {
    expect(tokenize('What is the management of status epilepticus?')).toEqual([
      'management',
      'status',
      'epilepticus',
    ]);
  });

  it('indexes lessons and questions', async () => {
    const passages = await buildIndex();
    expect(passages.length).toBeGreaterThan(500);
    expect(passages.some((p) => p.kind === 'lesson')).toBe(true);
    expect(passages.some((p) => p.kind === 'question')).toBe(true);
  });

  it('finds status epilepticus content for a matching question', async () => {
    const hits = await searchContent('status epilepticus first line benzodiazepine', 5);
    expect(hits.length).toBeGreaterThan(0);
    expect(hits.some((h) => /NV-L08-026|epilep/i.test(`${h.id} ${h.title}`))).toBe(true);
  });

  it('returns nothing for an empty query', async () => {
    expect(await searchContent('   ', 5)).toEqual([]);
  });
});

describe('AI engine — tutor', () => {
  beforeEach(() => resetIndex());

  it('has no provider configured in the test environment', () => {
    expect(configuredProviders()).toEqual([]);
    expect(isAiConfigured()).toBe(false);
    expect(availableProviders()).toEqual([]);
  });

  it('falls back to an extractive answer with citations when no model is configured', async () => {
    const answer = await askTutor('What is the first-line drug for status epilepticus?');
    expect(answer.fellBack).toBe(true);
    expect(answer.provider).toBe('none');
    expect(answer.citations.length).toBeGreaterThan(0);
    expect(answer.text).toContain('[');
    expect(answer.text.length).toBeGreaterThan(80);
  });

  it('says plainly when the content does not cover a question', () => {
    const text = extractiveAnswer('zzz qqq', []);
    expect(text).toMatch(/could not find/i);
  });

  it('keeps the grounding rules in the system prompt', () => {
    expect(TUTOR_SYSTEM_PROMPT).toMatch(/ONLY from the CONTEXT/);
    expect(TUTOR_SYSTEM_PROMPT).toMatch(/Never invent/);
  });
});
