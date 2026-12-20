import { finishOAuthReturn, socialSignIn } from './socialAuth';

const mockExchangeCodeForSession = jest.fn();
jest.mock('./supabase', () => ({
  getSupabase: async () => ({
    auth: {
      exchangeCodeForSession: (...args: unknown[]) => mockExchangeCodeForSession(...args),
      getUser: async () => ({ data: { user: null } }),
    },
  }),
}));

const REDIRECT = 'nurseverse://oauth';

const configured = () => true;

describe('socialSignIn', () => {
  it('says plainly that the provider is not live when the backend is not configured', async () => {
    const result = await socialSignIn('google', { configured: () => false });
    expect(result).toEqual({
      ok: false,
      reason: 'not-configured',
      message: 'Google sign-in is not live yet.',
    });
  });

  it('opens the provider page, catches the return and reports the identity', async () => {
    const opened: string[] = [];
    const finished: string[] = [];
    const result = await socialSignIn('google', {
      configured,
      authorizeUrl: async () => ({ url: 'https://accounts.google.com/o/oauth2/v2/auth?x=1' }),
      openUrl: async (url) => {
        opened.push(url);
      },
      waitForReturn: async () => `${REDIRECT}?code=code-1`,
      finish: async (url) => {
        finished.push(url);
        return { name: 'Basma Ahmed', email: 'basma@example.com', session: null };
      },
    });
    expect(result).toEqual({
      ok: true,
      name: 'Basma Ahmed',
      email: 'basma@example.com',
      session: null,
    });
    expect(opened).toEqual(['https://accounts.google.com/o/oauth2/v2/auth?x=1']);
    expect(finished).toEqual([`${REDIRECT}?code=code-1`]);
  });

  it('refuses to open an authorize URL outside the Supabase/provider hosts', async () => {
    const opened: string[] = [];
    for (const url of [
      'https://evil.example/auth',
      'javascript:alert(1)',
      'http://accounts.google.com/auth',
    ]) {
      const result = await socialSignIn('google', {
        configured,
        authorizeUrl: async () => ({ url }),
        openUrl: async (u) => {
          opened.push(u);
        },
        waitForReturn: async () => null,
        finish: async () => ({ name: 'x', email: null, session: null }),
      });
      expect(result).toMatchObject({ ok: false, reason: 'failed' });
    }
    expect(opened).toEqual([]);
  });

  it('treats a closed browser as a cancellation, not an error', async () => {
    const result = await socialSignIn('facebook', {
      configured,
      authorizeUrl: async () => ({ url: 'https://www.facebook.com/v19.0/dialog/oauth?x=1' }),
      openUrl: async () => undefined,
      waitForReturn: async () => null,
      finish: async () => ({ name: 'x', email: null, session: null }),
    });
    expect(result).toMatchObject({ ok: false, reason: 'cancelled' });
  });

  it('words the provider error itself; URL text is never echoed', async () => {
    const result = await socialSignIn('google', {
      configured,
      authorizeUrl: async () => ({ url: 'https://accounts.google.com/x' }),
      openUrl: async () => undefined,
      waitForReturn: async () =>
        `${REDIRECT}?error=access_denied&error_description=User%20cancelled`,
      finish: async () => ({ name: 'x', email: null, session: null }),
    });
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.message).toMatch(/Google: Sign-in was cancelled/);
      expect(result.message).not.toMatch(/User cancelled/);
    }
  });

  it('reports a failure when the session cannot be finished', async () => {
    const result = await socialSignIn('facebook', {
      configured,
      authorizeUrl: async () => ({ url: 'https://www.facebook.com/x' }),
      openUrl: async () => undefined,
      waitForReturn: async () => `${REDIRECT}?code=code-2`,
      finish: async () => ({ error: 'invalid grant' }),
    });
    expect(result).toEqual({ ok: false, reason: 'failed', message: 'Facebook: invalid grant' });
  });

  it('reports a failure when the authorize step cannot start', async () => {
    const result = await socialSignIn('google', {
      configured,
      authorizeUrl: async () => ({ error: 'provider disabled' }),
      openUrl: async () => undefined,
      waitForReturn: async () => null,
      finish: async () => ({ name: 'x', email: null, session: null }),
    });
    expect(result).toEqual({ ok: false, reason: 'failed', message: 'Google: provider disabled' });
  });
});

describe('finishOAuthReturn (web boot return)', () => {
  beforeEach(() => mockExchangeCodeForSession.mockReset());

  it('returns null only when the URL carries nothing OAuth-shaped', async () => {
    await expect(finishOAuthReturn('nurseverse://oauth')).resolves.toBeNull();
  });

  it('surfaces a provider error instead of swallowing it', async () => {
    const result = await finishOAuthReturn(
      'nurseverse://oauth?error=invalid_request&error_code=bad_oauth_state&error_description=OAuth+state+parameter+is+invalid',
    );
    expect(result).toMatchObject({ error: expect.stringMatching(/expired/) });
  });

  it('refuses implicit-flow tokens (PKCE only, anti session-fixation)', async () => {
    const result = await finishOAuthReturn(
      'nurseverse://oauth#access_token=at-1&refresh_token=rt-1',
    );
    expect(result).toMatchObject({ detail: 'implicit_token_return_refused' });
    expect(mockExchangeCodeForSession).not.toHaveBeenCalled();
  });

  it('surfaces a code-exchange failure with a same-browser retry message', async () => {
    mockExchangeCodeForSession.mockResolvedValue({
      data: { session: null },
      error: { message: 'invalid request: both auth code and code verifier should be non-empty' },
    });
    const result = await finishOAuthReturn('nurseverse://oauth?code=code-9');
    expect(result).toMatchObject({
      error: expect.stringMatching(/different browser/),
      detail: 'code_exchange_expired_or_foreign',
    });
  });
});
