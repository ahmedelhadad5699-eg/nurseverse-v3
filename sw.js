/* NurseVerse V3 service worker (Phase 9): app shell, static assets
   and offline lesson packs.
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
     range (206) responses are never put in the cache. */
const CACHE = 'nurseverse-v3-v11';
const SHELL = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png', './privacy.html', './terms.html', './data-deletion.html'];
// scripts/patch-web-html.mjs replaces this empty list in dist/sw.js with
// every hashed JS chunk (Phase 22 bundle split: entry + lazy screens)
// plus the icon-font URL, so a single first visit precaches everything
// the shell needs offline, including screens not yet opened.
const PRECACHE = ["/nurseverse-v3/_expo/static/js/web/AppEntry-d1539e9b381adca069863495794b0e03.js","/nurseverse-v3/_expo/static/js/web/AnalyticsScreen-41a56286cbf72cc8e4f4349312aab254.js","/nurseverse-v3/_expo/static/js/web/AuthoringScreen-ca1b58d35384b29d9b57f9b5e142a737.js","/nurseverse-v3/_expo/static/js/web/BodyMapScreen-fc4eae260e98d65535c9fcbc66792cb7.js","/nurseverse-v3/_expo/static/js/web/CalculatorScreen-f9ec270ce6195dec8167cb343d25a16c.js","/nurseverse-v3/_expo/static/js/web/CertificateScreen-b0e25656268c4e58ab77b176591e174f.js","/nurseverse-v3/_expo/static/js/web/ChallengesScreen-f6eda5ac799675d20b5a923aeca896ef.js","/nurseverse-v3/_expo/static/js/web/ClinicalCasesScreen-eed792615e996a1e644ef74906cc8b9a.js","/nurseverse-v3/_expo/static/js/web/ClinicalCoachScreen-d46845e30b7bbf706d5bc3727b0eac04.js","/nurseverse-v3/_expo/static/js/web/CodeBlueSimScreen-3765227e84be3f223b5ed3162bb1098c.js","/nurseverse-v3/_expo/static/js/web/CommunityScreen-dfc5eb158af1c81ad53f58285b696f87.js","/nurseverse-v3/_expo/static/js/web/CompetencyScreen-8552d569d9c09759e8863e7f7eb984cf.js","/nurseverse-v3/_expo/static/js/web/CurriculumScreen-dd7eb51af2e2c9d6aa2d0b97d21dcc60.js","/nurseverse-v3/_expo/static/js/web/DKACarePlanScreen-47a210639920db8ecca75c2cc587ccd2.js","/nurseverse-v3/_expo/static/js/web/DiseaseDetailScreen-15e1a9f66ad7d03b58e634a62fb5f032.js","/nurseverse-v3/_expo/static/js/web/DiseasesScreen-b4dcd2c44ea9ddd836b73b57287c8734.js","/nurseverse-v3/_expo/static/js/web/DoctorChannelsScreen-068822db8aaf8917f096c9df4e286cda.js","/nurseverse-v3/_expo/static/js/web/DrugReferenceScreen-bebe23f297c1ce62b222ce1daf094328.js","/nurseverse-v3/_expo/static/js/web/ExamScreen-06ab788d6355903ed1d69b1893aacec3.js","/nurseverse-v3/_expo/static/js/web/FlashcardDeckScreen-aefef3ab6eb0eb6d1ae5b07b60f2db6c.js","/nurseverse-v3/_expo/static/js/web/FlashcardsScreen-9291f5e208a54c0a5c9bdbb796b40cad.js","/nurseverse-v3/_expo/static/js/web/ForumScreen-5a029b7d03ec898d95e6ace08f4e67d9.js","/nurseverse-v3/_expo/static/js/web/GeneratedCaseScreen-8c81ebbef5e4bad66cbfe9df9cffdc83.js","/nurseverse-v3/_expo/static/js/web/HospitalScreen-259f2c475367641773ba791e458acd05.js","/nurseverse-v3/_expo/static/js/web/InstructorScreen-bfe247f327abe4b558372922629806dd.js","/nurseverse-v3/_expo/static/js/web/LearningPathScreen-e3a6c35b17f4c0e38bb35070600d2866.js","/nurseverse-v3/_expo/static/js/web/LegalScreen-175488f2fb6215884b6754783fd3b0dd.js","/nurseverse-v3/_expo/static/js/web/LessonDetailScreen-27bcdc3ffc010653f6167c0bce3c5bb6.js","/nurseverse-v3/_expo/static/js/web/LibraryScreen-5cb455092d13e4eac1e5d4044993afb9.js","/nurseverse-v3/_expo/static/js/web/MessagesScreen-841e4fd00df71e213e49a505bc058bdc.js","/nurseverse-v3/_expo/static/js/web/NclexDiagnosticScreen-0662e52660d4458403e960fa4ad4907b.js","/nurseverse-v3/_expo/static/js/web/NotificationsScreen-00dc1cda090de9df032f5ff493725b9e.js","/nurseverse-v3/_expo/static/js/web/OwnerScreen-55c616b0aa6da7e5eaab79f071674322.js","/nurseverse-v3/_expo/static/js/web/PartnersScreen-1ca150fbf5b7e3ce15d533b393c0ccfb.js","/nurseverse-v3/_expo/static/js/web/PassportScreen-86646525f3bb2bb48b4e1682d588903e.js","/nurseverse-v3/_expo/static/js/web/ProfileScreen-9dbce46e1eab649ca5e96a3141d2df4f.js","/nurseverse-v3/_expo/static/js/web/QuizRunnerScreen-9ffae0ee6d462cbfed8f9355e9f0999f.js","/nurseverse-v3/_expo/static/js/web/QuizzesScreen-c97a6300d93d9927639657de5d9d66ac.js","/nurseverse-v3/_expo/static/js/web/ReviewScreen-fe947bd7f3b07a6872a7ed2d923521c5.js","/nurseverse-v3/_expo/static/js/web/SettingsScreen-0bc940fcf08b6a1a2283ce89252f00a4.js","/nurseverse-v3/_expo/static/js/web/SimulationLabScreen-575a5ce7c44d8d4b131f898b431b38ab.js","/nurseverse-v3/_expo/static/js/web/SkillGalaxyScreen-b7103caa24bacefe5a207280e383366c.js","/nurseverse-v3/_expo/static/js/web/SkillsLabScreen-631ede552f2a0c55465041b0f9f34b1e.js","/nurseverse-v3/_expo/static/js/web/SpecialtiesScreen-e800ad00f238f4073fbece223fd309b4.js","/nurseverse-v3/_expo/static/js/web/SpecialtyDetailScreen-4ad9bfdfd9da54977180ebcd1d248ecf.js","/nurseverse-v3/_expo/static/js/web/StoreScreen-3ba09cc26f9e5c971a87ba296e2602c4.js","/nurseverse-v3/_expo/static/js/web/StudyPlanScreen-36d2a8b20d084dfe25353126012b79d0.js","/nurseverse-v3/_expo/static/js/web/ToolsScreen-65cef4e19b4913263e1049fc41a17099.js","/nurseverse-v3/_expo/static/js/web/TutorScreen-b5be9703be20ebcbb043fd231c6a76a7.js","/nurseverse-v3/_expo/static/js/web/VirtualPatientScreen-23c3274da8b6889d6df96a301a9f67d1.js","/nurseverse-v3/_expo/static/js/web/WardV2Screen-3c4d3a995806c2ecb6f6006cd25788e0.js","/nurseverse-v3/assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Ionicons.6148e7019854f3bde85b633cb88f3c25.ttf"];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((c) => Promise.allSettled([...SHELL, ...PRECACHE].map((url) => c.add(url))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function staleWhileRevalidate(event) {
  const req = event.request;
  event.respondWith(
    caches.open(CACHE).then(async (cache) => {
      const cached = await cache.match(req);
      const network = fetch(req)
        .then(async (res) => {
          if (res.ok) await cache.put(req, res.clone()).catch(() => undefined);
          return res;
        })
        .catch(() => cached);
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
      staleWhileRevalidate(event);
      return;
    }
    event.respondWith(
      fetch(req, { cache: 'no-store' })
        .then(async (res) => {
          if (res.ok) {
            const copy = res.clone();
            const cache = await caches.open(CACHE);
            await cache.put('./index.html', copy).catch(() => undefined);
          }
          return res;
        })
        .catch(async () => {
          const shell = (await caches.match('./index.html')) || (await caches.match('./'));
          return (
            shell ||
            new Response('NurseVerse is offline and not cached yet. Reconnect once to install it.', {
              status: 503,
              headers: { 'Content-Type': 'text/plain; charset=utf-8' },
            })
          );
        })
    );
    return;
  }

  if (url.pathname.includes('/audio/') && url.pathname.endsWith('.mp3')) {
    event.respondWith(
      caches.match(req, { ignoreSearch: true }).then((hit) => {
        if (hit) return hit;
        return fetch(req).then(async (res) => {
          if (res.status === 200) {
            const cache = await caches.open(CACHE);
            await cache.put(req, res.clone()).catch(() => undefined);
          }
          return res;
        });
      })
    );
    return;
  }

  if (
    url.pathname.includes('/content/') ||
    url.pathname.endsWith('/audio/index.json') ||
    url.pathname.endsWith('/manifest.json') ||
    url.pathname.endsWith('/privacy.html') ||
    url.pathname.endsWith('/terms.html') ||
    url.pathname.endsWith('/data-deletion.html')
  ) {
    staleWhileRevalidate(event);
    return;
  }

  event.respondWith(
    caches.match(req).then((hit) => {
      if (hit) return hit;
      return fetch(req).then(async (res) => {
        if (res.ok && (url.pathname.includes('/_expo/') || url.pathname.includes('/assets/'))) {
          const copy = res.clone();
          const cache = await caches.open(CACHE);
          await cache.put(req, copy).catch(() => undefined);
        }
        return res;
      });
    })
  );
});
