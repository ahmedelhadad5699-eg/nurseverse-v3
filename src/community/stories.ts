/**
 * NurseVerse V3 — forum depth: tip stories + live Q&A sessions
 * (pure logic, local-first).
 *
 * Two structures on top of the forum, following the social.ts pattern:
 * everything here is derived from real on-device data and real
 * timestamps only. There is NO seeded content: a fresh device has zero
 * stories, zero sessions and zero questions, and the UI says so.
 *
 * - Tip stories: short nursing tips that expire exactly 24 hours after
 *   they were created. Expiry is derived from `createdAtISO` on every
 *   read (and pruned on load/save), never from a stored "active" flag
 *   that could go stale.
 * - Q&A sessions: a host schedules a session with a real start/end.
 *   Its state — scheduled / live / ended — is derived from those
 *   timestamps against `now`, never stored. Questions queue up before
 *   and during a session (asking closes when it ends), are ordered by
 *   real upvotes, and can be marked answered by the host.
 *
 * Honest limits baked in:
 * - Stories have a server table (forum_stories, schema v5.6) and a
 *   sync client (remote.ts, Phase 21); until Ahmed applies v5.4+v5.6
 *   and the learner signs in, stories persist on this device only
 *   (AsyncStorage key below, wired in StoriesQaPanels) and the UI
 *   says so. Sessions/questions have no server tables yet and remain
 *   device-only. Nothing here claims live viewers.
 * - Upvotes follow the forum reaction model: `upvoteBase` is a stored
 *   count from elsewhere (0 for anything created on this device) and
 *   my own upvote adds exactly one. Counts are never invented.
 * - "Live" means the session window is open right now for questions;
 *   there is no audio/video stream behind it and the UI says so.
 */

import {
  containsProfanity,
  countLinks,
  MAX_LINKS_PER_POST,
  type ValidationResult,
} from './moderation';

/* ------------------------------------------------------------------ */
/* Constants                                                           */
/* ------------------------------------------------------------------ */

/** AsyncStorage key for the local stories/Q&A store (see StoriesQaPanels). */
export const STORIES_QA_STORAGE_KEY = '@nurseverse/forum-stories-qa/v1';

/** A tip story lives exactly this long after creation. */
export const STORY_TTL_MS = 24 * 60 * 60 * 1000;

export const TIP_TEXT_MAX = 280;
export const TIP_TOPIC_MAX = 40;
export const QA_TITLE_MAX = 120;
export const QA_QUESTION_MAX = 500;
export const QA_ANSWER_MAX = 1000;

/** Session length bounds: long enough to be useful, short enough to host. */
export const QA_SESSION_MIN_MS = 15 * 60 * 1000;
export const QA_SESSION_MAX_MS = 4 * 60 * 60 * 1000;

/** Local-store caps so one device never grows unbounded. */
export const STORIES_MAX = 100;
export const QA_SESSIONS_MAX = 50;
export const QA_QUESTIONS_MAX = 500;

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

export interface TipStory {
  id: string;
  author: string;
  /** True when the learner on this device wrote it. */
  mine?: boolean;
  /** The short nursing tip itself. */
  text: string;
  /** Optional short topic label the author typed, e.g. "IV therapy". */
  topic?: string;
  createdAtISO: string;
  /** createdAtISO + STORY_TTL_MS, stored for display; activity is re-derived. */
  expiresAtISO: string;
}

export type QaSessionState = 'scheduled' | 'live' | 'ended';

export interface QaSession {
  id: string;
  title: string;
  host: string;
  /** True when the learner on this device hosts it (can answer/delete). */
  mine?: boolean;
  topic?: string;
  startsAtISO: string;
  endsAtISO: string;
  createdAtISO: string;
}

export interface QaQuestion {
  id: string;
  sessionId: string;
  author: string;
  mine?: boolean;
  body: string;
  createdAtISO: string;
  /** Stored upvotes from elsewhere; 0 for questions created on this device. */
  upvoteBase: number;
  /** My single upvote, toggled locally. Adds exactly one to the total. */
  upvotedByMe: boolean;
  /** Set when the host answers; answered questions leave the open queue. */
  answeredAtISO?: string;
  answer?: string;
}

