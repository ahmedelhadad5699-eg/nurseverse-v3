/* NurseVerse V3 service worker (Phase 9; cache split Phase 25;
   hard-refresh rescue Phase 26): app
   shell, static assets and offline lesson packs.
   - Navigation: network first (no-store) so a new build reaches a
     phone on next launch; cached shell only as offline fallback, and
     only successful responses are cached as the shell.
   - Content chunks (/content/*.json): stale-while-revalidate. A
     downloaded lesson opens instantly offline; online, the cached
     copy serves while a fresh copy replaces it for next time, so
     unhashed chunk filenames never pin stale curriculum forever.
   - Hashed bundle/assets (/_expo/, /assets/): cache first.
   - Legal pages and manifest: stale-while-revalidate.
   - Narration audio (/audio/*.mp3): cache first once heard, so a
     lesson listened to online replays offline; the audio index is
     stale-while-revalidate. Only full 200 responses are cached —
     range (206) responses are never put in the cache.

   Two caches, on purpose:
   - SHELL_CACHE is versioned per build shape; bumping it drops the
     old shell and orphaned hashed chunks.
   - CONTENT_CACHE holds downloaded lesson packs and narration audio
     and is NOT versioned with the shell, so shipping a new build no
     longer wipes ~18 MB of offline lessons (and heard audio) off the
     learner's phone. Content freshness is handled by
     stale-while-revalidate, not by cache deletion.
   Phase 26 (Ahmed blank-pages, still stuck after v12): skipWaiting +
   clients.claim alone never reloads the already-open page, so the old
   JS stayed in memory requesting lazy-chunk hashes the publish had
   deleted (404 -> blank screen), and a resumed PWA never navigated,
   so no update check ever ran. Fixes: shell v13 (purges v11/v12),
   precache bypasses the HTTP cache (GitHub Pages max-age=600 could
   pin a stale index.html into the new shell), and activation after
   an UPGRADE (a stale cache was deleted) navigates open windows
   once so they load the new build; first install does not reload.
   The page side (scripts/patch-web-html.mjs) registers with
   updateViaCache:'none', checks reg.update() on load/visible/hourly,
   and reloads once on controllerchange.
   Activation deletes only this app's own stale caches
   (nurseverse-v3-*): the GitHub Pages origin is shared with other
   projects, and their caches are not ours to delete. Every lookup is
   likewise scoped to the owning cache instead of caches.match(),
   which searches every cache on the origin. */
