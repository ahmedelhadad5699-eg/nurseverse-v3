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
const SHELL_CACHE = 'nurseverse-v3-shell-v13';
const CONTENT_CACHE = 'nurseverse-v3-content-v1';
const SHELL = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png', './privacy.html', './terms.html', './data-deletion.html'];
// scripts/patch-web-html.mjs replaces this empty list in dist/sw.js with
// every hashed JS chunk (Phase 22 bundle split: entry + lazy screens)
// plus the icon-font URL, so a single first visit precaches everything
// the shell needs offline, including screens not yet opened.
const PRECACHE = ["/nurseverse-v3/_expo/static/js/web/AppEntry-d6a328cf87aa762f2a27ec3df9f49ec7.js","/nurseverse-v3/_expo/static/js/web/AnalyticsScreen-464ea7c877eb75ee496cc2aab9457f04.js","/nurseverse-v3/_expo/static/js/web/AuthoringScreen-11d99fb8efc6d6a919c134abe8adeaf9.js","/nurseverse-v3/_expo/static/js/web/BodyMapScreen-5db0b3c283568510f494fdda6bc4081d.js","/nurseverse-v3/_expo/static/js/web/CalculatorScreen-a182ac63672b2b9982fc0b9ff8a9681b.js","/nurseverse-v3/_expo/static/js/web/CertificateScreen-acd7d6fd75f48950f6009dbc26b8c8cf.js","/nurseverse-v3/_expo/static/js/web/ChallengesScreen-181f24a35b3dcf7a335a148dc60df94f.js","/nurseverse-v3/_expo/static/js/web/ClinicalCasesScreen-cd27db77ba157262edbd4b62aa28d268.js","/nurseverse-v3/_expo/static/js/web/ClinicalCoachScreen-3378c77df833b9a2a27c3cdae96f9bc9.js","/nurseverse-v3/_expo/static/js/web/CodeBlueSimScreen-2599d77eaef308512c8529b0540179f9.js","/nurseverse-v3/_expo/static/js/web/CommunityScreen-406ac1b3d4d27c80aedbe0b7f676400e.js","/nurseverse-v3/_expo/static/js/web/CompetencyScreen-9278d4e64e8aa8edf2aa1461500233ba.js","/nurseverse-v3/_expo/static/js/web/CurriculumScreen-46991abc6eee482ef1b3ad63f9b8845b.js","/nurseverse-v3/_expo/static/js/web/DKACarePlanScreen-7a4e23075545d1b0d867c78f7548427b.js","/nurseverse-v3/_expo/static/js/web/DiseaseDetailScreen-a8204a6ec7ae4f0f40f5d2c5fdd3e53f.js","/nurseverse-v3/_expo/static/js/web/DiseasesScreen-2392c670866fc711e7968859aef3b5ff.js","/nurseverse-v3/_expo/static/js/web/DoctorChannelsScreen-2b2c2b450715da3f6700e893651fc45a.js","/nurseverse-v3/_expo/static/js/web/DrugReferenceScreen-a781cbc8ba82f26957c850f53bc97d7e.js","/nurseverse-v3/_expo/static/js/web/ExamScreen-95cfd1cdd8537e692595daac23c4a59a.js","/nurseverse-v3/_expo/static/js/web/FlashcardDeckScreen-954638737c88c0bf520bc4f334c7e19a.js","/nurseverse-v3/_expo/static/js/web/FlashcardsScreen-b50eac45165b1db7793a7f808a228878.js","/nurseverse-v3/_expo/static/js/web/ForumScreen-2df569d8713971cdedf2e223f27136e0.js","/nurseverse-v3/_expo/static/js/web/GeneratedCaseScreen-5c585eddb892102c009f1a47c4145c11.js","/nurseverse-v3/_expo/static/js/web/HospitalScreen-cb5e26951e3da0896ebf4eedc41cadc3.js","/nurseverse-v3/_expo/static/js/web/InstructorScreen-0384541068fd4ecf24d6a521a2e835f1.js","/nurseverse-v3/_expo/static/js/web/LearningPathScreen-89142ecc320f127e33ca49caeaf186a9.js","/nurseverse-v3/_expo/static/js/web/LegalScreen-9784fede0cc05f6613c895b4959e1f83.js","/nurseverse-v3/_expo/static/js/web/LessonDetailScreen-f85188aeca3bf24e418d438ce7fe7164.js","/nurseverse-v3/_expo/static/js/web/LibraryScreen-373da419813cbb11f31fd31dc065feee.js","/nurseverse-v3/_expo/static/js/web/MessagesScreen-590f8c680e6f0a9a21f6096523e140cd.js","/nurseverse-v3/_expo/static/js/web/NclexDiagnosticScreen-744e464b8ee2caba8815172ad1c6d0cf.js","/nurseverse-v3/_expo/static/js/web/NotificationsScreen-79f2953739aef30ebc65fe251902339b.js","/nurseverse-v3/_expo/static/js/web/OwnerScreen-ac293e4ebea0a274fce158155d47f531.js","/nurseverse-v3/_expo/static/js/web/PartnersScreen-270a88969b9a6ffd966e7fd844312cf6.js","/nurseverse-v3/_expo/static/js/web/PassportScreen-769562a9bf35c0a3dde134d1c9ec0ff3.js","/nurseverse-v3/_expo/static/js/web/ProfileScreen-44bdbfd6c899cb994feb5d441ff8e279.js","/nurseverse-v3/_expo/static/js/web/QuizRunnerScreen-2243a271164ad7dd2f37cc722bd27a78.js","/nurseverse-v3/_expo/static/js/web/QuizzesScreen-3e983678d39dc127dce819922371053f.js","/nurseverse-v3/_expo/static/js/web/ReviewScreen-3c2912597d70b1dae7f5b4921660bb23.js","/nurseverse-v3/_expo/static/js/web/SettingsScreen-b68dcb29e08bd0e2fb1f333acfadaf09.js","/nurseverse-v3/_expo/static/js/web/SimulationLabScreen-f8ff7fffe9d20f878806e525fa402c96.js","/nurseverse-v3/_expo/static/js/web/SkillGalaxyScreen-4b33ba0862af798c35379bdfde1036f6.js","/nurseverse-v3/_expo/static/js/web/SkillsLabScreen-b59fab1aedff93e51d0bb1af4a60a514.js","/nurseverse-v3/_expo/static/js/web/SpecialtiesScreen-7133b9114ed294df18cee76a73c89bcc.js","/nurseverse-v3/_expo/static/js/web/SpecialtyDetailScreen-3712ebca6684efc8320c35f0a0daeb1c.js","/nurseverse-v3/_expo/static/js/web/StoreScreen-aca71716a61b50a6e45f42cf480c4ae2.js","/nurseverse-v3/_expo/static/js/web/StudyPlanScreen-3531508a26a673a0b2614581cd9c43b0.js","/nurseverse-v3/_expo/static/js/web/ToolsScreen-610556c7eb7a504deb6612c681fb4e97.js","/nurseverse-v3/_expo/static/js/web/TutorScreen-88db251416d75dd25b934d8e6337a6b1.js","/nurseverse-v3/_expo/static/js/web/VirtualPatientScreen-b4b729406a6d42cb1bbb6afeb3a5d60b.js","/nurseverse-v3/_expo/static/js/web/WardV2Screen-6f44f9ecf8b23a752123ba9296765344.js","/nurseverse-v3/assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Ionicons.6148e7019854f3bde85b633cb88f3c25.ttf"];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(SHELL_CACHE)
      .then((c) =>
        Promise.allSettled(
          [...SHELL, ...PRECACHE].map((url) => c.add(new Request(url, { cache: 'reload' })))
        )
      )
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

