/**
 * Screen registry (web): Phase 22 bundle split.
 *
 * Initial-flow screens (Welcome / auth / tabs' Home+More / public
 * certificate / password reset) stay in the entry bundle so first paint
 * and deep links never wait on a chunk. Every other screen is a Metro
 * async chunk fetched on first navigation; shared modules (catalog-index,
 * theme, ui kit) stay in the entry bundle and are not duplicated.
 * Native and jest resolve `screens.tsx` (static) instead — same exports.
 */
import React from 'react';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';
import { COLORS } from '../theme';
// Per-screen render boundary (below). Both modules are already in the
// entry bundle via App.tsx's root boundary + global handlers, so this
// adds no new chunk weight — it only narrows the blast radius.
import ErrorBoundary from '../reliability/ErrorBoundary';
import { recordError } from '../reliability/errorLog';
import WelcomeScreen from '../screens/WelcomeScreen';
import SignInScreen from '../screens/SignInScreen';
// Phase 27 (Ahmed: most screens "could not load" on 4G): the Learn tab
// (Curriculum) is eager like Home/More — the first tab a learner taps
// must never depend on a lazy-chunk fetch competing with service-worker
// precache traffic on a slow connection. (All four tabs eager pushed
// the entry past the publish size limit; the light precache + chunk
// auto-retry below fix the remaining tabs' loads.)
import CurriculumScreen from '../screens/CurriculumScreen';
// Phase 32 (Ahmed live: CreateAccount "could not load" repeatedly while
// Welcome/SignIn opened): auth initial-flow screens must be eager — a
// learner who cannot create an account never reaches any tab. Same rule
// as SignIn above; never lazy-load the front door.
import CreateAccountScreen from '../screens/CreateAccountScreen';
// Phase 33 (Ahmed screenshot: Home "could not load"): ALL bottom tabs
// eager. Their chunks are tiny (~65KB total); lazy tabs fail when a
// stale shell requests deleted hashes. Never lazy-load a main tab.
import HomeScreen from '../screens/HomeScreen';
import QuizzesScreen from '../screens/QuizzesScreen';
import FlashcardsScreen from '../screens/FlashcardsScreen';
import ToolsScreen from '../screens/ToolsScreen';
import MoreScreen from '../screens/MoreScreen';
// Phase 35: Legal (Terms/Privacy) is linked from CreateAccount, i.e.
// part of the auth front door — eager like the auth screens so a
// stale shell / slow 4G can never strand a new learner on a
// could-not-load screen before they can even read the terms.
import LegalScreen from '../screens/LegalScreen';
// Phase 36 (Ahmed: learning path and lessons not showing): core learning
// flow eager — LearningPath + LessonDetail are the heart of the app;
// a lazy-chunk failure there blocks learning entirely.
import LearningPathScreen from '../screens/LearningPathScreen';
import LessonDetailScreen from '../screens/LessonDetailScreen';
// Phase 37 audit of the 45 remaining lazy screens against the entry
// budget (dist entry 4,866,567 B; last known-good publish 4,919,649 B,
// 5,005,506 B was rejected 413): the highest-traffic lazy screens that
// fit are the small next-hop destinations of eager tabs plus the two
// deep-link front doors. Their chunks total ~39 KB, so the entry stays
// under the known-good size. QuizRunner (~1.7 MB chunk, questionDepth),
// CodeBlueSim (~738 KB), DoctorChannels (~191 KB), StudyPlan (~79 KB)
// and Profile/Settings (~30/27 KB) do NOT fit and stay lazy — they are
// covered by the sequential background prefetch in patch-web-html.mjs.
import FlashcardDeckScreen from '../screens/FlashcardDeckScreen';
import CalculatorScreen from '../screens/CalculatorScreen';
// DiseaseDetail is lazy: it now imports the full disease-detail library
// (~270 KB), which pushed the entry past the publish size limit (413).
// Background prefetch covers its chunk like the other lazy screens.
import NotificationsScreen from '../screens/NotificationsScreen';
import ResetPasswordScreen from '../screens/ResetPasswordScreen';
import PublicCertificateScreen from '../screens/PublicCertificateScreen';
import DrugReferenceScreen from '../screens/DrugReferenceScreen';
// Bundle-split round (entry 4,820,619 B raw / 1,139,193 B gzip):
// Profile / Settings / StudyPlan / QuizRunner / Diseases return to
// lazy. They are heavy next-hop screens, not auth/tabs/Learn/Lesson/
// DrugReference (which stay eager above), and all five sit at the top
// of the sequential background-prefetch priority list in
// scripts/patch-web-html.mjs (<=128 KB chunks, fetched after first
// paint into the SW cache), with the loader's retry + stale-chunk
// reload rescue as backstop. Note: shared data modules used by
// several lazy chunks (disease library, diagnostic bank, catalog-
// index) are hoisted into the entry by Metro — extracting those
// needs a single-async-root refactor, not just lazy screens.
// Phase 67 (Ahmed live: Drug Reference not opening): Drug Reference is
// a Tools-tab next hop and its lazy chunk is only ~22 KB, so it goes
// eager like Diseases/Calculator. Entry was 4,887,068 B in the last
// export; +~22 KB stays under the 4,919,649 B last-known-good publish
// size (5,005,506 B was rejected 413). Whoever publishes MUST re-check
// the combined entry size: if parallel work pushed it over the
// known-good size, move Drug Reference back to lazy (it is first in
// the background-prefetch priority list either way) rather than fail
// the whole publish.
// Design round publish (2026-12-10): entry reached 4,945,283 B and the
// push was rejected 413 (live entry 4,936,858 B had passed), so Drug
// Reference went lazy again. Next round freed ~100 KB by dropping the
// unrendered Arabic quiz descriptions from catalog-index (they stay in
// the full quiz chunks), so Drug Reference + Profile/Settings/StudyPlan/
// QuizRunner are eager — Ahmed complained pages would not open; high-
// traffic next hops must never wait on a chunk fetch.

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyScreen = React.ComponentType<any>;

