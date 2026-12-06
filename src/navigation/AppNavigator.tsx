/**
 * NurseVerse V3 — App navigator.
 *
 * NavigationContainer + bottom tabs (dark theme) with a nested native
 * stack for detail screens. Header: #04101F background, white title,
 * #00E5FF tint.
 *
 * First launch is gated in App.tsx: no signed-in profile → the stack
 * starts at `Welcome`; otherwise it starts at `Main` (the tabs).
 * `initialRouteName` is a prop so tests can render the navigator
 * standalone (default 'Main').
 */

import Ionicons from '@expo/vector-icons/Ionicons';
import React from 'react';
import { View } from 'react-native';
import { DarkTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { enableScreens } from 'react-native-screens';
import type { RootStackParamList, TabParamList } from './types';
import HomeScreen from '../screens/HomeScreen';
import MoreScreen from '../screens/MoreScreen';
import WelcomeScreen from '../screens/WelcomeScreen';
import PublicCertificateScreen from '../screens/PublicCertificateScreen';
import { parseVerifyHash } from '../engine/certificate';
import SkillGalaxyScreen from '../screens/SkillGalaxyScreen';
import BodyMapScreen from '../screens/BodyMapScreen';
import PartnersScreen from '../screens/PartnersScreen';
import CodeBlueSimScreen from '../screens/CodeBlueSimScreen';
import ClinicalCasesScreen from '../screens/ClinicalCasesScreen';
import SimulationLabScreen from '../screens/SimulationLabScreen';
import OwnerScreen from '../screens/OwnerScreen';
import ExamScreen from '../screens/ExamScreen';
import NclexDiagnosticScreen from '../screens/NclexDiagnosticScreen';
import CompetencyScreen from '../screens/CompetencyScreen';
import TutorScreen from '../screens/TutorScreen';
import VirtualPatientScreen from '../screens/VirtualPatientScreen';
import SkillsLabScreen from '../screens/SkillsLabScreen';
import HospitalScreen from '../screens/HospitalScreen';
import AnalyticsScreen from '../screens/AnalyticsScreen';
import InstructorScreen from '../screens/InstructorScreen';
import ClinicalCoachScreen from '../screens/ClinicalCoachScreen';
import GeneratedCaseScreen from '../screens/GeneratedCaseScreen';
import WardV2Screen from '../screens/WardV2Screen';
import CurriculumScreen from '../screens/CurriculumScreen';
import PassportScreen from '../screens/PassportScreen';
import AuthoringScreen from '../screens/AuthoringScreen';
import CertificateScreen from '../screens/CertificateScreen';
import LearningPathScreen from '../screens/LearningPathScreen';
import QuizzesScreen from '../screens/QuizzesScreen';
import FlashcardsScreen from '../screens/FlashcardsScreen';
import ToolsScreen from '../screens/ToolsScreen';
import LessonDetailScreen from '../screens/LessonDetailScreen';
import QuizRunnerScreen from '../screens/QuizRunnerScreen';
import FlashcardDeckScreen from '../screens/FlashcardDeckScreen';
import CalculatorScreen from '../screens/CalculatorScreen';
import DKACarePlanScreen from '../screens/DKACarePlanScreen';
import DiseasesScreen from '../screens/DiseasesScreen';
import DiseaseDetailScreen from '../screens/DiseaseDetailScreen';
import StoreScreen from '../screens/StoreScreen';
import ForumScreen from '../screens/ForumScreen';
import SpecialtiesScreen from '../screens/SpecialtiesScreen';
import SpecialtyDetailScreen from '../screens/SpecialtyDetailScreen';
import SignInScreen from '../screens/SignInScreen';
import CreateAccountScreen from '../screens/CreateAccountScreen';
import ProfileScreen from '../screens/ProfileScreen';
import SettingsScreen from '../screens/SettingsScreen';
import StudyPlanScreen from '../screens/StudyPlanScreen';
import MessagesScreen from '../screens/MessagesScreen';
import NotificationsScreen from '../screens/NotificationsScreen';
import ChallengesScreen from '../screens/ChallengesScreen';
import ReviewScreen from '../screens/ReviewScreen';
import DoctorChannelsScreen from '../screens/DoctorChannelsScreen';
import CommunityScreen from '../screens/CommunityScreen';
import LibraryScreen from '../screens/LibraryScreen';
import ResetPasswordScreen from '../screens/ResetPasswordScreen';
import LegalScreen from '../screens/LegalScreen';
import { COLORS as THEME } from '../theme';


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
function resolveScreen(route: keyof RootStackParamList | keyof TabParamList): React.ComponentType {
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
    case 'Owner':
      return OwnerScreen;
    case 'Exam':
      return ExamScreen;
    case 'NclexDiagnostic':
      return NclexDiagnosticScreen;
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

const TAB_ICONS: Record<string, [string, string]> = {
  Home: ['home', 'home-outline'],
  Learn: ['book', 'book-outline'],
  Quizzes: ['help-circle', 'help-circle-outline'],
  Flashcards: ['albums', 'albums-outline'],
  Tools: ['construct', 'construct-outline'],
  More: ['grid', 'grid-outline'],
};

function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        // v5 shell: the active tab's icon sits in a cyan pill.
        tabBarIcon: ({ color, focused }: { color: string; focused: boolean }) => {
          const pair = TAB_ICONS[route.name] ?? ['ellipse', 'ellipse-outline'];
          return (
            <View style={{ width: 46, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center', backgroundColor: focused ? COLORS.accent : 'transparent' }}>
              <Ionicons name={(focused ? pair[0] : pair[1]) as never} size={20} color={focused ? COLORS.background : color} />
            </View>
          );
        },
        tabBarLabelStyle: { fontSize: 10.5, fontWeight: '700' as const },
        headerShown: false,
        headerStyle: { backgroundColor: COLORS.background },
        headerTitleStyle: { color: COLORS.text },
        headerTintColor: COLORS.accent,
        tabBarStyle: { backgroundColor: COLORS.surface, borderTopWidth: 1, borderTopColor: THEME.borderSoft },
        tabBarActiveTintColor: COLORS.accent,
        tabBarInactiveTintColor: COLORS.inactive,
      })}
    >
      <Tab.Screen name="Home" component={resolveScreen('Home')} />
      <Tab.Screen name="Learn" component={resolveScreen('Learn')} />
      <Tab.Screen name="Quizzes" component={resolveScreen('Quizzes')} />
      <Tab.Screen name="Flashcards" component={resolveScreen('Flashcards')} />
      <Tab.Screen name="Tools" component={resolveScreen('Tools')} />
      <Tab.Screen name="More" component={resolveScreen('More')} />
    </Tab.Navigator>
  );
}