// v45 design polish (Phase 68 page-loading fix): Drug Reference eager, background
// prefetch cut from ~17.8 MB to <=128 KB screen chunks only, and
// cache writes no longer block chunk responses (below). Bumping the
// shell version purges orphaned hashed chunks from older builds.
// v46 design round: hero contrast, responsive audit, skeleton/empty
// states across screens.
// v47: Drug Reference eager again (entry shrunk via catalog-index
// summary cap); purge orphaned v46 chunks.
// v57 (tech): ascii_only:false literal UTF-8 Arabic (-39.5% total JS),
// error monitoring (errorLog). Bump purges v56 orphans.
// v56 (tech-to-10 perf/reliability): install no longer re-downloads
// the content-hashed precache (entry/font/logo) past the HTTP cache,
// failed precache entries retry once, and the root install icons
// cache-first like other static assets. Bump purges v55 orphans.
// v66 (2026-12-11 Supabase migration to NurseVerseV3; social gated): purge v65 shell pointing at old project.
// v65 (owner console removed from platform; incl. v64 web/data security): navigation responses are cached as the
// shell ONLY when they are HTML, and SWR entries only when the
// content type matches the route — a navigation to a same-origin
// JSON/PNG (or a mis-served error page) can no longer poison the
// cached shell/content that offline launches then trust. Bump also
// purges any shell cached under the old rule.
// v85 (2026-12-18): Ahmed saw the old Forum after v84 was already on
// gh-pages — Pages/CDN was still serving v83 and the open page's
// 15-minute update-check throttle delayed rescue. Bump forces a new
// shell; patch-web-html now checks for updates every minute.
// v86 (2026-12-18): Forum full standalone Facebook-style page, no shell frame.
// v90 (2026-12-18): Ahmed still saw v85 embedded Forum at 07:18 after v86
// publish — Pages CDN (max-age=600) + navigation timeout serving cached
// shell. Bump + cache-bust navigation (?v=) never serves stale shell +
// build-version.json network-only for the page-side version check.
// v100 (2026-12-20): sign-in resilience (30s deadline + one network retry
// after owner screenshot 'Could not reach the server' on slow mobile data).
// v101 (2026-12-20): narration index empty/failed result no longer cached
// for the session, so verified audio appears when it returns.
// v102 (2026-12-21): composer drafts keep post type + poll options, so a
// resumed poll/clinical-case draft restores as what it was.
// v104 (2026-12-21): owner-only gate — every non-owner account is stopped
// with 'The platform is currently under development.' (Ahmed's order).
// v109 (2026-12-23): accumulated v108 community sync/safety, store,
// messages, learning/search, bilingual offline page + notification-target
// hardening, owner-gate fixes on Analytics/Certificates/Authoring.
// v110 (2026-12-23): accumulated post-v109 integrity fixes (community,
// certificates, instructor, authoring, analytics, review, exam,
// calculator, quiz/clinical-case double-tap score guards).
// v111 (2026-12-24): flashcard deck run integrity — frozen due-list
// snapshot in review mode, double-tap grade guard, fresh run on deck
// switch. Includes the unpublished v110 fixes above.
// v112 (2026-12-24): brand logo embedded as data URI for web — the
// binary logo.png never reached gh-pages, so boot/loading/owner-gate,
// kit2 Logo, shell header and store brand row showed a broken image.
// v113 (2026-12-24): Community/DiseaseDetail chunks (<=256 KB) join the
// background prefetch last, after every <=128 KB screen chunk.
// v114 (2026-12-24): per-screen error boundary for eager screens too —
// a render crash in a tab/auth/lesson screen no longer takes the
// whole shell down with it.
// v115 (2026-12-25): coded welcome screen — the owner-rejected raster
// design image (binary never on gh-pages) no longer gates the front door.
// v116 (2026-12-25): shell polling (version check, SW update check,
// chunk prefetch) pauses while hidden/offline and resumes on
// visible/online — no mobile-data burn in the background. Bump
// purges the v115 shell so phones pick up the new shell scripts.
// v117 (2026-12-25): instant static boot splash in the shell HTML —
// first paint on slow data is the locked navy/cyan identity with a
// loading ring instead of a blank navy page while the entry bundle
// downloads; removed on app mount, 45s hard fallback. Bump purges
// the v116 shell so phones pick up the new shell HTML/scripts.
// v118 (2026-12-25): PWA home-screen shortcuts (manifest shortcuts ->
// ?go=community|quizzes|flashcards|dictionary) land on the real
// screens via an allowlist; signed-out learners still hit Welcome.
// Bump purges the v117 shell so phones pick up the new manifest/entry.
// v119 (2026-12-26): brand mark platform-split (brandMark.web.ts data
// URI) so the web bundle no longer references the binary
// icon-transparent.png that 404'd live. Bump purges the v118 shell.
// v120 (2026-12-26): SW-only loading/freshness tuning (faster cached
// shell on slow networks — instant on 2G/save-data, see navTimeoutMs;
// audio/content indexes revalidate in 15 min
// so newly published verified narration reaches learners the same
// session). No SHELL_CACHE bump on purpose: shell HTML/scripts are
// unchanged, and a bump would purge every prefetched screen chunk
// (~1.35 MB re-download) for a worker-logic-only change. The byte
// change alone triggers the normal SW update check.
// v121 (2026-12-27): Welcome global-measures/distribution layout —
// REJECTED by Ahmed on his phone the same day («رجع واجهه المنصة زى
// الاول خالص»).
// v122 (2026-12-27): owner revert — Welcome and theme font tokens back
// exactly to the approved pre-measures v119 layout/sizes. Bump purges
// the v121 shell so phones pick up the reverted entry immediately.
const SHELL_CACHE = 'nurseverse-v3-shell-v124';
const CONTENT_CACHE = 'nurseverse-v3-content-v1';
// icon-512.png (81,709 B) is deliberately NOT precached: it is only
// needed for the install prompt / installed icon, which the browser
// fetches online from the manifest. Precaching it made the install
// download compete with the entry bundle on a first visit for no
// offline-shell benefit. icon-192 stays (apple-touch / small icon).
const SHELL = ['./', './index.html', './manifest.json', './icon-192.png', './privacy.html', './terms.html', './data-deletion.html'];
// Navigation network-first, but a hung connection (captive portal,
// dead 4G) must not hold a learner with a cached shell hostage:
// after this long the cached shell serves and the network response,
// if it eventually arrives, still refreshes the cached shell.
// 2500, not 4000 (v120): a returning learner on slow 4G stared at a
// blank wait for 4s before the cached shell served, even though the
// shell + entry are already on the device. The fresh shell still
// refreshes the cache in the background and the page-side version
// check reloads once if a new build landed meanwhile.
const NAV_TIMEOUT_MS = 2500;
// On a 2G-class connection (or save-data) even 2.5s is pure blank
// wait: the fresh shell cannot realistically beat the cached one, so
// serve the cached shell instantly. Freshness is not lost — the
// network fetch still refreshes the cached shell under waitUntil,
// the page-side version check reloads with ?v=<build> if a new build
// landed (and ?v= navigations always wait for the network below),
// and the SW update check still runs. Browsers without
// navigator.connection (Safari) keep the plain 2.5s race.
// v125 (2026-12-27): 3G gets a shorter race (1200ms). A fresh shell
// fetch on real 3G rarely beats 1.2s, so returning learners waited the
// full 2.5s for a shell already on their device; freshness is kept the
// same way as the 2G shortcut (background refresh + version-check
// reload, ?v= always waits for network). Worker-logic only, so no
// SHELL_CACHE bump (same rule as v120).
const NAV_TIMEOUT_3G_MS = 1200;
function navTimeoutMs() {
  const conn = (self.navigator && self.navigator.connection) || {};
  if (conn.saveData || /^(slow-)?2g$/.test(conn.effectiveType || '')) return 0;
  if (conn.effectiveType === '3g') return NAV_TIMEOUT_3G_MS;
  return NAV_TIMEOUT_MS;
}
// Stale-while-revalidate freshness windows. Without one, EVERY open
// of a downloaded lesson re-downloaded its whole content chunk
// (~0.8-1.4 MB JSON) in the background, competing with the audio /
// images the learner actually tapped. Inside the window the cached
// copy serves with no network at all; after it, SWR revalidates as
// before, so unhashed chunks still never pin stale curriculum for
// more than a few hours. Legal/manifest get a shorter window.
const CONTENT_MAX_AGE_MS = 6 * 60 * 60 * 1000;
// v120: the small indexes that POINT at content (audio/index.json,
// content/manifest.json) revalidate after 15 minutes, not 6 hours.
// Under the 6h window a learner who opened a lesson shortly before a
// narration publish kept the old track index for hours with no
// revalidation triggered, so newly verified tracks stayed invisible
// ("voice still not complete"). Both files are tiny, SWR still serves
// the cached copy instantly, and the big chunks keep the 6h window.
const INDEX_MAX_AGE_MS = 15 * 60 * 1000;
// Narration audio: SWR with a 7-day freshness window. Cache-first
// forever meant a corrected re-recording never reached a learner who
// had already heard the old track; inside the window playback is
// still zero-network, after it the cached copy plays instantly while
// a fresh copy revalidates in the background (206s never cached).
const AUDIO_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;
const SHELL_DOC_MAX_AGE_MS = 60 * 60 * 1000;
const CACHED_AT_HEADER = 'x-nv-cached-at';
// scripts/patch-web-html.mjs replaces this empty list in dist/sw.js with
// the entry chunk + icon font + brand logo ONLY (Phase 27; logo added
// v56 so the offline boot/auth screens keep their branding — the first
// visit is uncontrolled while registration is deferred, so the logo
// otherwise never entered this cache). Precaching all ~50 lazy
// chunks (~8 MB) on install saturated Ahmed's 4G connection and starved
// the very chunk fetches the learner was waiting on ("most screens could
// not load"). Lazy screens now cache-first on first open via the fetch
// handler below, so visited screens still work offline.
const PRECACHE = ["/nurseverse-v3/_expo/static/js/web/AppEntry-7b0228cd5ea67395f23696fe60a71b56.js","/nurseverse-v3/assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Ionicons.6148e7019854f3bde85b633cb88f3c25.ttf"];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(SHELL_CACHE)
      .then((c) => {
        // SHELL URLs are unhashed: cache:'reload' so a stale HTTP-cache
        // copy (GitHub Pages max-age=600) is never pinned into the new
        // shell. PRECACHE URLs are content-hashed (entry/font/logo),
        // so an HTTP-cache copy is byte-identical by construction —
        // cache:'default' lets install reuse the copy first paint just
        // downloaded instead of re-downloading ~4.7 MB past the cache
        // on every install/update, competing with the learner's taps.
        // A failed entry retries once with 'reload' (flaky 4G drop, or
        // a poisoned HTTP-cache entry): precache is what makes a
        // first-visit-then-offline relaunch work, so one transient
        // failure must not silently leave a blank offline shell.
        // allSettled still: install itself never fails on one URL.
        const addWithRetry = (url, mode) =>
          c
            .add(new Request(url, { cache: mode }))
            .catch(() => c.add(new Request(url, { cache: 'reload' })));
        return Promise.allSettled([
          ...SHELL.map((url) => addWithRetry(url, 'reload')),
          ...PRECACHE.map((url) => addWithRetry(url, 'default')),
        ]);
      })
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keep = new Set([SHELL_CACHE, CONTENT_CACHE]);
      const keys = await caches.keys();
      const stale = keys.filter((k) => k.startsWith('nurseverse-v3-') && !keep.has(k));
      // One-time migration from the pre-split single cache: rescue
      // downloaded lesson packs and audio into CONTENT_CACHE before
      // deleting, so existing learners keep their offline downloads.
      if (stale.length > 0) {
        const content = await caches.open(CONTENT_CACHE);
        for (const name of stale) {
          const old = await caches.open(name);
          for (const req of await old.keys()) {
            if (!/\/(content|audio)\//.test(new URL(req.url).pathname)) continue;
            if (await content.match(req, { ignoreSearch: true })) continue;
            const res = await old.match(req);
            if (res) await content.put(req, res).catch(() => undefined);
          }
        }
      }
      await Promise.all(stale.map((k) => caches.delete(k)));
      await self.clients.claim();
      // Upgrade rescue (Phase 26): an open page still running the old
      // build in memory would keep requesting deleted chunk hashes.
      // Reload it once under the new worker. stale.length > 0 means
      // this replaced an older shell; a first install has no stale
      // cache and must not reload the learner's first visit. The new
      // worker is already active, so the reload cannot re-trigger
      // this activation (no loop).
      if (stale.length > 0) {
        const scope = (self.registration && self.registration.scope) || '';
        const windows = await self.clients.matchAll({ type: 'window' });
        await Promise.all(
          windows
            .filter((client) => !scope || client.url.startsWith(scope))
            .map((client) => client.navigate(client.url).catch(() => undefined))
        );
      }
    })()
  );
});

