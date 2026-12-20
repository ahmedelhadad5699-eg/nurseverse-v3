/**
 * Web/phone back-button bridge (owner report 2026-12-12: "زر الرجوع
 * للخلف مش شغال").
 *
 * Root cause: the NavigationContainer had no web history integration,
 * so the browser / Android hardware back button had no in-app entry
 * to pop — pressing it left the platform entirely (verified locally:
 * ICU detail -> browser back -> about:blank), while the in-app
 * "‹ Back" button worked.
 *
 * Why not React Navigation `linking`: a URL-driven initial state
 * would fight the registration gate (Welcome first when signed out),
 * the `#/verify/...` certificate link, the recovery hash and the
 * `?lesson=` shared link, and would rewrite the address on every
 * screen. This bridge keeps the URL exactly as it is and only syncs
 * the *depth* of in-app history with the browser history:
 *
 * - While the app can go back (stack depth > 1, or tab history),
 *   one sentinel entry is armed in browser history.
 * - Browser/phone back pops the sentinel -> we goBack() in-app and
 *   re-arm if the app can still go back.
 * - In-app back to the root consumes the sentinel immediately
 *   (suppressed pop), so the next browser back exits naturally
 *   instead of being a dead press.
 * - At the root with no tab history nothing is armed: back leaves
 *   the platform, which is the correct behaviour there.
 */

export interface NavStateLike {
  index?: number;
  routes: ReadonlyArray<{ name: string; state?: NavStateLike; history?: unknown }>;
  history?: ReadonlyArray<unknown>;
}

/** True when an in-app goBack() would move somewhere (stack or tabs). */
export function canGoBackFromState(state?: NavStateLike | null): boolean {
  if (!state || state.routes.length === 0) return false;
  const index = state.index ?? state.routes.length - 1;
  if (index > 0) return true;
  const focused = state.routes[index] ?? state.routes[0];
  const nested = focused?.state;
  if (!nested || nested.routes.length === 0) return false;
  const nestedIndex = nested.index ?? nested.routes.length - 1;
  if (nestedIndex > 0) return true;
  // Tab navigator with backBehavior="history": revisiting Home after
  // another tab still has somewhere to go back to.
  return Array.isArray(nested.history) && nested.history.length > 1;
}

export interface WebHistoryLike {
  pushState(data: unknown, unused: string): void;
  back(): void;
}

export interface WebBackHistoryOptions {
  history: WebHistoryLike;
  canGoBack: () => boolean;
  goBack: () => void;
  /** Injectable for tests; defaults to setTimeout. */
  schedule?: (fn: () => void) => void;
}

export class WebBackHistorySync {
  private armed = false;
  private suppressNextPop = false;
  private readonly schedule: (fn: () => void) => void;

  constructor(private readonly opts: WebBackHistoryOptions) {
    this.schedule =
      opts.schedule ??
      ((fn) => {
        setTimeout(fn, 0);
      });
  }

  get isArmed(): boolean {
    return this.armed;
  }

  /** Call on navigation ready + every state change. */
  sync(): void {
    if (this.opts.canGoBack()) {
      if (!this.armed) {
        this.opts.history.pushState({ nurseverseBackSentinel: true }, '');
        this.armed = true;
      }
    } else if (this.armed) {
      // Reached the root via the in-app back button: consume the
      // sentinel now so the next browser back is not a dead press.
      this.armed = false;
      this.suppressNextPop = true;
      this.opts.history.back();
    }
  }

  /** Browser / phone back button (popstate). */
  handlePopState(): void {
    if (this.suppressNextPop) {
      this.suppressNextPop = false;
      return;
    }
    this.armed = false;
    if (this.opts.canGoBack()) {
      this.opts.goBack();
      // The state change re-arms via sync(); this covers a goBack
      // that changed nothing (e.g. a screen prevented removal), so
      // the sentinel is restored instead of the next press exiting.
      this.schedule(() => this.sync());
    }
  }

  /** Returning from the back/forward cache: history position may
   *  no longer match our armed flag, so re-sync from scratch. */
  handlePageShow(persisted: boolean): void {
    if (!persisted) return;
    this.armed = false;
    this.suppressNextPop = false;
    this.sync();
  }
}