/**
 * Load a screen chunk on first render, with an honest retry if the chunk
 * fetch fails (e.g. first visit goes offline mid-navigation) instead of
 * crashing the shell. A hand-rolled loader (not React.lazy) so Retry can
 * re-run the import — React.lazy caches a rejected promise forever.
 */
/**
 * Phase 26 stale-chunk rescue: a page kept in memory across a publish
 * requests lazy-chunk hashes that no longer exist (404), so Retry
 * re-running the same import can never succeed — only a reload onto
 * the fresh shell can. Reload at most once per session (shared guard
 * key with the entry-chunk fallback in scripts/patch-web-html.mjs),
 * only while online; otherwise fall through to the honest Retry.
 * Returns true when a reload was triggered.
 */
export function reloadOnceForStaleChunk(force = false): boolean {
  const g = globalThis as {
    window?: { location?: { reload?: () => void } };
    sessionStorage?: {
      getItem: (k: string) => string | null;
      setItem: (k: string, v: string) => void;
    };
    navigator?: { onLine?: boolean };
  };
  try {
    if (!g.window?.location?.reload || !g.sessionStorage) return false;
    if (g.navigator && g.navigator.onLine === false) return false;
    // Phase 27: the guard is a timestamp, not a session-long latch.
    // A session latch left Ahmed on a dead Retry forever: the first
    // rescue reload happened, the page came back still stale (HTTP
    // cache), and every later chunk failure could never reload again.
    // Allow a new rescue after 2 minutes; an explicit Retry tap
    // (force) always reloads onto the fresh shell.
    const last = Number(g.sessionStorage.getItem('nv-stale-reload') || 0);
    if (!force && last && Date.now() - last < 120000) return false;
    g.sessionStorage.setItem('nv-stale-reload', String(Date.now()));
    g.window.location.reload();
    return true;
  } catch {
    return false;
  }
}