function offlineResponse() {
  return new Response('NurseVerse is offline and this is not cached yet. Reconnect once to download it.', {
    status: 503,
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}

// Navigation fallback when no shell is cached yet (first visit
// offline): a bare English text line read as a broken site. This is
// the locked identity (navy #04101F / cyan #00E5FF), English first
// with Arabic underneath, and a real retry link — no script needed.
function offlinePageResponse() {
  const html =
    '<!doctype html><html lang="en"><head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width, initial-scale=1">' +
    '<title>NurseVerse V3 — Offline</title></head>' +
    '<body style="margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#04101F;color:#E8F4FF;font-family:system-ui,sans-serif;padding:24px;box-sizing:border-box">' +
    '<main style="max-width:420px;text-align:center;border:1px solid rgba(0,229,255,.35);border-radius:20px;padding:32px 24px;background:#0A1B2E">' +
    '<p style="color:#00E5FF;letter-spacing:2px;font-size:12px;font-weight:700;margin:0">NURSEVERSE V3</p>' +
    '<h1 style="font-size:24px;margin:12px 0 8px">You are offline</h1>' +
    '<p style="color:#8FB0CC;line-height:1.6;margin:0">NurseVerse has not been downloaded on this device yet. Reconnect once and open the app — after that, your lessons work offline.</p>' +
    '<p dir="rtl" lang="ar" style="color:#8FB0CC;line-height:1.9;margin:12px 0 0">أنت غير متصل بالإنترنت. لم تُنزَّل NurseVerse على هذا الجهاز بعد — اتصل مرة واحدة وافتح التطبيق، وبعدها تعمل دروسك بدون إنترنت.</p>' +
    '<p style="margin:24px 0 0"><a href="./" style="display:inline-block;background:#00E5FF;color:#04101F;font-weight:800;text-decoration:none;border-radius:999px;padding:14px 28px;min-height:24px">Try again · حاول مرة أخرى</a></p>' +
    '</main></body></html>';
  return new Response(html, {
    status: 503,
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  });
}

// Content types a route may cache. A 200 with the wrong type (HTML
// error page for a .json, captive-portal page for audio) is returned
// to the page but never stored, so it cannot poison later launches.
function cacheableType(res, types) {
  if (!types) return true;
  const type = (res.headers.get('content-type') || '').toLowerCase();
  return types.some((expected) => type.includes(expected));
}

function staleWhileRevalidate(event, cacheName, maxAgeMs, types) {
  const req = event.request;
  event.respondWith(
    caches.open(cacheName).then(async (cache) => {
      const cached = await cache.match(req);
      // Fresh enough: serve with zero network (see CONTENT_MAX_AGE_MS).
      // Copies cached before this header existed, or put by the app's
      // explicit offline-pack download, have no stamp and revalidate
      // once, which stamps them.
      if (cached && maxAgeMs) {
        const stampedAt = Number(cached.headers.get(CACHED_AT_HEADER) || 0);
        if (stampedAt && Date.now() - stampedAt < maxAgeMs) return cached;
      }
      const network = fetch(req)
        .then((res) => {
          // Only full 200s: a 206 partial must never become the
          // cached copy served to the next request. Phase 67: the
          // write runs under waitUntil instead of being awaited, so
          // a slow cache write never delays the response the learner
          // is waiting on.
          if (res.status === 200 && cacheableType(res, types)) {
            event.waitUntil(cache.put(req, stampedCopy(res)).catch(() => undefined));
          }
          return res;
        })
        .catch(() => cached || offlineResponse());
      if (cached) {
        event.waitUntil(network.catch(() => undefined));
        return cached;
      }
      return network;
    })
  );
}

// Clone a 200 response with a cache timestamp header so the SWR
// freshness window above can tell how old the cached copy is. Falls
// back to a plain clone where Headers/stream bodies are unavailable.
function stampedCopy(res) {
  try {
    if (typeof Headers === 'undefined' || !res.body) return res.clone();
    const headers = new Headers(res.headers);
    headers.set(CACHED_AT_HEADER, String(Date.now()));
    return new Response(res.clone().body, {
      status: res.status,
      statusText: res.statusText,
      headers,
    });
  } catch {
    return res.clone();
  }
}

// Phase 22: tapping the local study reminder focuses the open app
// (or opens it) instead of doing nothing.
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  // Honour a target URL the notification carries (e.g. a lesson link),
  // but only inside this app's scope: notification data must never
  // become an open redirect to another site on the shared origin.
  const scope = (self.registration && self.registration.scope) || self.location.href;
  let target = scope;
  try {
    const raw = event.notification.data && event.notification.data.url;
    if (typeof raw === 'string' && raw) {
      const resolved = new URL(raw, scope);
      if (resolved.href.startsWith(scope)) target = resolved.href;
    }
  } catch {
    target = scope;
  }
  event.waitUntil(
    self.clients
      .matchAll({ type: 'window', includeUncontrolled: true })
      .then(async (clients) => {
        const inScope = clients.filter((client) => client.url.startsWith(scope));
        for (const client of inScope) {
          if (client.url === target && 'focus' in client) return client.focus();
        }
        for (const client of inScope) {
          if ('navigate' in client && 'focus' in client) {
            await client.navigate(target).catch(() => undefined);
            return client.focus();
          }
        }
        return self.clients.openWindow(target);
      })
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    // Legal pages are real documents, not app routes: serve their own
    // cached copy offline instead of the app shell.
    if (/\/(privacy|terms|data-deletion)\.html$/.test(url.pathname)) {
      staleWhileRevalidate(event, SHELL_CACHE, SHELL_DOC_MAX_AGE_MS, ['text/html']);
      return;
    }
    event.respondWith(
      (async () => {
        const cachePromise = caches.open(SHELL_CACHE);
        // Start the network first; the cache lookup runs alongside it
        // instead of delaying the fresh-shell fetch.
        const network = fetch(req, { cache: 'no-store' });
        // Refresh the cached shell under waitUntil, never awaited:
        // the navigation response must not wait on Cache Storage
        // (same Phase 67 rule as chunk writes). This handler is
        // registered before the race below subscribes, so the clone
        // is taken before the browser can consume the body. It also
        // keeps the worker alive if the timeout wins and the fresh
        // shell arrives late.
        event.waitUntil(
          network
            .then((res) => {
              // Only an HTML document may become the cached shell: a
              // navigation to manifest.json / an icon / a content
              // chunk returns 200 too, and caching it as index.html
              // would poison every offline launch (cache poisoning).
              if (!res.ok || !cacheableType(res, ['text/html'])) return undefined;
              const copy = res.clone();
              return cachePromise.then((cache) => cache.put('./index.html', copy));
            })
            .catch(() => undefined)
        );
        const cache = await cachePromise;
        const shell = (await cache.match('./index.html')) || (await cache.match('./'));
        if (!shell) return network.catch(() => offlinePageResponse());
        const networkOrShell = network.catch(() => shell);
        // Explicit cache-bust link (?v=88): the learner was sent here
        // BECAUSE the cached shell is stale — never let the timeout
        // race serve that stale shell again; wait for the network,
        // cached shell only if the network actually fails.
        if (url.searchParams.has('v')) return networkOrShell;
        // 2G / save-data: cached shell now, network refreshes the
        // cache in the background (see navTimeoutMs).
        if (navTimeoutMs() === 0) return shell;
        if (typeof setTimeout !== 'function') return networkOrShell;
        // Hung network + cached shell: serve the shell after
        // NAV_TIMEOUT_MS instead of a blank wait. A fast network
        // still wins the race, so new builds land on next launch
        // exactly as before; a slow-but-alive network updates the
        // cached shell via waitUntil above, and the page's SW
        // update check picks up the new worker from there.
        return Promise.race([
          networkOrShell,
          new Promise((resolve) => setTimeout(() => resolve(shell), navTimeoutMs())),
        ]);
      })()
    );
    return;
  }

  if (url.pathname.endsWith('/build-version.json')) {
    event.respondWith(fetch(req, { cache: 'no-store' }).catch(() => offlineResponse()));
    return;
  }

  if (url.pathname.includes('/audio/') && url.pathname.endsWith('.mp3')) {
    staleWhileRevalidate(event, CONTENT_CACHE, AUDIO_MAX_AGE_MS, ['audio/', 'application/octet-stream']);
    return;
  }

  if (
    url.pathname.endsWith('/audio/index.json') ||
    url.pathname.endsWith('/content/manifest.json')
  ) {
    staleWhileRevalidate(event, CONTENT_CACHE, INDEX_MAX_AGE_MS, [
      'application/json',
      'text/plain',
    ]);
    return;
  }

  if (url.pathname.includes('/content/')) {
    staleWhileRevalidate(event, CONTENT_CACHE, CONTENT_MAX_AGE_MS, ['application/json', 'text/plain']);
    return;
  }

  if (
    url.pathname.endsWith('/manifest.json') ||
    url.pathname.endsWith('/privacy.html') ||
    url.pathname.endsWith('/terms.html') ||
    url.pathname.endsWith('/data-deletion.html')
  ) {
    staleWhileRevalidate(
      event,
      SHELL_CACHE,
      SHELL_DOC_MAX_AGE_MS,
      url.pathname.endsWith('/manifest.json')
        ? ['application/manifest+json', 'application/json']
        : ['text/html']
    );
    return;
  }

  event.respondWith(
    caches
      .open(SHELL_CACHE)
      .then((cache) => cache.match(req).then((hit) => ({ cache, hit })))
      .then(({ cache, hit }) => {
        if (hit) return hit;
        return fetch(req)
          .then((res) => {
            // Hashed chunks are immutable, so cache-first is safe; a
            // stale-shell 404 is never cached (res.ok gate) and the
            // lazy loader's reload rescue handles it. Phase 67: do
            // not await the cache write — the tapped screen's chunk
            // (up to ~784 KB for CodeBlueSim) must reach the page as
            // soon as it arrives, not after Cache Storage settles.
            // Root install icons are unhashed but shell-versioned:
            // the v56 bump purges any stale copy, and caching them
            // keeps the install prompt / favicon working offline
            // instead of a network fetch on every launch after the
            // 10-minute HTTP cache expires.
            if (
              res.ok &&
              cacheableType(res, [
                'javascript',
                'text/css',
                'font/',
                'application/font',
                'application/x-font',
                'image/',
                'application/octet-stream',
              ]) &&
              (url.pathname.includes('/_expo/') ||
                url.pathname.includes('/assets/') ||
                url.pathname.endsWith('/icon-512.png') ||
                url.pathname.endsWith('/favicon.ico'))
            ) {
              event.waitUntil(cache.put(req, res.clone()).catch(() => undefined));
            }
            return res;
          })
          .catch(() => offlineResponse());
      })
  );
});