export interface StoriesQaState {
  stories: TipStory[];
  sessions: QaSession[];
  questions: QaQuestion[];
}

export function emptyStoriesQaState(): StoriesQaState {
  return { stories: [], sessions: [], questions: [] };
}

export const QA_SESSION_STATE_META: Record<QaSessionState, { label: string; labelAr: string }> = {
  scheduled: { label: 'Scheduled', labelAr: 'مجدولة' },
  live: { label: 'Live now', labelAr: 'مباشرة الآن' },
  ended: { label: 'Ended', labelAr: 'انتهت' },
};

/* ------------------------------------------------------------------ */
/* Validation (same first line of defence as posts/replies)            */
/* ------------------------------------------------------------------ */

function checkText(
  text: string,
  label: string,
  max: number,
  errors: string[],
  { links = true }: { links?: boolean } = {},
): void {
  const value = (text ?? '').trim();
  if (!value) {
    errors.push(`${label} is required.`);
    return;
  }
  if (value.length > max) {
    errors.push(`${label} must be ${max} characters or fewer (currently ${value.length}).`);
  }
  if (containsProfanity(value)) {
    errors.push(
      `${label} contains language that is not allowed in the community. Please rephrase.`,
    );
  }
  if (links && countLinks(value) > MAX_LINKS_PER_POST) {
    errors.push(`${label} may contain at most ${MAX_LINKS_PER_POST} links.`);
  }
}

export function validateTip(text: string, topic?: string): ValidationResult {
  const errors: string[] = [];
  checkText(text ?? '', 'Tip', TIP_TEXT_MAX, errors);
  if (topic?.trim()) checkText(topic, 'Topic', TIP_TOPIC_MAX, errors, { links: false });
  return { ok: errors.length === 0, errors };
}

export function validateQaQuestion(body: string): ValidationResult {
  const errors: string[] = [];
  checkText(body ?? '', 'Question', QA_QUESTION_MAX, errors);
  return { ok: errors.length === 0, errors };
}

export function validateQaAnswer(answer: string): ValidationResult {
  const errors: string[] = [];
  checkText(answer ?? '', 'Answer', QA_ANSWER_MAX, errors);
  return { ok: errors.length === 0, errors };
}

/**
 * Validate a session window against real timestamps. A session must
 * end after it starts, last between the min/max bounds, and not
 * already be over — scheduling into the past would fake a "live" or
 * "ended" session that never happened.
 */
export function validateQaSession(
  title: string,
  startsAtISO: string,
  endsAtISO: string,
  nowISO: string = new Date().toISOString(),
  topic?: string,
): ValidationResult {
  const errors: string[] = [];
  checkText(title ?? '', 'Session title', QA_TITLE_MAX, errors, { links: false });
  if (topic?.trim()) checkText(topic, 'Topic', TIP_TOPIC_MAX, errors, { links: false });
  const start = Date.parse(startsAtISO);
  const end = Date.parse(endsAtISO);
  const now = Date.parse(nowISO);
  if (!Number.isFinite(start) || !Number.isFinite(end)) {
    errors.push('Session start and end times are required.');
  } else if (end <= start) {
    errors.push('Session must end after it starts.');
  } else {
    if (end - start < QA_SESSION_MIN_MS) {
      errors.push(`Session must last at least ${QA_SESSION_MIN_MS / 60000} minutes.`);
    }
    if (end - start > QA_SESSION_MAX_MS) {
      errors.push(`Session may last at most ${QA_SESSION_MAX_MS / 3600000} hours.`);
    }
    if (Number.isFinite(now) && end <= now) {
      errors.push('That session window is already over. Pick a time that has not ended yet.');
    }
  }
  return { ok: errors.length === 0, errors };
}

/* ------------------------------------------------------------------ */
/* Creators (throw on invalid input, like createPostData)              */
/* ------------------------------------------------------------------ */

function makeId(prefix: string, nowISO: string): string {
  return `${prefix}-${Date.parse(nowISO) || Date.now()}-${Math.floor(Math.random() * 100000)}`;
}

function cleanAuthor(author?: string): string {
  return author?.trim() ? author.trim() : 'You';
}

export interface CreateTipOptions {
  topic?: string;
  nowISO?: string;
  id?: string;
}

