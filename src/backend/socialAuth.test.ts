import { socialSignIn } from './socialAuth';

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
    expect(result).toEqual({ ok: true, name: 'Basma Ahmed', email: 'basma@example.com', session: null });
    expect(opened).toEqual(['https://accounts.google.com/o/oauth2/v2/auth?x=1']);
    expect(finished).toEqual([`${REDIRECT}?code=code-1`]);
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

  it('passes the provider error message through', async () => {
    const result = await socialSignIn('google', {
      configured,
      authorizeUrl: async () => ({ url: 'https://accounts.google.com/x' }),
      openUrl: async () => undefined,
      waitForReturn: async () => `${REDIRECT}?error=access_denied&error_description=User%20cancelled`,
      finish: async () => ({ name: 'x', email: null, session: null }),
    });
    expect(result).toEqual({ ok: false, reason: 'failed', message: 'Google: User cancelled' });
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
