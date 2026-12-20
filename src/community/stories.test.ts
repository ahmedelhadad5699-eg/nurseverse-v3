/**
 * Forum depth: 24h tip stories + live Q&A sessions (pure logic).
 * Pins the honesty rules — no seeded content, expiry and session
 * state derived from real timestamps, upvotes counted from real
 * toggles only, ended queues closed, corrupt saves dropped.
 */
import {
  QA_SESSION_MAX_MS,
  QA_SESSION_MIN_MS,
  STORY_TTL_MS,
  activeStories,
  addQaQuestion,
  addQaSession,
  addTipStory,
  createQaQuestion,
  createQaSession,
  createTipStory,
  deriveStoriesQaSummary,
  emptyStoriesQaState,
  isStoryActive,
  markQuestionAnswered,
  parseStoriesQaState,
  pruneExpiredStories,
  qaSessionState,
  questionUpvotes,
  questionsForSession,
  removeQaQuestion,
  removeQaSession,
  removeTipStory,
  serializeStoriesQaState,
  sortQaSessions,
  storyTimeLeftLabel,
  storyTimeLeftMs,
  toggleQuestionUpvote,
  validateQaSession,
  validateTip,
  type QaQuestion,
  type QaSession,
  type TipStory,
} from './stories';

const NOW = '2026-12-07T12:00:00.000Z';
const at = (offsetMs: number, base = NOW) => new Date(Date.parse(base) + offsetMs).toISOString();
const HOUR = 60 * 60 * 1000;

const story = (overrides: Partial<TipStory> = {}): TipStory => ({
  id: 'story-1',
  author: 'You',
  mine: true,
  text: 'Check the IV site before hanging the antibiotic.',
  createdAtISO: NOW,
  expiresAtISO: at(STORY_TTL_MS),
  ...overrides,
});

const session = (overrides: Partial<QaSession> = {}): QaSession => ({
  id: 'qa-1',
  title: 'NCLEX pharmacology Q&A',
  host: 'You',
  mine: true,
  startsAtISO: at(HOUR),
  endsAtISO: at(2 * HOUR),
  createdAtISO: NOW,
  ...overrides,
});

const question = (overrides: Partial<QaQuestion> = {}): QaQuestion => ({
  id: 'q-1',
  sessionId: 'qa-1',
  author: 'You',
  mine: true,
  body: 'How do you prioritise insulin types?',
  createdAtISO: NOW,
  upvoteBase: 0,
  upvotedByMe: false,
  ...overrides,
});

describe('tip stories: creation + validation', () => {
  it('creates a story expiring exactly 24 hours later', () => {
    const tip = createTipStory('  Assess first, then act.  ', 'Ahmed', {
      topic: ' ICU ',
      nowISO: NOW,
      id: 'story-x',
    });
    expect(tip).toMatchObject({
      id: 'story-x',
      author: 'Ahmed',
      mine: true,
      text: 'Assess first, then act.',
      topic: 'ICU',
      createdAtISO: NOW,
      expiresAtISO: at(STORY_TTL_MS),
    });
  });

  it('rejects empty, over-limit, profane and link-spam tips', () => {
    expect(validateTip('   ').ok).toBe(false);
    expect(validateTip('x'.repeat(281)).ok).toBe(false);
    expect(validateTip('this is shit advice').ok).toBe(false);
    expect(
      validateTip('see https://a.example https://b.example https://c.example https://d.example').ok,
    ).toBe(false);
    expect(() => createTipStory('', 'You', { nowISO: NOW })).toThrow(/required/);
  });

  it('defaults a blank author to You and omits a blank topic', () => {
    const tip = createTipStory('Wash hands.', '  ', { topic: ' ', nowISO: NOW });
    expect(tip.author).toBe('You');
    expect(tip.topic).toBeUndefined();
  });
});

