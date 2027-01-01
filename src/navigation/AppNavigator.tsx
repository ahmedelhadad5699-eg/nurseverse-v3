/**
 * NurseVerse V3 — App navigator.
 *
 * NavigationContainer + bottom tabs (dark theme) with a nested native
 * stack for detail screens. Header: #030D19 background, white title,
 * #00F2FE tint.
 *
 * First launch is gated in App.tsx: no signed-in profile → the stack
 * starts at `Welcome`; otherwise it starts at `Main` (the tabs).
 * `initialRouteName` is a prop so tests can render the navigator
 * standalone (default 'Main').
 */

import Ionicons from '@expo/vector-icons/Ionicons';
import React from 'react';
import { Platform, Pressable, View, useWindowDimensions } from 'react-native';
import { DarkTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { enableScreens } from 'react-native-screens';
import type { RootStackParamList, TabParamList } from './types';
import type { BootShortcutTarget } from './bootShortcut';
import {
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
  NursingDictionaryScreen,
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
} from './screens';
import {
  WebBackHistorySync,
  canGoBackFromState,
  type NavStateLike as BackNavState,
} from './webBackHistory';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  COLORS as THEME,
  RADIUS,
  TOUCH,
  focusBorder,
  pressFeedback,
  tabBarLayoutForWidth,
} from '../theme';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { tabBarSafeLayout } from '../ui/safeArea';
import { PersistentSidebar } from '../components/SideDrawer';
import { wrapScreen } from '../reliability/ErrorBoundary';
import {
  contentAreaWidth,
  showPersistentSidebar,
  sidebarCurrentForRoute,
  sidebarHiddenForRoute,
} from '../components/shellLayout';

// react-native-screens safe defaults (native-stack enables screens
// itself, but calling this explicitly is harmless on all platforms).
enableScreens();

