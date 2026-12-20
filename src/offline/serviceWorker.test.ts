/**
 * Phase 25 service-worker cache correctness.
 *
 * public/sw.js is plain JS with no exports, so it is loaded in a vm
 * sandbox with mocked self/caches/fetch and its real event handlers
 * are driven directly. Pins the invariants that protect learners:
 * - activation deletes only this app's stale caches (the GitHub Pages
 *   origin is shared; other projects' caches are not ours to delete)
 * - downloaded lesson packs/audio survive a shell-version bump
 *   (separate content cache, migrated from the pre-split cache)
 * - lookups are scoped to the owning cache, never caches.match()
 * - a cache miss + network failure resolves an honest 503 Response,
 *   never undefined / a rejected respondWith
 * - partial (206) responses are never cached
 * Phase 26 hard-refresh rescue:
 * - activation after an upgrade reloads open windows once (old JS in
 *   memory requesting deleted chunk hashes was the blank-pages bug);
 *   first install never reloads
 * - install precache bypasses the HTTP cache (cache:'reload') so a
 *   stale index.html cannot be pinned into the new shell
 * - registration script pins: stamped worker URL, updateViaCache
 *   'none', reg.update() checks, one controllerchange reload
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { runInNewContext } from 'node:vm';

const ORIGIN = 'https://ahmedelhadad5699-eg.github.io';
const BASE = `${ORIGIN}/nurseverse-v3/`;
// Parse the current shell version instead of hard-coding it: the
// hard-coded v65 silently broke this suite at every later bump.
const SHELL_CACHE =
  readFileSync(join(__dirname, '../../public/sw.js'), 'utf8').match(
    /const SHELL_CACHE = '([^']+)'/,
  )?.[1] ?? 'nurseverse-v3-shell-v65';
const CONTENT_CACHE = 'nurseverse-v3-content-v1';

type Req = { url: string; method: string; mode?: string };

function keyOf(req: Req | string, ignoreSearch = false): string {
  const url = typeof req === 'string' ? new URL(req, BASE).toString() : req.url;
  return ignoreSearch ? url.split('?')[0] : url;
}

class FakeCache {
  store = new Map<string, Response>();
  addedModes: Array<string | undefined> = [];
  addedUrls: string[] = [];
  // URLs whose first add() rejects (flaky network), to pin install retry.
  failFirstAddFor = new Set<string>();
  async match(req: Req | string, opts?: { ignoreSearch?: boolean }) {
    const hit = this.store.get(keyOf(req, opts?.ignoreSearch));
    return hit?.clone();
  }
  async put(req: Req | string, res: Response) {
    this.store.set(keyOf(req), res.clone());
  }
  async add(req: string | { url: string; cache?: string }) {
    this.addedModes.push(typeof req === 'string' ? undefined : req.cache);
    const url = keyOf(req as Req);
    this.addedUrls.push(url);
    if (this.failFirstAddFor.has(url)) {
      this.failFirstAddFor.delete(url);
      throw new Error('network drop during precache');
    }
    this.store.set(url, new Response(`precached ${url}`));
  }
  async keys() {
    return [...this.store.keys()].map((url) => ({ url }));
  }
}

class FakeCacheStorage {
  caches = new Map<string, FakeCache>();
  async open(name: string) {
    if (!this.caches.has(name)) this.caches.set(name, new FakeCache());
    return this.caches.get(name)!;
  }
  async keys() {
    return [...this.caches.keys()];
  }
  async delete(name: string) {
    return this.caches.delete(name);
  }
  // Global match across every cache, like the real API. The worker
  // must not use it; if it regresses, scoping tests below catch it
  // because foreign entries would leak into responses.
  async match(req: Req | string) {
    for (const cache of this.caches.values()) {
      const hit = await cache.match(req);
      if (hit) return hit;
    }
    return undefined;
  }
}

interface Harness {
  storage: FakeCacheStorage;
  fire: (type: string, event: Record<string, unknown>) => Promise<void>;
  fetchEvent: (req: Partial<Req> & { url: string }) => Promise<Response | undefined>;
}

function loadWorker(
  fetchImpl: (req: Req) => Promise<Response>,
  windowClients: Array<{ url: string; navigate: (u: string) => Promise<unknown> }> = [],
): Harness {
  const storage = new FakeCacheStorage();
  const listeners = new Map<string, (event: never) => void>();
  const sandbox: Record<string, unknown> = {
    console,
    URL,
    Response,
    // Node's Request rejects relative URLs; a real worker resolves
    // them against its script URL. Mirror that here.
    Request: class {
      url: string;
      cache?: string;
      constructor(url: string, init?: { cache?: string }) {
        this.url = new URL(url, BASE).toString();
        this.cache = init?.cache;
      }
    },
    caches: storage,
    fetch: fetchImpl,
    self: {
      location: { origin: ORIGIN },
      addEventListener: (type: string, fn: (event: never) => void) => listeners.set(type, fn),
      skipWaiting: async () => undefined,
      registration: { scope: BASE },
      clients: {
        claim: async () => undefined,
        matchAll: async () => windowClients,
        openWindow: async () => undefined,
      },
    },
  };
  sandbox.globalThis = sandbox;
  runInNewContext(readFileSync(join(__dirname, '../../public/sw.js'), 'utf8'), sandbox);

  const fire = async (type: string, event: Record<string, unknown>) => {
    const waits: Promise<unknown>[] = [];
    listeners.get(type)!({ waitUntil: (p: Promise<unknown>) => waits.push(p), ...event } as never);
    await Promise.all(waits);
  };
  const fetchEvent = async (partial: Partial<Req> & { url: string }) => {
    const waits: Promise<unknown>[] = [];
    let response: Promise<Response> | undefined;
    listeners.get('fetch')!({
      request: { method: 'GET', mode: 'cors', ...partial },
      waitUntil: (p: Promise<unknown>) => waits.push(p),
      respondWith: (p: Promise<Response>) => {
        response = p;
      },
    } as never);
    const res = response ? await response : undefined;
    await Promise.all(waits);
    return res;
  };
  return { storage, fire, fetchEvent };
}

const offline = async (): Promise<Response> => {
  throw new Error('network down');
};

describe('service worker cache correctness (Phase 25)', () => {
  it('activate deletes only own stale caches and migrates offline packs/audio', async () => {
    const { storage, fire } = loadWorker(offline);
    const legacy = await storage.open('nurseverse-v3-v11');
    await legacy.put(
      { url: `${BASE}content/chunk-3.json`, method: 'GET' },
      new Response('{"lessons":[]}'),
    );
    await legacy.put({ url: `${BASE}audio/NV-L01-001-en.mp3`, method: 'GET' }, new Response('mp3'));
    await legacy.put(
      { url: `${BASE}_expo/static/js/web/old.js`, method: 'GET' },
      new Response('old bundle'),
    );
    const foreign = await storage.open('some-other-project-v1');
    await foreign.put(
      { url: `${ORIGIN}/other/index.html`, method: 'GET' },
      new Response('not ours'),
    );
    await storage.open(SHELL_CACHE);
    await storage.open(CONTENT_CACHE);

    await fire('activate', {});

    expect(await storage.keys()).toEqual(
      expect.arrayContaining([SHELL_CACHE, CONTENT_CACHE, 'some-other-project-v1']),
    );
    expect(await storage.keys()).not.toContain('nurseverse-v3-v11');
    const content = await storage.open(CONTENT_CACHE);
    expect(await (await content.match(`${BASE}content/chunk-3.json`))!.text()).toBe(
      '{"lessons":[]}',
    );
    expect(await content.match(`${BASE}audio/NV-L01-001-en.mp3`)).toBeDefined();
    // Orphaned hashed bundle is not migrated; it dies with the old cache.
    expect(await content.match(`${BASE}_expo/static/js/web/old.js`)).toBeUndefined();
    expect(await foreign.match(`${ORIGIN}/other/index.html`)).toBeDefined();
  });

  it('content chunk: cached copy serves offline, miss + network failure is a 503', async () => {
    const { storage, fetchEvent } = loadWorker(offline);
    const content = await storage.open(CONTENT_CACHE);
    await content.put(
      { url: `${BASE}content/chunk-1.json`, method: 'GET' },
      new Response('cached chunk'),
    );

    const hit = await fetchEvent({ url: `${BASE}content/chunk-1.json` });
    expect(await hit!.text()).toBe('cached chunk');

    const miss = await fetchEvent({ url: `${BASE}content/chunk-2.json` });
    expect(miss).toBeInstanceOf(Response);
    expect(miss!.status).toBe(503);
  });

  it('content chunk revalidates in background and never caches a 206', async () => {
    let body = 'fresh chunk';
    let status = 200;
    const { storage, fetchEvent } = loadWorker(async () => new Response(body, { status }));
    const content = await storage.open(CONTENT_CACHE);
    await content.put(
      { url: `${BASE}content/chunk-1.json`, method: 'GET' },
      new Response('stale chunk'),
    );

    const res = await fetchEvent({ url: `${BASE}content/chunk-1.json` });
    expect(await res!.text()).toBe('stale chunk'); // SWR: stale first
    expect(await (await content.match(`${BASE}content/chunk-1.json`))!.text()).toBe('fresh chunk');

    body = 'partial';
    status = 206;
    await fetchEvent({ url: `${BASE}content/chunk-9.json` });
    expect(await content.match(`${BASE}content/chunk-9.json`)).toBeUndefined();
  });

  it('audio: scoped to content cache, 200 cached, miss + failure is a 503', async () => {
    const { storage, fetchEvent } = loadWorker(
      async () => new Response('mp3-bytes', { headers: { 'content-type': 'audio/mpeg' } }),
    );
    // A foreign cache holding the same URL must never be served.
    const foreign = await storage.open('some-other-project-v1');
    await foreign.put(
      { url: `${BASE}audio/x-en.mp3`, method: 'GET' },
      new Response('foreign audio'),
    );

    const res = await fetchEvent({ url: `${BASE}audio/x-en.mp3` });
    expect(await res!.text()).toBe('mp3-bytes');
    const content = await storage.open(CONTENT_CACHE);
    expect(await (await content.match(`${BASE}audio/x-en.mp3`))!.text()).toBe('mp3-bytes');

    const down = loadWorker(offline);
    const miss = await down.fetchEvent({ url: `${BASE}audio/y-en.mp3` });
    expect(miss!.status).toBe(503);
  });

  it('navigation offline fallback uses own shell only, else honest 503', async () => {
    const { storage, fetchEvent } = loadWorker(offline);
    const foreign = await storage.open('some-other-project-v1');
    await foreign.put('./index.html', new Response('foreign shell'));

    const noShell = await fetchEvent({ url: BASE, mode: 'navigate' });
    expect(noShell!.status).toBe(503);

    const shell = await storage.open(SHELL_CACHE);
    await shell.put('./index.html', new Response('nurseverse shell'));
    const res = await fetchEvent({ url: `${BASE}Main/More`, mode: 'navigate' });
    expect(await res!.text()).toBe('nurseverse shell');
  });

  it('hashed asset miss + network failure is a 503, not a rejected respondWith', async () => {
    const { fetchEvent } = loadWorker(offline);
    const res = await fetchEvent({ url: `${BASE}_expo/static/js/web/AppEntry-abc.js` });
    expect(res).toBeInstanceOf(Response);
    expect(res!.status).toBe(503);
  });

  it('ignores non-GET and cross-origin requests', async () => {
    const { fetchEvent } = loadWorker(offline);
    expect(
      await fetchEvent({ url: `${BASE}content/chunk-1.json`, method: 'POST' }),
    ).toBeUndefined();
    expect(await fetchEvent({ url: 'https://example.com/content/chunk-1.json' })).toBeUndefined();
  });

  it('activate after an upgrade reloads open windows once; first install does not', async () => {
    const navigated: string[] = [];
    const client = {
      url: `${BASE}Main/More`,
      navigate: async (u: string) => {
        navigated.push(u);
      },
    };
    const foreignClient = {
      url: `${ORIGIN}/other-project/`,
      navigate: async (u: string) => {
        navigated.push(u);
      },
    };
    const upgrade = loadWorker(offline, [client, foreignClient]);
    await upgrade.storage.open('nurseverse-v3-shell-v12');
    await upgrade.storage.open(SHELL_CACHE);
    await upgrade.fire('activate', {});
    expect(navigated).toEqual([`${BASE}Main/More`]);
    expect(await upgrade.storage.keys()).not.toContain('nurseverse-v3-shell-v12');

    const firstInstall = loadWorker(offline, [client]);
    await firstInstall.storage.open(SHELL_CACHE);
    await firstInstall.fire('activate', {});
    expect(navigated).toEqual([`${BASE}Main/More`]); // unchanged: no reload
  });

  it('install precaches unhashed shell with cache:reload, bypassing the HTTP cache', async () => {
    const { storage, fire } = loadWorker(offline);
    await fire('install', {});
    const shell = await storage.open(SHELL_CACHE);
    expect(shell.addedModes.length).toBeGreaterThan(0);
    // Source PRECACHE is empty (patch fills it at build time), so every
    // add here is an unhashed SHELL url and must bypass the HTTP cache.
    expect(shell.addedModes.every((m) => m === 'reload')).toBe(true);
    expect(await shell.match('./index.html')).toBeDefined();
    // Content-hashed precache (entry/font/logo) must reuse the HTTP
    // cache instead of re-downloading ~4.7 MB on install/update.
    const sw = readFileSync(join(__dirname, '../../public/sw.js'), 'utf8');
    expect(sw).toContain("PRECACHE.map((url) => addWithRetry(url, 'default'))");
    expect(sw).toContain("SHELL.map((url) => addWithRetry(url, 'reload'))");
  });

  it('registration script pins the Phase 26 update contract', () => {
    const patch = readFileSync(join(__dirname, '../../scripts/patch-web-html.mjs'), 'utf8');
    expect(patch).toContain('sw.js?v=${BUILD_STAMP}');
    expect(patch).toContain("updateViaCache: 'none'");
    expect(patch).toContain('reg.update()');
    expect(patch).toContain('controllerchange');
    expect(patch).toContain('visibilitychange');
    expect(patch).toContain('nv-stale-reload');
  });

  it('install retries a failed precache entry once instead of leaving a blank offline shell', async () => {
    const { storage, fire } = loadWorker(offline);
    const shell = await storage.open(SHELL_CACHE);
    shell.failFirstAddFor.add(`${BASE}index.html`);
    await fire('install', {});
    // The dropped entry was re-requested and landed in the cache.
    expect(shell.addedUrls.filter((u) => u === `${BASE}index.html`)).toHaveLength(2);
    expect(await shell.match('./index.html')).toBeDefined();
  });

  it('root install icons cache-first after first fetch, so they work offline', async () => {
    let fetches = 0;
    const online = async () => {
      fetches += 1;
      return new Response('icon-bytes', { status: 200, headers: { 'content-type': 'image/png' } });
    };
    const { fetchEvent } = loadWorker(online);
    const first = await fetchEvent({ url: `${BASE}icon-512.png` });
    expect(first!.status).toBe(200);
    const second = await fetchEvent({ url: `${BASE}icon-512.png` });
    expect(second!.status).toBe(200);
    expect(fetches).toBe(1); // second serve came from the shell cache
  });

  it('cache poisoning: non-HTML navigation / wrong-type SWR never cached', async () => {
    // A navigation to a same-origin JSON returns 200 — it must not
    // become the cached shell offline launches trust.
    const jsonNav = loadWorker(
      async () => new Response('{"x":1}', { headers: { 'content-type': 'application/json' } }),
    );
    await jsonNav.fetchEvent({ url: `${BASE}manifest.json`, mode: 'navigate' });
    const shell = await jsonNav.storage.open(SHELL_CACHE);
    expect(await shell.match('./index.html')).toBeUndefined();

    // An HTML error/captive-portal page for a content chunk is
    // returned but never stored as the chunk.
    const htmlChunk = loadWorker(
      async () => new Response('<html>portal</html>', { headers: { 'content-type': 'text/html' } }),
    );
    await htmlChunk.fetchEvent({ url: `${BASE}content/chunk-1.json` });
    const content = await htmlChunk.storage.open(CONTENT_CACHE);
    expect(await content.match(`${BASE}content/chunk-1.json`)).toBeUndefined();
  });

  it('patch script fails loud instead of publishing a degraded shell', () => {
    const patch = readFileSync(join(__dirname, '../../scripts/patch-web-html.mjs'), 'utf8');
    // Missing entry/font/logo/sw/precache must break the build, never
    // silently skip (that shipped blank offline shells in the past).
    expect(patch).toContain('AppEntry script not found');
    expect(patch).toContain('Ionicons font not found');
    expect(patch).toContain('brand logo not found');
    expect(patch).toContain('dist/sw.js not found');
    expect(patch).toContain('PRECACHE placeholder not found');
    // Logo is preloaded (low priority) and precached for offline boot.
    expect(patch).toContain('as="image"');
    expect(patch).toContain('[...scriptSrcs, fontHref, logoHref]');
  });

  it('lazy screens can load: metro-runtime imported first + shell regex escaped', () => {
    // 2026-12-11 "many pages don't open": @expo/metro-runtime was never
    // imported, so __loadBundleAsync was undefined and every lazy screen
    // import threw, spun, retried and reloaded home. And the SW_REGISTER
    // template literal ate the regex escape (/_expo//), a SyntaxError
    // that killed SW registration on every load.
    const app = readFileSync(join(__dirname, '../../App.tsx'), 'utf8');
    expect(app.indexOf("import '@expo/metro-runtime';")).toBeGreaterThanOrEqual(0);
    expect(app.indexOf("import '@expo/metro-runtime';")).toBeLessThan(app.indexOf("from 'react'"));
    const patch = readFileSync(join(__dirname, '../../scripts/patch-web-html.mjs'), 'utf8');
    expect(patch).toContain('/_expo\\\\//');
    expect(patch).not.toContain('/_expo\\//.test');
  });

  it('keeps the PRECACHE placeholder patch-web-html.mjs rewrites at build time', () => {
    const sw = readFileSync(join(__dirname, '../../public/sw.js'), 'utf8');
    // scripts/patch-web-html.mjs silently skips precache injection if
    // this shape changes; pin it so offline-first-visit cannot regress
    // without a red test.
    expect(sw).toMatch(/const PRECACHE = \[\];/);
  });
});