export function createTipStory(
  text: string,
  author = 'You',
  options: CreateTipOptions = {},
): TipStory {
  const validation = validateTip(text ?? '', options.topic);
  if (!validation.ok) throw new Error(validation.errors.join(' '));
  const nowISO = options.nowISO ?? new Date().toISOString();
  const created = Date.parse(nowISO);
  const createdAtISO = Number.isFinite(created)
    ? new Date(created).toISOString()
    : new Date().toISOString();
  const topic = options.topic?.trim();
  return {
    id: options.id ?? makeId('story', createdAtISO),
    author: cleanAuthor(author),
    mine: true,
    text: text.trim(),
    ...(topic ? { topic } : {}),
    createdAtISO,
    expiresAtISO: new Date(Date.parse(createdAtISO) + STORY_TTL_MS).toISOString(),
  };
}

export interface CreateQaSessionOptions {
  topic?: string;
  nowISO?: string;
  id?: string;
}

export function createQaSession(
  title: string,
  startsAtISO: string,
  endsAtISO: string,
  host = 'You',
  options: CreateQaSessionOptions = {},
): QaSession {
  const nowISO = options.nowISO ?? new Date().toISOString();
  const validation = validateQaSession(title ?? '', startsAtISO, endsAtISO, nowISO, options.topic);
  if (!validation.ok) throw new Error(validation.errors.join(' '));
  const topic = options.topic?.trim();
  return {
    id: options.id ?? makeId('qa-session', nowISO),
    title: title.trim(),
    host: cleanAuthor(host),
    mine: true,
    ...(topic ? { topic } : {}),
    startsAtISO: new Date(Date.parse(startsAtISO)).toISOString(),
    endsAtISO: new Date(Date.parse(endsAtISO)).toISOString(),
    createdAtISO: new Date(Date.parse(nowISO) || Date.now()).toISOString(),
  };
}

export interface CreateQaQuestionOptions {
  nowISO?: string;
  id?: string;
}

/**
 * Build a question for a session. Asking is open while the session is
 * scheduled (the queue fills ahead of time) and while it is live;
 * once it has ended the queue is closed and this throws.
 */
export function createQaQuestion(
  session: QaSession,
  body: string,
  author = 'You',
  options: CreateQaQuestionOptions = {},
): QaQuestion {
  const validation = validateQaQuestion(body ?? '');
  if (!validation.ok) throw new Error(validation.errors.join(' '));
  const nowISO = options.nowISO ?? new Date().toISOString();
  if (qaSessionState(session, nowISO) === 'ended') {
    throw new Error('This Q&A session has ended, so its question queue is closed.');
  }
  return {
    id: options.id ?? makeId('qa-question', nowISO),
    sessionId: session.id,
    author: cleanAuthor(author),
    mine: true,
    body: body.trim(),
    createdAtISO: new Date(Date.parse(nowISO) || Date.now()).toISOString(),
    upvoteBase: 0,
    upvotedByMe: false,
  };
}

/* ------------------------------------------------------------------ */
/* Derived state from real timestamps                                  */
/* ------------------------------------------------------------------ */

function toMs(iso: string): number {
  return Date.parse(iso);
}

/** A story is active from creation until exactly 24 hours later. */
export function isStoryActive(story: TipStory, nowISO: string = new Date().toISOString()): boolean {
  const created = toMs(story.createdAtISO);
  const now = toMs(nowISO);
  if (!Number.isFinite(created) || !Number.isFinite(now)) return false;
  return now >= created && now < created + STORY_TTL_MS;
}

/** Milliseconds until expiry; 0 when already expired (never negative). */
export function storyTimeLeftMs(
  story: TipStory,
  nowISO: string = new Date().toISOString(),
): number {
  const created = toMs(story.createdAtISO);
  const now = toMs(nowISO);
  if (!Number.isFinite(created) || !Number.isFinite(now)) return 0;
  return Math.max(0, created + STORY_TTL_MS - now);
}

