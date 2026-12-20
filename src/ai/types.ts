// AI engine — shared types.

import type { ClinicalStage } from '../engine/clinicalReview';
//
// The platform talks to one interface. Providers are interchangeable and every
// answer is grounded in NurseVerse's own approved content: the retriever finds
// the passages first, and a provider may only use those passages. When no
// provider is configured (or the free quota is exhausted) the engine falls back
// to an extractive answer built from the same passages, with citations.

export type AiRole = 'system' | 'user' | 'assistant';

export type AiMessage = { role: AiRole; content: string };

/** One passage of platform content a answer can be grounded in. */
export type ContentCitation = {
  /** Lesson id, question id or flashcard deck id. */
  id: string;
  kind: 'lesson' | 'question' | 'deck';
  title: string;
  /** Section or question stem label inside the item. */
  section?: string;
  text: string;
  /** Relevance score from the retriever (higher is better). */
  score: number;
  /** Clinical review stage of the item this passage came from. */
  stage?: ClinicalStage;
  /** True when the item is not approved/published, so it is not validated guidance. */
  reviewRequired?: boolean;
};

export type AiAnswer = {
  text: string;
  provider: string;
  model?: string;
  /** Specialist profile that shaped the answer. */
  agentId?: string;
  /** True when the profile was routed from the question, not chosen by the learner. */
  routed?: boolean;
  citations: ContentCitation[];
  /** True when no model was called: quota, offline or no configuration. */
  fellBack: boolean;
  /**
   * Set when the passages behind the answer are not clinically approved yet, so
   * the screen can say so instead of presenting a draft as validated guidance.
   */
  reviewNotice?: string;
  /** How many of the cited passages are still under review. */
  underReview?: number;
};

export type AiRequestOptions = {
  /** Maximum passages to ground the answer in. Defaults to the agent's own. */
  topK?: number;
  /** Specialist profile chosen by the learner; omitted means auto-route. */
  agentId?: string;
  /** Hard cap on answer tokens, passed to providers that support it. */
  maxTokens?: number;
  temperature?: number;
};

export interface AiProvider {
  id: string;
  /** True when the provider has a key and can be called. */
  isConfigured(): boolean;
  /** Returns the answer text, or null when the call failed (quota, network). */
  complete(
    messages: AiMessage[],
    opts?: AiRequestOptions,
  ): Promise<{ text: string; model: string } | null>;
}