function staleWhileRevalidate(event, cacheName) {
  const req = event.request;
  event.respondWith(
    caches.open(cacheName).then(async (cache) => {
      const cached = await cache.match(req);
      const network = fetch(req)
        .then(async (res) => {
          // Only full 200s: a 206 partial must never become the
          // cached copy served to the next request.
          if (res.status === 200) await cache.put(req, res.clone()).catch(() => undefined);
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

// Phase 22: tapping the local study reminder focuses the open app
// (or opens it) instead of doing nothing.
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    self.clients
      .matchAll({ type: 'window', includeUncontrolled: true })
      .then((clients) => {
        for (const client of clients) {
          if ('focus' in client) return client.focus();
        }
        return self.clients.openWindow('./');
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
      staleWhileRevalidate(event, SHELL_CACHE);
      return;
    }
    event.respondWith(
      fetch(req, { cache: 'no-store' })
        .then(async (res) => {
          if (res.ok) {
            const copy = res.clone();
            const cache = await caches.open(SHELL_CACHE);
            await cache.put('./index.html', copy).catch(() => undefined);
          }
          return res;
        })
        .catch(async () => {
          const cache = await caches.open(SHELL_CACHE);
          const shell = (await cache.match('./index.html')) || (await cache.match('./'));
          return shell || offlineResponse();
        })
    );
    return;
  }

  if (url.pathname.includes('/audio/') && url.pathname.endsWith('.mp3')) {
    event.respondWith(
      caches
        .open(CONTENT_CACHE)
        .then((cache) => cache.match(req, { ignoreSearch: true }).then((hit) => ({ cache, hit })))
        .then(({ cache, hit }) => {
          if (hit) return hit;
          return fetch(req)
            .then(async (res) => {
              if (res.status === 200) {
                await cache.put(req, res.clone()).catch(() => undefined);
              }
              return res;
            })
            .catch(() => offlineResponse());
        })
    );
    return;
  }

  if (url.pathname.includes('/content/') || url.pathname.endsWith('/audio/index.json')) {
    staleWhileRevalidate(event, CONTENT_CACHE);
    return;
  }

  if (
    url.pathname.endsWith('/manifest.json') ||
    url.pathname.endsWith('/privacy.html') ||
    url.pathname.endsWith('/terms.html') ||
    url.pathname.endsWith('/data-deletion.html')
  ) {
    staleWhileRevalidate(event, SHELL_CACHE);
    return;
  }

  event.respondWith(
    caches
      .open(SHELL_CACHE)
      .then((cache) => cache.match(req).then((hit) => ({ cache, hit })))
      .then(({ cache, hit }) => {
        if (hit) return hit;
        return fetch(req)
          .then(async (res) => {
            if (res.ok && (url.pathname.includes('/_expo/') || url.pathname.includes('/assets/'))) {
              await cache.put(req, res.clone()).catch(() => undefined);
            }
            return res;
          })
          .catch(() => offlineResponse());
      })
  );
});