export function lazyScreen(
  loader: () => Promise<{ default: AnyScreen }>,
  displayName: string,
  // Per-attempt ceiling. A chunk fetch on bad 4G can HANG (neither
  // resolve nor reject) — without a timeout the learner stared at a
  // spinner forever and no retry/rescue ever ran ("page not opening").
  // 10s is generous for a <=128 KB screen chunk; the two big lazy
  // chunks (CodeBlueSim ~784 KB, DoctorChannels ~191 KB) still get a
  // late-resolution path below, so a slow-but-alive fetch is not lost.
  timeoutMs = 10000,
): AnyScreen {
  // Phase 37: remember the resolved screen in the closure. Stack
  // screens unmount on pop, so without this every revisit re-ran the
  // import and flashed the spinner even though Metro had the chunk.
  let cached: AnyScreen | null = null;
  function LazyScreen(props: Record<string, unknown>) {
    const [Loaded, setLoaded] = React.useState<AnyScreen | null>(() => cached);
    const [failed, setFailed] = React.useState(false);
    const [attempt, setAttempt] = React.useState(0);
    React.useEffect(() => {
      if (cached) return;
      let live = true;
      const timers: ReturnType<typeof setTimeout>[] = [];
      const later = (fn: () => void, ms: number) => {
        timers.push(
          setTimeout(() => {
            if (live) fn();
          }, ms),
        );
      };
      // Phase 27: transient 4G chunk failures retry with backoff
      // before bothering the learner; only a persistent failure
      // (stale hash 404) falls through to the reload rescue / Retry.
      // Phase 67: backoff shortened (300ms doubling, capped 2.4s;
      // ~7s total instead of ~12s) — a stale-hash 404 rejects
      // instantly, so the old delays were pure spinner time before
      // the reload rescue could run, and background prefetch now
      // covers the transient-drop case before the tap.
      const load = (triesLeft: number): void => {
        let settled = false;
        const onFail = () => {
          if (settled || !live) return;
          settled = true;
          if (triesLeft > 0) {
            later(() => load(triesLeft - 1), Math.min(300 * 2 ** (5 - triesLeft), 2400));
          } else if (!reloadOnceForStaleChunk()) {
            setFailed(true);
          }
        };
        later(onFail, timeoutMs);
        loader()
          .then((m) => {
            settled = true;
            // Accept even a late resolution after this attempt timed
            // out: the chunk arrived, show it.
            cached = m.default;
            if (live) setLoaded(() => m.default);
          })
          .catch(onFail);
      };
      // 6 tries total — Ahmed's 4G drops chunk fetches; a screen must
      // recover by itself, not show could-not-load.
      load(5);
      return () => {
        live = false;
        timers.forEach((t) => clearTimeout(t));
      };
    }, [attempt]);
    if (Loaded) {
      // Per-screen boundary: a render throw in one lazy screen used to
      // bubble to the root boundary and take the whole shell (tabs,
      // drawer, navigation state) down with it. Contained here, the
      // learner gets the same honest bilingual fallback + retry while
      // the shell stays alive to navigate away. The crash is recorded
      // to the on-device log exactly like a root-boundary crash
      // (scrubbed, build-stamped, nothing sent without opt-in); the
      // component stack names the screen, so no route is recorded.
      // resetKeys on the route key: opening the same screen again
      // with fresh params auto-recovers instead of sticking on the
      // fallback. Eager screens still rely on the root boundary.
      const routeKey = (props.route as { key?: unknown } | undefined)?.key;
      return (
        <ErrorBoundary
          resetKeys={[typeof routeKey === 'string' ? routeKey : displayName]}
          onError={(error, componentStack) => {
            void recordError(error, { source: 'error-boundary', componentStack });
          }}
        >
          <Loaded {...props} />
        </ErrorBoundary>
      );
    }
    if (failed) {
      return (
        <View
          style={{
            flex: 1,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: COLORS.background,
            padding: 24,
            gap: 12,
          }}
        >
          <Text
            style={{ color: COLORS.text, fontSize: 16, fontWeight: '700', textAlign: 'center' }}
          >
            This screen could not load. Check your connection and try again.
          </Text>
          <Text style={{ color: COLORS.muted, fontSize: 14, textAlign: 'center' }}>
            الشاشة دي ما اتحملتش. اتأكد من النت وحاول تاني.
          </Text>
          <Pressable
            accessibilityRole="button"
            onPress={() => {
              // Re-importing the same stale hash can never succeed;
              // reload onto the fresh shell. Offline/no-web falls
              // back to re-running the import.
              if (!reloadOnceForStaleChunk(true)) {
                setFailed(false);
                setAttempt((a) => a + 1);
              }
            }}
            style={{
              borderColor: COLORS.cyan,
              borderWidth: 1,
              borderRadius: 12,
              paddingHorizontal: 20,
              paddingVertical: 10,
            }}
          >
            <Text style={{ color: COLORS.cyan, fontWeight: '700' }}>Retry · إعادة المحاولة</Text>
          </Pressable>
        </View>
      );
    }
    return (
      <View
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: COLORS.background,
        }}
      >
        <ActivityIndicator color={COLORS.cyan} />
      </View>
    );
  }
  LazyScreen.displayName = displayName;
  return LazyScreen;
}