/** Short honest label like "23h left" / "45m left" / "Expired". */
export function storyTimeLeftLabel(
  story: TipStory,
  nowISO: string = new Date().toISOString(),
): string {
  const left = storyTimeLeftMs(story, nowISO);
  if (left <= 0) return 'Expired';
  const minutes = Math.ceil(left / 60000);
  if (minutes < 60) return `${minutes}m left`;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return rest > 0 ? `${hours}h ${rest}m left` : `${hours}h left`;
}

/** Active stories only, newest first — what the rail renders. */
export function activeStories(
  stories: TipStory[],
  nowISO: string = new Date().toISOString(),
): TipStory[] {
  return stories
    .filter((story) => isStoryActive(story, nowISO))
    .sort((a, b) => b.createdAtISO.localeCompare(a.createdAtISO));
}

/** Drop expired stories (load/save pruning; reads also filter). */
export function pruneExpiredStories(
  stories: TipStory[],
  nowISO: string = new Date().toISOString(),
): TipStory[] {
  return stories.filter((story) => isStoryActive(story, nowISO));
}

/**
 * Session state derived from its window: before start = scheduled,
 * start <= now < end = live, now >= end = ended. An unparseable
 * window is treated as ended so it can never pose as live.
 */
export function qaSessionState(
  session: QaSession,
  nowISO: string = new Date().toISOString(),
): QaSessionState {
  const start = toMs(session.startsAtISO);
  const end = toMs(session.endsAtISO);
  const now = toMs(nowISO);
  if (!Number.isFinite(start) || !Number.isFinite(end) || !Number.isFinite(now)) return 'ended';
  if (now < start) return 'scheduled';
  if (now < end) return 'live';
  return 'ended';
}

const SESSION_STATE_ORDER: Record<QaSessionState, number> = { live: 0, scheduled: 1, ended: 2 };

/**
 * Display order: live first (ending soonest), then scheduled
 * (starting soonest), then ended (most recently ended first).
 */
export function sortQaSessions(
  sessions: QaSession[],
  nowISO: string = new Date().toISOString(),
): QaSession[] {
  return [...sessions].sort((a, b) => {
    const stateA = qaSessionState(a, nowISO);
    const stateB = qaSessionState(b, nowISO);
    if (SESSION_STATE_ORDER[stateA] !== SESSION_STATE_ORDER[stateB]) {
      return SESSION_STATE_ORDER[stateA] - SESSION_STATE_ORDER[stateB];
    }
    if (stateA === 'live') return a.endsAtISO.localeCompare(b.endsAtISO);
    if (stateA === 'scheduled') return a.startsAtISO.localeCompare(b.startsAtISO);
    return b.endsAtISO.localeCompare(a.endsAtISO);
  });
}

/** Total upvotes: stored base + exactly one for mine. Never invented. */
export function questionUpvotes(question: QaQuestion): number {
  return Math.max(0, Math.floor(question.upvoteBase) || 0) + (question.upvotedByMe ? 1 : 0);
}

export function isQuestionAnswered(question: QaQuestion): boolean {
  return typeof question.answeredAtISO === 'string' && question.answeredAtISO.length > 0;
}

/**
 * The question queue for one session: open questions first, ordered
 * by real upvotes (desc) then oldest first (fair queue), then
 * answered questions in the order they were answered.
 */
export function questionsForSession(questions: QaQuestion[], sessionId: string): QaQuestion[] {
  return questions
    .filter((q) => q.sessionId === sessionId)
    .sort((a, b) => {
      const answeredA = isQuestionAnswered(a);
      const answeredB = isQuestionAnswered(b);
      if (answeredA !== answeredB) return answeredA ? 1 : -1;
      if (answeredA && answeredB) {
        return (a.answeredAtISO ?? '').localeCompare(b.answeredAtISO ?? '');
      }
      return (
        questionUpvotes(b) - questionUpvotes(a) || a.createdAtISO.localeCompare(b.createdAtISO)
      );
    });
}

export interface StoriesQaSummary {
  activeStories: number;
  liveSessions: number;
  scheduledSessions: number;
  endedSessions: number;
  openQuestions: number;
  answeredQuestions: number;
}