// Identity tokens only (src/theme.ts) — no local palette copy.
const COLORS = {
  background: THEME.background,
  surface: THEME.surface,
  text: THEME.text,
  accent: THEME.cyan,
  inactive: THEME.muted,
  muted: THEME.muted,
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

/**
 * Resolve a route to its screen component. Every route in
 * RootStackParamList / TabParamList has a real screen — there is no
 * placeholder fallback anymore.
 */
function resolveRawScreen(
  route: keyof RootStackParamList | keyof TabParamList,
): React.ComponentType {
  switch (route) {
    case 'Home':
      return HomeScreen;
    case 'Learn':
      return LearningPathScreen;
    case 'Quizzes':
      return QuizzesScreen;
    case 'Flashcards':
      return FlashcardsScreen;
    case 'Tools':
      return ToolsScreen;
    case 'More':
      return MoreScreen;
    case 'LessonDetail':
      return LessonDetailScreen;
    case 'QuizRunner':
      return QuizRunnerScreen;
    case 'FlashcardDeck':
      return FlashcardDeckScreen;
    case 'Calculator':
      return CalculatorScreen;
    case 'DiseaseDetail':
      return DiseaseDetailScreen;
    case 'DKACarePlan':
      return DKACarePlanScreen;
    case 'Diseases':
      return DiseasesScreen;
    case 'DrugReference':
      return DrugReferenceScreen;
    case 'NursingDictionary':
      return NursingDictionaryScreen;
    case 'Store':
      return StoreScreen;
    case 'Forum':
      return ForumScreen;
    case 'Specialties':
      return SpecialtiesScreen;
    case 'SpecialtyDetail':
      return SpecialtyDetailScreen;
    case 'Welcome':
      return WelcomeScreen;
    case 'SignIn':
      return SignInScreen;
    case 'CreateAccount':
      return CreateAccountScreen;
    case 'Profile':
      return ProfileScreen;
    case 'Settings':
      return SettingsScreen;
    case 'StudyPlan':
      return StudyPlanScreen;
    case 'Messages':
      return MessagesScreen;
    case 'Notifications':
      return NotificationsScreen;
    case 'ClinicalCases':
      return ClinicalCasesScreen;
    case 'SimulationLab':
      return SimulationLabScreen;
    case 'Challenges':
      return ChallengesScreen;
    case 'Review':
      return ReviewScreen;
    case 'DoctorChannels':
      return DoctorChannelsScreen;
    case 'Community':
      return CommunityScreen;
    case 'Library':
      return LibraryScreen;
    case 'Exam':
      return ExamScreen;
    case 'NclexDiagnostic':
      return NclexDiagnosticScreen;
    case 'ExamCourses':
      return ExamCoursesScreen;
    case 'SkillGalaxy':
      return SkillGalaxyScreen;
    case 'BodyMap':
      return BodyMapScreen;
    case 'Partners':
      return PartnersScreen;
    case 'CodeBlueSim':
      return CodeBlueSimScreen;
    case 'Competency':
      return CompetencyScreen;
    case 'Tutor':
      return TutorScreen;
    case 'VirtualPatient':
      return VirtualPatientScreen;
    case 'SkillsLab':
      return SkillsLabScreen;
    case 'Hospital':
      return HospitalScreen;
    case 'Analytics':
      return AnalyticsScreen;
    case 'Instructor':
      return InstructorScreen;
    case 'ClinicalCoach':
      return ClinicalCoachScreen;
    case 'GeneratedCase':
      return GeneratedCaseScreen;
    case 'WardV2':
      return WardV2Screen;
    case 'Curriculum':
      return CurriculumScreen;
    case 'Passport':
      return PassportScreen;
    case 'Authoring':
      return AuthoringScreen;
    case 'PublicCertificate':
      return PublicCertificateScreen;
    case 'ResetPassword':
      return ResetPasswordScreen;
    case 'Certificates':
      return CertificateScreen;
    case 'Legal':
      return LegalScreen;
    default:
      return HomeScreen;
  }
}

/**
 * v114: every route renders inside its own error boundary, eager
 * screens included. Before this, a render throw in an eager screen
 * (tabs, auth, LessonDetail) hit the root boundary and took the
 * whole shell down; lazy web screens were already contained in
 * screens.web.tsx. wrapScreen caches per route so component
 * identity stays stable across renders (no remounts).
 */
function resolveScreen(route: keyof RootStackParamList | keyof TabParamList): React.ComponentType {
  return wrapScreen(route, resolveRawScreen(route));
}

const TAB_ICONS: Record<string, [string, string]> = {
  Home: ['home', 'home-outline'],
  Learn: ['book', 'book-outline'],
  StoreTab: ['cart', 'cart-outline'],
  ForumTab: ['chatbubbles', 'chatbubbles-outline'],
  More: ['grid', 'grid-outline'],
};

/**
 * Bottom tab bar (guardrails §4): Home · Learn · Store · Forum · More.
 * Store and Forum are their own tab routes (StoreTab/ForumTab) so the
 * stack routes named Store/Forum keep working for every navigate('Store')
 * call. Quizzes, Flashcards and Tools left the bar in PR2 and are now
 * stack routes, reached from the drawer and the More screen.
 */
export const TAB_LABELS: Record<string, string> = {
  Home: 'Home',
  Learn: 'Learn',
  StoreTab: 'Store',
  ForumTab: 'Forum',
  More: 'More',
};

/** Tab route name -> the stack route it shows, for active state and titles. */
const TAB_ROUTE_ALIAS: Record<string, string> = { StoreTab: 'Store', ForumTab: 'Forum' };

/**
 * Stack-header back button for any screen that keeps the native header.
 * The library default measured
 * 30x30dp in the built web app — under the 44pt guardrail (§8) — and
 * had no visible keyboard focus. Same chevron, full-size target.
 */
function HeaderBack({ onPress }: { onPress?: () => void }) {
  const [focused, setFocused] = React.useState(false);
  if (!onPress) return null;
  return (
    <Pressable
      onPress={onPress}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      accessibilityRole="button"
      accessibilityLabel="Go back"
      hitSlop={4}
      style={({ pressed }) => [
        {
          width: TOUCH.min,
          height: TOUCH.min,
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: RADIUS.md,
          marginLeft: -8,
        },
        focusBorder(focused),
        pressFeedback(pressed, { small: true }),
      ]}
    >
      <Ionicons name="chevron-back" size={24} color={COLORS.accent} />
    </Pressable>
  );
}

/**
 * Browser tab title per route (web only). Screens render their own
 * in-app header (headerShown: false), so without this the tab kept the
 * static index.html title on every route. Titles mirror the screens'
 * own headings; unknown routes fall back to a humanised route name.
 */
const ROUTE_TITLES: Record<string, string> = {
  Main: 'Home',
  Home: 'Home',
  Learn: 'Learn',
  Quizzes: 'Quizzes',
  Flashcards: 'Flashcards',
  Tools: 'Tools',
  More: 'More',
  Welcome: 'Welcome',
  SignIn: 'Sign in',
  CreateAccount: 'Create account',
  Profile: 'Profile',
  Settings: 'Settings',
  StudyPlan: 'Study Plan',
  Messages: 'Messages',
  Notifications: 'Notifications',
  LessonDetail: 'Lesson',
  QuizRunner: 'Quiz',
  FlashcardDeck: 'Flashcards',
  Calculator: 'Calculator',
  DiseaseDetail: 'Disease',
  DKACarePlan: 'DKA Care Plan',
  Diseases: 'Diseases',
  DrugReference: 'Drug Reference',
  NursingDictionary: 'Nursing Audio Dictionary',
  Store: 'Store',
  Forum: 'Forum',
  Specialties: 'Specialties',
  SpecialtyDetail: 'Specialty',
  Analytics: 'Analytics',
  Review: 'Smart Review',
  Exam: 'Exam',
  NclexDiagnostic: 'NCLEX Diagnostic',
  ExamCourses: 'Exam Courses',
  SkillGalaxy: 'Skill Galaxy',
  BodyMap: 'Body Map',
  Partners: 'Partners',
  CodeBlueSim: 'Code Blue Simulation',
  Competency: 'Competency',
  Tutor: 'Tutor',
  VirtualPatient: 'Virtual Patient',
  SkillsLab: 'Skills Lab',
  Hospital: 'Hospital',
  Instructor: 'Instructor',
  ClinicalCoach: 'Clinical Coach',
  GeneratedCase: 'Clinical Case',
  WardV2: 'Ward',
  Curriculum: 'Curriculum',
  Passport: 'Passport',
  Authoring: 'Authoring',
  Certificates: 'Certificates',
  PublicCertificate: 'Certificate',
  ResetPassword: 'Reset password',
  ClinicalCases: 'Clinical Cases',
  SimulationLab: 'Simulation Lab',
  Challenges: 'Challenges',
  DoctorChannels: 'Doctor Channels',
  Community: 'Community',
  Library: 'Library',
  Legal: 'Legal',
};

type NavStateLike = {
  index?: number;
  routes: ReadonlyArray<{ name: string; state?: NavStateLike }>;
};

/** Deepest focused route name (stack route, or its focused tab). */
function currentRouteName(state?: NavStateLike): string | undefined {
  if (!state || state.routes.length === 0) return undefined;
  const route = state.routes[state.index ?? state.routes.length - 1] ?? state.routes[0];
  const name = route.state ? (currentRouteName(route.state) ?? route.name) : route.name;
  return TAB_ROUTE_ALIAS[name] ?? name;
}

function updateDocumentTitle(routeName?: string) {
  if (Platform.OS !== 'web' || typeof document === 'undefined') return;
  const label = routeName
    ? (ROUTE_TITLES[routeName] ?? routeName.replace(/([a-z0-9])([A-Z])/g, '$1 $2'))
    : undefined;
  document.title = label ? `${label} · NurseVerse` : 'NurseVerse';
}

function TabNavigator() {
  // Responsive tab bar (320dp phone -> ultrawide): pill/label shrink on
  // narrow phones instead of clipping, the bar grows taller with system
  // font scale, and past the content cap it stays a centred column
  // aligned with the shells. Geometry is pure in theme.ts and unit-tested.
  const { width, fontScale } = useWindowDimensions();
  // Desktop: the persistent sidebar takes DESKTOP_SIDEBAR_WIDTH off the
  // left, so the tab bar is laid out in the remaining content area.
  // Tabs stay visible on desktop: Flashcards/Tools/More have no sidebar
  // entry, so hiding the bar would orphan them.
  const bar = tabBarLayoutForWidth(contentAreaWidth(width), fontScale, 5);
  // tabBarStyle below is applied after the library's own inset padding,
  // so it must carry the home-indicator / landscape-notch insets itself:
  // height grows by insets.bottom, labels sit above the indicator.
  const insets = useSafeAreaInsets();
  const safeBar = tabBarSafeLayout(bar.minHeight, bar.paddingHorizontal, insets);
  return (
    <Tab.Navigator
      // Phone/browser back walks the tabs actually visited, then the
      // stack (webBackHistory bridge), instead of jumping to Home.
      backBehavior="history"
      screenOptions={({ route }) => ({
        // v5 shell: the active tab's icon sits in a cyan pill.
        tabBarIcon: ({ color, focused }: { color: string; focused: boolean }) => {
          const pair = TAB_ICONS[route.name] ?? ['ellipse', 'ellipse-outline'];
          return (
            <View
              style={{
                width: bar.iconPillWidth,
                height: bar.iconPillHeight,
                borderRadius: bar.iconPillHeight / 2,
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: focused ? COLORS.accent : 'transparent',
              }}
            >
              <Ionicons
                name={(focused ? pair[0] : pair[1]) as never}
                size={bar.iconSize}
                color={focused ? COLORS.background : color}
              />
            </View>
          );
        },
        tabBarLabel: TAB_LABELS[route.name] ?? route.name,
        tabBarAccessibilityLabel: `${TAB_LABELS[route.name] ?? route.name} tab`,
        // Keep label under icon at every width; RN web otherwise switches
        // to beside-icon on desktop and the active pill clips the label.
        tabBarLabelPosition: 'below-icon' as const,
        tabBarLabelStyle: {
          fontSize: bar.labelSize,
          lineHeight: bar.labelLineHeight,
          letterSpacing: bar.labelLetterSpacing,
          fontWeight: '700' as const,
        },
        tabBarItemStyle: {
          flex: 1,
          minWidth: 0,
          minHeight: bar.itemMinHeight,
          paddingTop: 6,
          paddingBottom: 4,
          paddingHorizontal: 2,
        },
        headerShown: false,
        // Phase 20 perf: freeze blurred tabs so background screens
        // (timers, animations) stop re-rendering on phones.
        freezeOnBlur: true,
        headerStyle: { backgroundColor: COLORS.background },
        headerTitleStyle: { color: COLORS.text },
        headerTintColor: COLORS.accent,
        tabBarStyle: {
          backgroundColor: COLORS.surface,
          borderTopWidth: 1,
          borderTopColor: THEME.border,
          height: safeBar.height,
          minHeight: safeBar.height,
          paddingTop: 4,
          paddingBottom: safeBar.paddingBottom,
          paddingLeft: safeBar.paddingLeft,
          paddingRight: safeBar.paddingRight,
          width: '100%',
          maxWidth: bar.maxWidth,
          alignSelf: 'center',
          // Centred column on desktop/ultrawide reads as a deliberate
          // dock, not a bar that forgot to stretch.
          ...(bar.isFloatingColumn
            ? {
                borderLeftWidth: 1,
                borderRightWidth: 1,
                borderLeftColor: THEME.border,
                borderRightColor: THEME.border,
                borderTopLeftRadius: RADIUS.xl,
                borderTopRightRadius: RADIUS.xl,
              }
            : null),
        },
        tabBarActiveTintColor: COLORS.accent,
        tabBarInactiveTintColor: COLORS.inactive,
      })}
    >
      <Tab.Screen name="Home" component={resolveScreen('Home')} />
      <Tab.Screen name="Learn" component={resolveScreen('Learn')} />
      <Tab.Screen name="StoreTab" component={resolveScreen('Store')} />
      <Tab.Screen name="ForumTab" component={resolveScreen('Forum')} />
      <Tab.Screen name="More" component={resolveScreen('More')} />
    </Tab.Navigator>
  );
}

export interface AppNavigatorProps {
  /** Set from a #/verify/<id> link: render only the public certificate, whatever else is on the device. */
  verifyId?: string | null;
  /** A lesson id from a shared link (?lesson=NV-L04-001); opens that lesson once. */
  initialLessonId?: string | null;
  /** A PWA shortcut target (?go=community, see bootShortcut.ts); opens once, lesson links win. */
  initialShortcut?: BootShortcutTarget | null;
  /** Set from a recovery link: start on the set-a-new-password screen with this token. */
  recoveryToken?: string | null;
  /**
   * First stack screen. App.tsx passes 'Welcome' when no profile is
   * signed in and 'Main' otherwise; defaults to 'Main' (e.g. tests
   * rendering the navigator on its own).
   */
  initialRouteName?: 'Main' | 'Welcome' | 'SignIn' | 'CreateAccount';
}

export default function AppNavigator({
  initialRouteName = 'Main',
  verifyId: bootVerifyId = null,
  recoveryToken = null,
  initialLessonId = null,
  initialShortcut = null,
}: AppNavigatorProps) {
  // Owner-only gate (Ahmed, 2026-12-29): App.tsx decides whether a
  // verify link may open (owner device only) and passes verifyId
  // explicitly; the navigator must not re-read the hash itself and
  // bypass that gate for a non-owner.
  const verifyId = bootVerifyId;
  const reducedMotion = useReducedMotion();
  const { width } = useWindowDimensions();
  // Deepest focused route, tracked for the desktop persistent sidebar's
  // active item + auth-route hiding. Seeded from the boot route so the
  // sidebar never flashes on Welcome/SignIn before onReady fires.
  const [currentRoute, setCurrentRoute] = React.useState<string | undefined>(
    verifyId
      ? 'PublicCertificate'
      : recoveryToken
        ? 'ResetPassword'
        : initialRouteName === 'Welcome' ||
            initialRouteName === 'SignIn' ||
            initialRouteName === 'CreateAccount'
          ? initialRouteName
          : 'Home',
  );
  const desktopSidebar = showPersistentSidebar(width) && !sidebarHiddenForRoute(currentRoute);
  // A shared lesson link opens the lesson on top of the tabs, so Back still works.
  const navRef = React.useRef<{
    navigate: (name: string, params?: object) => void;
    goBack?: () => void;
    getCurrentRoute?: () => { name: string } | undefined;
    getRootState?: () => BackNavState | undefined;
  } | null>(null);
  // Browser/phone back bridge (web only): without it the hardware
  // back button left the platform from any detail screen. See
  // webBackHistory.ts — URL, auth gate and boot links are untouched.
  const lastNavStateRef = React.useRef<BackNavState | undefined>(undefined);
  const webBackRef = React.useRef<WebBackHistorySync | null>(null);
  if (
    webBackRef.current === null &&
    Platform.OS === 'web' &&
    typeof window !== 'undefined' &&
    window.history
  ) {
    webBackRef.current = new WebBackHistorySync({
      history: window.history,
      canGoBack: () => canGoBackFromState(lastNavStateRef.current),
      goBack: () => navRef.current?.goBack?.(),
    });
  }
  React.useEffect(() => {
    const sync = webBackRef.current;
    if (!sync || typeof window === 'undefined') return undefined;
    const onPopState = () => sync.handlePopState();
    const onPageShow = (event: PageTransitionEvent) => sync.handlePageShow(event.persisted);
    window.addEventListener('popstate', onPopState);
    window.addEventListener('pageshow', onPageShow);
    return () => {
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('pageshow', onPageShow);
    };
  }, []);
  React.useEffect(() => {
    if (!initialLessonId || verifyId || recoveryToken) return;
    const t = setTimeout(
      () => navRef.current?.navigate('LessonDetail', { lessonId: initialLessonId }),
      0,
    );
    return () => clearTimeout(t);
  }, [initialLessonId, verifyId, recoveryToken]);
  React.useEffect(() => {
    if (!initialShortcut || initialLessonId || verifyId || recoveryToken) return;
    const t = setTimeout(
      () => navRef.current?.navigate(initialShortcut.name, initialShortcut.params),
      0,
    );
    return () => clearTimeout(t);
  }, [initialShortcut, initialLessonId, verifyId, recoveryToken]);
  const sidebarNav = React.useMemo(
    () => ({ navigate: (name: string, params?: object) => navRef.current?.navigate(name, params) }),
    [],
  );
  return (
    <View style={{ flex: 1, flexDirection: 'row', backgroundColor: COLORS.background }}>
      {desktopSidebar ? (
        <PersistentSidebar navigation={sidebarNav} current={sidebarCurrentForRoute(currentRoute)} />
      ) : null}
      <View style={{ flex: 1, minWidth: 0 }}>
        <NavigationContainer
          ref={navRef as never}
          onReady={() => {
            const name = navRef.current?.getCurrentRoute?.()?.name;
            if (name) setCurrentRoute(name);
            updateDocumentTitle(name);
            lastNavStateRef.current = navRef.current?.getRootState?.();
            webBackRef.current?.sync();
          }}
          onStateChange={(state) => {
            const name = currentRouteName(state as NavStateLike | undefined);
            if (name) setCurrentRoute(name);
            updateDocumentTitle(name);
            lastNavStateRef.current = state as BackNavState | undefined;
            webBackRef.current?.sync();
          }}
          theme={{
            ...DarkTheme,
            colors: {
              ...DarkTheme.colors,
              primary: COLORS.accent,
              background: COLORS.background,
              card: COLORS.background,
              text: COLORS.text,
              border: THEME.borderSoft,
              notification: COLORS.accent,
            },
          }}
        >
          <Stack.Navigator
            initialRouteName={
              (verifyId
                ? 'PublicCertificate'
                : recoveryToken
                  ? 'ResetPassword'
                  : initialRouteName) as 'Main' | 'Welcome' | 'SignIn' | 'CreateAccount'
            }
            screenOptions={{
              // Phase 20 perf: freeze blurred stack screens (see tabs).
              freezeOnBlur: true,
              headerStyle: { backgroundColor: COLORS.background },
              headerTitleStyle: { color: COLORS.text },
              headerTintColor: COLORS.accent,
              headerLeft: ({
                canGoBack,
                onPress,
              }: {
                canGoBack?: boolean;
                onPress?: () => void;
              }) => (canGoBack ? <HeaderBack onPress={onPress} /> : null),
              // Reduced motion: screens swap instantly, never slide/fade.
              animation: reducedMotion ? 'none' : 'default',
              contentStyle: { backgroundColor: COLORS.background },
            }}
          >
            <Stack.Screen name="Main" component={TabNavigator} options={{ headerShown: false }} />
            <Stack.Screen
              name="Exam"
              component={resolveScreen('Exam')}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="NclexDiagnostic"
              component={resolveScreen('NclexDiagnostic')}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="ExamCourses"
              component={resolveScreen('ExamCourses')}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="SkillGalaxy"
              component={resolveScreen('SkillGalaxy')}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="BodyMap"
              component={resolveScreen('BodyMap')}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Partners"
              component={resolveScreen('Partners')}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="CodeBlueSim"
              component={resolveScreen('CodeBlueSim')}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Competency"
              component={resolveScreen('Competency')}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Tutor"
              component={resolveScreen('Tutor')}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="VirtualPatient"
              component={resolveScreen('VirtualPatient')}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="SkillsLab"
              component={resolveScreen('SkillsLab')}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Hospital"
              component={resolveScreen('Hospital')}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Analytics"
              component={resolveScreen('Analytics')}
              options={{ headerShown: false, title: 'Analytics' }}
            />
            <Stack.Screen
              name="Instructor"
              component={resolveScreen('Instructor')}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="ClinicalCoach"
              component={resolveScreen('ClinicalCoach')}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="GeneratedCase"
              component={resolveScreen('GeneratedCase')}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="WardV2"
              component={resolveScreen('WardV2')}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Curriculum"
              component={resolveScreen('Curriculum')}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Passport"
              component={resolveScreen('Passport')}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Authoring"
              component={resolveScreen('Authoring')}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Certificates"
              component={resolveScreen('Certificates')}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="PublicCertificate"
              component={resolveScreen('PublicCertificate')}
              initialParams={verifyId ? { publicId: verifyId } : undefined}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="ResetPassword"
              component={resolveScreen('ResetPassword')}
              initialParams={recoveryToken ? { accessToken: recoveryToken } : undefined}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Welcome"
              component={resolveScreen('Welcome')}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="SignIn"
              component={resolveScreen('SignIn')}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="CreateAccount"
              component={resolveScreen('CreateAccount')}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Profile"
              component={resolveScreen('Profile')}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Settings"
              component={resolveScreen('Settings')}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="StudyPlan"
              component={resolveScreen('StudyPlan')}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Messages"
              component={resolveScreen('Messages')}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Notifications"
              component={resolveScreen('Notifications')}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="ClinicalCases"
              component={resolveScreen('ClinicalCases')}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="SimulationLab"
              component={resolveScreen('SimulationLab')}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Challenges"
              component={resolveScreen('Challenges')}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="DoctorChannels"
              component={resolveScreen('DoctorChannels')}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Community"
              component={resolveScreen('Community')}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Library"
              component={resolveScreen('Library')}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Legal"
              component={resolveScreen('Legal')}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Review"
              component={resolveScreen('Review')}
              options={{ headerShown: false, title: 'Smart Review' }}
            />
            <Stack.Screen
              name="LessonDetail"
              component={resolveScreen('LessonDetail')}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="QuizRunner"
              component={resolveScreen('QuizRunner')}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="FlashcardDeck"
              component={resolveScreen('FlashcardDeck')}
              options={{ headerShown: false, title: 'Flashcards' }}
            />
            <Stack.Screen
              name="Calculator"
              component={resolveScreen('Calculator')}
              options={{ headerShown: false, title: 'Calculator' }}
            />
            <Stack.Screen
              name="DiseaseDetail"
              component={resolveScreen('DiseaseDetail')}
              options={{ headerShown: false, title: 'Disease' }}
            />
            <Stack.Screen
              name="DKACarePlan"
              component={resolveScreen('DKACarePlan')}
              options={{ headerShown: false, title: 'DKA Care Plan' }}
            />
            <Stack.Screen
              name="Diseases"
              component={resolveScreen('Diseases')}
              options={{ headerShown: false, title: 'Diseases' }}
            />
            <Stack.Screen
              name="DrugReference"
              component={resolveScreen('DrugReference')}
              options={{ headerShown: false, title: 'Drug Reference' }}
            />
            <Stack.Screen
              name="NursingDictionary"
              component={resolveScreen('NursingDictionary')}
              options={{ headerShown: false, title: 'Nursing Audio Dictionary' }}
            />
            <Stack.Screen
              name="Store"
              component={resolveScreen('Store')}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Forum"
              component={resolveScreen('Forum')}
              options={{ headerShown: false }}
            />
            {/* PR2: these three left the tab bar; still one tap away from the drawer and More. */}
            <Stack.Screen
              name="Quizzes"
              component={resolveScreen('Quizzes')}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Flashcards"
              component={resolveScreen('Flashcards')}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Tools"
              component={resolveScreen('Tools')}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Specialties"
              component={resolveScreen('Specialties')}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="SpecialtyDetail"
              component={resolveScreen('SpecialtyDetail')}
              options={{ headerShown: false, title: 'Specialty' }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </View>
    </View>
  );
}
