import { Platform, useWindowDimensions } from 'react-native';

/**
 * Desktop persistent-sidebar rule (owner task A): on web at >=1024dp the
 * reference left sidebar (guardrails §4) is shown permanently and the
 * content column shifts right of it; below that — and on native at any
 * width — phone/tablet behaviour is unchanged (hamburger + slide-in
 * drawer + bottom tabs). Pure helpers so the breakpoint, the effective
 * content width and the active-item mapping are unit-testable without
 * rendering the navigator.
 */
export const DESKTOP_SIDEBAR_MIN_WIDTH = 1024;
export const DESKTOP_SIDEBAR_WIDTH = 280;

export function showPersistentSidebar(width: number, os: string = Platform.OS): boolean {
  return os === 'web' && Number.isFinite(width) && width >= DESKTOP_SIDEBAR_MIN_WIDTH;
}

/** Width actually available to screen content (window minus the sidebar). */
export function contentAreaWidth(width: number, os: string = Platform.OS): number {
  const w = Number.isFinite(width) && width > 0 ? width : 0;
  return showPersistentSidebar(w, os) ? Math.max(0, w - DESKTOP_SIDEBAR_WIDTH) : w;
}

/** True when the persistent sidebar replaces the drawer/hamburger. */
export function useDesktopSidebar(): boolean {
  const { width } = useWindowDimensions();
  return showPersistentSidebar(width);
}

/**
 * Routes with no app chrome (guardrails §4 auth family + the public
 * certificate / password-recovery entries): the persistent sidebar must
 * not appear there, exactly as the drawer never did.
 */
const NO_SIDEBAR_ROUTES = new Set([
  'Welcome',
  'SignIn',
  'CreateAccount',
  'ResetPassword',
  'PublicCertificate',
  // Owner 2026-12-18: Community is a complete standalone social page; Forum redirects there.
  'Community',
  'Forum',
]);

export function sidebarHiddenForRoute(routeName?: string): boolean {
  return !routeName || NO_SIDEBAR_ROUTES.has(routeName);
}

/**
 * Deepest focused route -> sidebar menu key (SideDrawer MENU keys), so
 * the persistent sidebar highlights the same item the drawer would.
 * Detail routes highlight their parent section; routes with no menu
 * entry (Flashcards/Tools/More tabs) highlight nothing
 * in the menu list.
 */
const ROUTE_TO_MENU_KEY: Record<string, string> = {
  Main: 'Home',
  Home: 'Home',
  Learn: 'Learn',
  LessonDetail: 'Learn',
  Curriculum: 'Learn',
  SkillGalaxy: 'Learn',
  BodyMap: 'Learn',
  Quizzes: 'Quizzes',
  QuizRunner: 'Quizzes',
  Exam: 'Quizzes',
  NclexDiagnostic: 'Quizzes',
  Specialties: 'Specialties',
  SpecialtyDetail: 'Specialties',
  ClinicalCases: 'ClinicalCases',
  GeneratedCase: 'ClinicalCases',
  SimulationLab: 'SimulationLab',
  CodeBlueSim: 'SimulationLab',
  StudyPlan: 'StudyPlan',
  Store: 'Store',
  Forum: 'Community',
  DoctorChannels: 'DoctorChannels',
  Challenges: 'Challenges',
  Community: 'Community',
  Library: 'Library',
  Messages: 'Messages',
  Notifications: 'Notifications',
  Settings: 'Settings',
  Profile: 'Profile',
};

export function sidebarCurrentForRoute(routeName?: string): string | undefined {
  return routeName ? ROUTE_TO_MENU_KEY[routeName] : undefined;
}
