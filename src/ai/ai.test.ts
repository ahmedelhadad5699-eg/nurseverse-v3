import { askTutor, extractiveAnswer, TUTOR_SYSTEM_PROMPT } from './tutor';
import { ALL_LESSONS, ALL_QUIZ_SETS } from '../data/catalog';
import { registerLevel, resetContentCache } from '../content/repository';
import { AGENTS, agentById, routeAgent } from './agents';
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

describe('AI engine — specialist agents', () => {
  beforeEach(() => {
    resetIndex();
    resetContentCache();
    registerLevel(0, { lessons: ALL_LESSONS, quizzes: ALL_QUIZ_SETS });
    for (let level = 1; level <= 18; level += 1) {
      registerLevel(level, { lessons: [], quizzes: [] });
    }
  });

  it('ships one profile per specialist role with unique ids', () => {
    const ids = AGENTS.map((agent) => agent.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids).toContain('pharmacology');
    expect(ids).toContain('safety');
  });

  it('routes a question to the right specialist', () => {
    expect(routeAgent('What dose of insulin should I give?')).toBe('pharmacology');
    expect(routeAgent('Walk me through the catheterisation procedure')).toBe('skills');
    expect(routeAgent('How do I answer this NCLEX question?')).toBe('exam');
    expect(routeAgent('Explain the physiology of the nephron')).toBe('anatomy');
    expect(routeAgent('What is a cell?')).toBe('tutor');
  });

  it('keeps the pharmacology guardrails in the system prompt', async () => {
    const answer = await askTutor('What dose of insulin is safe?', { agentId: 'pharmacology' });
    expect(answer.agentId).toBe('pharmacology');
    expect(answer.routed).toBe(false);
    expect(answer.fellBack).toBe(true);
    expect(agentById('pharmacology').instructions).toMatch(/never calculate a dose/i);
  });

  it('marks an auto-routed answer as routed', async () => {
    const answer = await askTutor('What is the first-line management of status epilepticus?');
    expect(answer.routed).toBe(true);
    expect(answer.agentId).toBeDefined();
  });
});
