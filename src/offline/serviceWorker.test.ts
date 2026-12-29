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

type Req = { url: string; method: string; mode?: string; cache?: string };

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
  // URLs whose every add() rejects (network died mid-install).
  failAlwaysAddFor = new Set<string>();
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
    if (this.failAlwaysAddFor.has(url)) {
      throw new Error('network down during precache');
    }
    if (this.failFirstAddFor.has(url)) {
      this.failFirstAddFor.delete(url);
      throw new Error('network drop during precache');
    }
    this.store.set(url, new Response(`precached ${url}`));
  }
  async keys() {
    return [...this.store.keys()].map((url) => ({ url }));
  }
  async delete(req: Req | string) {
    return this.store.delete(keyOf(req));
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
  windowClients: Array<{
    url: string;
    navigate: (u: string) => Promise<unknown>;
    focus?: () => Promise<unknown>;
  }> = [],
  connection?: { effectiveType?: string; saveData?: boolean },
): Harness {
  const storage = new FakeCacheStorage();
  const listeners = new Map<string, (event: never) => void>();
  const sandbox: Record<string, unknown> = {
    console,
    // A real worker has timers; without them the navigation timeout
    // race silently disables itself in this harness.
    setTimeout,
    clearTimeout,
    // A real worker has TextDecoder; hasMarkerPrefix sniffs the
    // welcome document's first bytes with it.
    TextDecoder,
    URL,
    Response,
    // A real worker has Headers; without it stampedCopy silently
    // falls back to a plain clone and no cache stamp is ever tested.
    Headers,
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
      navigator: connection ? { connection } : undefined,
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

// A genuine precache origin: every SHELL url answers with the real
// document type (and marker) install must demand. failFirstFor /
// failAlwaysFor simulate network drops per URL.
function precacheFetch(
  opts: {
    failFirstFor?: Set<string>;
    failAlwaysFor?: Set<string>;
    requested?: Array<{ url: string; cache?: string }>;
  } = {},
) {
  return async (req: Req): Promise<Response> => {
    opts.requested?.push({ url: req.url, cache: req.cache });
    if (opts.failAlwaysFor?.has(req.url)) throw new Error('network down during precache');
    if (opts.failFirstFor?.has(req.url)) {
      opts.failFirstFor.delete(req.url);
      throw new Error('network drop during precache');
    }
    const path = new URL(req.url).pathname;
    if (path.endsWith('/welcome.html')) {
      return new Response('<html><title>NurseVerse V3</title>welcome</html>', {
        headers: { 'content-type': 'text/html' },
      });
    }
    if (/\/(privacy|terms|data-deletion)\.html$/.test(path)) {
      return new Response('<html>NurseVerse legal</html>', {
        headers: { 'content-type': 'text/html' },
      });
    }
    if (path.endsWith('/manifest.json')) {
      return new Response('{"name":"NurseVerse"}', {
        headers: { 'content-type': 'application/manifest+json' },
      });
    }
    if (path.endsWith('.png')) {
      return new Response('png-bytes', { headers: { 'content-type': 'image/png' } });
    }
    if (path.endsWith('.b64')) {
      return new Response('UklGR-artwork-b64', {
        headers: { 'content-type': 'application/octet-stream' },
      });
    }
    return new Response('<html><script>window.__nvBuild="test-v125"</script></html>', {
      headers: { 'content-type': 'text/html' },
    });
  };
}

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
    await legacy.put(
      { url: `${BASE}_expo/static/js/web/AppEntry-oldhash.js`, method: 'GET' },
      new Response('old entry'),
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
    // v126: lazy hashed chunks migrate to the content cache (capped)
    // so a shell bump no longer forces their re-download; the entry
    // bundle stays shell-owned and dies with the old cache.
    expect(await (await content.match(`${BASE}_expo/static/js/web/old.js`))!.text()).toBe(
      'old bundle',
    );
    expect(await content.match(`${BASE}_expo/static/js/web/AppEntry-oldhash.js`)).toBeUndefined();
    expect(await foreign.match(`${ORIGIN}/other/index.html`)).toBeDefined();
  });

  it('activate stamps rescued hashed chunks/images, not packs/audio (v126)', async () => {
    // Unstamped rescued copies read as infinitely stale to SWR, so
    // the first open after an upgrade re-downloaded every rescued
    // chunk/image in the background. Hashed names are immutable, so
    // rescue stamps them; unhashed packs/audio keep their freshness
    // window untouched.
    let networkCalls = 0;
    const { storage, fire, fetchEvent } = loadWorker(async () => {
      networkCalls += 1;
      return new Response('from-network', {
        headers: { 'content-type': 'application/javascript' },
      });
    });
    const legacy = await storage.open('nurseverse-v3-shell-v124');
    const chunk = `${BASE}_expo/static/js/web/CommunityScreen-abc123.js`;
    const img = `${BASE}assets/assets/lesson-illustrations/NV-L01-001.abc123.jpg`;
    await legacy.put(
      { url: chunk, method: 'GET' },
      new Response('rescued-chunk', {
        headers: { 'content-type': 'application/javascript' },
      }),
    );
    await legacy.put(
      { url: img, method: 'GET' },
      new Response('rescued-jpeg', { headers: { 'content-type': 'image/jpeg' } }),
    );
    await legacy.put(
      { url: `${BASE}content/chunk-3.json`, method: 'GET' },
      new Response('{"lessons":[]}'),
    );
    await legacy.put(
      { url: `${BASE}audio/NV-L01-001-en.mp3.b64`, method: 'GET' },
      new Response('b64'),
    );
    await storage.open(SHELL_CACHE);
    await storage.open(CONTENT_CACHE);

    await fire('activate', {});

    const content = await storage.open(CONTENT_CACHE);
    expect((await content.match(chunk))!.headers.get('x-nv-cached-at')).toBeTruthy();
    expect((await content.match(img))!.headers.get('x-nv-cached-at')).toBeTruthy();
    expect(
      (await content.match(`${BASE}content/chunk-3.json`))!.headers.get('x-nv-cached-at'),
    ).toBeNull();
    expect(
      (await content.match(`${BASE}audio/NV-L01-001-en.mp3.b64`))!.headers.get('x-nv-cached-at'),
    ).toBeNull();

    // First open of the rescued chunk serves from cache with zero
    // network — no background re-download of bytes already on device.
    const hit = await fetchEvent({ url: chunk });
    expect(await hit!.text()).toBe('rescued-chunk');
    expect(networkCalls).toBe(0);
  });

  it('activate moves legacy chunks/images out of the current shell cache (v126)', async () => {
    // Worker-only v126 reuses the v125 shell cache, so chunks/images
    // the old worker runtime-cached sit in the CURRENT shell cache:
    // activate's stale-cache rescue never sees them, prefetch skips
    // them (caches.match hit), and runtime migration copies without
    // deleting — duplicates (~15 MB chunks + images) stay until the
    // next shell bump, the storage-pressure eviction risk the caps
    // exist for. Activate must move them to the content cache and
    // drop the shell copies; entry/shell docs/font stay shell-owned.
    const { storage, fire } = loadWorker(offline);
    const shell = await storage.open(SHELL_CACHE);
    const chunk = `${BASE}_expo/static/js/web/HomeScreen-abc123.js`;
    const dup = `${BASE}_expo/static/js/web/QuizScreen-def456.js`;
    const img = `${BASE}assets/assets/lesson-illustrations/NV-L01-001.abc123.jpg`;
    const entry = `${BASE}_expo/static/js/web/AppEntry-abc123.js`;
    await shell.put(
      { url: chunk, method: 'GET' },
      new Response('legacy-chunk', {
        headers: { 'content-type': 'application/javascript' },
      }),
    );
    await shell.put(
      { url: dup, method: 'GET' },
      new Response('shell-duplicate', {
        headers: { 'content-type': 'application/javascript' },
      }),
    );
    await shell.put(
      { url: img, method: 'GET' },
      new Response('legacy-jpeg', { headers: { 'content-type': 'image/jpeg' } }),
    );
    await shell.put({ url: entry, method: 'GET' }, new Response('entry-js'));
    await shell.put('./index.html', new Response('shell-doc __nvBuild'));
    const content = await storage.open(CONTENT_CACHE);
    await content.put(
      { url: dup, method: 'GET' },
      new Response('content-copy', {
        headers: { 'content-type': 'application/javascript' },
      }),
    );

    await fire('activate', {});

    expect(await (await content.match(chunk))!.text()).toBe('legacy-chunk');
    expect((await content.match(chunk))!.headers.get('x-nv-cached-at')).toBeTruthy();
    expect(await (await content.match(img))!.text()).toBe('legacy-jpeg');
    // Already-migrated duplicate: content copy wins, shell copy drops.
    expect(await (await content.match(dup))!.text()).toBe('content-copy');
    expect(await shell.match(chunk)).toBeUndefined();
    expect(await shell.match(dup)).toBeUndefined();
    expect(await shell.match(img)).toBeUndefined();
    expect(await (await shell.match(entry))!.text()).toBe('entry-js');
    expect(await (await shell.match('./index.html'))!.text()).toBe('shell-doc __nvBuild');
  });

  it('activate legacy move: poisoned content copy never condemns the good shell copy (v126)', async () => {
    // freeShellDeadWeight already guards this for install, but the
    // activate move did not: a content-cache copy poisoned before the
    // type guards (portal HTML stored as a chunk) counted as
    // "already migrated", so the good shell copy was deleted and the
    // poison stayed — the screen then re-downloaded online and was
    // dead offline until it did. The good shell copy must replace
    // the poison; poison on both sides drops both.
    const { storage, fire } = loadWorker(offline);
    const shell = await storage.open(SHELL_CACHE);
    const chunk = `${BASE}_expo/static/js/web/HomeScreen-abc123.js`;
    const bothBad = `${BASE}_expo/static/js/web/QuizScreen-def456.js`;
    await shell.put(
      { url: chunk, method: 'GET' },
      new Response('good-chunk', {
        headers: { 'content-type': 'application/javascript' },
      }),
    );
    await shell.put(
      { url: bothBad, method: 'GET' },
      new Response('<html>portal</html>', { headers: { 'content-type': 'text/html' } }),
    );
    const content = await storage.open(CONTENT_CACHE);
    await content.put(
      { url: chunk, method: 'GET' },
      new Response('<html>portal</html>', { headers: { 'content-type': 'text/html' } }),
    );
    await content.put(
      { url: bothBad, method: 'GET' },
      new Response('<html>portal</html>', { headers: { 'content-type': 'text/html' } }),
    );

    await fire('activate', {});

    expect(await (await content.match(chunk))!.text()).toBe('good-chunk');
    expect(await shell.match(chunk)).toBeUndefined();
    expect(await content.match(bothBad)).toBeUndefined();
    expect(await shell.match(bothBad)).toBeUndefined();
  });

  it('activate stale rescue: poisoned content copy never condemns the good stale copy (v126)', async () => {
    // Same condemnation the legacy move fixed, one cache over: the
    // stale-cache rescue skipped any URL already in the content
    // cache without checking it, so a poisoned content copy (portal
    // HTML stored as a pack/track/chunk before the type guards)
    // counted as "already rescued" and the good stale copy was
    // deleted with its cache — dead offline until a re-download.
    // The good stale copy must replace the poison; poison on both
    // sides drops both; a good content copy still wins.
    const { storage, fire } = loadWorker(offline);
    const legacy = await storage.open('nurseverse-v3-shell-v124');
    const pack = `${BASE}content/chunk-3.json`;
    const track = `${BASE}audio/NV-L01-001-en.mp3.b64`;
    const bothBad = `${BASE}content/chunk-4.json`;
    const good = `${BASE}content/chunk-5.json`;
    await legacy.put(
      { url: pack, method: 'GET' },
      new Response('{"lessons":[1]}', { headers: { 'content-type': 'application/json' } }),
    );
    await legacy.put(
      { url: track, method: 'GET' },
      new Response('good-track', { headers: { 'content-type': 'application/octet-stream' } }),
    );
    await legacy.put(
      { url: bothBad, method: 'GET' },
      new Response('<html>portal</html>', { headers: { 'content-type': 'text/html' } }),
    );
    await legacy.put(
      { url: good, method: 'GET' },
      new Response('stale-copy', { headers: { 'content-type': 'application/json' } }),
    );
    const content = await storage.open(CONTENT_CACHE);
    for (const url of [pack, track, bothBad]) {
      await content.put(
        { url, method: 'GET' },
        new Response('<html>portal</html>', { headers: { 'content-type': 'text/html' } }),
      );
    }
    await content.put(
      { url: good, method: 'GET' },
      new Response('content-copy', { headers: { 'content-type': 'application/json' } }),
    );
    await storage.open(SHELL_CACHE);

    await fire('activate', {});

    expect(await (await content.match(pack))!.text()).toBe('{"lessons":[1]}');
    expect(await (await content.match(track))!.text()).toBe('good-track');
    expect(await content.match(bothBad)).toBeUndefined();
    expect(await (await content.match(good))!.text()).toBe('content-copy');
    expect(await storage.keys()).not.toContain('nurseverse-v3-shell-v124');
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

  it('audio .mp3.b64 tracks cache in content cache and serve offline (v126)', async () => {
    // Every published narration track is base64 text (.mp3.b64); the
    // old '.mp3'-only route never cached one, so voice re-downloaded
    // on every play and failed offline.
    const { storage, fetchEvent } = loadWorker(
      async () =>
        new Response('UklGR-track-b64', {
          headers: { 'content-type': 'application/octet-stream' },
        }),
    );
    const res = await fetchEvent({ url: `${BASE}audio/NV-L01-001-en.mp3.b64` });
    expect(await res!.text()).toBe('UklGR-track-b64');
    const content = await storage.open(CONTENT_CACHE);
    expect(await (await content.match(`${BASE}audio/NV-L01-001-en.mp3.b64`))!.text()).toBe(
      'UklGR-track-b64',
    );

    // Cached copy serves with the network down; HTML portal page for a
    // track is returned but never stored as audio.
    const down = loadWorker(offline);
    const downContent = await down.storage.open(CONTENT_CACHE);
    await downContent.put(
      { url: `${BASE}audio/NV-L01-001-ar.mp3.b64`, method: 'GET' },
      new Response('cached-ar-b64', {
        headers: { 'content-type': 'application/octet-stream' },
      }),
    );
    const hit = await down.fetchEvent({ url: `${BASE}audio/NV-L01-001-ar.mp3.b64` });
    expect(hit!.status).toBe(200);
    expect(await hit!.text()).toBe('cached-ar-b64');
    const portal = loadWorker(
      async () => new Response('<html>portal</html>', { headers: { 'content-type': 'text/html' } }),
    );
    await portal.fetchEvent({ url: `${BASE}audio/NV-L01-002-en.mp3.b64` });
    const portalContent = await portal.storage.open(CONTENT_CACHE);
    expect(await portalContent.match(`${BASE}audio/NV-L01-002-en.mp3.b64`)).toBeUndefined();
  });

  it('withdrawn unhashed copy is evicted on 404, hashed rescue copy is kept (v126)', async () => {
    // Narration guard pulls an unverified track from the server; SWR
    // used to keep serving the cached copy forever because the 404
    // revalidation never replaced or removed it. A definitive 404
    // now evicts unhashed routes (audio/content), while a hashed
    // chunk's 404 is the publish-deleted-hash case whose rescue copy
    // must survive.
    const { storage, fetchEvent } = loadWorker(async () => new Response('gone', { status: 404 }));
    const content = await storage.open(CONTENT_CACHE);
    await content.put(
      { url: `${BASE}audio/NV-L07-031-en.mp3.b64`, method: 'GET' },
      new Response('withdrawn-track', {
        headers: { 'content-type': 'application/octet-stream' },
      }),
    );
    await content.put(
      { url: `${BASE}content/chunk-4.json`, method: 'GET' },
      new Response('withdrawn-pack'),
    );
    const chunkUrl = `${BASE}_expo/static/js/web/Community-abc123.js`;
    await content.put({ url: chunkUrl, method: 'GET' }, new Response('rescue-chunk'));

    await fetchEvent({ url: `${BASE}audio/NV-L07-031-en.mp3.b64` });
    expect(await content.match(`${BASE}audio/NV-L07-031-en.mp3.b64`)).toBeUndefined();

    await fetchEvent({ url: `${BASE}content/chunk-4.json` });
    expect(await content.match(`${BASE}content/chunk-4.json`)).toBeUndefined();

    const chunk = await fetchEvent({ url: chunkUrl });
    expect(await chunk!.text()).toBe('rescue-chunk');
    expect(await (await content.match(chunkUrl))!.text()).toBe('rescue-chunk');
  });

  it('audio cache is capped at 60 tracks, oldest pruned, packs untouched (v126)', async () => {
    // One track is ~0.67 MB; uncapped, heard narration plus the ~22 MB
    // lesson packs can get the whole origin evicted under storage
    // pressure. The cap keeps the newest 60 and never prunes packs.
    const { storage, fetchEvent } = loadWorker(
      async () =>
        new Response('new-track', { headers: { 'content-type': 'application/octet-stream' } }),
    );
    const content = await storage.open(CONTENT_CACHE);
    for (let i = 0; i < 62; i += 1) {
      await content.put(
        { url: `${BASE}audio/old-${i}-en.mp3.b64`, method: 'GET' },
        new Response(`old-${i}`, {
          headers: {
            'content-type': 'application/octet-stream',
            'x-nv-cached-at': String(1_000_000 + i),
          },
        }),
      );
    }
    await content.put(
      { url: `${BASE}content/chunk-1.json`, method: 'GET' },
      new Response('{"lessons":[]}', { headers: { 'content-type': 'application/json' } }),
    );

    const res = await fetchEvent({ url: `${BASE}audio/NV-L02-001-en.mp3.b64` });
    expect(await res!.text()).toBe('new-track');

    const keys = (await content.keys()).map((k) => k.url);
    const tracks = keys.filter((u) => u.includes('/audio/'));
    expect(tracks).toHaveLength(60);
    expect(tracks).toContain(`${BASE}audio/NV-L02-001-en.mp3.b64`);
    // 62 seeded + 1 new = 63, so the 3 oldest are gone, the rest stay.
    expect(tracks).not.toContain(`${BASE}audio/old-0-en.mp3.b64`);
    expect(tracks).not.toContain(`${BASE}audio/old-2-en.mp3.b64`);
    expect(tracks).toContain(`${BASE}audio/old-3-en.mp3.b64`);
    expect(tracks).toContain(`${BASE}audio/old-61-en.mp3.b64`);
    expect(keys).toContain(`${BASE}content/chunk-1.json`);
  });

  it('quota-full cache prunes oldest capped entries and retries the write (v126)', async () => {
    // The caps prune only AFTER a successful put. On a phone whose
    // storage is already full, the put itself rejects with
    // QuotaExceededError, the prune never runs, and the cache stays
    // full of the oldest tracks forever: every new track re-downloads
    // on every play and is dead offline — the cap fails exactly under
    // the storage pressure it exists for. A failed capped write must
    // free room (prune to cap-1) and retry once.
    const { storage, fetchEvent } = loadWorker(
      async () =>
        new Response('new-track', { headers: { 'content-type': 'application/octet-stream' } }),
    );
    const content = await storage.open(CONTENT_CACHE);
    for (let i = 0; i < 60; i += 1) {
      await content.put(
        { url: `${BASE}audio/old-${i}-en.mp3.b64`, method: 'GET' },
        new Response(`old-${i}`, {
          headers: {
            'content-type': 'application/octet-stream',
            'x-nv-cached-at': String(1_000_000 + i),
          },
        }),
      );
    }
    await content.put(
      { url: `${BASE}content/chunk-1.json`, method: 'GET' },
      new Response('{"lessons":[]}', { headers: { 'content-type': 'application/json' } }),
    );
    // Simulate a full device: writing a NEW track rejects while 60
    // tracks are stored; deleting the oldest frees room.
    const realPut = content.put.bind(content);
    content.put = async (req: Req | string, res: Response) => {
      const url = typeof req === 'string' ? req : req.url;
      const tracks = [...content.store.keys()].filter((u) => u.includes('/audio/'));
      if (url.includes('/audio/') && !content.store.has(url) && tracks.length >= 60) {
        throw new Error('QuotaExceededError');
      }
      return realPut(req, res);
    };

    const res = await fetchEvent({ url: `${BASE}audio/NV-L02-001-en.mp3.b64` });
    expect(await res!.text()).toBe('new-track');

    const keys = (await content.keys()).map((k) => k.url);
    const tracks = keys.filter((u) => u.includes('/audio/'));
    expect(tracks).toHaveLength(60);
    expect(tracks).toContain(`${BASE}audio/NV-L02-001-en.mp3.b64`);
    expect(tracks).not.toContain(`${BASE}audio/old-0-en.mp3.b64`);
    expect(tracks).toContain(`${BASE}audio/old-59-en.mp3.b64`);
    expect(keys).toContain(`${BASE}content/chunk-1.json`);
  });

  it('lesson images cache in content cache, legacy shell copy migrates (v126)', async () => {
    // Illustrations were cache-first in the shell cache, purged on
    // every build bump: each publish forced re-download of every
    // seen image. They now belong to the content cache (capped),
    // and a legacy shell-cached copy is served + migrated, not
    // re-downloaded.
    const img = `${BASE}assets/assets/lesson-illustrations/NV-L01-001.abc123.jpg`;
    const online = loadWorker(
      async () => new Response('jpeg-bytes', { headers: { 'content-type': 'image/jpeg' } }),
    );
    const res = await online.fetchEvent({ url: img });
    expect(await res!.text()).toBe('jpeg-bytes');
    const content = await online.storage.open(CONTENT_CACHE);
    expect(await (await content.match(img))!.text()).toBe('jpeg-bytes');
    const shell = await online.storage.open(SHELL_CACHE);
    expect(await shell.match(img)).toBeUndefined();

    // Legacy: only in the shell cache, network down — still serves,
    // and lands in the content cache for the next shell bump.
    const down = loadWorker(offline);
    const downShell = await down.storage.open(SHELL_CACHE);
    await downShell.put(
      { url: img, method: 'GET' },
      new Response('legacy-jpeg', { headers: { 'content-type': 'image/jpeg' } }),
    );
    const hit = await down.fetchEvent({ url: img });
    expect(hit!.status).toBe(200);
    expect(await hit!.text()).toBe('legacy-jpeg');
    const downContent = await down.storage.open(CONTENT_CACHE);
    expect(await (await downContent.match(img))!.text()).toBe('legacy-jpeg');

    // HTML portal page for an image is returned but never stored.
    const portal = loadWorker(
      async () => new Response('<html>portal</html>', { headers: { 'content-type': 'text/html' } }),
    );
    await portal.fetchEvent({ url: img });
    const portalContent = await portal.storage.open(CONTENT_CACHE);
    expect(await portalContent.match(img)).toBeUndefined();
  });

  it('lazy JS chunks cache in content cache, legacy shell copy migrates, cap prunes (v126)', async () => {
    // Screen/data chunks were cache-first in the shell cache, purged
    // on every build bump: each publish re-downloaded prefetched
    // screens and opened data chunks (~15 MB) despite hashed names.
    // They now belong to the content cache (capped at 90), a legacy
    // shell copy serves + migrates, and the entry stays shell-owned.
    const chunk = `${BASE}_expo/static/js/web/CommunityScreen-abc123.js`;
    const online = loadWorker(
      async () =>
        new Response('chunk-js', { headers: { 'content-type': 'application/javascript' } }),
    );
    const res = await online.fetchEvent({ url: chunk });
    expect(await res!.text()).toBe('chunk-js');
    const content = await online.storage.open(CONTENT_CACHE);
    expect(await (await content.match(chunk))!.text()).toBe('chunk-js');
    const shell = await online.storage.open(SHELL_CACHE);
    expect(await shell.match(chunk)).toBeUndefined();

    // Legacy: only in the shell cache, network down — still serves
    // (old open page rescue) and lands in the content cache.
    const down = loadWorker(offline);
    const downShell = await down.storage.open(SHELL_CACHE);
    await downShell.put(
      { url: chunk, method: 'GET' },
      new Response('legacy-chunk', { headers: { 'content-type': 'application/javascript' } }),
    );
    const hit = await down.fetchEvent({ url: chunk });
    expect(hit!.status).toBe(200);
    expect(await hit!.text()).toBe('legacy-chunk');
    const downContent = await down.storage.open(CONTENT_CACHE);
    expect(await (await downContent.match(chunk))!.text()).toBe('legacy-chunk');

    // HTML portal page for a chunk is returned but never stored.
    const portal = loadWorker(
      async () => new Response('<html>portal</html>', { headers: { 'content-type': 'text/html' } }),
    );
    await portal.fetchEvent({ url: chunk });
    const portalContent = await portal.storage.open(CONTENT_CACHE);
    expect(await portalContent.match(chunk)).toBeUndefined();

    // Cap: 92 seeded + 1 new -> 90 kept, oldest gone, packs untouched.
    const capped = loadWorker(
      async () =>
        new Response('new-chunk', { headers: { 'content-type': 'application/javascript' } }),
    );
    const cappedContent = await capped.storage.open(CONTENT_CACHE);
    for (let i = 0; i < 92; i += 1) {
      await cappedContent.put(
        { url: `${BASE}_expo/static/js/web/Old${i}Screen-hash${i}.js`, method: 'GET' },
        new Response(`old-${i}`, {
          headers: {
            'content-type': 'application/javascript',
            'x-nv-cached-at': String(1_000_000 + i),
          },
        }),
      );
    }
    await cappedContent.put(
      { url: `${BASE}content/chunk-1.json`, method: 'GET' },
      new Response('{"lessons":[]}', { headers: { 'content-type': 'application/json' } }),
    );
    await capped.fetchEvent({ url: chunk });
    const keys = (await cappedContent.keys()).map((k) => k.url);
    const chunks = keys.filter((u) => u.includes('/_expo/'));
    expect(chunks).toHaveLength(90);
    expect(chunks).toContain(chunk);
    expect(chunks).not.toContain(`${BASE}_expo/static/js/web/Old0Screen-hash0.js`);
    expect(chunks).toContain(`${BASE}_expo/static/js/web/Old91Screen-hash91.js`);
    expect(keys).toContain(`${BASE}content/chunk-1.json`);
  });

  it('navigation offline fallback uses own shell only, else honest 503', async () => {
    const { storage, fetchEvent } = loadWorker(offline);
    const foreign = await storage.open('some-other-project-v1');
    await foreign.put('./index.html', new Response('foreign shell'));

    const noShell = await fetchEvent({ url: BASE, mode: 'navigate' });
    expect(noShell!.status).toBe(503);
    // Bilingual identity offline page, not a bare English text line.
    expect(noShell!.headers.get('content-type')).toContain('text/html');
    const offlineHtml = await noShell!.text();
    expect(offlineHtml).toContain('You are offline');
    expect(offlineHtml).toContain('dir="rtl"');
    expect(offlineHtml).toContain('#04101F');
    expect(offlineHtml).toContain('#00E5FF');

    const shell = await storage.open(SHELL_CACHE);
    await shell.put('./index.html', new Response('nurseverse shell __nvBuild'));
    const res = await fetchEvent({ url: `${BASE}Main/More`, mode: 'navigate' });
    expect(await res!.text()).toBe('nurseverse shell __nvBuild');
  });

  it('navigation on 2G/save-data serves cached shell instantly, network still refreshes it', async () => {
    // Network answers after 300ms — well inside the normal 2.5s race,
    // so only the slow-connection shortcut can return the cached shell.
    const slowFresh = () =>
      new Promise<Response>((resolve) =>
        setTimeout(
          () =>
            resolve(
              new Response('fresh shell __nvBuild', { headers: { 'content-type': 'text/html' } }),
            ),
          300,
        ),
      );
    for (const connection of [{ effectiveType: '2g' }, { effectiveType: '4g', saveData: true }]) {
      const { storage, fetchEvent } = loadWorker(slowFresh, [], connection);
      const shell = await storage.open(SHELL_CACHE);
      await shell.put('./index.html', new Response('cached shell __nvBuild'));
      const res = await fetchEvent({ url: BASE, mode: 'navigate' });
      expect(await res!.text()).toBe('cached shell __nvBuild');
      // The background fetch still landed: next launch gets the fresh shell.
      expect(await (await shell.match('./index.html'))!.text()).toBe('fresh shell __nvBuild');
    }
    // Control: a normal connection still wins the race with the fresh
    // shell, so new builds land on next launch as before.
    const normal = loadWorker(slowFresh, [], { effectiveType: '4g' });
    const normalShell = await normal.storage.open(SHELL_CACHE);
    await normalShell.put('./index.html', new Response('cached shell __nvBuild'));
    const res = await normal.fetchEvent({ url: BASE, mode: 'navigate' });
    expect(await res!.text()).toBe('fresh shell __nvBuild');
    // Explicit cache-bust (?v=) never serves the stale shell, even on 2G.
    const bust = loadWorker(slowFresh, [], { effectiveType: 'slow-2g' });
    const bustShell = await bust.storage.open(SHELL_CACHE);
    await bustShell.put('./index.html', new Response('cached shell __nvBuild'));
    const bustRes = await bust.fetchEvent({ url: `${BASE}?v=newbuild`, mode: 'navigate' });
    expect(await bustRes!.text()).toBe('fresh shell __nvBuild');
  });

  it('navigation on 3G serves cached shell after 1.2s, 4G still waits for fresh', async () => {
    // Fresh shell lands at 1.6s: past the 3G race (1.2s), inside the
    // normal race (2.5s) — so 3G must serve cache, 4G must serve fresh.
    const slowFresh = () =>
      new Promise<Response>((resolve) =>
        setTimeout(
          () =>
            resolve(
              new Response('fresh shell __nvBuild', { headers: { 'content-type': 'text/html' } }),
            ),
          1600,
        ),
      );
    const g3 = loadWorker(slowFresh, [], { effectiveType: '3g' });
    const g3Shell = await g3.storage.open(SHELL_CACHE);
    await g3Shell.put('./index.html', new Response('cached shell __nvBuild'));
    const g3Res = await g3.fetchEvent({ url: BASE, mode: 'navigate' });
    expect(await g3Res!.text()).toBe('cached shell __nvBuild');
    const g4 = loadWorker(slowFresh, [], { effectiveType: '4g' });
    const g4Shell = await g4.storage.open(SHELL_CACHE);
    await g4Shell.put('./index.html', new Response('cached shell __nvBuild'));
    const g4Res = await g4.fetchEvent({ url: BASE, mode: 'navigate' });
    expect(await g4Res!.text()).toBe('fresh shell __nvBuild');
  });

  it('cache-bust navigation on a hung network falls back to cached shell after 8s (v126)', async () => {
    // Fresh shell lands at 8.4s — past the cache-bust cap (8s). The
    // ?v= path used to wait forever here (blank page on a hung
    // connection despite a working cached shell); now the cached
    // shell serves and the late network response still refreshes
    // the cache for the next launch.
    const hungFresh = () =>
      new Promise<Response>((resolve) =>
        setTimeout(
          () =>
            resolve(
              new Response('fresh shell __nvBuild', { headers: { 'content-type': 'text/html' } }),
            ),
          8400,
        ),
      );
    const bust = loadWorker(hungFresh, [], { effectiveType: '4g' });
    const bustShell = await bust.storage.open(SHELL_CACHE);
    await bustShell.put('./index.html', new Response('cached shell __nvBuild'));
    const res = await bust.fetchEvent({ url: `${BASE}?v=newbuild`, mode: 'navigate' });
    expect(await res!.text()).toBe('cached shell __nvBuild');
    expect(await (await bustShell.match('./index.html'))!.text()).toBe('fresh shell __nvBuild');
  }, 15000);

  it('navigation server error / wrong-type document falls back to cached shell (v126)', async () => {
    // A transient Pages/CDN 5xx (or a mis-served non-HTML document)
    // used to replace the working app with an error page even though
    // a good shell was already on the device: only a network
    // *rejection* fell back to cache, a resolved error response won
    // the race. The cached shell must serve instead — including on
    // the ?v= cache-bust path, which exists to rescue a stale shell
    // and must not strand the learner on a server error either.
    for (const url of [BASE, `${BASE}?v=newbuild`]) {
      const err = loadWorker(
        async () =>
          new Response('<html>502 Bad Gateway</html>', {
            status: 502,
            headers: { 'content-type': 'text/html' },
          }),
        [],
        { effectiveType: '4g' },
      );
      const errShell = await err.storage.open(SHELL_CACHE);
      await errShell.put('./index.html', new Response('cached shell __nvBuild'));
      const errRes = await err.fetchEvent({ url, mode: 'navigate' });
      expect(await errRes!.text()).toBe('cached shell __nvBuild');
      // The error document never overwrote the cached shell.
      expect(await (await errShell.match('./index.html'))!.text()).toBe('cached shell __nvBuild');
    }
    // Wrong-type 200 for an app route (mis-serve / portal JSON):
    // cached shell serves, the foreign document does not.
    const wrongType = loadWorker(
      async () => new Response('{"x":1}', { headers: { 'content-type': 'application/json' } }),
      [],
      { effectiveType: '4g' },
    );
    const wrongShell = await wrongType.storage.open(SHELL_CACHE);
    await wrongShell.put('./index.html', new Response('cached shell __nvBuild'));
    const wrongRes = await wrongType.fetchEvent({ url: `${BASE}Main/More`, mode: 'navigate' });
    expect(await wrongRes!.text()).toBe('cached shell __nvBuild');
    // Control: GitHub Pages serves deep links as 404.html with a 404
    // status and the fresh shell body — that must still win over the
    // cached shell, or deep links would pin the stale build.
    const deep = loadWorker(
      async () =>
        new Response('fresh deep shell __nvBuild', {
          status: 404,
          headers: { 'content-type': 'text/html' },
        }),
      [],
      { effectiveType: '4g' },
    );
    const deepShell = await deep.storage.open(SHELL_CACHE);
    await deepShell.put('./index.html', new Response('cached shell __nvBuild'));
    const deepRes = await deep.fetchEvent({ url: `${BASE}Main/More`, mode: 'navigate' });
    expect(deepRes!.status).toBe(404);
    expect(await deepRes!.text()).toBe('fresh deep shell __nvBuild');
    // No cached shell: shellNoCacheGuard paints the identity offline
    // page instead of the dead server error (pinned in full below).
    const bare = loadWorker(
      async () =>
        new Response('<html>502 Bad Gateway</html>', {
          status: 502,
          headers: { 'content-type': 'text/html' },
        }),
      [],
      { effectiveType: '4g' },
    );
    const bareRes = await bare.fetchEvent({ url: BASE, mode: 'navigate' });
    expect(bareRes!.status).toBe(503);
    expect(await bareRes!.text()).toContain('NURSEVERSE V3');
  });

  it('foreign HTML 200 navigation never replaces or poisons the shell (v126)', async () => {
    // A captive-portal / mis-served HTML page answers 200 text/html,
    // so the status+type checks alone let it win the navigation race
    // AND overwrite the cached shell — every later offline launch
    // then opened the portal page instead of the app. Only a real
    // shell document (patch-web-html stamps window.__nvBuild into
    // it; live-smoke pins that contract) may serve as / become the
    // shell when a cached shell already exists.
    for (const url of [BASE, `${BASE}?v=newbuild`]) {
      const portal = loadWorker(
        async () =>
          new Response('<html><title>Sign in to Wi-Fi</title></html>', {
            headers: { 'content-type': 'text/html' },
          }),
        [],
        { effectiveType: '4g' },
      );
      const portalShell = await portal.storage.open(SHELL_CACHE);
      await portalShell.put('./index.html', new Response('cached shell __nvBuild'));
      const res = await portal.fetchEvent({ url, mode: 'navigate' });
      expect(await res!.text()).toBe('cached shell __nvBuild');
      expect(await (await portalShell.match('./index.html'))!.text()).toBe(
        'cached shell __nvBuild',
      );
    }
    // No cached shell: the foreign page is returned as-is — on a
    // captive portal the learner may need it to get online at all.
    const bare = loadWorker(
      async () =>
        new Response('<html><title>Sign in to Wi-Fi</title></html>', {
          headers: { 'content-type': 'text/html' },
        }),
      [],
      { effectiveType: '4g' },
    );
    const bareRes = await bare.fetchEvent({ url: BASE, mode: 'navigate' });
    expect(await bareRes!.text()).toContain('Sign in to Wi-Fi');
  });

  it('already-poisoned cached shell is evicted, never served (v126)', async () => {
    // v126 stops a foreign HTML 200 from poisoning the shell, but a
    // shell poisoned BEFORE v126 (portal page cached as index.html
    // under the old rule) was still trusted forever: instant on
    // 2G/save-data, winner on every error/timeout/offline launch.
    // A cached copy without the __nvBuild marker is not our shell:
    // evict it and fall through to the network / offline page.
    const online = loadWorker(
      async () =>
        new Response('fresh shell __nvBuild', { headers: { 'content-type': 'text/html' } }),
      [],
      { effectiveType: '2g' },
    );
    const onlineShell = await online.storage.open(SHELL_CACHE);
    await onlineShell.put(
      './index.html',
      new Response('<html><title>Sign in to Wi-Fi</title></html>'),
    );
    // A good './' copy still rescues when only index.html is poisoned.
    await onlineShell.put('./', new Response('root shell __nvBuild'));
    const res = await online.fetchEvent({ url: BASE, mode: 'navigate' });
    expect(await res!.text()).toBe('root shell __nvBuild');
    // Poisoned copy evicted; background refresh then stores the fresh shell.
    expect(await (await onlineShell.match('./index.html'))!.text()).toBe('fresh shell __nvBuild');
    // Both copies poisoned + offline: honest offline page, not the portal.
    const down = loadWorker(offline);
    const downShell = await down.storage.open(SHELL_CACHE);
    await downShell.put('./index.html', new Response('<html>portal</html>'));
    await downShell.put('./', new Response('<html>portal</html>'));
    const downRes = await down.fetchEvent({ url: BASE, mode: 'navigate' });
    expect(downRes!.status).toBe(503);
    expect(await downRes!.text()).toContain('You are offline');
    expect(await downShell.match('./index.html')).toBeUndefined();
    expect(await downShell.match('./')).toBeUndefined();
  });

  it('hashed asset miss + network failure is a 503, not a rejected respondWith', async () => {
    const { fetchEvent } = loadWorker(offline);
    const res = await fetchEvent({ url: `${BASE}_expo/static/js/web/AppEntry-abc.js` });
    expect(res).toBeInstanceOf(Response);
    expect(res!.status).toBe(503);
  });

  it('old entry bundles are pruned to the newest two, shell docs untouched (v126)', async () => {
    // Every build's AppEntry (~3 MB) is cache-first in the shell cache
    // and no route ever pruned it: worker-only publishes (no shell
    // bump) accumulated one dead entry per build until storage
    // pressure could evict the whole origin. Keep current + previous
    // (previous rescues a cached old shell offline), drop the rest.
    const entry = (hash: string) => `${BASE}_expo/static/js/web/AppEntry-${hash}.js`;
    const { storage, fire, fetchEvent } = loadWorker(
      async () =>
        new Response('entry js', { headers: { 'content-type': 'application/javascript' } }),
    );
    const shell = await storage.open(SHELL_CACHE);
    await shell.put(`${BASE}index.html`, new Response('<html>shell</html>'));
    for (const hash of ['old1', 'old2', 'old3']) {
      await shell.put(entry(hash), new Response(`entry ${hash}`));
    }
    await fire('activate', {});
    expect(await shell.match(entry('old1'))).toBeUndefined();
    expect(await shell.match(entry('old2'))).toBeDefined();
    expect(await shell.match(entry('old3'))).toBeDefined();
    expect(await shell.match(`${BASE}index.html`)).toBeDefined();
    // A runtime-fetched new entry prunes the then-oldest too.
    const res = await fetchEvent({ url: entry('new4') });
    expect(res!.status).toBe(200);
    expect(await shell.match(entry('old2'))).toBeUndefined();
    expect(await shell.match(entry('old3'))).toBeDefined();
    expect(await shell.match(entry('new4'))).toBeDefined();

    // Mixed stamps: runtime-cached old entries carry x-nv-cached-at,
    // the just-precached current entry does not (cache.add stamps
    // nothing). Unstamped must not read as oldest here, or activate
    // prunes the CURRENT entry and keeps two dead ones — the next
    // offline launch then has a shell whose entry is gone.
    const mixed = loadWorker(offline);
    const mixedShell = await mixed.storage.open(SHELL_CACHE);
    for (const [hash, at] of [
      ['dead1', '1000'],
      ['dead2', '2000'],
    ] as const) {
      await mixedShell.put(
        entry(hash),
        new Response(`entry ${hash}`, { headers: { 'x-nv-cached-at': at } }),
      );
    }
    await mixedShell.put(entry('current3'), new Response('entry current3'));
    await mixed.fire('activate', {});
    expect(await mixedShell.match(entry('dead1'))).toBeUndefined();
    expect(await mixedShell.match(entry('dead2'))).toBeDefined();
    expect(await mixedShell.match(entry('current3'))).toBeDefined();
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
        client.url = u;
      },
    };
    const foreignClient = {
      url: `${ORIGIN}/other-project/`,
      navigate: async (u: string) => {
        navigated.push(u);
        client.url = u;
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
    const requested: Array<{ url: string; cache?: string }> = [];
    const { storage, fire } = loadWorker(precacheFetch({ requested }));
    await fire('install', {});
    const shell = await storage.open(SHELL_CACHE);
    expect(requested.length).toBeGreaterThan(0);
    // Source PRECACHE is empty (patch fills it at build time), so every
    // fetch here is an unhashed SHELL url and must bypass the HTTP
    // cache — except the version-named welcome hero, which reuses it
    // (welcomeContentCache: no 1.5 MB re-download past the cache).
    expect(
      requested.filter((r) => !r.url.endsWith('/welcome.html')).every((r) => r.cache === 'reload'),
    ).toBe(true);
    expect(await shell.match('./index.html')).toBeDefined();
    // Content-hashed precache (entry/font/logo) must reuse the HTTP
    // cache instead of re-downloading ~4.7 MB on install/update.
    const sw = readFileSync(join(__dirname, '../../public/sw.js'), 'utf8');
    expect(sw).toContain("...PRECACHE.map((url) => ({ url, mode: 'default' }))");
    expect(sw).toContain("...SHELL.map((url) => ({ url, mode: 'reload' }))");
  });

  it('registration script pins the Phase 26 update contract', () => {
    const patch = readFileSync(join(__dirname, '../../scripts/patch-web-html.mjs'), 'utf8');
    expect(patch).toContain('sw.js?v=${BUILD_STAMP}');
    expect(patch).toContain("updateViaCache: 'none'");
    expect(patch).toContain('reg.update()');
    expect(patch).toContain('controllerchange');
    expect(patch).toContain('visibilitychange');
    expect(patch).toContain('nv-stale-reload');
    // v116: background polling must not burn mobile data — version
    // and SW update checks skip while hidden/offline and resume on
    // visible/online; prefetch wakes slowly while blocked.
    expect(patch).toContain('document.hidden || navigator.onLine === false');
    expect(patch).toContain("window.addEventListener('online', checkVersion)");
    expect(patch).toContain("window.addEventListener('online', check)");
    expect(patch).toContain('setTimeout(step,15000)');
    // Prefetch block upgrades in place on re-patch, never pinned to
    // the previous build by an includes-guard.
    expect(patch).toContain('nv-prefetch-chunks">[\\s\\S]*?');
    // v136 (Ahmed 2026-12-29: no loading screen at all, no neon):
    // the static boot splash is removed completely and stripped on
    // re-patch; the app opens directly on the first interface.
    expect(patch).not.toContain('Loading your nursing platform');
    expect(patch).not.toContain('BOOT_OVERLAY');
    expect(patch).toContain('no loading screen at all');
    // v134 boot rescue (Ahmed: platform would not open after v133
    // while live files were all 200): a boot unmounted after 12s
    // online deletes ONLY the shell caches and reloads once
    // cache-busted, flagged per session+build so it cannot loop;
    // the content cache (lessons/audio) and account/local data are
    // never touched, and offline never deletes the shell.
    expect(patch).toContain('nv-boot-rescue');
    expect(patch).toContain("k.indexOf('nurseverse-v3-shell-') === 0");
    expect(patch).toContain('setTimeout(stuck, 12000)');
    expect(patch).toContain("url.searchParams.set('nvrescue'");
    expect(patch).not.toContain('nurseverse-v3-content');
    expect(patch).not.toContain('localStorage.clear');
    expect(patch).not.toContain('indexedDB.deleteDatabase');
  });

  it('install retries a failed precache entry once instead of leaving a blank offline shell', async () => {
    const requested: Array<{ url: string; cache?: string }> = [];
    const { storage, fire } = loadWorker(
      precacheFetch({ failFirstFor: new Set([`${BASE}index.html`]), requested }),
    );
    const shell = await storage.open(SHELL_CACHE);
    await fire('install', {});
    // The dropped entry was re-requested and landed in the cache.
    expect(requested.filter((r) => r.url === `${BASE}index.html`)).toHaveLength(2);
    expect(await shell.match('./index.html')).toBeDefined();
  });

  it('install fails if the shell document never lands, so the old worker keeps control (v126)', async () => {
    // Network dies mid-install: index.html fails even after the
    // retry. Activating anyway would let activate delete the old
    // working shell cache and reload windows into a shell with no
    // document — offline launch broken. Install must reject.
    const { storage, fire } = loadWorker(
      precacheFetch({ failAlwaysFor: new Set([`${BASE}index.html`]) }),
    );
    const shell = await storage.open(SHELL_CACHE);
    await expect(fire('install', {})).rejects.toThrow('critical precache failed');
    // Non-critical entries were still attempted (allSettled).
    expect(await shell.match('./privacy.html')).toBeDefined();

    // A non-critical failure alone never blocks install.
    const ok = loadWorker(precacheFetch({ failAlwaysFor: new Set([`${BASE}privacy.html`]) }));
    const okShell = await ok.storage.open(SHELL_CACHE);
    await ok.fire('install', {});
    expect(await okShell.match('./index.html')).toBeDefined();
  });

  it('failed install never overwrites the working shell document (v126)', async () => {
    // Worker-only publishes reuse the same SHELL_CACHE (no bump), so
    // install writes into the cache the OLD worker is still serving
    // from. If the new entry bundle fails to precache, install
    // rejects and the old worker keeps control — but the new shell
    // document (pointing at that missing entry) must not already
    // have replaced the old one, or the next offline launch serves
    // a shell whose entry is not on the device: blank app instead
    // of the working old build. Shell documents are written only
    // after the critical entry is safely cached, index before './'
    // so a failed index leaves both old copies untouched.
    const { storage, fire } = loadWorker(
      precacheFetch({ failAlwaysFor: new Set([`${BASE}index.html`]) }),
    );
    const shell = await storage.open(SHELL_CACHE);
    await shell.put('./index.html', new Response('old shell index'));
    await shell.put('./', new Response('old shell root'));
    await expect(fire('install', {})).rejects.toThrow('critical precache failed');
    expect(await (await shell.match('./index.html'))!.text()).toBe('old shell index');
    expect(await (await shell.match('./'))!.text()).toBe('old shell root');
    // Source PRECACHE is empty in this harness, so the entry-first
    // gate itself is pinned by its marker (dist carries the entry).
    const sw = readFileSync(join(__dirname, '../../public/sw.js'), 'utf8');
    expect(sw).toContain('shellDocsAfterEntry');
  });

  it('captive-portal install never poisons the precache (v126)', async () => {
    // Install used cache.add, which accepts any 2xx: a portal that
    // starts answering 200 text/html for every URL between the sw.js
    // update check and the precache fetches stored its sign-in page
    // as index.html, the legal pages, the manifest, the icon, the
    // artwork — and as the entry bundle, which the generic route
    // then served cache-first forever: blank app until a shell bump.
    // Every precache entry must now prove its type (and marker for
    // HTML documents) before it may enter the cache; a foreign shell
    // document fails install, so the old worker keeps control and
    // the working copies already on the phone survive untouched.
    const portal = async () =>
      new Response('<html>Sign in to Wi-Fi</html>', {
        headers: { 'content-type': 'text/html' },
      });
    const { storage, fire } = loadWorker(portal);
    const shell = await storage.open(SHELL_CACHE);
    await shell.put('./index.html', new Response('old shell index'));
    await shell.put('./', new Response('old shell root'));
    await shell.put('./privacy.html', new Response('old privacy'));
    await expect(fire('install', {})).rejects.toThrow('critical precache failed');
    expect(await (await shell.match('./index.html'))!.text()).toBe('old shell index');
    expect(await (await shell.match('./'))!.text()).toBe('old shell root');
    expect(await (await shell.match('./privacy.html'))!.text()).toBe('old privacy');
    expect(await shell.match('./manifest.json')).toBeUndefined();
    expect(await shell.match('./icon-192.png')).toBeUndefined();
    expect(await shell.match('./welcome-artwork.b64')).toBeUndefined();
    // Source PRECACHE is empty in this harness, so the entry/font
    // type rules are pinned by their marker (dist carries both).
    const sw = readFileSync(join(__dirname, '../../public/sw.js'), 'utf8');
    expect(sw).toContain('precacheExpectation');
  });

  it('install on a storage-full phone frees dead shell weight and lands (v126)', async () => {
    // Runtime capped writes prune-and-retry on QuotaExceededError
    // (putWithQuotaRetry), but install precache writes did not: the
    // entry bundle is the biggest single write (~3 MB), so on a full
    // phone its put rejected, install failed, and every update check
    // retried into the same wall — the phone stayed on the old build
    // forever even though the shell cache held dead entry bundles
    // beyond ENTRY_CACHE_MAX and chunk duplicates already migrated
    // to the content cache, both of which activate deletes anyway.
    // A failed precache put must free that dead weight (never the
    // current/previous entry, never an unmigrated chunk) and retry.
    const { storage, fire } = loadWorker(precacheFetch());
    const shell = await storage.open(SHELL_CACHE);
    const content = await storage.open(CONTENT_CACHE);
    for (let i = 0; i < 4; i += 1) {
      await shell.put(
        { url: `${BASE}_expo/static/js/web/AppEntry-old${i}.js`, method: 'GET' },
        new Response(`entry-${i}`, {
          headers: {
            'content-type': 'application/javascript',
            'x-nv-cached-at': String(1_000_000 + i),
          },
        }),
      );
    }
    const chunk = `${BASE}_expo/static/js/web/Community-abc123.js`;
    await shell.put(
      { url: chunk, method: 'GET' },
      new Response('chunk', { headers: { 'content-type': 'application/javascript' } }),
    );
    await content.put(
      { url: chunk, method: 'GET' },
      new Response('chunk', { headers: { 'content-type': 'application/javascript' } }),
    );
    // Simulate the full device: precache puts reject while dead
    // weight is stored; freeing it makes room.
    const realPut = shell.put.bind(shell);
    shell.put = async (req: Req | string, res: Response) => {
      const entries = [...shell.store.keys()].filter((u) => u.includes('/AppEntry-'));
      if (entries.length > 2 || shell.store.has(chunk)) {
        throw new Error('QuotaExceededError');
      }
      return realPut(req, res);
    };

    await fire('install', {});

    expect(await shell.match('./index.html')).toBeDefined();
    const keys = (await shell.keys()).map((k) => k.url);
    // Newest two entries (current + previous) survive; dead ones go.
    expect(keys).toContain(`${BASE}_expo/static/js/web/AppEntry-old3.js`);
    expect(keys).toContain(`${BASE}_expo/static/js/web/AppEntry-old2.js`);
    expect(keys).not.toContain(`${BASE}_expo/static/js/web/AppEntry-old0.js`);
    expect(keys).not.toContain(`${BASE}_expo/static/js/web/AppEntry-old1.js`);
    // The migrated chunk duplicate leaves the shell; content keeps it.
    expect(keys).not.toContain(chunk);
    expect(await content.match(chunk)).toBeDefined();
    const sw = readFileSync(join(__dirname, '../../public/sw.js'), 'utf8');
    expect(sw).toContain('freeShellDeadWeight');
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
    // icon-192 is precached, but that entry is non-critical: if it
    // failed at install (flaky drop) or was evicted as poisoned, a
    // runtime fetch must re-cache it like icon-512 — it is the
    // apple-touch / notification icon, so offline it must not
    // depend on a precache that may never have landed.
    const first192 = await fetchEvent({ url: `${BASE}icon-192.png` });
    expect(first192!.status).toBe(200);
    const second192 = await fetchEvent({ url: `${BASE}icon-192.png` });
    expect(second192!.status).toBe(200);
    expect(fetches).toBe(2); // one network fetch per icon, then cached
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
    // v112: logo is embedded in the entry bundle as a data URI (the
    // binary never reached gh-pages); fail loud unless the inline
    // marker is really in the entry, and only preload/precache a
    // logo asset when one is actually emitted.
    expect(patch).toContain('brand logo neither emitted as an asset nor embedded');
    expect(patch).toContain('dist/sw.js not found');
    expect(patch).toContain('PRECACHE placeholder not found');
    expect(patch).toContain('as="image"');
    expect(patch).toContain('...(logoHref ? [logoHref] : [])');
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

  it('notification click honours in-scope target, never an external redirect', async () => {
    const navigated: string[] = [];
    let focused = 0;
    const client = {
      url: BASE,
      navigate: async (u: string) => {
        navigated.push(u);
        client.url = u;
      },
      focus: async () => {
        focused += 1;
      },
    };
    const { fire } = loadWorker(offline, [client]);
    const click = (url?: string) =>
      fire('notificationclick', {
        notification: { close: () => undefined, data: url ? { url } : undefined },
      });
    await click('?lesson=NV-L04-001');
    expect(navigated).toEqual([`${BASE}?lesson=NV-L04-001`]);
    expect(focused).toBe(1);
    // External / sibling-project targets fall back to the app scope.
    await click('https://example.com/phish');
    await click(`${ORIGIN}/other-project/`);
    // First falls back to scope (navigate), second is already there
    // (focus only) — neither leaves the app scope.
    expect(navigated.slice(1)).toEqual([BASE]);
    expect(focused).toBe(3);
  });

  it('welcome v18 hero is precached and served offline (v128 front door)', async () => {
    // Install must land the artwork in a cache (content since
    // welcomeContentCache): the first welcome fetch can run before
    // the worker controls the page, so runtime caching alone would
    // leave offline relaunches blank.
    const { storage, fire } = loadWorker(precacheFetch());
    await fire('install', {});
    const shell = await storage.open(CONTENT_CACHE);
    expect(await shell.match('./welcome.html')).toBeDefined();

    // A cached copy serves with the network down (signed-out offline
    // launch paints Ahmed's approved welcome, not blank navy).
    const down = loadWorker(offline);
    const downShell = await down.storage.open(SHELL_CACHE);
    await downShell.put(
      { url: `${BASE}welcome-artwork.b64`, method: 'GET' },
      new Response('UklGR-artwork-b64', {
        headers: { 'content-type': 'application/octet-stream' },
      }),
    );
    const hit = await down.fetchEvent({ url: `${BASE}welcome-artwork.b64` });
    expect(hit!.status).toBe(200);
    expect(await hit!.text()).toBe('UklGR-artwork-b64');

    // Online miss caches the real artwork; an HTML error/captive page
    // for it is returned but never stored as the artwork.
    const online = loadWorker(
      async () =>
        new Response('UklGR-fresh', { headers: { 'content-type': 'application/octet-stream' } }),
    );
    const fresh = await online.fetchEvent({ url: `${BASE}welcome-artwork.b64` });
    expect(await fresh!.text()).toBe('UklGR-fresh');
    const onlineShell = await online.storage.open(CONTENT_CACHE);
    expect(await (await onlineShell.match(`${BASE}welcome-artwork.b64`))!.text()).toBe(
      'UklGR-fresh',
    );
    const portal = loadWorker(
      async () => new Response('<html>portal</html>', { headers: { 'content-type': 'text/html' } }),
    );
    await portal.fetchEvent({ url: `${BASE}welcome-artwork.b64` });
    const portalShell = await portal.storage.open(CONTENT_CACHE);
    expect(await portalShell.match(`${BASE}welcome-artwork.b64`)).toBeUndefined();
  });

  it('welcome v10 artwork pieces are runtime-cached and served offline', async () => {
    // Welcome v10 (Ahmed-approved 2026-12-28) fetches six
    // welcome-v10-*.b64 pieces (plate/logo/icons, ~175 KB) instead of
    // the single welcome-artwork.b64. No cache route owned them: the
    // generic asset route stores only _expo/assets/icons, so every
    // signed-out launch past the 10-minute HTTP cache re-downloaded
    // the whole front door and offline it painted without artwork.
    // Same SWR shell route as the v125 artwork (1h revalidation so an
    // owner-approved artwork change lands same-day); precaching waits
    // for the publish that actually ships the pieces.
    const online = loadWorker(
      async () =>
        new Response('UklGR-plate', { headers: { 'content-type': 'application/octet-stream' } }),
    );
    const fresh = await online.fetchEvent({ url: `${BASE}welcome-v10-plate.b64` });
    expect(await fresh!.text()).toBe('UklGR-plate');
    const onlineShell = await online.storage.open(CONTENT_CACHE);
    expect(await (await onlineShell.match(`${BASE}welcome-v10-plate.b64`))!.text()).toBe(
      'UklGR-plate',
    );

    // Cached copy serves with the network down.
    const down = loadWorker(offline);
    const downShell = await down.storage.open(SHELL_CACHE);
    await downShell.put(
      { url: `${BASE}welcome-v10-logo.b64`, method: 'GET' },
      new Response('UklGR-logo-b64', {
        headers: { 'content-type': 'application/octet-stream' },
      }),
    );
    const hit = await down.fetchEvent({ url: `${BASE}welcome-v10-logo.b64` });
    expect(hit!.status).toBe(200);
    expect(await hit!.text()).toBe('UklGR-logo-b64');

    // An HTML error/captive page for a piece is returned but never
    // stored as artwork.
    const portal = loadWorker(
      async () => new Response('<html>portal</html>', { headers: { 'content-type': 'text/html' } }),
    );
    await portal.fetchEvent({ url: `${BASE}welcome-v10-icon1.b64` });
    const portalShell = await portal.storage.open(CONTENT_CACHE);
    expect(await portalShell.match(`${BASE}welcome-v10-icon1.b64`)).toBeUndefined();
  });

  it('welcome file lives in content cache: shell bumps never re-download 1.5 MB', async () => {
    // v128 put welcome-v18-hero.b64 (1,512,216 B base64) in the SHELL
    // precache with cache:'reload': every shell bump purged it and
    // install re-downloaded the whole hero past the HTTP cache,
    // competing with the entry bundle on Ahmed's slow connection —
    // the same condemnation lesson images/chunks escaped in v126 by
    // moving to CONTENT_CACHE. The hero is version-named and
    // unchanged across builds, so it belongs there too: precached
    // once into content (HTTP-cache reuse, never reload), skipped
    // entirely when a copy already exists, legacy shell copies
    // migrated with no network.
    const requested: Array<{ url: string; cache?: string }> = [];
    const fresh = loadWorker(precacheFetch({ requested }));
    await fresh.fire('install', {});
    const freshContent = await fresh.storage.open(CONTENT_CACHE);
    const freshShell = await fresh.storage.open(SHELL_CACHE);
    expect(await freshContent.match('./welcome.html')).toBeDefined();
    expect(await freshShell.match('./welcome.html')).toBeUndefined();
    const heroFetches = requested.filter((r) => r.url.endsWith('/welcome.html'));
    expect(heroFetches).toHaveLength(1);
    expect(heroFetches[0].cache).not.toBe('reload');

    // Update with the hero already in content: zero hero downloads.
    const requested2: Array<{ url: string; cache?: string }> = [];
    const update = loadWorker(precacheFetch({ requested: requested2 }));
    const updateContent = await update.storage.open(CONTENT_CACHE);
    await updateContent.put(
      { url: `${BASE}welcome.html`, method: 'GET' },
      new Response('<html><title>NurseVerse V3</title></html>', {
        headers: { 'content-type': 'text/html' },
      }),
    );
    await update.fire('install', {});
    expect(requested2.filter((r) => r.url.endsWith('/welcome.html'))).toHaveLength(0);

    // Legacy shell copy (v128 phones) serves offline and migrates to
    // content with no network; the shell duplicate is dropped.
    const down = loadWorker(offline);
    const downShell = await down.storage.open(SHELL_CACHE);
    await downShell.put(
      { url: `${BASE}welcome-v18-hero.b64`, method: 'GET' },
      new Response('UklGR-legacy-hero', {
        headers: { 'content-type': 'application/octet-stream' },
      }),
    );
    const hit = await down.fetchEvent({ url: `${BASE}welcome-v18-hero.b64` });
    expect(await hit!.text()).toBe('UklGR-legacy-hero');
    const downContent = await down.storage.open(CONTENT_CACHE);
    expect(await (await downContent.match(`${BASE}welcome-v18-hero.b64`))!.text()).toBe(
      'UklGR-legacy-hero',
    );
    expect(await downShell.match(`${BASE}welcome-v18-hero.b64`)).toBeUndefined();
  });

  it('welcome frame: cached copy wins over 5xx/portal/slow-2G, fresh still lands', async () => {
    // v133 made welcome.html network-first with no cap and no error
    // fallback: on a hung/slow connection the signed-out front door
    // waited for the full 1.2 MB download even with a cached copy on
    // the device, and a transient 5xx / captive-portal 200 replaced
    // Ahmed's welcome with an error/sign-in page inside the frame.
    // The shell navigation route already solved both (race +
    // isShellDocument); the welcome frame gets the same treatment,
    // with the NurseVerse marker as its document proof. A fast fresh
    // copy still wins, so republished button destinations land on
    // the next load exactly as v133 intended.
    const cachedWelcome = '<html><title>NurseVerse V3</title>cached welcome</html>';
    const seed = async (storage: FakeCacheStorage) => {
      const content = await storage.open(CONTENT_CACHE);
      await content.put(
        { url: `${BASE}welcome.html`, method: 'GET' },
        new Response(cachedWelcome, { headers: { 'content-type': 'text/html' } }),
      );
      return content;
    };

    // Transient server error: cached welcome serves, stays cached.
    const err = loadWorker(
      async () =>
        new Response('<html>Bad Gateway</html>', {
          status: 502,
          headers: { 'content-type': 'text/html' },
        }),
    );
    await seed(err.storage);
    const errRes = await err.fetchEvent({ url: `${BASE}welcome.html`, mode: 'navigate' });
    expect(await errRes!.text()).toBe(cachedWelcome);

    // Captive-portal 200: cached welcome serves, portal never cached.
    const portal = loadWorker(
      async () =>
        new Response('<html><title>Sign in to Wi-Fi</title></html>', {
          headers: { 'content-type': 'text/html' },
        }),
    );
    const portalContent = await seed(portal.storage);
    const portalRes = await portal.fetchEvent({ url: `${BASE}welcome.html`, mode: 'navigate' });
    expect(await portalRes!.text()).toBe(cachedWelcome);
    expect(await (await portalContent.match(`${BASE}welcome.html`))!.text()).toBe(cachedWelcome);

    // Slow fresh copy on 2G: cached paints instantly, fresh still
    // refreshes the cache in the background for the next launch.
    const slowFresh = () =>
      new Promise<Response>((resolve) =>
        setTimeout(
          () =>
            resolve(
              new Response('<html><title>NurseVerse V3</title>fresh welcome</html>', {
                headers: { 'content-type': 'text/html' },
              }),
            ),
          300,
        ),
      );
    const slow = loadWorker(slowFresh, [], { effectiveType: '2g' });
    const slowContent = await seed(slow.storage);
    const slowRes = await slow.fetchEvent({ url: `${BASE}welcome.html`, mode: 'navigate' });
    expect(await slowRes!.text()).toBe(cachedWelcome);
    expect(await (await slowContent.match(`${BASE}welcome.html`))!.text()).toContain(
      'fresh welcome',
    );

    // Control: fast fresh copy on a normal connection still wins.
    const fast = loadWorker(
      async () =>
        new Response('<html><title>NurseVerse V3</title>fresh welcome</html>', {
          headers: { 'content-type': 'text/html' },
        }),
    );
    await seed(fast.storage);
    const fastRes = await fast.fetchEvent({ url: `${BASE}welcome.html`, mode: 'navigate' });
    expect(await fastRes!.text()).toContain('fresh welcome');
  });

  it('welcome frame: poisoned cached copy is evicted, never served as Ahmed\u2019s file', async () => {
    // The runtime welcome route trusted any cached text/html copy and
    // install skipped re-precaching when one existed (isPoisonedCopy
    // cannot condemn text/html), so a captive-portal page cached as
    // welcome.html before the marker guard served inside the trusted
    // frame on every offline/2G/slow launch and install never healed
    // it. A cached copy must prove the NurseVerse marker (prefix
    // sniff, like the network copy) before it may serve; a foreign
    // copy is evicted and the frame gets the identity offline page
    // when the network cannot supply the real file.
    const portalHtml = '<html><title>Sign in to Wi-Fi</title></html>';

    const down = loadWorker(offline);
    const downContent = await down.storage.open(CONTENT_CACHE);
    await downContent.put(
      { url: `${BASE}welcome.html`, method: 'GET' },
      new Response(portalHtml, { headers: { 'content-type': 'text/html' } }),
    );
    const downRes = await down.fetchEvent({ url: `${BASE}welcome.html`, mode: 'navigate' });
    const downText = await downRes!.text();
    expect(downText).not.toContain('Sign in to Wi-Fi');
    expect(downText).toContain('NURSEVERSE V3');
    expect(await downContent.match(`${BASE}welcome.html`)).toBeUndefined();

    // Install heals a poisoned copy instead of skipping it: the real
    // welcome is fetched and replaces the portal page in content.
    const requested: Array<{ url: string; cache?: string }> = [];
    const update = loadWorker(precacheFetch({ requested }));
    const updateContent = await update.storage.open(CONTENT_CACHE);
    await updateContent.put(
      { url: `${BASE}welcome.html`, method: 'GET' },
      new Response(portalHtml, { headers: { 'content-type': 'text/html' } }),
    );
    await update.fire('install', {});
    expect(requested.filter((r) => r.url.endsWith('/welcome.html'))).toHaveLength(1);
    expect(await (await updateContent.match(`${BASE}welcome.html`))!.text()).toContain(
      'NurseVerse V3',
    );
  });

  it('welcome frame: no cached copy + 5xx/portal serves identity offline page', async () => {
    // welcomeNoCacheGuard: the race/poison fixes only chose between a
    // cached welcome and the network. With no genuine cached copy
    // (first frame load, evicted poison, cleared storage) a transient
    // 502 or captive-portal 200 was returned as-is inside Ahmed's
    // trusted welcome frame — a foreign sign-in / dead error page as
    // the signed-out front door. Only a genuine NurseVerse document
    // may paint there; anything else gets the identity offline page
    // whose retry reloads ./welcome.html, and nothing foreign caches.
    const err = loadWorker(
      async () =>
        new Response('<html>Bad Gateway</html>', {
          status: 502,
          headers: { 'content-type': 'text/html' },
        }),
    );
    const errRes = await err.fetchEvent({ url: `${BASE}welcome.html`, mode: 'navigate' });
    const errText = await errRes!.text();
    expect(errText).not.toContain('Bad Gateway');
    expect(errText).toContain('NURSEVERSE V3');
    expect(errText).toContain('href="./welcome.html"');
    const errContent = await err.storage.open(CONTENT_CACHE);
    expect(await errContent.match(`${BASE}welcome.html`)).toBeUndefined();

    const portal = loadWorker(
      async () =>
        new Response('<html><title>Sign in to Wi-Fi</title></html>', {
          headers: { 'content-type': 'text/html' },
        }),
    );
    const portalRes = await portal.fetchEvent({ url: `${BASE}welcome.html`, mode: 'navigate' });
    const portalText = await portalRes!.text();
    expect(portalText).not.toContain('Sign in to Wi-Fi');
    expect(portalText).toContain('NURSEVERSE V3');
    const portalContent = await portal.storage.open(CONTENT_CACHE);
    expect(await portalContent.match(`${BASE}welcome.html`)).toBeUndefined();

    // Control: a genuine fresh welcome with no cached copy still paints.
    const fresh = loadWorker(
      async () =>
        new Response('<html><title>NurseVerse V3</title>fresh welcome</html>', {
          headers: { 'content-type': 'text/html' },
        }),
    );
    const freshRes = await fresh.fetchEvent({ url: `${BASE}welcome.html`, mode: 'navigate' });
    expect(await freshRes!.text()).toContain('fresh welcome');
  });

  it('welcome frame: no cached copy + hung network serves offline page, fresh still lands', async () => {
    // welcomeHungGuard: with no genuine cached copy the frame waited
    // on the network with no cap at all — a hung connection (dead 4G,
    // portal that never answers) left Ahmed's front door blank
    // forever, because welcomeNoCacheGuard only runs once the network
    // answers. First bytes get the same generous cap as a cache-bust
    // navigation (NAV_BUST_TIMEOUT_MS): past it the identity offline
    // page paints with its retry, while the background fetch still
    // caches the genuine welcome if it ever lands, so the retry (or
    // next launch) paints Ahmed's file instead of looping.
    const hung = loadWorker(
      () =>
        new Promise<Response>((resolve) =>
          setTimeout(
            () =>
              resolve(
                new Response('<html><title>NurseVerse V3</title>fresh welcome</html>', {
                  headers: { 'content-type': 'text/html' },
                }),
              ),
            4300,
          ),
        ),
    );
    const started = Date.now();
    const res = await hung.fetchEvent({ url: `${BASE}welcome.html`, mode: 'navigate' });
    const text = await res!.text();
    expect(text).toContain('NURSEVERSE V3');
    expect(text).toContain('href="./welcome.html"');
    expect(text).not.toContain('fresh welcome');
    // Background fetch landed and cached the genuine copy (self-heal).
    const content = await hung.storage.open(CONTENT_CACHE);
    expect(await (await content.match(`${BASE}welcome.html`))!.text()).toContain('fresh welcome');
    expect(Date.now() - started).toBeGreaterThanOrEqual(4000);
  }, 15000);

  it('app navigation: no cached shell + 5xx/hung serves identity offline page', async () => {
    // shellNoCacheGuard: every capped navigation path assumed a
    // cached shell exists. With none (first visit under this worker,
    // cleared storage, evicted poison) the network answer was
    // returned as-is with no cap: a transient 502 painted a dead
    // error page as the app, and a hung connection left the launch
    // blank forever. A 5xx / non-HTML answer and a hung network now
    // paint the identity offline page (retry ./), while the
    // background fetch still caches the genuine shell if it lands.
    // A foreign HTML 200 is still returned as-is: with no shell on
    // the device it may be the captive-portal sign-in the learner
    // needs to get online at all (same rule as the legal pages).
    const err = loadWorker(
      async () =>
        new Response('<html>Bad Gateway</html>', {
          status: 502,
          headers: { 'content-type': 'text/html' },
        }),
    );
    const errRes = await err.fetchEvent({ url: BASE, mode: 'navigate' });
    const errText = await errRes!.text();
    expect(errText).not.toContain('Bad Gateway');
    expect(errText).toContain('NURSEVERSE V3');

    const portal = loadWorker(
      async () =>
        new Response('<html><title>Sign in to Wi-Fi</title></html>', {
          headers: { 'content-type': 'text/html' },
        }),
    );
    const portalRes = await portal.fetchEvent({ url: BASE, mode: 'navigate' });
    expect(await portalRes!.text()).toContain('Sign in to Wi-Fi');
    const portalShell = await portal.storage.open(SHELL_CACHE);
    expect(await portalShell.match(`${BASE}index.html`)).toBeUndefined();

    const hung = loadWorker(
      () =>
        new Promise<Response>((resolve) =>
          setTimeout(
            () =>
              resolve(
                new Response('<html><script>window.__nvBuild="x"</script>fresh shell</html>', {
                  headers: { 'content-type': 'text/html' },
                }),
              ),
            4300,
          ),
        ),
    );
    const started = Date.now();
    const hungRes = await hung.fetchEvent({ url: BASE, mode: 'navigate' });
    const hungText = await hungRes!.text();
    expect(hungText).toContain('NURSEVERSE V3');
    expect(hungText).not.toContain('fresh shell');
    // Background fetch landed and cached the genuine shell (self-heal).
    const hungShell = await hung.storage.open(SHELL_CACHE);
    expect(await (await hungShell.match(`${BASE}index.html`))!.text()).toContain('fresh shell');
    expect(Date.now() - started).toBeGreaterThanOrEqual(4000);

    // Control: a genuine fresh shell with no cached copy still paints.
    const fresh = loadWorker(
      async () =>
        new Response('<html><script>window.__nvBuild="x"</script>fresh shell</html>', {
          headers: { 'content-type': 'text/html' },
        }),
    );
    const freshRes = await fresh.fetchEvent({ url: BASE, mode: 'navigate' });
    expect(await freshRes!.text()).toContain('fresh shell');
  }, 15000);

  it('foreign HTML 200 never poisons the legal pages; poisoned copy evicted (v126)', async () => {
    // Legal pages are the one remaining text/html SWR route, so the
    // status+type checks alone let a captive-portal page (200
    // text/html for every URL) become the cached privacy/terms page:
    // stamped fresh, then served zero-network for the 1h window even
    // after the learner got online. Only a real legal document
    // (every one carries the NurseVerse name) may enter the cache;
    // the portal page itself is still returned when nothing is
    // cached, since the learner may need it to get online.
    const portalHtml = '<html><title>Sign in to Wi-Fi</title></html>';
    const bare = loadWorker(
      async () => new Response(portalHtml, { headers: { 'content-type': 'text/html' } }),
    );
    const bareRes = await bare.fetchEvent({ url: `${BASE}privacy.html`, mode: 'navigate' });
    expect(await bareRes!.text()).toContain('Sign in to Wi-Fi');
    const bareShell = await bare.storage.open(SHELL_CACHE);
    expect(await bareShell.match(`${BASE}privacy.html`)).toBeUndefined();

    // Cached real page + portal revalidation: real page serves and
    // stays cached; the portal copy never replaces it.
    const real = '<html><title>Privacy Policy — NurseVerse V3</title></html>';
    const online = loadWorker(
      async () => new Response(portalHtml, { headers: { 'content-type': 'text/html' } }),
    );
    const onlineShell = await online.storage.open(SHELL_CACHE);
    await onlineShell.put(`${BASE}privacy.html`, new Response(real));
    const res = await online.fetchEvent({ url: `${BASE}privacy.html`, mode: 'navigate' });
    expect(await res!.text()).toBe(real);
    expect(await (await onlineShell.match(`${BASE}privacy.html`))!.text()).toBe(real);

    // Already-poisoned copy (cached before this guard, stamped
    // fresh): evicted and never served, even offline.
    const down = loadWorker(offline);
    const downShell = await down.storage.open(SHELL_CACHE);
    await downShell.put(
      `${BASE}terms.html`,
      new Response(portalHtml, {
        headers: { 'content-type': 'text/html', 'x-nv-cached-at': String(Date.now()) },
      }),
    );
    const downRes = await down.fetchEvent({ url: `${BASE}terms.html`, mode: 'navigate' });
    expect(downRes!.status).toBe(503);
    expect(await downShell.match(`${BASE}terms.html`)).toBeUndefined();

    // The real document still caches on an online miss.
    const fresh = loadWorker(
      async () => new Response(real, { headers: { 'content-type': 'text/html' } }),
    );
    const freshRes = await fresh.fetchEvent({ url: `${BASE}privacy.html`, mode: 'navigate' });
    expect(await freshRes!.text()).toBe(real);
    const freshShell = await fresh.storage.open(SHELL_CACHE);
    expect(await (await freshShell.match(`${BASE}privacy.html`))!.text()).toBe(real);
  });

  it('already-poisoned cached copies are evicted, never served (v126)', async () => {
    // Before precacheExpectation, install cache.add accepted any 2xx:
    // a captive portal answering 200 text/html for every URL could be
    // stored as the icon font / logo / manifest. The generic route
    // then served that copy cache-first forever (blank icons, broken
    // logo until a shell bump), and SWR routes served a poisoned copy
    // stamped fresh for their whole window (audio 7d, chunks/images
    // 30d). A cached copy whose declared type cannot belong to its
    // route is evicted and re-fetched; a copy with no declared type
    // (legacy/app-downloaded) is still trusted.
    const portalHtml = '<html><title>Sign in to Wi-Fi</title></html>';
    const fontUrl = `${BASE}assets/icon-font.ttf`;
    const online = loadWorker(async (req: Req) => {
      if (req.url === fontUrl) {
        return new Response('font-bytes', { headers: { 'content-type': 'font/ttf' } });
      }
      if (req.url.endsWith('.mp3.b64')) {
        return new Response('UklGR-track', {
          headers: { 'content-type': 'application/octet-stream' },
        });
      }
      return new Response('{"name":"NurseVerse"}', {
        headers: { 'content-type': 'application/manifest+json' },
      });
    });
    const shell = await online.storage.open(SHELL_CACHE);
    await shell.put(
      fontUrl,
      new Response(portalHtml, { headers: { 'content-type': 'text/html' } }),
    );
    await shell.put(
      `${BASE}manifest.json`,
      new Response(portalHtml, {
        headers: { 'content-type': 'text/html', 'x-nv-cached-at': String(Date.now()) },
      }),
    );
    const content = await online.storage.open(CONTENT_CACHE);
    await content.put(
      `${BASE}audio/NV-L01-001-en.mp3.b64`,
      new Response(portalHtml, {
        headers: { 'content-type': 'text/html', 'x-nv-cached-at': String(Date.now()) },
      }),
    );

    const font = await online.fetchEvent({ url: fontUrl });
    expect(await font!.text()).toBe('font-bytes');
    expect(await (await shell.match(fontUrl))!.text()).toBe('font-bytes');

    const manifest = await online.fetchEvent({ url: `${BASE}manifest.json` });
    expect(await manifest!.text()).toContain('NurseVerse');

    const track = await online.fetchEvent({ url: `${BASE}audio/NV-L01-001-en.mp3.b64` });
    expect(await track!.text()).toBe('UklGR-track');

    // Offline, a poisoned copy is an honest miss, not the portal page.
    const down = loadWorker(offline);
    const downShell = await down.storage.open(SHELL_CACHE);
    await downShell.put(
      fontUrl,
      new Response(portalHtml, { headers: { 'content-type': 'text/html' } }),
    );
    const downFont = await down.fetchEvent({ url: fontUrl });
    expect(downFont!.status).toBe(503);
    expect(await downShell.match(fontUrl)).toBeUndefined();
  });

  it('a future cache stamp (phone clock was ahead, then corrected) revalidates instead of pinning stale forever (v126)', async () => {
    // stampedAt in the future made Date.now() - stampedAt negative,
    // which is < every freshness window: the copy counted as fresh
    // until real time caught up with the skewed stamp — a corrected
    // lesson pack / narration index could stay invisible for as long
    // as the clock had been ahead. A future stamp is not freshness
    // evidence; revalidate (SWR still serves the cached copy first).
    let fetches = 0;
    const { storage, fetchEvent } = loadWorker(async () => {
      fetches += 1;
      return new Response('fresh chunk', {
        headers: { 'content-type': 'application/json' },
      });
    });
    const content = await storage.open(CONTENT_CACHE);
    const future = String(Date.now() + 30 * 24 * 60 * 60 * 1000);
    await content.put(
      { url: `${BASE}content/chunk-1.json`, method: 'GET' },
      new Response('stale chunk', {
        headers: { 'content-type': 'application/json', 'x-nv-cached-at': future },
      }),
    );
    const res = await fetchEvent({ url: `${BASE}content/chunk-1.json` });
    expect(await res!.text()).toBe('stale chunk'); // SWR: cached first
    expect(fetches).toBe(1); // but revalidation actually ran
    expect(await (await content.match(`${BASE}content/chunk-1.json`))!.text()).toBe('fresh chunk');

    // Control: a genuinely fresh stamp still serves zero-network.
    fetches = 0;
    await content.put(
      { url: `${BASE}content/chunk-2.json`, method: 'GET' },
      new Response('fresh-enough chunk', {
        headers: {
          'content-type': 'application/json',
          'x-nv-cached-at': String(Date.now()),
        },
      }),
    );
    const hit = await fetchEvent({ url: `${BASE}content/chunk-2.json` });
    expect(await hit!.text()).toBe('fresh-enough chunk');
    expect(fetches).toBe(0);
  });

  it('activate never deletes a stale cache whose rescue copy failed to land (v126)', async () => {
    // Rescue puts swallowed every failure (.catch(() => undefined))
    // and activate then deleted the stale cache unconditionally: on
    // a storage-full phone the lesson-pack copy rejected, the only
    // other copy was deleted seconds later, and downloaded lessons
    // were gone for good. A stale cache whose rescue did not fully
    // land must survive so the next activation can retry; caches
    // that rescued cleanly still delete as before.
    const { storage, fire } = loadWorker(offline);
    const legacy = await storage.open('nurseverse-v3-shell-v124');
    await legacy.put(
      { url: `${BASE}content/chunk-3.json`, method: 'GET' },
      new Response('{"lessons":[]}'),
    );
    await legacy.put(
      { url: `${BASE}audio/NV-L01-001-en.mp3.b64`, method: 'GET' },
      new Response('b64'),
    );
    await storage.open(SHELL_CACHE);
    const content = await storage.open(CONTENT_CACHE);
    const realPut = content.put.bind(content);
    content.put = async (req: Req | string, res: Response) => {
      if (keyOf(req).endsWith('/content/chunk-3.json')) {
        throw new Error('QuotaExceededError');
      }
      return realPut(req, res);
    };

    await fire('activate', {});

    // The track rescued; the pack did not, so its only copy survives.
    expect(await content.match(`${BASE}audio/NV-L01-001-en.mp3.b64`)).toBeDefined();
    expect(await storage.keys()).toContain('nurseverse-v3-shell-v124');
    expect(await (await legacy.match(`${BASE}content/chunk-3.json`))!.text()).toBe(
      '{"lessons":[]}',
    );
    const sw = readFileSync(join(__dirname, '../../public/sw.js'), 'utf8');
    expect(sw).toContain('rescueFailed');
  });

  it('SWR cache miss + hung network answers offline, fresh still lands (swrMissHungGuard)', async () => {
    // Every capped path so far covered navigations. The SWR routes
    // (content manifest/packs, audio index/tracks, chunks, images,
    // legal pages) on a cache MISS returned the network promise
    // as-is: a hung connection (dead 4G, portal that never answers)
    // left the screen spinner / audio player waiting forever, even
    // though a network *failure* already answers an honest 503 the
    // app can retry from. First bytes get the cache-bust cap; past
    // it the offline answer paints, while the background fetch still
    // caches the genuine copy if it lands, so the retry succeeds.
    const hungFetch =
      (body: string, type: string) => () =>
        new Promise<Response>((resolve) =>
          setTimeout(
            () => resolve(new Response(body, { headers: { 'content-type': type } })),
            4300,
          ),
        );
    const content = loadWorker(hungFetch('{"lessons":[]}', 'application/json'));
    const legal = loadWorker(
      hungFetch('<html>NurseVerse legal</html>', 'text/html'),
    );
    const [contentRes, legalRes] = await Promise.all([
      content.fetchEvent({ url: `${BASE}content/manifest.json` }),
      legal.fetchEvent({ url: `${BASE}privacy.html`, mode: 'navigate' }),
    ]);
    expect(contentRes!.status).toBe(503);
    expect(await contentRes!.text()).toContain('offline');
    const legalText = await legalRes!.text();
    expect(legalText).toContain('NURSEVERSE V3');
    expect(legalText).toContain('href="./privacy.html"');
    expect(legalText).not.toContain('NurseVerse legal');
    // Background fetches landed and cached the genuine copies.
    const contentCache = await content.storage.open(CONTENT_CACHE);
    expect(await (await contentCache.match(`${BASE}content/manifest.json`))!.text()).toBe(
      '{"lessons":[]}',
    );
    const shellCache = await legal.storage.open(SHELL_CACHE);
    expect(await (await shellCache.match(`${BASE}privacy.html`))!.text()).toContain(
      'NurseVerse legal',
    );

    // Control: a fast genuine copy on a cache miss still serves.
    const fresh = loadWorker(
      async () =>
        new Response('{"lessons":[1]}', { headers: { 'content-type': 'application/json' } }),
    );
    const freshRes = await fresh.fetchEvent({ url: `${BASE}content/manifest.json` });
    expect(freshRes!.status).toBe(200);
    expect(await freshRes!.text()).toBe('{"lessons":[1]}');
  }, 15000);

  it('keeps the PRECACHE placeholder patch-web-html.mjs rewrites at build time', () => {
    const sw = readFileSync(join(__dirname, '../../public/sw.js'), 'utf8');
    // scripts/patch-web-html.mjs silently skips precache injection if
    // this shape changes; pin it so offline-first-visit cannot regress
    // without a red test.
    expect(sw).toMatch(/const PRECACHE = \[\];/);
  });
});