/** Real counts only, derived at `now` — safe to show in headers. */
export function deriveStoriesQaSummary(
  state: StoriesQaState,
  nowISO: string = new Date().toISOString(),
): StoriesQaSummary {
  const summary: StoriesQaSummary = {
    activeStories: activeStories(state.stories, nowISO).length,
    liveSessions: 0,
    scheduledSessions: 0,
    endedSessions: 0,
    openQuestions: 0,
    answeredQuestions: 0,
  };
  for (const session of state.sessions) {
    const sessionState = qaSessionState(session, nowISO);
    if (sessionState === 'live') summary.liveSessions += 1;
    else if (sessionState === 'scheduled') summary.scheduledSessions += 1;
    else summary.endedSessions += 1;
  }
  for (const question of state.questions) {
    if (isQuestionAnswered(question)) summary.answeredQuestions += 1;
    else summary.openQuestions += 1;
  }
  return summary;
}

/* ------------------------------------------------------------------ */
/* Local store transitions (pure; the panel hook persists the result)  */
/* ------------------------------------------------------------------ */

export function addTipStory(
  state: StoriesQaState,
  story: TipStory,
  nowISO: string = new Date().toISOString(),
): StoriesQaState {
  const rest = pruneExpiredStories(state.stories, nowISO).filter((s) => s.id !== story.id);
  return { ...state, stories: [story, ...rest].slice(0, STORIES_MAX) };
}

/** Remove one of my own stories. Someone else's story is never removed here. */
export function removeTipStory(state: StoriesQaState, storyId: string): StoriesQaState {
  const story = state.stories.find((s) => s.id === storyId);
  if (!story || story.mine !== true) return state;
  return { ...state, stories: state.stories.filter((s) => s.id !== storyId) };
}

export function addQaSession(state: StoriesQaState, session: QaSession): StoriesQaState {
  const rest = state.sessions.filter((s) => s.id !== session.id);
  return { ...state, sessions: [session, ...rest].slice(0, QA_SESSIONS_MAX) };
}

/**
 * Delete one of my own sessions and its questions with it. Sessions
 * hosted by someone else cannot be deleted from this device.
 */
export function removeQaSession(state: StoriesQaState, sessionId: string): StoriesQaState {
  const session = state.sessions.find((s) => s.id === sessionId);
  if (!session || session.mine !== true) return state;
  return {
    ...state,
    sessions: state.sessions.filter((s) => s.id !== sessionId),
    questions: state.questions.filter((q) => q.sessionId !== sessionId),
  };
}

export function addQaQuestion(state: StoriesQaState, question: QaQuestion): StoriesQaState {
  if (!state.sessions.some((s) => s.id === question.sessionId)) return state;
  const rest = state.questions.filter((q) => q.id !== question.id);
  return { ...state, questions: [...rest, question].slice(-QA_QUESTIONS_MAX) };
}

/** Toggle my single upvote on a question (same toggle semantics as reactions). */
export function toggleQuestionUpvote(state: StoriesQaState, questionId: string): StoriesQaState {
  if (!state.questions.some((q) => q.id === questionId)) return state;
  return {
    ...state,
    questions: state.questions.map((q) =>
      q.id === questionId ? { ...q, upvotedByMe: !q.upvotedByMe } : q,
    ),
  };
}

/**
 * Mark a question answered (host action — the panel only offers it on
 * my sessions). An optional written answer is validated; answering
 * twice keeps the first answer and timestamp.
 */
export function markQuestionAnswered(
  state: StoriesQaState,
  questionId: string,
  answer?: string,
  nowISO: string = new Date().toISOString(),
): StoriesQaState {
  const question = state.questions.find((q) => q.id === questionId);
  if (!question || isQuestionAnswered(question)) return state;
  const trimmed = answer?.trim();
  if (trimmed) {
    const validation = validateQaAnswer(trimmed);
    if (!validation.ok) throw new Error(validation.errors.join(' '));
  }
  return {
    ...state,
    questions: state.questions.map((q) =>
      q.id === questionId
        ? {
            ...q,
            answeredAtISO: new Date(Date.parse(nowISO) || Date.now()).toISOString(),
            ...(trimmed ? { answer: trimmed } : {}),
          }
        : q,
    ),
  };
}

/** Remove one of my own questions. */
export function removeQaQuestion(state: StoriesQaState, questionId: string): StoriesQaState {
  const question = state.questions.find((q) => q.id === questionId);
  if (!question || question.mine !== true) return state;
  return { ...state, questions: state.questions.filter((q) => q.id !== questionId) };
}