export interface AppNavigatorProps {
  /** Set from a #/verify/<id> link: render only the public certificate, whatever else is on the device. */
  verifyId?: string | null;
  /** A lesson id from a shared link (?lesson=NV-L04-001); opens that lesson once. */
  initialLessonId?: string | null;
  /** Set from a recovery link: start on the set-a-new-password screen with this token. */
  recoveryToken?: string | null;
  /**
   * First stack screen. App.tsx passes 'Welcome' when no profile is
   * signed in and 'Main' otherwise; defaults to 'Main' (e.g. tests
   * rendering the navigator on its own).
   */
  initialRouteName?: 'Main' | 'Welcome';
}

/**
 * A verification link (`#/verify/NV-XXXX-XXXX`) has to open the certificate
 * without an account, so the hash decides the first screen when it is present.
 */
function verifyIdFromLocation(): string | null {
  if (typeof window === 'undefined' || !window.location) return null;
  return parseVerifyHash(window.location.hash ?? '');
}

export default function AppNavigator({
  initialRouteName = 'Main',
  verifyId: bootVerifyId = null,
  recoveryToken = null,
  initialLessonId = null,
}: AppNavigatorProps) {
  const verifyId = bootVerifyId ?? verifyIdFromLocation();
  // A shared lesson link opens the lesson on top of the tabs, so Back still works.
  const navRef = React.useRef<{ navigate: (name: string, params?: object) => void } | null>(null);
  React.useEffect(() => {
    if (!initialLessonId || verifyId || recoveryToken) return;
    const t = setTimeout(() => navRef.current?.navigate('LessonDetail', { lessonId: initialLessonId }), 0);
    return () => clearTimeout(t);
  }, [initialLessonId, verifyId, recoveryToken]);
  return (
    <NavigationContainer
      ref={navRef as never}
      theme={{
        ...DarkTheme,
        colors: {
          ...DarkTheme.colors,
          primary: COLORS.accent,
          background: COLORS.background,
          card: COLORS.background,
          text: COLORS.text,
          border: 'rgba(127,168,201,0.22)',
          notification: COLORS.accent,
        },
      }}
    >
      <Stack.Navigator
        initialRouteName={(verifyId ? 'PublicCertificate' : recoveryToken ? 'ResetPassword' : initialRouteName) as 'Main' | 'Welcome'}
        screenOptions={{
          headerStyle: { backgroundColor: COLORS.background },
          headerTitleStyle: { color: COLORS.text },
          headerTintColor: COLORS.accent,
          contentStyle: { backgroundColor: COLORS.background },
        }}
      >
        <Stack.Screen
          name="Main"
          component={TabNavigator}
          options={{ headerShown: false }}
        />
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
          name="Owner"
          component={resolveScreen('Owner')}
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
          options={{ title: 'Smart Review' }}
        />
        <Stack.Screen name="LessonDetail" component={resolveScreen('LessonDetail')} options={{ headerShown: false }} />
        <Stack.Screen name="QuizRunner" component={resolveScreen('QuizRunner')} options={{ headerShown: false }} />
        <Stack.Screen name="FlashcardDeck" component={resolveScreen('FlashcardDeck')} />
        <Stack.Screen name="Calculator" component={resolveScreen('Calculator')} />
        <Stack.Screen name="DiseaseDetail" component={resolveScreen('DiseaseDetail')} />
        <Stack.Screen
          name="DKACarePlan"
          component={resolveScreen('DKACarePlan')}
          options={{ title: 'DKA Care Plan' }}
        />
        <Stack.Screen name="Diseases" component={resolveScreen('Diseases')} />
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
        <Stack.Screen
          name="Specialties"
          component={resolveScreen('Specialties')}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="SpecialtyDetail"
          component={resolveScreen('SpecialtyDetail')}
          options={{ title: 'Specialty' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}