const SkillGalaxyScreen = lazyScreen(
  () => import('../screens/SkillGalaxyScreen'),
  'SkillGalaxyScreen',
);
const BodyMapScreen = lazyScreen(() => import('../screens/BodyMapScreen'), 'BodyMapScreen');
const PartnersScreen = lazyScreen(() => import('../screens/PartnersScreen'), 'PartnersScreen');
const CodeBlueSimScreen = lazyScreen(
  () => import('../screens/CodeBlueSimScreen'),
  'CodeBlueSimScreen',
);
const ClinicalCasesScreen = lazyScreen(
  () => import('../screens/ClinicalCasesScreen'),
  'ClinicalCasesScreen',
);
const SimulationLabScreen = lazyScreen(
  () => import('../screens/SimulationLabScreen'),
  'SimulationLabScreen',
);
const ExamScreen = lazyScreen(() => import('../screens/ExamScreen'), 'ExamScreen');
const NclexDiagnosticScreen = lazyScreen(
  () => import('../screens/NclexDiagnosticScreen'),
  'NclexDiagnosticScreen',
);
const ExamCoursesScreen = lazyScreen(
  () => import('../screens/ExamCoursesScreen'),
  'ExamCoursesScreen',
);
const CompetencyScreen = lazyScreen(
  () => import('../screens/CompetencyScreen'),
  'CompetencyScreen',
);
const TutorScreen = lazyScreen(() => import('../screens/TutorScreen'), 'TutorScreen');
const VirtualPatientScreen = lazyScreen(
  () => import('../screens/VirtualPatientScreen'),
  'VirtualPatientScreen',
);
const SkillsLabScreen = lazyScreen(() => import('../screens/SkillsLabScreen'), 'SkillsLabScreen');
const HospitalScreen = lazyScreen(() => import('../screens/HospitalScreen'), 'HospitalScreen');
const AnalyticsScreen = lazyScreen(() => import('../screens/AnalyticsScreen'), 'AnalyticsScreen');
const InstructorScreen = lazyScreen(
  () => import('../screens/InstructorScreen'),
  'InstructorScreen',
);
const ClinicalCoachScreen = lazyScreen(
  () => import('../screens/ClinicalCoachScreen'),
  'ClinicalCoachScreen',
);
const GeneratedCaseScreen = lazyScreen(
  () => import('../screens/GeneratedCaseScreen'),
  'GeneratedCaseScreen',
);
const WardV2Screen = lazyScreen(() => import('../screens/WardV2Screen'), 'WardV2Screen');
const PassportScreen = lazyScreen(() => import('../screens/PassportScreen'), 'PassportScreen');
const AuthoringScreen = lazyScreen(() => import('../screens/AuthoringScreen'), 'AuthoringScreen');
const NursingDictionaryScreen = lazyScreen(
  () => import('../screens/NursingDictionaryScreen'),
  'NursingDictionaryScreen',
);