describe('tip stories: 24h expiry derived from timestamps', () => {
  it('is active from creation until exactly 24h later, then expired', () => {
    const tip = story();
    expect(isStoryActive(tip, NOW)).toBe(true);
    expect(isStoryActive(tip, at(STORY_TTL_MS - 1))).toBe(true);
    expect(isStoryActive(tip, at(STORY_TTL_MS))).toBe(false);
    expect(isStoryActive(tip, at(STORY_TTL_MS + HOUR))).toBe(false);
    // A future-dated story is not active yet either.
    expect(isStoryActive(tip, at(-HOUR))).toBe(false);
  });

  it('reports time left honestly and never negative', () => {
    const tip = story();
    expect(storyTimeLeftMs(tip, NOW)).toBe(STORY_TTL_MS);
    expect(storyTimeLeftMs(tip, at(STORY_TTL_MS + HOUR))).toBe(0);
    expect(storyTimeLeftLabel(tip, NOW)).toBe('24h left');
    expect(storyTimeLeftLabel(tip, at(23 * HOUR + 30 * 60000))).toBe('30m left');
    expect(storyTimeLeftLabel(tip, at(STORY_TTL_MS))).toBe('Expired');
  });

  it('activeStories filters expired and sorts newest first; prune drops them', () => {
    const old = story({ id: 'old', createdAtISO: at(-25 * HOUR), expiresAtISO: at(-HOUR) });
    const first = story({ id: 'first', createdAtISO: at(-2 * HOUR) });
    const second = story({ id: 'second', createdAtISO: at(-HOUR) });
    expect(activeStories([old, first, second], NOW).map((s) => s.id)).toEqual(['second', 'first']);
    expect(pruneExpiredStories([old, first], NOW).map((s) => s.id)).toEqual(['first']);
  });
});

describe('Q&A sessions: creation + validation', () => {
  it('creates a scheduled session with a real window', () => {
    const created = createQaSession('Sepsis Q&A', at(HOUR), at(2 * HOUR), 'Ahmed', {
      nowISO: NOW,
      id: 'qa-x',
    });
    expect(created).toMatchObject({
      id: 'qa-x',
      title: 'Sepsis Q&A',
      host: 'Ahmed',
      mine: true,
      startsAtISO: at(HOUR),
      endsAtISO: at(2 * HOUR),
      createdAtISO: NOW,
    });
  });

  it('rejects inverted, too-short, too-long and already-ended windows', () => {
    expect(validateQaSession('T', at(2 * HOUR), at(HOUR), NOW).ok).toBe(false);
    expect(validateQaSession('T', at(HOUR), at(HOUR + QA_SESSION_MIN_MS - 1), NOW).ok).toBe(false);
    expect(validateQaSession('T', at(HOUR), at(HOUR + QA_SESSION_MAX_MS + 1), NOW).ok).toBe(false);
    // Scheduling a session that is already over would fake history.
    expect(validateQaSession('T', at(-2 * HOUR), at(-HOUR), NOW).errors.join(' ')).toMatch(
      /already over/,
    );
    expect(validateQaSession('  ', at(HOUR), at(2 * HOUR), NOW).ok).toBe(false);
    expect(() => createQaSession('T', at(-2 * HOUR), at(-HOUR), 'You', { nowISO: NOW })).toThrow(
      /already over/,
    );
  });

  it('allows a session that starts in the past but is still live', () => {
    const live = createQaSession('Live now', at(-30 * 60000), at(30 * 60000), 'You', {
      nowISO: NOW,
    });
    expect(qaSessionState(live, NOW)).toBe('live');
  });
});

describe('Q&A sessions: state derived from timestamps', () => {
  it('is scheduled before start, live in [start, end), ended at/after end', () => {
    const s = session();
    expect(qaSessionState(s, NOW)).toBe('scheduled');
    expect(qaSessionState(s, at(HOUR - 1))).toBe('scheduled');
    expect(qaSessionState(s, at(HOUR))).toBe('live');
    expect(qaSessionState(s, at(2 * HOUR - 1))).toBe('live');
    expect(qaSessionState(s, at(2 * HOUR))).toBe('ended');
    expect(qaSessionState(s, at(3 * HOUR))).toBe('ended');
  });

  it('an unparseable window can never pose as live', () => {
    expect(qaSessionState(session({ startsAtISO: 'not-a-date' }), NOW)).toBe('ended');
  });

  it('sorts live first, then scheduled soonest, then ended most recent', () => {
    const endedOld = session({
      id: 'ended-old',
      startsAtISO: at(-5 * HOUR),
      endsAtISO: at(-4 * HOUR),
    });
    const endedNew = session({ id: 'ended-new', startsAtISO: at(-2 * HOUR), endsAtISO: at(-HOUR) });
    const scheduledFar = session({
      id: 'sched-far',
      startsAtISO: at(5 * HOUR),
      endsAtISO: at(6 * HOUR),
    });
    const scheduledSoon = session({
      id: 'sched-soon',
      startsAtISO: at(HOUR),
      endsAtISO: at(2 * HOUR),
    });
    const live = session({ id: 'live', startsAtISO: at(-30 * 60000), endsAtISO: at(30 * 60000) });
    expect(
      sortQaSessions([endedOld, scheduledFar, live, endedNew, scheduledSoon], NOW).map((s) => s.id),
    ).toEqual(['live', 'sched-soon', 'sched-far', 'ended-new', 'ended-old']);
  });
});

