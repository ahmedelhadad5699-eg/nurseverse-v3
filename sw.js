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
const PRECACHE = ["/nurseverse-v3/_expo/static/js/web/AppEntry-0686da0c7906701fb1b8629d72de6374.js","/nurseverse-v3/_expo/static/js/web/AnalyticsScreen-41a56286cbf72cc8e4f4349312aab254.js","/nurseverse-v3/_expo/static/js/web/AuthoringScreen-67eadb76f9ee13322401173940ee72d6.js","/nurseverse-v3/_expo/static/js/web/BodyMapScreen-fc4eae260e98d65535c9fcbc66792cb7.js","/nurseverse-v3/_expo/static/js/web/CalculatorScreen-f9ec270ce6195dec8167cb343d25a16c.js","/nurseverse-v3/_expo/static/js/web/CertificateScreen-f60311dfb2a82f73448ada708bc0033f.js","/nurseverse-v3/_expo/static/js/web/ChallengesScreen-dee7b68bf419a48935e871b9878f8240.js","/nurseverse-v3/_expo/static/js/web/ClinicalCasesScreen-eed792615e996a1e644ef74906cc8b9a.js","/nurseverse-v3/_expo/static/js/web/ClinicalCoachScreen-daac13a903ba2193c3c4a45c4d718e98.js","/nurseverse-v3/_expo/static/js/web/CodeBlueSimScreen-d3d9d03f8cf85a2dd1ff78c7a574a0c7.js","/nurseverse-v3/_expo/static/js/web/CommunityScreen-dfc5eb158af1c81ad53f58285b696f87.js","/nurseverse-v3/_expo/static/js/web/CompetencyScreen-8552d569d9c09759e8863e7f7eb984cf.js","/nurseverse-v3/_expo/static/js/web/CurriculumScreen-bee1d6bfdb9e87c7cced1dd0abf2e8e3.js","/nurseverse-v3/_expo/static/js/web/DKACarePlanScreen-47a210639920db8ecca75c2cc587ccd2.js","/nurseverse-v3/_expo/static/js/web/DiseaseDetailScreen-15e1a9f66ad7d03b58e634a62fb5f032.js","/nurseverse-v3/_expo/static/js/web/DiseasesScreen-b4dcd2c44ea9ddd836b73b57287c8734.js","/nurseverse-v3/_expo/static/js/web/DoctorChannelsScreen-947c0818e619bfe09c3bf4b319134a0b.js","/nurseverse-v3/_expo/static/js/web/DrugReferenceScreen-1009aab29eee787b6f3e33912fb899d5.js","/nurseverse-v3/_expo/static/js/web/ExamScreen-2f939142720c398c318d74a199684e1e.js","/nurseverse-v3/_expo/static/js/web/FlashcardDeckScreen-96de316024fccb2dd6a779f7743acdcd.js","/nurseverse-v3/_expo/static/js/web/FlashcardsScreen-9291f5e208a54c0a5c9bdbb796b40cad.js","/nurseverse-v3/_expo/static/js/web/ForumScreen-3dbd89a7c01e772335aa474a4bc63098.js","/nurseverse-v3/_expo/static/js/web/GeneratedCaseScreen-add0745530e614d2f1eeba4950ccd744.js","/nurseverse-v3/_expo/static/js/web/HospitalScreen-5726890a0b90f06bf11596838e4fae32.js","/nurseverse-v3/_expo/static/js/web/InstructorScreen-30f9287485578531b74b80027ff2c3dc.js","/nurseverse-v3/_expo/static/js/web/LearningPathScreen-e3a6c35b17f4c0e38bb35070600d2866.js","/nurseverse-v3/_expo/static/js/web/LegalScreen-5aaef31dce3662c3d9417be127ce3d06.js","/nurseverse-v3/_expo/static/js/web/LessonDetailScreen-a200acb0e264c2133af588d500b98230.js","/nurseverse-v3/_expo/static/js/web/LibraryScreen-a9f188439a6471480a451558f60f2614.js","/nurseverse-v3/_expo/static/js/web/MessagesScreen-841e4fd00df71e213e49a505bc058bdc.js","/nurseverse-v3/_expo/static/js/web/NclexDiagnosticScreen-23cb7f116cd848279bbfd2778092e012.js","/nurseverse-v3/_expo/static/js/web/NotificationsScreen-00dc1cda090de9df032f5ff493725b9e.js","/nurseverse-v3/_expo/static/js/web/OwnerScreen-24c8419037e6d4ba87f2a2e46381da13.js","/nurseverse-v3/_expo/static/js/web/PartnersScreen-1ca150fbf5b7e3ce15d533b393c0ccfb.js","/nurseverse-v3/_expo/static/js/web/PassportScreen-86646525f3bb2bb48b4e1682d588903e.js","/nurseverse-v3/_expo/static/js/web/ProfileScreen-9dbce46e1eab649ca5e96a3141d2df4f.js","/nurseverse-v3/_expo/static/js/web/QuizRunnerScreen-691fd6ca21947aa22739f727ddaad901.js","/nurseverse-v3/_expo/static/js/web/QuizzesScreen-c97a6300d93d9927639657de5d9d66ac.js","/nurseverse-v3/_expo/static/js/web/ReviewScreen-fe947bd7f3b07a6872a7ed2d923521c5.js","/nurseverse-v3/_expo/static/js/web/SettingsScreen-9bb9ed55230384f8f9b068bf3c56d272.js","/nurseverse-v3/_expo/static/js/web/SimulationLabScreen-575a5ce7c44d8d4b131f898b431b38ab.js","/nurseverse-v3/_expo/static/js/web/SkillGalaxyScreen-b7103caa24bacefe5a207280e383366c.js","/nurseverse-v3/_expo/static/js/web/SkillsLabScreen-d70fd1626877473c234583f674499d3f.js","/nurseverse-v3/_expo/static/js/web/SpecialtiesScreen-e800ad00f238f4073fbece223fd309b4.js","/nurseverse-v3/_expo/static/js/web/SpecialtyDetailScreen-42cc6ef040f9980835ef9cf65874f8e8.js","/nurseverse-v3/_expo/static/js/web/StoreScreen-8e3331f9e98b298d47467d9f010a07a7.js","/nurseverse-v3/_expo/static/js/web/StudyPlanScreen-79b331bad997ea3d48def83abd1be69c.js","/nurseverse-v3/_expo/static/js/web/ToolsScreen-65cef4e19b4913263e1049fc41a17099.js","/nurseverse-v3/_expo/static/js/web/TutorScreen-ab93e975860015dfa9b0ae88932c151d.js","/nurseverse-v3/_expo/static/js/web/VirtualPatientScreen-23c3274da8b6889d6df96a301a9f67d1.js","/nurseverse-v3/_expo/static/js/web/WardV2Screen-7eb0ce6d8299df1b2c90cc9faa0f1b57.js","/nurseverse-v3/assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Ionicons.6148e7019854f3bde85b633cb88f3c25.ttf"];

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
