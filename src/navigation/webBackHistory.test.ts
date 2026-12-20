/**
 * Web/phone back-button bridge: browser back must move inside the
 * platform (detail -> list -> tabs) instead of leaving it, and must
 * still leave naturally from the root. See webBackHistory.ts.
 */
import { WebBackHistorySync, canGoBackFromState, type NavStateLike } from './webBackHistory';

const stack = (names: string[], tab?: { index: number; history?: unknown[] }): NavStateLike => ({
  index: names.length - 1,
  routes: names.map((name, i) =>
    i === names.length - 1 && tab
      ? {
          name,
          state: {
            index: tab.index,
            routes: ['Home', 'Learn', 'Quizzes', 'Flashcards', 'Tools', 'More'].map((n) => ({
              name: n,
            })),
            history: tab.history,
          },
        }
      : { name },
  ),
});

describe('canGoBackFromState', () => {
  it('root Main/Home cannot go back', () => {
    expect(canGoBackFromState(stack(['Main'], { index: 0, history: [{}] }))).toBe(false);
  });
  it('detail screen on the stack can go back', () => {
    expect(canGoBackFromState(stack(['Main', 'Specialties', 'SpecialtyDetail']))).toBe(true);
  });
  it('auth stack SignIn can go back to Welcome', () => {
    expect(canGoBackFromState(stack(['Welcome', 'SignIn']))).toBe(true);
    expect(canGoBackFromState(stack(['Welcome']))).toBe(false);
  });
  it('non-first tab can go back; Home with tab history can too', () => {
    expect(canGoBackFromState(stack(['Main'], { index: 5, history: [{}, {}] }))).toBe(true);
    expect(canGoBackFromState(stack(['Main'], { index: 0, history: [{}, {}, {}] }))).toBe(true);
  });
  it('empty/missing state cannot go back', () => {
    expect(canGoBackFromState(undefined)).toBe(false);
    expect(canGoBackFromState(null)).toBe(false);
    expect(canGoBackFromState({ routes: [] })).toBe(false);
  });
});

function harness(initialCanGoBack: boolean) {
  let can = initialCanGoBack;
  const calls = { push: 0, back: 0, goBack: 0 };
  const queued: Array<() => void> = [];
  const sync = new WebBackHistorySync({
    history: {
      pushState: () => {
        calls.push += 1;
      },
      back: () => {
        calls.back += 1;
      },
    },
    canGoBack: () => can,
    goBack: () => {
      calls.goBack += 1;
    },
    schedule: (fn) => {
      queued.push(fn);
    },
  });
  return {
    sync,
    calls,
    setCan: (v: boolean) => {
      can = v;
    },
    flush: () => {
      queued.splice(0).forEach((fn) => fn());
    },
  };
}

describe('WebBackHistorySync', () => {
  it('arms exactly one sentinel while the app can go back', () => {
    const h = harness(true);
    h.sync.sync();
    h.sync.sync();
    expect(h.calls.push).toBe(1);
    expect(h.sync.isArmed).toBe(true);
  });

  it('browser back goes back in-app and re-arms while still deep', () => {
    const h = harness(true);
    h.sync.sync();
    h.sync.handlePopState(); // browser back: detail -> list
    expect(h.calls.goBack).toBe(1);
    h.sync.sync(); // state change after goBack, still can go back
    expect(h.calls.push).toBe(2);
    h.flush();
    expect(h.calls.push).toBe(2); // no double arm
  });

  it('browser back to the root does not re-arm; next press exits', () => {
    const h = harness(true);
    h.sync.sync();
    h.setCan(false);
    h.sync.handlePopState();
    h.sync.sync();
    h.flush();
    expect(h.calls.push).toBe(1);
    expect(h.calls.back).toBe(0);
    expect(h.sync.isArmed).toBe(false);
  });

  it('in-app back to the root consumes the sentinel (suppressed pop)', () => {
    const h = harness(true);
    h.sync.sync();
    h.setCan(false);
    h.sync.sync(); // in-app ‹ Back reached Main/Home
    expect(h.calls.back).toBe(1);
    h.sync.handlePopState(); // the pop we caused ourselves
    expect(h.calls.goBack).toBe(0);
  });

  it('browser back at the root is left alone', () => {
    const h = harness(false);
    h.sync.sync();
    h.sync.handlePopState();
    expect(h.calls.goBack).toBe(0);
    expect(h.calls.push).toBe(0);
  });

  it('a goBack that changed nothing restores the sentinel', () => {
    const h = harness(true);
    h.sync.sync();
    h.sync.handlePopState();
    h.flush(); // no state change arrived; still deep
    expect(h.calls.push).toBe(2);
    expect(h.sync.isArmed).toBe(true);
  });

  it('bfcache restore re-syncs from scratch', () => {
    const h = harness(true);
    h.sync.sync();
    h.sync.handlePageShow(true);
    expect(h.calls.push).toBe(2);
    h.sync.handlePageShow(false);
    expect(h.calls.push).toBe(2);
  });
});
