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
// v123-v125 (2026-12-27): Ahmed's approved welcome artwork published
// exactly as designed («ايوا بدون تغيير») + ECG boot splash + 3G
// navigation race 1200ms (see NAV_TIMEOUT_3G_MS below).
// v126 (2026-12-27): welcome artwork joins the shell. It was in NO
// cache route (not SHELL, runtime gate excludes .b64), so every
// signed-out launch past the 10-minute HTTP cache re-downloaded
// ~99 KB before the front door could paint, and offline the welcome
// was blank navy with invisible buttons. Now install-precached with
// the shell and served stale-while-revalidate (1h window, like the
// legal docs) so a future owner-approved artwork change still lands
// same-day. Worker-logic only, no SHELL_CACHE bump (v120 rule): the
// byte change installs the new worker, which precaches the artwork
// into the existing shell cache without purging prefetched chunks.
// v134 (2026-12-29): Ahmed's phone would not open the platform after
// v133 while every live file answered 200 — a stale/poisoned saved
// shell is the likely cause. Bump purges the v133 shell on activate
// (content cache with lessons/audio untouched), and the shell HTML
// now auto-rescues a boot that has not mounted in 12s by deleting
// only nurseverse-v3-shell-* and reloading once cache-busted
// (scripts/patch-web-html.mjs, nv-boot-rescue).
// v142 (2026-12-29): Ahmed: sign-in hangs a bit. Navigation race
// 2500->900ms (3G 1200->700) so the cached shell serves sooner;
// background refresh + version check still land new builds.
// v136 (Ahmed 2026-12-29): loading screen removed completely;
// shell bump purges the old shell (with the splash) from phones.
// v152/v153 (Ahmed 2026-12-29): development mode ended — platform
// opens for anyone registered, «قيد التطوير الآن» screen removed,
// and anyone may enter as guest for one day only (to 2026-12-30
// 14:43 Africa/Cairo), then registered-only entry returns.
// v154 (Ahmed 2026-12-29): Learning Path level icon back to the
// previous transparent brand mark; app icon unchanged.
// v155 (Ahmed 2026-12-29): owner-only gate + content guard.
// v156 (2026-12-29 hourly): lighter entry bundle (Fuse basic build +
// light fold imports); shell bump so phones drop the heavier entry.
const SHELL_CACHE = 'nurseverse-v3-shell-v156';
const CONTENT_CACHE = 'nurseverse-v3-content-v1';
// icon-512.png (81,709 B) is deliberately NOT precached: it is only
// needed for the install prompt / installed icon, which the browser
// fetches online from the manifest. Precaching it made the install
// download compete with the entry bundle on a first visit for no
// offline-shell benefit. icon-192 stays (apple-touch / small icon).
const SHELL = ['./', './index.html', './manifest.json', './icon-192.png', './privacy.html', './terms.html', './data-deletion.html'];
// welcomeContentCache (2026-12-28): Ahmed's v18 welcome hero
// (welcome-v18-hero.b64, 1,512,216 B base64) was shell-precached in
// v128 with cache:'reload', so every shell bump purged it and install
// re-downloaded the whole hero past the HTTP cache, competing with the
// entry bundle on a slow connection. It is version-named and unchanged
// across builds, so like lesson images/chunks (v126) it now lives in
// CONTENT_CACHE, which shell bumps never purge: install precaches it
// there only when no copy exists (HTTP-cache reuse, never reload),
// legacy shell copies migrate with no network (activate + runtime
// fallback), and the SWR route below owns it in content. Offline
// signed-out paint is unchanged; only the re-download is gone.
const WELCOME_PRECACHE = ['./welcome.html']; // v19: Ahmed's welcome file as-is (hero embedded)
function isWelcomeArtwork(pathname) {
  return /\/welcome-[^/]+\.b64$/.test(pathname);
}
// Navigation network-first, but a hung connection (captive portal,
// dead 4G) must not hold a learner with a cached shell hostage:
// after this long the cached shell serves and the network response,
// if it eventually arrives, still refreshes the cached shell.
// 2500, not 4000 (v120): a returning learner on slow 4G stared at a
// blank wait for 4s before the cached shell served, even though the
// shell + entry are already on the device. The fresh shell still
// refreshes the cache in the background and the page-side version
// check reloads once if a new build landed meanwhile.
const NAV_TIMEOUT_MS = 900;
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
const NAV_TIMEOUT_3G_MS = 700;
// v126: a cache-bust navigation (?v=<build>, sent by the page-side
// version check because the cached shell is stale) waits for the
// network past the normal race — but not forever. On a hung
// connection (captive portal, dead 4G) it used to wait with no cap
// at all, blank page, even though a working shell was already on
// the device; every other navigation path is capped. After this
// long the cached shell serves instead: the network fetch still
// refreshes the cached shell under waitUntil if it ever lands, the
// version check reloads at most once per build (sessionStorage),
// so serving the old shell here cannot loop, and the next launch
// gets the fresh shell. 4s is generous for a ~24 KB document — a
// live connection that slow is effectively hung for navigation.
const NAV_BUST_TIMEOUT_MS = 4000;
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
// v126: heard narration is capped. One .mp3.b64 track is ~0.67 MB, so
// an uncapped content cache grows ~67 MB per 100 tracks heard, on top
// of the ~22 MB lesson packs — enough for the browser to evict the
// whole origin (shell included) under storage pressure, or for cache
// writes to start failing silently. Keep the 60 most recently cached
// tracks (~40 MB, roughly the last 30 lessons in both languages);
// older tracks simply re-download on next play. Lesson packs and the
// audio index are never pruned by this cap.
const AUDIO_CACHE_MAX_TRACKS = 60;
// v126: lesson illustrations (~163 hashed images, ~20 MB total) were
// cache-first in the SHELL cache, which every build bump purges — so
// each publish made learners re-download every illustration they had
// already seen, and within one shell version the cache grew uncapped.
// They now live in CONTENT_CACHE (survives shell bumps, like lesson
// packs/audio), capped at the 120 most recently cached (~15 MB);
// older illustrations simply re-download on next view. Hashed names
// are immutable, so the freshness window is long. The icon font
// (.ttf under /assets/) is not an image and stays shell-precached.
const IMAGE_CACHE_MAX = 120;
const IMAGE_MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000;
function isLessonImage(pathname) {
  return pathname.includes('/assets/') && /\.(jpe?g|png|webp|gif)$/i.test(pathname);
}
// v126: lazy JS chunks (screen + authored data, ~15 MB across 57
// files) were cache-first in the SHELL cache, which every build bump
// purges — so each publish re-downloaded the prefetched screens
// (~1.35 MB) and every data chunk a learner had already opened, even
// though hashed names are immutable and roughly half the chunks keep
// the same hash across builds. They now live in CONTENT_CACHE like
// lesson packs/images, capped at the 90 most recently cached (the
// current build's 57 plus the previous build's overlap); older
// chunks simply re-download if an old shell ever asks again — and
// while cached, they also rescue an old open page requesting a chunk
// hash the publish deleted. The entry bundle stays shell-precached:
// it changes every build and install already fetches it.
const CHUNK_CACHE_MAX = 90;
const CHUNK_MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000;
function isAppChunk(pathname) {
  return (
    pathname.includes('/_expo/') &&
    pathname.endsWith('.js') &&
    !pathname.includes('/AppEntry-')
  );
}
// v126: the entry bundle (~3 MB, new hash every build) is cache-first
// in the SHELL cache and no route ever pruned it — worker-only
// publishes (no SHELL_CACHE bump, the v120 rule) accumulated one dead
// entry per build, the same storage-pressure eviction risk the audio/
// image/chunk caps exist for. Keep the newest two: the current build
// plus the previous one, which still rescues a cached old shell
// launching offline. Pruned on activate (install just precached the
// new entry) and on a runtime entry write. Entry pruning passes
// unstampedNewest: a precached entry carries no x-nv-cached-at stamp
// (cache.add stamps nothing; install now stamps it, but copies
// already on learners' phones are unstamped), while runtime-cached
// dead entries do — reading unstamped as oldest pruned the CURRENT
// entry and kept the dead ones, breaking the next offline launch.
const ENTRY_CACHE_MAX = 2;
function isEntryBundle(pathname) {
  return pathname.includes('/AppEntry-') && pathname.endsWith('.js');
}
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
const PRECACHE = ["/nurseverse-v3-public/_expo/static/js/web/AppEntry-9311dc4d1fdd5647fac77f69fd05e499.js","/nurseverse-v3-public/assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Ionicons.6148e7019854f3bde85b633cb88f3c25.ttf"];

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
        // v126: non-critical entries (legal pages, icons, artwork)
        // stay allSettled, but the shell document and the entry
        // bundle are critical — if either still fails after the
        // retry, install itself fails and the previous worker keeps
        // controlling the page. Activating anyway used to let
        // activate delete the old working shell cache and reload
        // open windows into a shell with no index/entry: offline
        // launch broken until the next successful update check.
        // v126: every entry is fetch + validate + put, never
        // cache.add. cache.add accepts any 2xx, so a captive portal
        // that starts answering 200 text/html for every URL between
        // the sw.js update check and these fetches stored its
        // sign-in page as the shell, legal pages, manifest, icon
        // and artwork — and as the entry bundle, which the generic
        // route then served cache-first forever (blank app until a
        // shell bump). Each entry must prove its type, and HTML
        // documents their marker (precacheExpectation), before it
        // may enter the cache; a foreign shell document/entry
        // rejects install below, so the old worker keeps control
        // and the working copies on the phone survive. Entries are
        // stamped so SWR freshness windows and entry pruning can
        // order them (see ENTRY_CACHE_MAX).
        const addOnce = async (url, mode) => {
          const res = await fetch(new Request(url, { cache: mode }));
          if (!res.ok) throw new Error(`precache ${url}: ${res.status}`);
          const expected = precacheExpectation(url);
          if (!cacheableType(res, expected.types)) {
            throw new Error(`precache ${url}: wrong type ${res.headers.get('content-type')}`);
          }
          if (expected.marker && !(await hasMarker(res, expected.marker))) {
            throw new Error(`precache ${url}: foreign document`);
          }
          // v126: a precache put on a storage-full phone rejects
          // QuotaExceededError and install failed into the same wall
          // on every update check — the phone stayed on the old
          // build forever, even though the shell cache held dead
          // weight activate deletes anyway (entry bundles beyond
          // ENTRY_CACHE_MAX, chunk/image duplicates already migrated
          // to the content cache). Free that dead weight and retry
          // once with a clone taken before the first put consumed
          // the body. Nothing working is touched: the current and
          // previous entries stay (prune to the cap, not below it),
          // and an unmigrated chunk/image is never deleted here, so
          // a later install failure still leaves the old build whole.
          const copy = stampedCopy(res);
          let retryCopy;
          try {
            retryCopy = copy.clone();
          } catch {
            retryCopy = undefined;
          }
          try {
            await c.put(url, copy);
          } catch (err) {
            if (!retryCopy) throw err;
            await freeShellDeadWeight(c);
            await c.put(url, retryCopy);
          }
        };
        const addWithRetry = (url, mode) =>
          addOnce(url, mode).catch(() => addOnce(url, 'reload'));
        const entries = [
          ...SHELL.map((url) => ({ url, mode: 'reload' })),
          ...PRECACHE.map((url) => ({ url, mode: 'default' })),
        ];
        const isShellDoc = (url) => url === './index.html' || url === './';
        const isCritical = (url) => url === './index.html' || url.includes('/AppEntry-');
        // v126: worker-only publishes reuse this same SHELL_CACHE
        // (no bump), so install writes into the cache the previous
        // worker is still serving from. Writing everything in
        // parallel meant a failed entry precache rejected install
        // AFTER the new shell document had already replaced the old
        // one — the old worker then served a shell pointing at an
        // entry that never landed, and offline launch went blank
        // instead of opening the working old build. So: everything
        // except the shell documents first (entry included), and
        // only once the critical entry is safely cached are the
        // shell documents written (shellDocsAfterEntry), index
        // before './' so a failed index leaves both old copies
        // untouched. Non-critical overwrites before the gate are
        // harmless: legal pages/artwork/manifest/icon are unhashed
        // same-route documents, the font is hashed alongside the old.
        const firstWave = entries.filter(({ url }) => !isShellDoc(url));
        const shellDocs = entries
          .filter(({ url }) => isShellDoc(url))
          .sort((a, b) => (a.url === './index.html' ? -1 : b.url === './index.html' ? 1 : 0));
        // Welcome hero into CONTENT_CACHE (welcomeContentCache):
        // skipped with zero network when a content or legacy shell
        // copy already exists (activate/runtime migrates the shell
        // copy), fetched cache:'default' otherwise — the name is
        // versioned, so an HTTP-cache copy is the same artwork first
        // paint just downloaded. Non-critical: a failure leaves the
        // runtime SWR route to fetch it on the welcome screen.
        const precacheWelcomeArtwork = async () => {
          const content = await caches.open(CONTENT_CACHE);
          for (const url of WELCOME_PRECACHE) {
            // Types/marker from precacheExpectation: welcome.html
            // (v19, Ahmed's file as-is) is text/html with the
            // NurseVerse marker — judging it by the .b64 artwork
            // types condemned the good copy as poisoned and
            // re-downloaded 1.5 MB on every install.
            const expected = precacheExpectation(url);
            const types = expected.types;
            // welcomePoisonEvict: type alone cannot condemn a
            // text/html welcome copy, so a captive-portal page
            // cached as welcome.html before the marker guard counted
            // as "already precached" and install never healed it —
            // it then served inside the trusted frame on every
            // offline/2G launch. An existing/legacy copy must prove
            // the marker (prefix sniff; the title sits in the first
            // bytes) or it is evicted and the real file fetched.
            const genuine = async (copy) =>
              !!copy &&
              !isPoisonedCopy(copy, types) &&
              (!expected.marker || (await hasMarkerPrefix(copy, expected.marker)));
            const existing = await content.match(url).catch(() => undefined);
            if (await genuine(existing)) continue;
            if (existing) await content.delete(url).catch(() => undefined);
            const legacy = await c.match(url).catch(() => undefined);
            if (await genuine(legacy)) continue;
            if (legacy) await c.delete(url).catch(() => undefined);
            const res = await fetch(new Request(url, { cache: 'default' }));
            if (!res.ok) throw new Error(`precache ${url}: ${res.status}`);
            if (!cacheableType(res, types)) {
              throw new Error(
                `precache ${url}: wrong type ${res.headers.get('content-type')}`
              );
            }
            if (expected.marker && !(await hasMarker(res, expected.marker))) {
              throw new Error(`precache ${url}: foreign document`);
            }
            await content.put(url, stampedCopy(res));
          }
        };
        return Promise.allSettled([
          ...firstWave.map(({ url, mode }) => addWithRetry(url, mode)),
          precacheWelcomeArtwork(),
        ]).then(async (results) => {
          const criticalPrecacheFailed = firstWave.filter(
            ({ url }, i) => isCritical(url) && results[i].status === 'rejected'
          );
          if (criticalPrecacheFailed.length > 0) {
            throw new Error(
              `critical precache failed: ${criticalPrecacheFailed.map(({ url }) => url).join(', ')}`
            );
          }
          for (const { url, mode } of shellDocs) {
            try {
              await addWithRetry(url, mode);
            } catch (err) {
              if (isCritical(url)) {
                throw new Error(`critical precache failed: ${url}`, { cause: err });
              }
              // './' alone failing is non-critical: evictPoisonedShell
              // reads './index.html' first, and the old root copy (if
              // any) is still a valid shell.
            }
          }
        });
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
      // v126: a stale cache is deleted only once every rescue copy
      // from it has landed. Rescue puts used to swallow failures and
      // the delete ran anyway, so on a storage-full phone a rejected
      // lesson-pack copy meant the only other copy was deleted
      // seconds later — downloaded lessons gone for good. A cache in
      // rescueFailed survives this activation and the next one
      // retries (already-rescued entries skip via the match below).
      const rescueFailed = new Set();
      if (stale.length > 0) {
        const content = await caches.open(CONTENT_CACHE);
        for (const name of stale) {
          const old = await caches.open(name);
          for (const req of await old.keys()) {
            const pathname = new URL(req.url).pathname;
            if (
              !/\/(content|audio)\//.test(pathname) &&
              !isLessonImage(pathname) &&
              !isAppChunk(pathname) &&
              !isWelcomeArtwork(pathname)
            )
              continue;
            const rescueTypes = isAppChunk(pathname)
              ? ['javascript']
              : isLessonImage(pathname)
                ? ['image/']
                : isWelcomeArtwork(pathname)
                  ? ['application/octet-stream', 'text/plain']
                  : pathname.includes('/audio/')
                    ? ['audio/', 'application/octet-stream', 'text/plain']
                    : ['application/json', 'text/plain'];
            // A poisoned content copy (portal HTML stored as a
            // pack/track/chunk/image before the type guards) is not
            // "already rescued": skipping on its mere presence
            // deleted the good stale copy with its cache and kept
            // the poison — dead offline until a re-download, the
            // same condemnation moveLegacyShellEntries refuses for
            // the shell cache. The good stale copy replaces the
            // poison below; poison on both sides drops both.
            const existing = await content.match(req, { ignoreSearch: true });
            const rescueExistingPoisoned =
              existing && isPoisonedCopy(existing, rescueTypes);
            if (existing && !rescueExistingPoisoned) continue;
            const res = await old.match(req);
            if (!res) continue;
            // A poisoned legacy copy is dropped with its stale
            // cache, never rescued stamped-fresh into the content
            // cache (see isPoisonedCopy).
            if (isPoisonedCopy(res, rescueTypes)) {
              if (rescueExistingPoisoned) {
                await content.delete(req).catch(() => undefined);
              }
              continue;
            }
            // v126: stamp rescued hashed entries (chunks/images).
            // Unstamped copies read as infinitely stale to SWR, so
            // the first open after an upgrade re-downloaded every
            // rescued chunk/image in the background — the exact
            // re-download this migration exists to prevent — and
            // the cap prune below counted them as the oldest and
            // could delete the just-rescued current-build chunks
            // first. Hashed names are immutable, so stamping at
            // rescue time is safe. Unhashed content packs/audio
            // keep their original stamp (or none): their freshness
            // windows guard curriculum/recording corrections and
            // must not restart at migration.
            const rescuedHashed = isLessonImage(pathname) || isAppChunk(pathname);
            // Capped categories rescue through the same quota
            // prune-and-retry as runtime writes, so a full phone
            // frees its oldest tracks/chunks/images instead of
            // failing the rescue; packs stay uncapped (nothing
            // evicts curriculum to make room for itself) and rely
            // on rescueFailed keeping their source cache alive.
            const rescuePrune = isAppChunk(pathname)
              ? { maxEntries: CHUNK_CACHE_MAX, isEntry: isAppChunk }
              : isLessonImage(pathname)
                ? { maxEntries: IMAGE_CACHE_MAX, isEntry: isLessonImage }
                : pathname.includes('/audio/')
                  ? {
                      maxEntries: AUDIO_CACHE_MAX_TRACKS,
                      isEntry: (p) =>
                        p.includes('/audio/') &&
                        (p.endsWith('.mp3') || p.endsWith('.mp3.b64')),
                    }
                  : undefined;
            await putWithQuotaRetry(
              content,
              req,
              rescuedHashed ? stampedCopy(res) : res,
              rescuePrune
            ).catch(() => rescueFailed.add(name));
          }
        }
        // Rescued chunks/images/audio obey the same caps as runtime
        // writes, so a migration cannot leave the content cache
        // over-cap until the next write happens to prune it.
        await pruneCacheEntries(content, CHUNK_CACHE_MAX, isAppChunk, '');
        await pruneCacheEntries(content, IMAGE_CACHE_MAX, isLessonImage, '');
        await pruneCacheEntries(
          content,
          AUDIO_CACHE_MAX_TRACKS,
          (pathname) =>
            pathname.includes('/audio/') &&
            (pathname.endsWith('.mp3') || pathname.endsWith('.mp3.b64')),
          ''
        );
      }
      await Promise.all(
        stale.filter((k) => !rescueFailed.has(k)).map((k) => caches.delete(k))
      );
      // v126: worker-only publishes reuse this same SHELL_CACHE, so
      // chunks/images the previous worker runtime-cached sit in the
      // CURRENT shell cache — the stale-cache rescue above never
      // sees them, the page prefetch skips them (caches.match hit),
      // and runtime migration copied without deleting, leaving
      // duplicates (~15 MB of chunks + illustrations) until the
      // next shell bump: the storage-pressure eviction risk the
      // caps exist for. Move them into CONTENT_CACHE now (stamped,
      // hashed names are immutable) and drop the shell copies; an
      // already-migrated duplicate keeps its content copy. Entry,
      // font and shell documents stay shell-owned. A failed move
      // keeps the shell copy, so nothing is lost.
      const shellCache = await caches.open(SHELL_CACHE);
      const moveLegacyShellEntries = async () => {
        const content = await caches.open(CONTENT_CACHE);
        for (const req of await shellCache.keys()) {
          const pathname = new URL(req.url).pathname;
          if (
            !isLessonImage(pathname) &&
            !isAppChunk(pathname) &&
            !isWelcomeArtwork(pathname)
          )
            continue;
          try {
            const types = isAppChunk(pathname)
              ? ['javascript']
              : isLessonImage(pathname)
                ? ['image/']
                : ['application/octet-stream', 'text/plain'];
            const existing = await content.match(req, { ignoreSearch: true });
            const existingPoisoned = existing && isPoisonedCopy(existing, types);
            const res = await shellCache.match(req);
            if (!res) continue;
            if (isPoisonedCopy(res, types)) {
              // Poisoned shell copy: dropped, never moved
              // stamped-fresh into the content cache. A poisoned
              // content copy goes with it; a good one stays.
              await shellCache.delete(req);
              if (existingPoisoned) {
                await content.delete(req).catch(() => undefined);
              }
              continue;
            }
            // A poisoned content copy (portal HTML stored as a
            // chunk/image before the type guards) is not "already
            // migrated": counting it as migrated deleted the good
            // shell copy and kept the poison, so the screen
            // re-downloaded online and was dead offline until it
            // did — the same condemnation freeShellDeadWeight
            // already refuses at install. The good shell copy
            // replaces the poison (quota prune-and-retry like the
            // rescue above, so a full phone frees its oldest
            // capped entries instead of failing the move).
            if (!existing || existingPoisoned) {
              await putWithQuotaRetry(
                content,
                req,
                stampedCopy(res),
                isAppChunk(pathname)
                  ? { maxEntries: CHUNK_CACHE_MAX, isEntry: isAppChunk }
                  : isLessonImage(pathname)
                    ? { maxEntries: IMAGE_CACHE_MAX, isEntry: isLessonImage }
                    : undefined
              );
            }
            await shellCache.delete(req);
          } catch {
            // Keep the shell copy; runtime migration retries on open.
          }
        }
        await pruneCacheEntries(content, CHUNK_CACHE_MAX, isAppChunk, '');
        await pruneCacheEntries(content, IMAGE_CACHE_MAX, isLessonImage, '');
      };
      await moveLegacyShellEntries();
      // Drop dead entry bundles beyond current + previous (see
      // ENTRY_CACHE_MAX; unstampedNewest protects a precached
      // current entry already on the phone without a stamp).
      await pruneCacheEntries(shellCache, ENTRY_CACHE_MAX, isEntryBundle, '', true);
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
// the locked identity (navy #030D19 / cyan #00F2FE), English first
// with Arabic underneath, and a real retry link — no script needed.
function offlinePageResponse(retryHref) {
  const html =
    '<!doctype html><html lang="en"><head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width, initial-scale=1">' +
    '<title>NurseVerse V3 — Offline</title></head>' +
    '<body style="margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#030D19;color:#C9D8F5;font-family:system-ui,sans-serif;padding:24px;box-sizing:border-box">' +
    '<main style="max-width:420px;text-align:center;border:1px solid rgba(0,242,254,.35);border-radius:20px;padding:32px 24px;background:#051B30">' +
    '<p style="color:#00F2FE;letter-spacing:2px;font-size:12px;font-weight:700;margin:0">NURSEVERSE V3</p>' +
    '<h1 style="font-size:24px;margin:12px 0 8px">You are offline</h1>' +
    '<p style="color:#B8C6F9;line-height:1.6;margin:0">NurseVerse has not been downloaded on this device yet. Reconnect once and open the app — after that, your lessons work offline.</p>' +
    '<p dir="rtl" lang="ar" style="color:#B8C6F9;line-height:1.9;margin:12px 0 0">أنت غير متصل بالإنترنت. لم تُنزَّل NurseVerse على هذا الجهاز بعد — اتصل مرة واحدة وافتح التطبيق، وبعدها تعمل دروسك بدون إنترنت.</p>' +
    '<p style="margin:24px 0 0"><a href="' + (retryHref || './') + '" style="display:inline-block;background:#00F2FE;color:#030D19;font-weight:800;text-decoration:none;border-radius:999px;padding:14px 28px;min-height:24px">Try again · حاول مرة أخرى</a></p>' +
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

// v126: the guards above stop NEW poisoning, but a copy poisoned
// before them (install cache.add storing a captive-portal 200
// text/html as the icon font / logo / manifest) was still trusted:
// the generic route served it cache-first forever (blank icons,
// broken logo until a shell bump) and SWR routes served it stamped
// fresh for their whole window (audio 7d, chunks/images 30d). An
// HTML document cached under a non-HTML route is that poison: evict
// it and re-fetch. Other declared types are not condemned — legacy
// and app-downloaded copies can legitimately carry text/plain or
// octet-stream for JSON/audio/chunks depending on the host.
function isPoisonedCopy(res, types) {
  if (!res || !types || types.includes('text/html')) return false;
  const type = (res.headers.get('content-type') || '').toLowerCase();
  return type.includes('text/html');
}

// v126: a foreign HTML 200 (captive-portal sign-in, mis-served error
// page) passes the status + content-type checks, so it used to win
// the navigation race AND overwrite the cached shell — every later
// offline launch then opened the portal page instead of the app.
// Only a real shell document may serve as / become the shell:
// scripts/patch-web-html.mjs stamps window.__nvBuild into every
// shell it emits (live-smoke pins that contract), and no foreign
// page carries it. The probe reads a clone; the original body is
// untouched for the page / the cache write.
const SHELL_MARKER = '__nvBuild';
function hasMarker(res, marker) {
  return res
    .clone()
    .text()
    .then((text) => text.includes(marker))
    .catch(() => false);
}
function isShellDocument(res) {
  return hasMarker(res, SHELL_MARKER);
}
// Marker proof from the first bytes only: the welcome document is
// 1.2 MB with its NurseVerse title at byte ~195, so reading a whole
// clone to prove it is ours would wait for the full download before
// the frame may paint (welcomeRaceCache). Sniff a 16 KB prefix of a
// clone instead; the original body stays untouched for the page.
async function hasMarkerPrefix(res, marker) {
  try {
    const body = res.clone().body;
    if (!body || typeof body.getReader !== 'function') return hasMarker(res, marker);
    const reader = body.getReader();
    const decoder = new TextDecoder();
    let text = '';
    while (text.length < 16384) {
      const { done, value } = await reader.read();
      if (done) break;
      text += decoder.decode(value, { stream: true });
      if (text.includes(marker)) {
        reader.cancel().catch(() => undefined);
        return true;
      }
    }
    reader.cancel().catch(() => undefined);
    return text.includes(marker);
  } catch {
    return false;
  }
}
// v126: the legal pages (privacy/terms/data-deletion) are the one
// remaining text/html SWR route, so a captive-portal page answering
// 200 text/html for every URL passed the status+type checks and
// became the cached privacy/terms page — stamped fresh, then served
// zero-network for the 1h window even after the learner got online.
// Every real legal document carries the NurseVerse name; only such a
// document may enter (or stay in) the cache. The foreign page itself
// is still returned on a cache miss, since the learner may need it
// to get online at all (same rule as the shell above).
const LEGAL_DOC_MARKER = 'NurseVerse';

// What each install-precache URL must prove before entering the
// cache (see addOnce in the install handler): the same types the
// runtime routes demand, plus the document markers for HTML. The
// font keeps application/octet-stream (some static hosts serve
// .ttf that way; the runtime asset gate allows it too).
function precacheExpectation(url) {
  if (url === './' || url.endsWith('/index.html') || url === './index.html') {
    return { types: ['text/html'], marker: SHELL_MARKER };
  }
  if (/\/(privacy|terms|data-deletion)\.html$/.test(url)) {
    return { types: ['text/html'], marker: LEGAL_DOC_MARKER };
  }
  if (url.endsWith('/welcome.html') || url === './welcome.html') {
    return { types: ['text/html'], marker: LEGAL_DOC_MARKER };
  }
  if (url.endsWith('/manifest.json')) {
    return { types: ['application/manifest+json', 'application/json'] };
  }
  if (url.endsWith('.b64')) {
    return { types: ['application/octet-stream', 'text/plain'] };
  }
  if (url.endsWith('.js')) return { types: ['javascript'] };
  if (/\.(ttf|woff2?)$/.test(url)) {
    return { types: ['font/', 'application/font', 'application/x-font', 'application/octet-stream'] };
  }
  if (/\.(png|jpe?g|webp|gif|ico)$/.test(url)) return { types: ['image/'] };
  return {};
}

// v126: the guard above stops NEW poisoning, but a shell poisoned
// before it (portal page cached as index.html under the old rule)
// was still trusted forever — instant on 2G/save-data, winner on
// every error/timeout/offline launch. Validate the cached copy the
// same way before serving it: a copy without the marker is evicted
// (not just skipped, or it would be re-probed every launch) and the
// other precached key gets its chance before giving up to the
// network / offline page. Real shells always carry the marker, and
// the probe reads a ~24 KB local copy while the network fetch is
// already running, so no launch waits on it visibly.
async function evictPoisonedShell(cache) {
  for (const key of ['./index.html', './']) {
    const copy = await cache.match(key).catch(() => undefined);
    if (!copy) continue;
    if (await isShellDocument(copy)) return copy;
    await cache.delete(key).catch(() => undefined);
  }
  return undefined;
}

// Drop the oldest entries matching isEntry until at most maxEntries
// remain (see AUDIO_CACHE_MAX_TRACKS). Age is the x-nv-cached-at stamp;
// unstamped entries (cached before stamps existed) count as oldest —
// except with unstampedNewest (entry bundles only, see
// ENTRY_CACHE_MAX), where an unstamped copy is the precached current
// build and ranks after every stamped dead one; ties keep cache
// insertion order (stable sort), so among unstamped copies the
// earliest inserted still prunes first.
// The just-written entry (keepUrl) is never deleted by its own prune.
// Best-effort: any failure leaves the cache as it was.
async function pruneCacheEntries(cache, maxEntries, isEntry, keepUrl, unstampedNewest) {
  try {
    const keys = (await cache.keys()).filter((req) => isEntry(new URL(req.url).pathname));
    if (keys.length <= maxEntries) return;
    const stamped = [];
    for (const req of keys) {
      const res = await cache.match(req).catch(() => undefined);
      const raw = res ? Number(res.headers.get(CACHED_AT_HEADER) || 0) : 0;
      // A future stamp (clock skew, see the SWR freshness check)
      // ranks as "now", not as newest-forever: unclamped, one skewed
      // copy was never pruned and every cap prune deleted genuinely
      // newer entries instead. Unstamped entries keep their rule.
      const at = raw
        ? Math.min(raw, Date.now())
        : unstampedNewest
          ? Number.POSITIVE_INFINITY
          : 0;
      stamped.push({ req, at });
    }
    stamped.sort((a, b) => a.at - b.at);
    let excess = keys.length - maxEntries;
    for (const { req } of stamped) {
      if (excess <= 0) break;
      if (req.url === keepUrl) continue;
      if (await cache.delete(req).catch(() => false)) excess -= 1;
    }
  } catch {
    // Pruning must never break playback.
  }
}

// v126: the caps above prune only AFTER a successful put. On a
// phone whose storage is already full, the put itself rejects with
// QuotaExceededError, the prune never runs, and the cache stays full
// of the oldest capped entries forever — every new track/chunk/
// image re-downloads on every open and is dead offline, so the cap
// fails exactly under the storage pressure it exists for. A failed
// capped write frees room first (prune to cap-1, oldest first, the
// just-written entry protected) and retries once with a clone taken
// before the first put consumed the body. Uncapped writes (lesson
// packs, indexes, legal docs) keep the plain put: nothing here may
// evict curriculum to make room for itself.
async function putWithQuotaRetry(cache, req, res, prune, unstampedNewest) {
  if (!prune) {
    await cache.put(req, res);
    return;
  }
  const keepUrl = typeof req === 'string' ? req : req.url;
  let retryCopy;
  try {
    retryCopy = res.clone();
  } catch {
    retryCopy = undefined;
  }
  try {
    await cache.put(req, res);
  } catch (err) {
    if (!retryCopy) throw err;
    await pruneCacheEntries(
      cache,
      Math.max(prune.maxEntries - 1, 0),
      prune.isEntry,
      keepUrl,
      unstampedNewest
    );
    await cache.put(req, retryCopy);
  }
  await pruneCacheEntries(cache, prune.maxEntries, prune.isEntry, keepUrl, unstampedNewest);
}

// Dead weight a failed install precache put may free before its
// retry (see addOnce): entry bundles beyond the cap and legacy
// chunk/image copies whose migrated content-cache copy already
// exists — exactly what activate prunes/moves anyway, done early
// only under quota pressure. A poisoned migrated copy does not
// condemn the shell copy: it stays until runtime migration can
// replace the poison. Best-effort: any failure leaves the cache
// as it was and the retry put decides install's fate honestly.
// Serialized: the first-wave precache puts run in parallel and can
// all quota-fail together; concurrent frees each read the same key
// list and over-prune past the cap, deleting the current/previous
// entry this exists to protect. One free at a time, later callers
// re-read the already-freed cache and no-op.
let freeShellDeadWeightQueue = Promise.resolve();
function freeShellDeadWeight(cache) {
  const run = freeShellDeadWeightQueue.then(() => freeShellDeadWeightOnce(cache));
  freeShellDeadWeightQueue = run.catch(() => undefined);
  return run;
}
async function freeShellDeadWeightOnce(cache) {
  await pruneCacheEntries(cache, ENTRY_CACHE_MAX, isEntryBundle, '', true);
  try {
    const content = await caches.open(CONTENT_CACHE);
    for (const req of await cache.keys()) {
      const pathname = new URL(req.url).pathname;
      if (!isLessonImage(pathname) && !isAppChunk(pathname)) continue;
      const migrated = await content
        .match(req, { ignoreSearch: true })
        .catch(() => undefined);
      if (!migrated) continue;
      if (isPoisonedCopy(migrated, isAppChunk(pathname) ? ['javascript'] : ['image/'])) {
        continue;
      }
      await cache.delete(req).catch(() => undefined);
    }
  } catch {
    // Freeing room must never break install by itself.
  }
}

// 2027-01-01 (Ahmed: reopen public; built-only public repo): the
// publish pipeline is text-only (UTF-8), so binary assets (lesson
// illustrations, fonts, icons) ship as `<path>.b64` base64 text beside
// where the binary would live — same pattern as icon-*.png.b64 and
// narration .mp3.b64. When the binary itself 404s, decode the .b64
// sibling and answer with the real bytes + mime, so the decoded copy
// then caches under the original URL like any normal asset.
const B64_ASSET_TYPES = {
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
  gif: 'image/gif',
  ico: 'image/x-icon',
  ttf: 'font/ttf',
  woff: 'font/woff',
  woff2: 'font/woff2',
};

async function decodeB64Sibling(req) {
  const url = new URL(req.url);
  const ext = (url.pathname.match(/\.([a-z0-9]+)$/i) || [])[1];
  const type = ext && B64_ASSET_TYPES[ext.toLowerCase()];
  if (!type) return undefined;
  try {
    const r = await fetch(url.pathname + '.b64');
    if (!r.ok) return undefined;
    const bin = atob((await r.text()).trim());
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new Response(bytes, { headers: { 'Content-Type': type } });
  } catch {
    return undefined;
  }
}

function staleWhileRevalidate(
  event,
  cacheName,
  maxAgeMs,
  types,
  prune,
  fallbackCacheName,
  evictWithdrawn,
  marker
) {
  const req = event.request;
  event.respondWith(
    caches.open(cacheName).then(async (cache) => {
      let cached = await cache.match(req);
      // A copy cached before the marker guard (portal page stored as
      // a legal document) is evicted, never served — fresh stamp or
      // not (see LEGAL_DOC_MARKER; mirrors evictPoisonedShell).
      if (cached && marker && !(await hasMarker(cached, marker))) {
        await cache.delete(req).catch(() => undefined);
        cached = undefined;
      }
      // Same for a copy whose declared type cannot belong to this
      // route (portal HTML stored as audio/manifest/artwork/chunk):
      // evicted, never served, fresh stamp or not (isPoisonedCopy).
      if (cached && isPoisonedCopy(cached, types)) {
        await cache.delete(req).catch(() => undefined);
        cached = undefined;
      }
      if (!cached && fallbackCacheName) {
        // Legacy copy in the fallback cache (lesson images cached in
        // the shell cache before v126): serve it now and migrate a
        // stamped copy into the owning cache — no re-download, and
        // the next shell bump can no longer purge it. The shell copy
        // is deleted once the migration lands (a failed put keeps
        // it): copying without deleting duplicated every opened
        // chunk/image until the next bump.
        const fallbackCache = await caches.open(fallbackCacheName).catch(() => undefined);
        const legacy = fallbackCache
          ? await fallbackCache.match(req).catch(() => undefined)
          : undefined;
        if (legacy && isPoisonedCopy(legacy, types)) {
          // Poisoned legacy copy: drop it instead of serving and
          // migrating it stamped-fresh into the owning cache.
          await fallbackCache.delete(req).catch(() => undefined);
        } else if (legacy) {
          event.waitUntil(
            putWithQuotaRetry(cache, req, stampedCopy(legacy), prune)
              .then(() => fallbackCache.delete(req))
              .catch(() => undefined)
          );
          return legacy;
        }
      }
      // Fresh enough: serve with zero network (see CONTENT_MAX_AGE_MS).
      // Copies cached before this header existed, or put by the app's
      // explicit offline-pack download, have no stamp and revalidate
      // once, which stamps them. A stamp in the FUTURE (phone clock
      // was ahead when the copy was cached, then corrected) is not
      // freshness evidence either: Date.now() - stampedAt goes
      // negative, which is < every window, so the copy counted as
      // fresh until real time caught up with the skewed stamp — a
      // corrected pack/index/track stayed invisible for as long as
      // the clock had been ahead. Future-stamped copies revalidate
      // (the cached copy still serves first, SWR as usual) and the
      // revalidation re-stamps them with the corrected clock.
      if (cached && maxAgeMs) {
        const stampedAt = Number(cached.headers.get(CACHED_AT_HEADER) || 0);
        const ageMs = Date.now() - stampedAt;
        if (stampedAt && ageMs >= 0 && ageMs < maxAgeMs) return cached;
      }
      const network = fetch(req)
        .then(async (res) => {
          // Text-only publish: binary asset absent (404) but its .b64
          // sibling present — decode and continue as a normal 200.
          if (res.status === 404) {
            const decoded = await decodeB64Sibling(req);
            if (decoded) res = decoded;
          }
          // Only full 200s: a 206 partial must never become the
          // cached copy served to the next request. Phase 67: the
          // write runs under waitUntil instead of being awaited, so
          // a slow cache write never delays the response the learner
          // is waiting on.
          // v126: a definitive 404/410 on an unhashed route means the
          // resource was withdrawn (narration guard pulling an
          // unverified track, a corrected content pack removed) —
          // evict the cached copy, or SWR would serve the withdrawn
          // copy forever: every revalidation 404s, nothing replaces
          // the cache, and the stale copy wins every request. Hashed
          // chunks/images never evict this way: their 404 is exactly
          // the publish-deleted-hash case the rescue copy exists for.
          if (evictWithdrawn && cached && (res.status === 404 || res.status === 410)) {
            event.waitUntil(cache.delete(req).catch(() => undefined));
          }
          if (res.status === 200 && cacheableType(res, types)) {
            event.waitUntil(
              (async () => {
                // Stamp/clone synchronously, before any await: on a
                // cache miss this same response is returned to the
                // page, which may consume its body while the marker
                // probe below is in flight — cloning afterwards
                // throws and the copy silently never caches.
                const copy = stampedCopy(res);
                // Marker routes (legal documents): a foreign HTML
                // 200 is returned to the page but never stored.
                if (marker && !(await hasMarker(res, marker))) return;
                await putWithQuotaRetry(cache, req, copy, prune);
              })().catch(() => undefined)
            );
          }
          return res;
        })
        .catch(() => cached || offlineResponse());
      if (cached) {
        event.waitUntil(network.catch(() => undefined));
        return cached;
      }
      // swrMissHungGuard: on a cache miss this returned the network
      // promise as-is, so a hung connection (dead 4G, a portal that
      // never answers) left the screen spinner / audio player
      // waiting forever on every SWR route (content, audio, chunks,
      // images, legal pages) — a network *failure* already answered
      // the honest offline 503 the app can retry from, but silence
      // never did. First bytes get the cache-bust cap (headers only;
      // the body streams after the answer); past it, or known
      // offline, the offline answer serves — the identity page with
      // a retry for a legal-page navigation, the plain 503
      // otherwise. The background fetch stays under waitUntil and
      // still caches the genuine copy if it lands, so the retry
      // succeeds instead of looping.
      const offlineAnswer = () =>
        req.mode === 'navigate'
          ? offlinePageResponse('./' + (new URL(req.url).pathname.split('/').pop() || ''))
          : offlineResponse();
      event.waitUntil(network.catch(() => undefined));
      if (self.navigator && self.navigator.onLine === false) return offlineAnswer();
      if (typeof setTimeout !== 'function') return network;
      let hungTimer;
      return Promise.race([
        network,
        new Promise((resolve) => {
          hungTimer = setTimeout(() => resolve(offlineAnswer()), NAV_BUST_TIMEOUT_MS);
        }),
      ]).finally(() => clearTimeout(hungTimer));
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

  // v147 (Ahmed 2026-12-29: apply his logo + app icon exactly): the
  // publish pipeline is text-only, so his icon ships as .b64 beside
  // the old PNG and is decoded here; every icon-192/512 request gets
  // his exact icon bytes.
  if (/\/icon-(192|512)\.png$/.test(url.pathname)) {
    // Cache-first: the decoded icon is shell-versioned, so serve the
    // cached copy offline instead of re-fetching the .b64 every launch.
    event.respondWith(
      (async () => {
        const cache = await caches.open(SHELL_CACHE);
        const hit = await cache.match(req);
        if (hit) return hit;
        let res;
        try {
          const r = await fetch(url.pathname + '.b64');
          const b64 = await r.text();
          const bin = atob(b64.trim());
          const bytes = new Uint8Array(bin.length);
          for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
          res = new Response(bytes, { headers: { 'Content-Type': 'image/png' } });
        } catch {
          res = await fetch(req);
        }
        // Await the write (first fetch only; hits return above): a
        // fire-and-forget put could lose the race with worker
        // termination, leaving the icon uncached and re-fetched on
        // every launch / dead offline. The icon is small, so the
        // one-time wait is negligible against that guarantee.
        if (res.ok) await cache.put(req, res.clone()).catch(() => undefined);
        return res;
      })()
    );
    return;
  }

  if (req.mode === 'navigate') {
    // Legal pages are real documents, not app routes: serve their own
    // cached copy offline instead of the app shell.
    if (/\/(privacy|terms|data-deletion)\.html$/.test(url.pathname)) {
      staleWhileRevalidate(event, SHELL_CACHE, SHELL_DOC_MAX_AGE_MS, ['text/html'], undefined, undefined, true, LEGAL_DOC_MARKER);
      return;
    }
    // Welcome v19 frame document: owned by CONTENT_CACHE
    // (welcomeContentCache) so shell bumps never purge/re-download
    // its 1.5 MB; offline the frame paints Ahmed's file, not the
    // app shell recursively. Marker keeps a portal page out.
    if (url.pathname.endsWith('/welcome.html')) {
      // v133 (Ahmed 2026-12-29: welcome buttons real, linked to the
      // platform): network-first so a republished welcome (button
      // destinations) reaches the phone on the next load instead of
      // after the 1h SWR window; cached copy still paints offline.
      // welcomeRaceCache: network-first must not mean network-only —
      // the uncapped fetch held the front door hostage on a hung/slow
      // connection (full 1.2 MB before first paint, cached copy on
      // the device ignored) and a transient 5xx / captive-portal 200
      // replaced Ahmed's welcome inside the frame. Same treatment as
      // the shell navigation race: a fast genuine fresh copy wins;
      // offline / 2G / save-data / past the nav timeout / 5xx /
      // foreign HTML serves the cached welcome while the network
      // still refreshes it in the background for the next launch.
      event.respondWith(
        (async () => {
          const cache = await caches.open(CONTENT_CACHE);
          const cachedRaw = await cache.match(req).catch(() => undefined);
          // welcomePoisonEvict: a cached copy must prove it is
          // Ahmed's file, not just claim text/html — a portal page
          // cached before the marker guard otherwise wins every
          // offline/2G/slow launch inside the trusted frame (dead
          // buttons, foreign sign-in). Prefix sniff only, so paint
          // never waits on the full 1.2 MB; a foreign copy is
          // evicted, not just skipped, or it would be re-probed and
          // re-served on the next launch.
          let cached =
            cachedRaw && cacheableType(cachedRaw, ['text/html']) ? cachedRaw : undefined;
          if (cached && !(await hasMarkerPrefix(cached, LEGAL_DOC_MARKER))) {
            await cache.delete(req).catch(() => undefined);
            cached = undefined;
          }
          const network = fetch(req, { cache: 'no-store' });
          event.waitUntil(
            network
              .then(async (res) => {
                if (res.status !== 200 || !cacheableType(res, ['text/html'])) return;
                const copy = stampedCopy(res);
                if (await hasMarkerPrefix(res, LEGAL_DOC_MARKER)) {
                  await putWithQuotaRetry(cache, req, copy, undefined);
                }
              })
              .catch(() => undefined)
          );
          const networkOrCached = network
            .then(async (res) => {
              // welcomeNoCacheGuard: with no genuine cached copy
              // (first frame load, evicted poison, cleared storage)
              // the network answer was returned as-is, so a
              // transient 5xx or captive-portal 200 painted a
              // foreign sign-in / dead error page inside Ahmed's
              // trusted frame. Only a genuine NurseVerse document
              // may paint there; anything else falls back to the
              // cached copy, or to the identity offline page (retry
              // reloads ./welcome.html) when there is none.
              const fallback = cached || offlinePageResponse('./welcome.html');
              if (res.status >= 500 || !cacheableType(res, ['text/html'])) return fallback;
              if (!(await hasMarkerPrefix(res, LEGAL_DOC_MARKER))) return fallback;
              return res;
            })
            .catch(() => cached || offlinePageResponse('./welcome.html'));
          if (!cached) {
            // welcomeHungGuard: no genuine cached copy used to mean
            // waiting on the network with no cap — a hung connection
            // (dead 4G, a portal that never answers) left the front
            // door blank forever, because welcomeNoCacheGuard only
            // runs once the network answers. Known-offline paints the
            // identity offline page at once; otherwise first bytes
            // get the cache-bust cap (NAV_BUST_TIMEOUT_MS — generous
            // for headers + marker prefix, the 1.2 MB body streams
            // after paint), then the offline page with its retry.
            // The background fetch above still caches the genuine
            // welcome if it ever lands, so the retry paints Ahmed's
            // file instead of looping on the offline page.
            if (self.navigator && self.navigator.onLine === false) {
              return offlinePageResponse('./welcome.html');
            }
            if (typeof setTimeout !== 'function') return networkOrCached;
            let hungTimer;
            return Promise.race([
              networkOrCached,
              new Promise((resolve) => {
                hungTimer = setTimeout(
                  () => resolve(offlinePageResponse('./welcome.html')),
                  NAV_BUST_TIMEOUT_MS
                );
              }),
            ]).finally(() => clearTimeout(hungTimer));
          }
          if (self.navigator && self.navigator.onLine === false) return cached;
          if (navTimeoutMs() === 0) return cached;
          if (typeof setTimeout !== 'function') return networkOrCached;
          let timer;
          return Promise.race([
            networkOrCached,
            new Promise((resolve) => {
              timer = setTimeout(() => resolve(cached), navTimeoutMs());
            }),
          ]).finally(() => clearTimeout(timer));
        })()
      );
      return;
    }
    event.respondWith(
      (async () => {
        const cachePromise = caches.open(SHELL_CACHE);
        // Start the network first; the cache lookup runs alongside it
        // instead of delaying the fresh-shell fetch.
        const network = fetch(req, { cache: 'no-store' });
        const cache = await cachePromise;
        const shell = await evictPoisonedShell(cache);
        // Refresh the cached shell under waitUntil, never awaited:
        // the navigation response must not wait on Cache Storage
        // (same Phase 67 rule as chunk writes). This handler is
        // registered before the race below subscribes, so the clone
        // is taken before the browser can consume the body. It also
        // keeps the worker alive if the timeout wins and the fresh
        // shell arrives late. Registered AFTER evictPoisonedShell:
        // attaching it first let the background refresh store the
        // fresh shell and the eviction delete then remove that fresh
        // copy instead of the poisoned one. The fetch itself started
        // above, so no download waits on this ordering.
        event.waitUntil(
          network
            .then((res) => {
              // Only a real shell document may become the cached
              // shell: a navigation to manifest.json / an icon / a
              // content chunk returns 200 too, and a foreign HTML
              // 200 (captive portal) is text/html — caching either
              // as index.html would poison every offline launch
              // (cache poisoning; see isShellDocument).
              if (!res.ok || !cacheableType(res, ['text/html'])) return undefined;
              const copy = res.clone();
              return isShellDocument(res).then((isShell) =>
                isShell
                  ? cachePromise.then((cache) => cache.put('./index.html', copy))
                  : undefined
              );
            })
            .catch(() => undefined)
        );
        // Direct document navigations (manifest.json, an icon) are
        // not app routes and keep their real response.
        const lastSegment = url.pathname.split('/').pop() || '';
        const isAppRouteNavigation =
          !lastSegment.includes('.') || lastSegment === 'index.html';
        if (!shell) {
          if (!isAppRouteNavigation) {
            return network.catch(() => offlinePageResponse());
          }
          // shellNoCacheGuard: every capped path below assumed a
          // cached shell exists. With none (first visit under this
          // worker, cleared storage, evicted poison) the network
          // answer was returned as-is with no cap — a transient 5xx
          // painted a dead error page as the app and a hung
          // connection left the launch blank forever. A 5xx /
          // non-HTML answer, known-offline, or a network hung past
          // the cache-bust cap paints the identity offline page
          // instead; the background fetch above still caches the
          // genuine shell if it lands, so the retry opens the app.
          // A foreign HTML 200 still returns as-is: with no shell on
          // the device it may be the captive-portal sign-in the
          // learner needs to get online at all (legal-page rule).
          if (self.navigator && self.navigator.onLine === false) {
            return offlinePageResponse();
          }
          const networkOrOffline = network
            .then((res) => {
              if (res.status >= 500 || !cacheableType(res, ['text/html'])) {
                return offlinePageResponse();
              }
              return res;
            })
            .catch(() => offlinePageResponse());
          if (typeof setTimeout !== 'function') return networkOrOffline;
          let hungTimer;
          return Promise.race([
            networkOrOffline,
            new Promise((resolve) => {
              hungTimer = setTimeout(() => resolve(offlinePageResponse()), NAV_BUST_TIMEOUT_MS);
            }),
          ]).finally(() => clearTimeout(hungTimer));
        }
        // v132: browser reports offline — cached shell NOW, no race.
        if (self.navigator && self.navigator.onLine === false) return shell;
        // v126: a resolved error response is not a shell. A transient
        // Pages/CDN 5xx — or a mis-served non-HTML document for an app
        // route — used to win the race and replace the working app
        // with an error page, because only a network *rejection*
        // fell back to the cached shell. Serve the cached shell
        // instead (the ?v= cache-bust path below shares this, so a
        // rescue reload during a server error cannot strand the
        // learner either; the next launch retries the fresh shell).
        // A 404 stays untouched: Pages serves SPA deep links as
        // 404.html with a 404 status and the fresh shell body, and
        // that fresh shell must keep winning over the cached one.
        const networkOrShell = network
          .then(async (res) => {
            if (!isAppRouteNavigation) return res;
            if (res.status >= 500) return shell;
            if (!cacheableType(res, ['text/html'])) return shell;
            // Foreign HTML 200 (captive portal / mis-serve): the
            // cached shell serves instead of replacing the working
            // app with a sign-in page (see isShellDocument). The
            // real shell is ~24 KB, so probing a clone before
            // answering costs no visible wait; a slow body still
            // loses to the timeout race below.
            if (!(await isShellDocument(res))) return shell;
            return res;
          })
          .catch(() => shell);
        // Explicit cache-bust link (?v=88): the learner was sent here
        // BECAUSE the cached shell is stale — never let the normal
        // timeout race serve that stale shell again; wait for the
        // network, cached shell only if the network actually fails
        // or hangs past NAV_BUST_TIMEOUT_MS (see above).
        if (url.searchParams.has('v')) {
          if (typeof setTimeout !== 'function') return networkOrShell;
          return Promise.race([
            networkOrShell,
            new Promise((resolve) => setTimeout(() => resolve(shell), NAV_BUST_TIMEOUT_MS)),
          ]);
        }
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

  // v126: narration tracks publish as base64 text (.mp3.b64, UTF-8-only
  // pipeline) — matching only '.mp3' left every real track uncached:
  // re-downloaded on every play and dead offline. Both forms SWR in
  // the content cache (7d); Pages serves .b64 as octet-stream, and an
  // HTML error/captive page is returned but never cached.
  if (
    url.pathname.includes('/audio/') &&
    (url.pathname.endsWith('.mp3') || url.pathname.endsWith('.mp3.b64'))
  ) {
    staleWhileRevalidate(
      event,
      CONTENT_CACHE,
      AUDIO_MAX_AGE_MS,
      ['audio/', 'application/octet-stream', 'text/plain'],
      {
        maxEntries: AUDIO_CACHE_MAX_TRACKS,
        isEntry: (pathname) =>
          pathname.includes('/audio/') &&
          (pathname.endsWith('.mp3') || pathname.endsWith('.mp3.b64')),
      },
      undefined,
      true
    );
    return;
  }

  if (
    url.pathname.endsWith('/audio/index.json') ||
    url.pathname.endsWith('/content/manifest.json')
  ) {
    staleWhileRevalidate(
      event,
      CONTENT_CACHE,
      INDEX_MAX_AGE_MS,
      ['application/json', 'text/plain'],
      undefined,
      undefined,
      true
    );
    return;
  }

  if (url.pathname.includes('/content/')) {
    staleWhileRevalidate(
      event,
      CONTENT_CACHE,
      CONTENT_MAX_AGE_MS,
      ['application/json', 'text/plain'],
      undefined,
      undefined,
      true
    );
    return;
  }

  // v126: lesson illustrations in the content cache (see
  // IMAGE_CACHE_MAX above). An HTML error/captive page is returned
  // but never cached as an image.
  if (isLessonImage(url.pathname)) {
    staleWhileRevalidate(event, CONTENT_CACHE, IMAGE_MAX_AGE_MS, ['image/'], {
      maxEntries: IMAGE_CACHE_MAX,
      isEntry: isLessonImage,
    }, SHELL_CACHE);
    return;
  }

  // v126: welcome artwork (base64 WebP text) — the signed-out front
  // door. SWR: instant/offline paint, 1h revalidation so an
  // owner-approved artwork change lands same-day. GitHub Pages
  // serves .b64 as application/octet-stream; an HTML error page for
  // it is returned but never cached (cacheableType). v127: the route
  // covers every welcome-*.b64 piece. welcomeContentCache: owned by
  // CONTENT_CACHE now (shell bumps must not purge the 1.5 MB hero);
  // a legacy shell copy serves and migrates with no re-download.
  if (isWelcomeArtwork(url.pathname)) {
    staleWhileRevalidate(
      event,
      CONTENT_CACHE,
      SHELL_DOC_MAX_AGE_MS,
      ['application/octet-stream', 'text/plain'],
      undefined,
      SHELL_CACHE,
      true
    );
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
        : ['text/html'],
      undefined,
      undefined,
      true,
      // Legal documents only; the manifest's JSON types already
      // keep a foreign HTML page out of its cache entry.
      url.pathname.endsWith('.html') ? LEGAL_DOC_MARKER : undefined
    );
    return;
  }

  // v126: lazy JS chunks in the content cache (see CHUNK_CACHE_MAX
  // above). A legacy shell-cached copy serves and migrates with no
  // re-download; an HTML error/captive page is returned but never
  // cached as a chunk.
  if (isAppChunk(url.pathname)) {
    staleWhileRevalidate(
      event,
      CONTENT_CACHE,
      CHUNK_MAX_AGE_MS,
      ['javascript'],
      { maxEntries: CHUNK_CACHE_MAX, isEntry: isAppChunk },
      SHELL_CACHE
    );
    return;
  }

  event.respondWith(
    caches
      .open(SHELL_CACHE)
      .then((cache) => cache.match(req).then((hit) => ({ cache, hit })))
      .then(async ({ cache, hit }) => {
        // A poisoned precache copy (portal HTML stored as the icon
        // font / logo / entry before precacheExpectation) must not
        // serve cache-first forever: evict and re-fetch below. Only
        // the asset paths this route owns are judged; anything else
        // cached here keeps serving as before.
        const assetTypes = [
          'javascript',
          'text/css',
          'font/',
          'application/font',
          'application/x-font',
          'image/',
          'application/octet-stream',
        ];
        const isOwnedAsset =
          url.pathname.includes('/_expo/') ||
          url.pathname.includes('/assets/') ||
          url.pathname.endsWith('/icon-512.png') ||
          url.pathname.endsWith('/icon-192.png') ||
          url.pathname.endsWith('/favicon.ico');
        if (hit && isOwnedAsset && isPoisonedCopy(hit, assetTypes)) {
          await cache.delete(req).catch(() => undefined);
          hit = undefined;
        }
        if (hit) return hit;
        return fetch(req)
          .then(async (res) => {
            // Text-only publish: decode the .b64 sibling when the
            // binary asset itself is absent (see decodeB64Sibling).
            if (res.status === 404) {
              const decoded = await decodeB64Sibling(req);
              if (decoded) res = decoded;
            }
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
            // 10-minute HTTP cache expires. icon-192 belongs here
            // too (icon192RuntimeCache): it is precached, but that
            // entry is non-critical — if it failed at install or
            // was evicted as poisoned above, a runtime fetch never
            // re-cached it, so the apple-touch / notification icon
            // re-downloaded on every use and was dead offline.
            if (
              res.ok &&
              cacheableType(res, assetTypes) &&
              (url.pathname.includes('/_expo/') ||
                url.pathname.includes('/assets/') ||
                url.pathname.endsWith('/icon-512.png') ||
                url.pathname.endsWith('/icon-192.png') ||
                url.pathname.endsWith('/favicon.ico'))
            ) {
              event.waitUntil(
                putWithQuotaRetry(
                  cache,
                  req,
                  stampedCopy(res),
                  isEntryBundle(url.pathname)
                    ? { maxEntries: ENTRY_CACHE_MAX, isEntry: isEntryBundle }
                    : undefined,
                  true
                ).catch(() => undefined)
              );
            }
            return res;
          })
          .catch(() => offlineResponse());
      })
  );
});
