/**
 * Screen registry (native + tests): every screen is bundled statically.
 *
 * The web build resolves `screens.web.tsx` instead, where non-initial
 * screens load as separate Metro chunks on first navigation (Phase 22
 * bundle split). Both files must export the same names — AppNavigator
 * imports only from here, never from `../screens/*` directly, so the
 * split cannot be bypassed by a stray static import.
 *
 * NOTE: this file must keep the `.tsx` extension even though it has no
 * JSX — Metro tries source extensions in order (ts before tsx), so a
 * `screens.ts` would shadow `screens.web.tsx` on web and silently
 * disable the split (verified in the Phase 22 export).
 */
import HomeScreen from '../screens/HomeScreen';
import MoreScreen from '../screens/MoreScreen';
import WelcomeScreen from '../screens/WelcomeScreen';
import PublicCertificateScreen from '../screens/PublicCertificateScreen';
import SkillGalaxyScreen from '../screens/SkillGalaxyScreen';
import BodyMapScreen from '../screens/BodyMapScreen';
import PartnersScreen from '../screens/PartnersScreen';
import CodeBlueSimScreen from '../screens/CodeBlueSimScreen';
import ClinicalCasesScreen from '../screens/ClinicalCasesScreen';
import SimulationLabScreen from '../screens/SimulationLabScreen';
import ExamScreen from '../screens/ExamScreen';
import NclexDiagnosticScreen from '../screens/NclexDiagnosticScreen';
import ExamCoursesScreen from '../screens/ExamCoursesScreen';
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
import NursingDictionaryScreen from '../screens/NursingDictionaryScreen';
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
import DrugReferenceScreen from '../screens/DrugReferenceScreen';
import DiseaseDetailScreen from '../screens/DiseaseDetailScreen';
import StoreScreen from '../screens/StoreScreen';
import ForumScreen from '../screens/CommunityScreen';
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