/* ------------------------------------------------------------------ */
/* Persistence: defensive parse / prune-on-save serialize              */
/* ------------------------------------------------------------------ */

export function isTipStory(value: unknown): value is TipStory {
  if (typeof value !== 'object' || value === null) return false;
  const s = value as Partial<TipStory>;
  return (
    typeof s.id === 'string' &&
    typeof s.author === 'string' &&
    typeof s.text === 'string' &&
    s.text.trim().length > 0 &&
    typeof s.createdAtISO === 'string' &&
    Number.isFinite(Date.parse(s.createdAtISO))
  );
}

export function isQaSession(value: unknown): value is QaSession {
  if (typeof value !== 'object' || value === null) return false;
  const s = value as Partial<QaSession>;
  return (
    typeof s.id === 'string' &&
    typeof s.title === 'string' &&
    typeof s.host === 'string' &&
    typeof s.startsAtISO === 'string' &&
    typeof s.endsAtISO === 'string' &&
    Number.isFinite(Date.parse(s.startsAtISO)) &&
    Number.isFinite(Date.parse(s.endsAtISO)) &&
    Date.parse(s.endsAtISO) > Date.parse(s.startsAtISO)
  );
}

export function isQaQuestion(value: unknown): value is QaQuestion {
  if (typeof value !== 'object' || value === null) return false;
  const q = value as Partial<QaQuestion>;
  return (
    typeof q.id === 'string' &&
    typeof q.sessionId === 'string' &&
    typeof q.author === 'string' &&
    typeof q.body === 'string' &&
    q.body.trim().length > 0 &&
    typeof q.createdAtISO === 'string' &&
    Number.isFinite(Date.parse(q.createdAtISO))
  );
}

function normalizeStory(story: TipStory): TipStory {
  return {
    ...story,
    expiresAtISO: new Date(Date.parse(story.createdAtISO) + STORY_TTL_MS).toISOString(),
  };
}

function normalizeQuestion(question: QaQuestion): QaQuestion {
  return {
    ...question,
    upvoteBase:
      typeof question.upvoteBase === 'number' && question.upvoteBase > 0
        ? Math.floor(question.upvoteBase)
        : 0,
    upvotedByMe: question.upvotedByMe === true,
  };
}

/**
 * Parse the persisted store. Anything malformed is dropped, expired
 * stories are pruned, and questions whose session no longer exists
 * are dropped with it — a corrupt/old save can never resurrect fake
 * or orphaned content. Null/garbage input yields the honest empty
 * state (no seeded stories, sessions or questions, ever).
 */
export function parseStoriesQaState(
  raw: string | null,
  nowISO: string = new Date().toISOString(),
): StoriesQaState {
  if (!raw) return emptyStoriesQaState();
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) return emptyStoriesQaState();
    const p = parsed as Partial<StoriesQaState>;
    const stories = pruneExpiredStories(
      (Array.isArray(p.stories) ? p.stories.filter(isTipStory) : []).map(normalizeStory),
      nowISO,
    ).slice(0, STORIES_MAX);
    const sessions = (Array.isArray(p.sessions) ? p.sessions.filter(isQaSession) : []).slice(
      0,
      QA_SESSIONS_MAX,
    );
    const sessionIds = new Set(sessions.map((s) => s.id));
    const questions = (Array.isArray(p.questions) ? p.questions.filter(isQaQuestion) : [])
      .filter((q) => sessionIds.has(q.sessionId))
      .map(normalizeQuestion)
      .slice(-QA_QUESTIONS_MAX);
    return { stories, sessions, questions };
  } catch {
    return emptyStoriesQaState();
  }
}

/** Serialize for AsyncStorage, pruning expired stories on the way out. */
export function serializeStoriesQaState(
  state: StoriesQaState,
  nowISO: string = new Date().toISOString(),
): string {
  return JSON.stringify({
    stories: pruneExpiredStories(state.stories, nowISO).slice(0, STORIES_MAX),
    sessions: state.sessions.slice(0, QA_SESSIONS_MAX),
    questions: state.questions.slice(-QA_QUESTIONS_MAX),
  });
}