describe('Q&A questions: queue, upvotes, answers', () => {
  it('accepts questions while scheduled and live, closes the queue when ended', () => {
    expect(createQaQuestion(session(), 'Queued ahead?', 'You', { nowISO: NOW }).body).toBe(
      'Queued ahead?',
    );
    const live = session({ startsAtISO: at(-HOUR), endsAtISO: at(HOUR) });
    expect(createQaQuestion(live, 'Live question?', 'You', { nowISO: NOW }).upvoteBase).toBe(0);
    const ended = session({ startsAtISO: at(-2 * HOUR), endsAtISO: at(-HOUR) });
    expect(() => createQaQuestion(ended, 'Too late?', 'You', { nowISO: NOW })).toThrow(/ended/);
    expect(() => createQaQuestion(session(), '  ', 'You', { nowISO: NOW })).toThrow(/required/);
  });

  it('counts upvotes as stored base + exactly one of mine, toggled', () => {
    expect(questionUpvotes(question())).toBe(0);
    expect(questionUpvotes(question({ upvoteBase: 3, upvotedByMe: true }))).toBe(4);
    expect(questionUpvotes(question({ upvoteBase: -2 }))).toBe(0);

    let state = { ...emptyStoriesQaState(), sessions: [session()], questions: [question()] };
    state = toggleQuestionUpvote(state, 'q-1');
    expect(questionUpvotes(state.questions[0])).toBe(1);
    state = toggleQuestionUpvote(state, 'q-1');
    expect(questionUpvotes(state.questions[0])).toBe(0);
    // Unknown id is a no-op, not a crash or an invented question.
    expect(toggleQuestionUpvote(state, 'missing')).toBe(state);
  });

  it('orders the queue: open by upvotes then oldest, answered last', () => {
    const low = question({ id: 'low', createdAtISO: at(-3 * HOUR), upvoteBase: 1 });
    const highNew = question({ id: 'high-new', createdAtISO: at(-HOUR), upvoteBase: 5 });
    const highOld = question({ id: 'high-old', createdAtISO: at(-2 * HOUR), upvoteBase: 5 });
    const answered = question({
      id: 'answered',
      createdAtISO: at(-4 * HOUR),
      upvoteBase: 99,
      answeredAtISO: at(-30 * 60000),
    });
    const otherSession = question({ id: 'other', sessionId: 'qa-2', upvoteBase: 50 });
    expect(
      questionsForSession([low, answered, highNew, otherSession, highOld], 'qa-1').map((q) => q.id),
    ).toEqual(['high-old', 'high-new', 'low', 'answered']);
  });

  it('marks answered once, with an optional validated answer', () => {
    let state = { ...emptyStoriesQaState(), sessions: [session()], questions: [question()] };
    state = markQuestionAnswered(state, 'q-1', '  Rapid-acting first.  ', at(HOUR));
    expect(state.questions[0]).toMatchObject({
      answeredAtISO: at(HOUR),
      answer: 'Rapid-acting first.',
    });
    // Answering again keeps the first answer/timestamp.
    const again = markQuestionAnswered(state, 'q-1', 'Changed.', at(2 * HOUR));
    expect(again).toBe(state);
    expect(() =>
      markQuestionAnswered(
        { ...emptyStoriesQaState(), questions: [question()] },
        'q-1',
        'x'.repeat(1001),
        NOW,
      ),
    ).toThrow(/1000 characters/);
  });
});

