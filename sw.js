/* NurseVerse V3 service worker (Phase 9; cache split Phase 25): app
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
   Activation deletes only this app's own stale caches
   (nurseverse-v3-*): the GitHub Pages origin is shared with other
   projects, and their caches are not ours to delete. Every lookup is
   likewise scoped to the owning cache instead of caches.match(),
   which searches every cache on the origin. */
const SHELL_CACHE = 'nurseverse-v3-shell-v12';
const CONTENT_CACHE = 'nurseverse-v3-content-v1';
const SHELL = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png', './privacy.html', './terms.html', './data-deletion.html'];
// scripts/patch-web-html.mjs replaces this empty list in dist/sw.js with
// every hashed JS chunk (Phase 22 bundle split: entry + lazy screens)
// plus the icon-font URL, so a single first visit precaches everything
// the shell needs offline, including screens not yet opened.
const PRECACHE = ["/nurseverse-v3/_expo/static/js/web/AppEntry-0686da0c7906701fb1b8629d72de6374.js","/nurseverse-v3/_expo/static/js/web/AnalyticsScreen-41a56286cbf72cc8e4f4349312aab254.js","/nurseverse-v3/_expo/static/js/web/AuthoringScreen-67eadb76f9ee13322401173940ee72d6.js","/nurseverse-v3/_expo/static/js/web/BodyMapScreen-fc4eae260e98d65535c9fcbc66792cb7.js","/nurseverse-v3/_expo/static/js/web/CalculatorScreen-f9ec270ce6195dec8167cb343d25a16c.js","/nurseverse-v3/_expo/static/js/web/CertificateScreen-f60311dfb2a82f73448ada708bc0033f.js","/nurseverse-v3/_expo/static/js/web/ChallengesScreen-1f853d2ebd0578d4469d6a11b27ffc42.js","/nurseverse-v3/_expo/static/js/web/ClinicalCasesScreen-eed792615e996a1e644ef74906cc8b9a.js","/nurseverse-v3/_expo/static/js/web/ClinicalCoachScreen-daac13a903ba2193c3c4a45c4d718e98.js","/nurseverse-v3/_expo/static/js/web/CodeBlueSimScreen-d3d9d03f8cf85a2dd1ff78c7a574a0c7.js","/nurseverse-v3/_expo/static/js/web/CommunityScreen-dfc5eb158af1c81ad53f58285b696f87.js","/nurseverse-v3/_expo/static/js/web/CompetencyScreen-8552d569d9c09759e8863e7f7eb984cf.js","/nurseverse-v3/_expo/static/js/web/CurriculumScreen-bee1d6bfdb9e87c7cced1dd0abf2e8e3.js","/nurseverse-v3/_expo/static/js/web/DKACarePlanScreen-47a210639920db8ecca75c2cc587ccd2.js","/nurseverse-v3/_expo/static/js/web/DiseaseDetailScreen-15e1a9f66ad7d03b58e634a62fb5f032.js","/nurseverse-v3/_expo/static/js/web/DiseasesScreen-b4dcd2c44ea9ddd836b73b57287c8734.js","/nurseverse-v3/_expo/static/js/web/DoctorChannelsScreen-0c435ed8159642f0bd5ee93142232bbd.js","/nurseverse-v3/_expo/static/js/web/DrugReferenceScreen-ad56fc7a220e247678e8e42cdeec9919.js","/nurseverse-v3/_expo/static/js/web/ExamScreen-2f939142720c398c318d74a199684e1e.js","/nurseverse-v3/_expo/static/js/web/FlashcardDeckScreen-ccf21609b628a745a1144c8843b3fc06.js","/nurseverse-v3/_expo/static/js/web/FlashcardsScreen-9291f5e208a54c0a5c9bdbb796b40cad.js","/nurseverse-v3/_expo/static/js/web/ForumScreen-e3b8b9af475b6f9af02dc4b212a88844.js","/nurseverse-v3/_expo/static/js/web/GeneratedCaseScreen-add0745530e614d2f1eeba4950ccd744.js","/nurseverse-v3/_expo/static/js/web/HospitalScreen-5726890a0b90f06bf11596838e4fae32.js","/nurseverse-v3/_expo/static/js/web/InstructorScreen-30f9287485578531b74b80027ff2c3dc.js","/nurseverse-v3/_expo/static/js/web/LearningPathScreen-e3a6c35b17f4c0e38bb35070600d2866.js","/nurseverse-v3/_expo/static/js/web/LegalScreen-a0d1702ccd624d6ca02587cf5116c749.js","/nurseverse-v3/_expo/static/js/web/LessonDetailScreen-a200acb0e264c2133af588d500b98230.js","/nurseverse-v3/_expo/static/js/web/LibraryScreen-a5b465b6f124e3149fc4564806dfee06.js","/nurseverse-v3/_expo/static/js/web/MessagesScreen-841e4fd00df71e213e49a505bc058bdc.js","/nurseverse-v3/_expo/static/js/web/NclexDiagnosticScreen-23cb7f116cd848279bbfd2778092e012.js","/nurseverse-v3/_expo/static/js/web/NotificationsScreen-00dc1cda090de9df032f5ff493725b9e.js","/nurseverse-v3/_expo/static/js/web/OwnerScreen-24c8419037e6d4ba87f2a2e46381da13.js","/nurseverse-v3/_expo/static/js/web/PartnersScreen-1ca150fbf5b7e3ce15d533b393c0ccfb.js","/nurseverse-v3/_expo/static/js/web/PassportScreen-86646525f3bb2bb48b4e1682d588903e.js","/nurseverse-v3/_expo/static/js/web/ProfileScreen-9dbce46e1eab649ca5e96a3141d2df4f.js","/nurseverse-v3/_expo/static/js/web/QuizRunnerScreen-1b7c3ebb32aacf7db12d202d9b755150.js","/nurseverse-v3/_expo/static/js/web/QuizzesScreen-c97a6300d93d9927639657de5d9d66ac.js","/nurseverse-v3/_expo/static/js/web/ReviewScreen-fe947bd7f3b07a6872a7ed2d923521c5.js","/nurseverse-v3/_expo/static/js/web/SettingsScreen-e2628eeb3e109b7a1a865f6b1f224426.js","/nurseverse-v3/_expo/static/js/web/SimulationLabScreen-575a5ce7c44d8d4b131f898b431b38ab.js","/nurseverse-v3/_expo/static/js/web/SkillGalaxyScreen-b7103caa24bacefe5a207280e383366c.js","/nurseverse-v3/_expo/static/js/web/SkillsLabScreen-d70fd1626877473c234583f674499d3f.js","/nurseverse-v3/_expo/static/js/web/SpecialtiesScreen-e800ad00f238f4073fbece223fd309b4.js","/nurseverse-v3/_expo/static/js/web/SpecialtyDetailScreen-554d874b84444b3f5cb2cd9da88997bc.js","/nurseverse-v3/_expo/static/js/web/StoreScreen-f34a2e94634c51b472e3d810879d73e4.js","/nurseverse-v3/_expo/static/js/web/StudyPlanScreen-64f08b6e9f094b233208550e06ffb6f5.js","/nurseverse-v3/_expo/static/js/web/ToolsScreen-65cef4e19b4913263e1049fc41a17099.js","/nurseverse-v3/_expo/static/js/web/TutorScreen-ab93e975860015dfa9b0ae88932c151d.js","/nurseverse-v3/_expo/static/js/web/VirtualPatientScreen-23c3274da8b6889d6df96a301a9f67d1.js","/nurseverse-v3/_expo/static/js/web/WardV2Screen-7eb0ce6d8299df1b2c90cc9faa0f1b57.js","/nurseverse-v3/assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Ionicons.6148e7019854f3bde85b633cb88f3c25.ttf"];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(SHELL_CACHE)
      .then((c) => Promise.allSettled([...SHELL, ...PRECACHE].map((url) => c.add(url))))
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
