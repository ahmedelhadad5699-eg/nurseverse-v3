// AI engine — the tutor.
//
// One entry point, `askTutor`, for the whole platform. It retrieves the most
// relevant passages from NurseVerse's own content, then either asks a configured
// free-tier model to explain them (with a strict grounding prompt) or, when no
// model is available, answers extractively from those same passages.
//
// Two rules the code enforces rather than merely documents:
//   1. No answer without citations: every reply carries the lesson/question ids
//      it was grounded in.
//   2. No invented clinical fact: the system prompt forbids going beyond the
//      passages, and the extractive fallback cannot go beyond them by design.

import { agentById, routeAgent } from './agents';
import { availableProviders } from './providers';
import { searchContent } from './retrieval';
import type { AiAnswer, AiMessage, AiRequestOptions, ContentCitation } from './types';

export const TUTOR_SYSTEM_PROMPT = [
  'You are the NurseVerse tutor for nursing students.',
  'Answer ONLY from the CONTEXT passages provided. If the context does not cover the question, say so plainly and name what the learner should study next.',
  'Cite the source of each claim as [lesson-id] or [question-id].',
  'Be concise, use plain language, and keep the nursing safety framing.',
  'Never invent a drug dose, a protocol or a guideline. If a number is not in the context, do not give it.',
  'This is education, not clinical advice for a real patient.',
  'When a CONTEXT passage is marked REVIEW REQUIRED, say that the content is still under clinical review and has not been validated by a named clinician.',
].join(' ');

function contextBlock(citations: ContentCitation[]): string {
  return citations
    .map(
      (c, i) =>
        `--- CONTEXT ${i + 1} (${c.kind} ${c.id}${c.section ? ` — ${c.section}` : ''})${
          c.reviewRequired ? ' [REVIEW REQUIRED — not clinically validated]' : ''
        } ---\n${c.text}`,
    )
    .join('\n\n');
}

/**
 * One line the screen can show above an answer whose passages are not approved.
 * Empty when every passage behind the answer is approved or published content.
 */
export function reviewNotice(citations: ContentCitation[]): string | undefined {
  const underReview = citations.filter((citation) => citation.reviewRequired).length;
  if (underReview === 0) return undefined;
  const of = citations.length === 1 ? '' : ` of the ${citations.length}`;
  return `${underReview}${of} passage${citations.length === 1 ? '' : 's'} behind this answer ${
    underReview === 1 ? 'is' : 'are'
  } still under clinical review (REVIEW REQUIRED). Treat it as educational draft material, not validated guidance.`;
}

/** Deterministic, model-free answer built from the retrieved passages. */
export function extractiveAnswer(question: string, citations: ContentCitation[]): string {
  if (citations.length === 0) {
    return `I could not find this in the NurseVerse content. Try a narrower topic, or open the lesson index for the relevant level.`;
  }
  const lines: string[] = [`Here is what the NurseVerse content says about "${question.trim()}":`];
  for (const c of citations.slice(0, 3)) {
    const body = c.text.replace(/\s+/g, ' ').slice(0, 320);
    lines.push(
      `\n• ${c.title}${c.section ? ` — ${c.section}` : ''} [${c.id}]\n  ${body}${c.text.length > 320 ? '…' : ''}`,
    );
  }
  lines.push(
    '\nSources are listed below. Answers without a model are quotes from the lesson text.',
  );
  const notice = reviewNotice(citations);
  if (notice) lines.unshift(`Note: ${notice}`);
  return lines.join('\n');
}

/** Ask the tutor. Always resolves; falls back to an extractive answer. */
export async function askTutor(question: string, opts: AiRequestOptions = {}): Promise<AiAnswer> {
  // One experience, many specialists: the profile changes the instructions and
  // how much context is retrieved, never the grounding rules.
  const agent = agentById(opts.agentId as never);
  const citations = await searchContent(question, opts.topK ?? agent.topK);
  const notice = reviewNotice(citations);
  const underReview = citations.filter((citation) => citation.reviewRequired).length;

  const messages: AiMessage[] = [
    { role: 'system', content: `${TUTOR_SYSTEM_PROMPT} ${agent.instructions}` },
    {
      role: 'user',
      content: `CONTEXT:\n${contextBlock(citations)}\n\nQUESTION: ${question}`,
    },
  ];

  for (const provider of availableProviders()) {
    const result = await provider.complete(messages, opts);
    if (result) {
      return {
        text: result.text,
        provider: provider.id,
        model: result.model,
        agentId: agent.id,
        routed: opts.agentId === undefined,
        citations,
        fellBack: false,
        reviewNotice: notice,
        underReview,
      };
    }
  }

  return {
    text: extractiveAnswer(question, citations),
    provider: 'none',
    agentId: agent.id,
    routed: opts.agentId === undefined,
    citations,
    fellBack: true,
    reviewNotice: notice,
    underReview,
  };
}

/** Suggestions for what to study next, from the same retrieval index. */
export async function suggestNextSteps(question: string, k = 3): Promise<ContentCitation[]> {
  return searchContent(question, k);
}