describe('local store transitions', () => {
  it('starts honestly empty — no seeded stories, sessions or questions', () => {
    expect(emptyStoriesQaState()).toEqual({ stories: [], sessions: [], questions: [] });
    expect(parseStoriesQaState(null, NOW)).toEqual(emptyStoriesQaState());
    expect(parseStoriesQaState('not json', NOW)).toEqual(emptyStoriesQaState());
    expect(parseStoriesQaState('{"stories":"nope"}', NOW)).toEqual(emptyStoriesQaState());
  });

  it('adds items, dedupes by id, and prunes expired stories on add', () => {
    const expired = story({ id: 'expired', createdAtISO: at(-25 * HOUR) });
    let state = { ...emptyStoriesQaState(), stories: [expired] };
    state = addTipStory(state, story({ id: 'fresh' }), NOW);
    expect(state.stories.map((s) => s.id)).toEqual(['fresh']);
    state = addTipStory(state, story({ id: 'fresh', text: 'Updated tip.' }), NOW);
    expect(state.stories).toHaveLength(1);
    expect(state.stories[0].text).toBe('Updated tip.');

    state = addQaSession(state, session());
    state = addQaSession(state, session({ title: 'Renamed' }));
    expect(state.sessions).toHaveLength(1);
    expect(state.sessions[0].title).toBe('Renamed');

    state = addQaQuestion(state, question());
    // A question for a session that does not exist is never stored.
    expect(addQaQuestion(state, question({ id: 'orphan', sessionId: 'missing' }))).toBe(state);
  });

  it('only my own story/session/question can be deleted; session delete cascades', () => {
    const theirs = story({ id: 'theirs', author: 'Sara', mine: false });
    const mine = story({ id: 'mine' });
    let state = {
      stories: [theirs, mine],
      sessions: [session(), session({ id: 'qa-2', host: 'Sara', mine: false })],
      questions: [question(), question({ id: 'q-2', sessionId: 'qa-2' })],
    };
    expect(removeTipStory(state, 'theirs')).toBe(state);
    state = removeTipStory(state, 'mine');
    expect(state.stories.map((s) => s.id)).toEqual(['theirs']);

    expect(removeQaSession(state, 'qa-2')).toBe(state);
    state = removeQaSession(state, 'qa-1');
    expect(state.sessions.map((s) => s.id)).toEqual(['qa-2']);
    expect(state.questions.map((q) => q.id)).toEqual(['q-2']);

    expect(removeQaQuestion(state, 'q-2')).not.toBe(state); // mine: true in fixture
    const notMine = { ...state, questions: [question({ id: 'q-3', mine: false })] };
    expect(removeQaQuestion(notMine, 'q-3')).toBe(notMine);
  });

  it('summary counts only real items at the given time', () => {
    const state = {
      stories: [story(), story({ id: 'old', createdAtISO: at(-25 * HOUR) })],
      sessions: [
        session({ id: 'live', startsAtISO: at(-HOUR), endsAtISO: at(HOUR) }),
        session({ id: 'sched' }),
        session({ id: 'ended', startsAtISO: at(-3 * HOUR), endsAtISO: at(-2 * HOUR) }),
      ],
      questions: [question(), question({ id: 'q-2', answeredAtISO: NOW })],
    };
    expect(deriveStoriesQaSummary(state, NOW)).toEqual({
      activeStories: 1,
      liveSessions: 1,
      scheduledSessions: 1,
      endedSessions: 1,
      openQuestions: 1,
      answeredQuestions: 1,
    });
  });
});

describe('persistence round-trip', () => {
  it('serializes with pruning and parses back the same real items', () => {
    const state = {
      stories: [story(), story({ id: 'old', createdAtISO: at(-25 * HOUR) })],
      sessions: [session()],
      questions: [question({ upvotedByMe: true })],
    };
    const parsed = parseStoriesQaState(serializeStoriesQaState(state, NOW), NOW);
    expect(parsed.stories.map((s) => s.id)).toEqual(['story-1']);
    expect(parsed.stories[0].expiresAtISO).toBe(at(STORY_TTL_MS));
    expect(parsed.sessions.map((s) => s.id)).toEqual(['qa-1']);
    expect(parsed.questions[0]).toMatchObject({ id: 'q-1', upvoteBase: 0, upvotedByMe: true });
  });

  it('drops malformed items and orphaned questions from a corrupt save', () => {
    const raw = JSON.stringify({
      stories: [story(), { id: 7 }, null, story({ id: 'bad-date', createdAtISO: 'nope' })],
      sessions: [
        session(),
        session({ id: 'inverted', startsAtISO: at(2 * HOUR), endsAtISO: at(HOUR) }),
      ],
      questions: [
        question(),
        question({ id: 'orphan', sessionId: 'gone' }),
        { id: 'broken' },
        question({ id: 'q-neg', upvoteBase: -5, upvotedByMe: 'yes' as unknown as boolean }),
      ],
    });
    const parsed = parseStoriesQaState(raw, NOW);
    expect(parsed.stories.map((s) => s.id)).toEqual(['story-1']);
    expect(parsed.sessions.map((s) => s.id)).toEqual(['qa-1']);
    expect(parsed.questions.map((q) => q.id)).toEqual(['q-1', 'q-neg']);
    // Negative/non-boolean upvote fields normalize to honest zeroes.
    expect(parsed.questions[1]).toMatchObject({ upvoteBase: 0, upvotedByMe: false });
  });
});