const CertificateScreen = lazyScreen(
  () => import('../screens/CertificateScreen'),
  'CertificateScreen',
);
const DKACarePlanScreen = lazyScreen(
  () => import('../screens/DKACarePlanScreen'),
  'DKACarePlanScreen',
);
const StoreScreen = lazyScreen(() => import('../screens/StoreScreen'), 'StoreScreen');
const ForumScreen = lazyScreen(() => import('../screens/CommunityScreen'), 'CommunityScreen');
const SpecialtiesScreen = lazyScreen(
  () => import('../screens/SpecialtiesScreen'),
  'SpecialtiesScreen',
);
const SpecialtyDetailScreen = lazyScreen(
  () => import('../screens/SpecialtyDetailScreen'),
  'SpecialtyDetailScreen',
);
const MessagesScreen = lazyScreen(() => import('../screens/MessagesScreen'), 'MessagesScreen');
const ChallengesScreen = lazyScreen(
  () => import('../screens/ChallengesScreen'),
  'ChallengesScreen',
);
const ReviewScreen = lazyScreen(() => import('../screens/ReviewScreen'), 'ReviewScreen');
const DoctorChannelsScreen = lazyScreen(
  () => import('../screens/DoctorChannelsScreen'),
  'DoctorChannelsScreen',
);
const CommunityScreen = lazyScreen(() => import('../screens/CommunityScreen'), 'CommunityScreen');
const LibraryScreen = lazyScreen(() => import('../screens/LibraryScreen'), 'LibraryScreen');
const DiseaseDetailScreen = lazyScreen(
  () => import('../screens/DiseaseDetailScreen'),
  'DiseaseDetailScreen',
);
const DiseasesScreen = lazyScreen(() => import('../screens/DiseasesScreen'), 'DiseasesScreen');
const QuizRunnerScreen = lazyScreen(
  () => import('../screens/QuizRunnerScreen'),
  'QuizRunnerScreen',
);
const StudyPlanScreen = lazyScreen(() => import('../screens/StudyPlanScreen'), 'StudyPlanScreen');
const SettingsScreen = lazyScreen(() => import('../screens/SettingsScreen'), 'SettingsScreen');
const ProfileScreen = lazyScreen(() => import('../screens/ProfileScreen'), 'ProfileScreen');

export {
  HomeScreen,
  MoreScreen,
  WelcomeScreen,
  PublicCertificateScreen,
  SkillGalaxyScreen,
  BodyMapScreen,
  PartnersScreen,
  CodeBlueSimScreen,
  ClinicalCasesScreen,
  SimulationLabScreen,
  ExamScreen,
  NclexDiagnosticScreen,
  ExamCoursesScreen,
  CompetencyScreen,
  TutorScreen,
  VirtualPatientScreen,
  SkillsLabScreen,
  HospitalScreen,
  AnalyticsScreen,
  InstructorScreen,
  ClinicalCoachScreen,
  GeneratedCaseScreen,
  WardV2Screen,
  CurriculumScreen,
  PassportScreen,
  AuthoringScreen,
  CertificateScreen,
  NursingDictionaryScreen,
  LearningPathScreen,
  QuizzesScreen,
  FlashcardsScreen,
  ToolsScreen,
  LessonDetailScreen,
  QuizRunnerScreen,
  FlashcardDeckScreen,
  CalculatorScreen,
  DKACarePlanScreen,
  DiseasesScreen,
  DrugReferenceScreen,
  DiseaseDetailScreen,
  StoreScreen,
  ForumScreen,
  SpecialtiesScreen,
  SpecialtyDetailScreen,
  SignInScreen,
  CreateAccountScreen,
  ProfileScreen,
  SettingsScreen,
  StudyPlanScreen,
  MessagesScreen,
  NotificationsScreen,
  ChallengesScreen,
  ReviewScreen,
  DoctorChannelsScreen,
  CommunityScreen,
  LibraryScreen,
  ResetPasswordScreen,
  LegalScreen,
};
