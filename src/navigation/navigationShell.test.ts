/**
 * PR2 navigation shell checks (bottom tabs, side drawer, More screen).
 *
 * Reads AppNavigator.tsx and MoreScreen.tsx as source text instead of
 * rendering the navigator, because the full navigator is heavy in Jest.
 * SHELL_MENU is a plain array exported from SideDrawer, so it is imported.
 */
import fs from 'fs';
import path from 'path';
import { SHELL_MENU } from '../components/SideDrawer';

const ROOT = path.join(__dirname, '..', '..');
const nav = fs.readFileSync(path.join(__dirname, 'AppNavigator.tsx'), 'utf8');
const more = fs.readFileSync(path.join(ROOT, 'src/screens/MoreScreen.tsx'), 'utf8');

const tabNames = [...nav.matchAll(/<Tab\.Screen\s+name="(\w+)"/g)].map((m) => m[1]);
const stackNames = [...nav.matchAll(/<Stack\.Screen\s+name="(\w+)"/g)].map((m) => m[1]);

const labelBlock = nav.match(/export const TAB_LABELS[^=]*=\s*\{([\s\S]*?)\};/);
const tabLabels: Record<string, string> = Object.fromEntries(
  [...(labelBlock?.[1] ?? '').matchAll(/(\w+):\s*'([^']+)'/g)].map((m) => [m[1], m[2]]),
);

const moreTargets = [...more.matchAll(/navigate\('(\w+)'/g)].map((m) => m[1]);

// Stack routes that existed on origin/main before PR2. None may disappear.
const MAIN_STACK_ROUTES = [
  'Analytics', 'Authoring', 'BodyMap', 'Calculator', 'Certificates', 'Challenges', 'ClinicalCases',
  'ClinicalCoach', 'CodeBlueSim', 'Community', 'Competency', 'CreateAccount', 'Curriculum', 'DKACarePlan',
  'DiseaseDetail', 'Diseases', 'DoctorChannels', 'DrugReference', 'Exam', 'ExamCourses', 'FlashcardDeck',
  'Forum', 'GeneratedCase', 'Hospital', 'Instructor', 'Legal', 'LessonDetail', 'Library', 'Main', 'Messages',
  'NclexDiagnostic', 'Notifications', 'NursingDictionary', 'Partners', 'Passport', 'Profile',
  'PublicCertificate', 'QuizRunner', 'ResetPassword', 'Review', 'Settings', 'SignIn', 'SimulationLab',
  'SkillGalaxy', 'SkillsLab', 'Specialties', 'SpecialtyDetail', 'Store', 'StudyPlan', 'Tutor',
  'VirtualPatient', 'WardV2', 'Welcome',
];

describe('bottom tab bar (PR2)', () => {
  it('has exactly 5 tabs in order: Home, Learn, Store, Forum, More', () => {
    expect(tabNames).toEqual(['Home', 'Learn', 'StoreTab', 'ForumTab', 'More']);
  });

  it('shows the plain words Home, Learn, Store, Forum, More', () => {
    expect(tabNames.map((n) => tabLabels[n])).toEqual(['Home', 'Learn', 'Store', 'Forum', 'More']);
  });

  it('no tab route name is also a stack route name (avoids nested-navigator clashes)', () => {
    for (const t of tabNames) {
      expect(stackNames).not.toContain(t);
    }
  });

  it('Quizzes, Flashcards and Tools left the tab bar but stay registered as stack routes', () => {
    for (const r of ['Quizzes', 'Flashcards', 'Tools']) {
      expect(tabNames).not.toContain(r);
      expect(stackNames).toContain(r);
    }
  });
});

describe('side drawer (PR2)', () => {
  const EXPECTED_ORDER = [
    'Home',
    'Learning Path',
    'Levels & Courses',
    'Exams & Quizzes',
    'Clinical Cases',
    'Simulation Lab',
    'Study Plan',
    'Store',
    'Forum',
    'Doctor Channels',
    'Challenges',
    'Community',
    'Library & Resources',
    'Messages',
    'Notifications',
    'Settings',
  ];

  it('lists the mockup items in the mockup order', () => {
    expect(SHELL_MENU.map((m) => m.label)).toEqual(EXPECTED_ORDER);
  });

  it('every drawer target is a registered tab or stack route', () => {
    for (const m of SHELL_MENU) {
      const t = m.target as { tab?: string; stack?: string };
      if (t.tab) expect(tabNames).toContain(t.tab);
      else if (t.stack) expect(stackNames).toContain(t.stack);
      else throw new Error(`drawer item ${m.label} has no target`);
    }
  });

  it('Exams & Quizzes opens the Quizzes stack route', () => {
    const item = SHELL_MENU.find((m) => m.label === 'Exams & Quizzes');
    expect(item?.target).toEqual({ stack: 'Quizzes' });
  });

  it('the DREAM STUDY ACHIEVE card is in the drawer source', () => {
    const drawer = fs.readFileSync(path.join(ROOT, 'src/components/SideDrawer.tsx'), 'utf8');
    expect(drawer).toContain('DREAM STUDY ACHIEVE');
    expect(drawer).toContain('accessibilityLabel="Log Out"');
  });
});

describe('More screen (PR2)', () => {
  it('every navigate() target on More is a registered route', () => {
    expect(moreTargets.length).toBeGreaterThan(0);
    for (const t of moreTargets) {
      expect(stackNames.includes(t) || tabNames.includes(t)).toBe(true);
    }
  });

  it('keeps a search box for features', () => {
    expect(more).toContain('Search features');
  });

  it('Quizzes, Flashcards and Tools are still reachable from More', () => {
    for (const r of ['Quizzes', 'Flashcards', 'Tools']) {
      expect(moreTargets).toContain(r);
    }
  });
});

describe('routes and deep links keep working', () => {
  it('no stack route from origin/main was removed', () => {
    const missing = MAIN_STACK_ROUTES.filter((r) => !stackNames.includes(r));
    expect(missing).toEqual([]);
  });

  it('routes used by shortcuts and in-app links are registered', () => {
    for (const r of [
      'Main',
      'LessonDetail',
      'QuizRunner',
      'FlashcardDeck',
      'Calculator',
      'DiseaseDetail',
      'Store',
      'Forum',
      'Quizzes',
      'Flashcards',
      'Tools',
      'Messages',
      'Notifications',
      'Settings',
      'Profile',
      'SignIn',
      'Welcome',
    ]) {
      expect(stackNames).toContain(r);
    }
  });
});
