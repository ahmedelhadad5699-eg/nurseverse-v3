// AI engine — content retrieval (RAG).
//
// Builds one lexical index over the platform's own approved content: every
// lesson section, key point and question explanation. The tutor may only answer
// from what this module returns, which is what keeps answers inside NurseVerse's
// validated material instead of the model's memory.
//
// The index is built lazily on first use and cached; it is pure JavaScript and
// works offline.

import { loadAllContent } from '../content/repository';
import type { ContentCitation } from './types';

type Passage = {
  id: string;
  kind: 'lesson' | 'question';
  title: string;
  section?: string;
  text: string;
  /** Term frequencies for scoring. */
  terms: Map<string, number>;
  length: number;
};

const STOP_WORDS = new Set([
  'the', 'a', 'an', 'and', 'or', 'of', 'to', 'in', 'is', 'are', 'was', 'were', 'be', 'been',
  'for', 'on', 'at', 'by', 'with', 'as', 'that', 'this', 'it', 'its', 'from', 'you', 'your',
  'what', 'which', 'when', 'how', 'why', 'do', 'does', 'did', 'can', 'should', 'would',
  'من', 'في', 'على', 'إلى', 'عن', 'أن', 'إن', 'هو', 'هي', 'ما', 'ماذا', 'كيف', 'لماذا',
]);

export function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .split(/\s+/)
    .filter((t) => t.length > 1 && !STOP_WORDS.has(t));
}

let index: Passage[] | null = null;
let docFreq: Map<string, number> | null = null;
let avgLength = 0;

function addPassage(
  out: Passage[],
  item: { id: string; kind: 'lesson' | 'question'; title: string; section?: string; text: string },
): void {
  const terms = new Map<string, number>();
  const tokens = tokenize(item.text);
  for (const token of tokens) terms.set(token, (terms.get(token) ?? 0) + 1);
  if (tokens.length === 0) return;
  out.push({ ...item, terms, length: tokens.length });
}

/** Build (once) the passage index over lessons and questions. */
export async function buildIndex(): Promise<Passage[]> {
  if (index) return index;
  if (building) return building;
  building = build();
  return building;
}

let building: Promise<Passage[]> | null = null;

async function build(): Promise<Passage[]> {
  // The library is 18 MB of curriculum: it is fetched here, once, on the first
  // tutor question, never at app start.
  const { lessons, quizzes } = await loadAllContent();
  const passages: Passage[] = [];

  for (const lesson of lessons) {
    for (const section of lesson.sections ?? []) {
      addPassage(passages, {
        id: lesson.id,
        kind: 'lesson',
        title: lesson.title,
        section: section.title,
        text: `${lesson.title}. ${section.title}. ${section.bodyEn} ${(section.keyPoints ?? []).join(' ')}`,
      });
    }
  }

  for (const set of quizzes) {
    for (const question of set.questions) {
      addPassage(passages, {
        id: question.id,
        kind: 'question',
        title: set.title,
        section: question.question,
        text: `${question.question} ${question.explanation}`,
      });
    }
  }

  const df = new Map<string, number>();
  let totalLength = 0;
  for (const passage of passages) {
    totalLength += passage.length;
    for (const term of passage.terms.keys()) df.set(term, (df.get(term) ?? 0) + 1);
  }
  avgLength = passages.length ? totalLength / passages.length : 0;
  docFreq = df;
  index = passages;
  return passages;
}

/** BM25 score of one passage against the query terms. */
function score(passage: Passage, queryTerms: string[]): number {
  if (!docFreq) return 0;
  const k1 = 1.5;
  const b = 0.75;
  let total = 0;
  for (const term of queryTerms) {
    const tf = passage.terms.get(term);
    if (!tf) continue;
    const df = docFreq.get(term) ?? 0;
    const idf = Math.log(1 + (index!.length - df + 0.5) / (df + 0.5));
    const norm = tf * (k1 + 1) / (tf + k1 * (1 - b + (b * passage.length) / (avgLength || 1)));
    total += idf * norm;
  }
  return total;
}

/** Rank passages for a query. Returns the top `k` citations. */
export async function searchContent(query: string, k = 5): Promise<ContentCitation[]> {
  const passages = await buildIndex();
  const queryTerms = tokenize(query);
  if (queryTerms.length === 0) return [];

  const scored = passages
    .map((passage) => ({ passage, s: score(passage, queryTerms) }))
    .filter((row) => row.s > 0)
    .sort((a, b) => b.s - a.s)
    .slice(0, k);

  return scored.map(({ passage, s }) => ({
    id: passage.id,
    kind: passage.kind,
    title: passage.title,
    section: passage.section,
    text: passage.text,
    score: Math.round(s * 100) / 100,
  }));
}

/** Test hook: drop the cached index. */
export function resetIndex(): void {
  index = null;
  building = null;
  docFreq = null;
  avgLength = 0;
}
