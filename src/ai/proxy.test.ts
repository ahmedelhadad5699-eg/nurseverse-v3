// The proxy provider: the web build has no model key, so it calls the NurseVerse
// Edge Function and the key stays on the server. The build-time env is inlined by
// Metro, so the provider is built through a factory and the factory is what these
// tests drive.
import { makeProxyProvider } from './providers';
import { hasProxy } from './config';

const originalFetch = global.fetch;
const config = {
  url: 'https://example.supabase.co/functions/v1/ai-proxy',
  appKey: 'publishable-key',
  sessionId: 's-test',
};

afterEach(() => {
  global.fetch = originalFetch;
});

describe('proxy provider', () => {
  it('is configured only when it has both a url and an app key', () => {
    expect(makeProxyProvider(config).isConfigured()).toBe(true);
    expect(makeProxyProvider({ ...config, appKey: '' }).isConfigured()).toBe(false);
    expect(makeProxyProvider({ ...config, url: '' }).isConfigured()).toBe(false);
  });

  it('refuses a non-https proxy url (app key must never go in clear text)', async () => {
    const http = { ...config, url: 'http://example.supabase.co/functions/v1/ai-proxy' };
    expect(makeProxyProvider(http).isConfigured()).toBe(false);
    const fetchSpy = jest.fn();
    global.fetch = fetchSpy as unknown as typeof fetch;
    await expect(
      makeProxyProvider(http).complete([{ role: 'user', content: 'hi' }]),
    ).resolves.toBeNull();
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('is off in a build that sets no proxy variables', () => {
    expect(hasProxy()).toBe(false);
  });

  it('sends the app key and session and returns the model answer', async () => {
    const calls: { url: string; init: RequestInit }[] = [];
    global.fetch = jest.fn(async (url: string, init: RequestInit) => {
      calls.push({ url, init });
      return {
        ok: true,
        json: async () => ({ text: 'answer from the model', model: 'gemini-flash-lite-latest' }),
      } as unknown as Response;
    }) as unknown as typeof fetch;

    const result = await makeProxyProvider(config).complete([{ role: 'user', content: 'hi' }]);
    expect(result).toEqual({ text: 'answer from the model', model: 'gemini-flash-lite-latest' });
    const headers = calls[0].init.headers as Record<string, string>;
    expect(headers['x-nv-app']).toBe('publishable-key');
    expect(headers['x-nv-session']).toBe('s-test');
    expect(headers.Authorization).toBe('Bearer publishable-key');
    expect(calls[0].url).toContain('/ai-proxy');
    expect(JSON.parse(String(calls[0].init.body))).toMatchObject({
      messages: [{ role: 'user', content: 'hi' }],
    });
  });

  it('returns null instead of throwing when the proxy refuses', async () => {
    global.fetch = jest.fn(
      async () =>
        ({ ok: false, json: async () => ({ error: 'rate_limited' }) }) as unknown as Response,
    ) as unknown as typeof fetch;
    expect(await makeProxyProvider(config).complete([{ role: 'user', content: 'hi' }])).toBeNull();
  });

  it('returns null on a network failure', async () => {
    global.fetch = jest.fn(async () => {
      throw new Error('offline');
    }) as unknown as typeof fetch;
    expect(await makeProxyProvider(config).complete([{ role: 'user', content: 'hi' }])).toBeNull();
  });

  it('returns null when the proxy answers without text', async () => {
    global.fetch = jest.fn(
      async () => ({ ok: true, json: async () => ({ text: '   ' }) }) as unknown as Response,
    ) as unknown as typeof fetch;
    expect(await makeProxyProvider(config).complete([{ role: 'user', content: 'hi' }])).toBeNull();
  });
});
