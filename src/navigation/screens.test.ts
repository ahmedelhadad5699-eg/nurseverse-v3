/**
 * Phase 22 bundle split guards.
 *
 * Jest resolves the static registry (`screens.tsx`); the web build
 * resolves `screens.web.tsx`, where non-initial screens are Metro async
 * chunks. These tests pin the contract between the two files so a screen
 * can never silently drop out of one registry or sneak back into the
 * entry bundle through a static import in AppNavigator.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import * as screens from './screens';

const read = (rel: string) => readFileSync(join(__dirname, rel), 'utf8');

/** Initial-flow screens that must stay in the web entry bundle. */
const EAGER = [
  'HomeScreen',
  'WelcomeScreen',
  'SignInScreen',
  // Phase 27: Learn tab eager — a first tap must never wait on
  // a lazy chunk competing with SW precache on slow mobile data.
  'CurriculumScreen',
  'CreateAccountScreen',
  'QuizzesScreen',
  'FlashcardsScreen',
  'ToolsScreen',
  'MoreScreen',
  'LegalScreen',
  // Phase 36: learning path + lessons eager (core learning flow).
  'LearningPathScreen',
  'LessonDetailScreen',
  // Phase 37: small high-traffic next-hop screens of eager tabs
  // (Flashcards/Tools) + sidebar Notifications + deep-link front
  // doors (password reset, public certificate) eager within the
  // entry-size budget; QuizRunner/StudyPlan/Profile stay lazy.
  'FlashcardDeckScreen',
  'CalculatorScreen',
  // Diseases lazy again (bundle-split round); DiseasesScreen is in
  // the background-prefetch priority list. (The shared disease
  // library itself stays entry-hoisted by Metro for now.)
  // DiseaseDetail lazy: full disease-detail library (~270 KB) pushed
  // the entry past the publish size limit.
  'NotificationsScreen',
  'ResetPasswordScreen',
  'PublicCertificateScreen',
  // Phase 67: Drug Reference was eager while it fit; design-round
  // publish (2026-12-10) entry hit 4,945,283 B and was rejected 413,
  // so it is lazy again (first in background-prefetch priority).
  // v48 round freed ~100 KB (Arabic quiz descriptions out of
  // catalog-index), so these high-traffic next hops are eager again —
  // Ahmed complained pages would not open. Entry size must be
  // re-checked at publish; if over the known-good size, move
  // DrugReference back to lazy first.
  'DrugReferenceScreen',
  // QuizRunner/StudyPlan/Settings/Profile lazy again (bundle-split
  // round, entry 1.14 MB gzip): heavy next-hop screens covered by
  // sequential background prefetch (priority list in
  // scripts/patch-web-html.mjs) + loader retry/stale-chunk rescue.
  // Auth, all tabs, Learn, Lesson and DrugReference stay eager.
];

describe('screen registry (Phase 22 bundle split)', () => {
  it('exports a component for every registered screen', () => {
    const names = Object.keys(screens);
    expect(names.length).toBe(57);
    for (const name of names) {
      expect(typeof (screens as Record<string, unknown>)[name]).toBe('function');
    }
  });

  it('web registry exports exactly the same names as the static registry', () => {
    const web = read('screens.web.tsx');
    const exportBlock = web.slice(web.lastIndexOf('export {'));
    const webNames = [...exportBlock.matchAll(/^\s+(\w+Screen),$/gm)].map((m) => m[1]);
    expect(webNames.sort()).toEqual(Object.keys(screens).sort());
  });

  it('web registry lazy-loads every non-initial screen and only those', () => {
    const web = read('screens.web.tsx');
    const lazy = [...web.matchAll(/const (\w+Screen) = lazyScreen\(\s*\(\) => import\(/g)].map(
      (m) => m[1],
    );
    expect(lazy.sort()).toEqual(
      Object.keys(screens)
        .filter((n) => !EAGER.includes(n))
        .sort(),
    );
    for (const name of EAGER) {
      expect(web).toContain(`import ${name} from '../screens/${name}';`);
    }
  });

  it('AppNavigator imports screens only through the registry', () => {
    const nav = read('AppNavigator.tsx');
    expect(nav).not.toMatch(/from '\.\.\/screens\//);
    expect(nav).toContain("from './screens';");
  });

  it('LucideIcon deep-imports glyphs instead of the package barrel', () => {
    const src = readFileSync(join(__dirname, '../components/LucideIcon.tsx'), 'utf8');
    // A value import from the barrel bundles all ~2,180 icons (Metro does
    // not tree-shake it); only the type-only import may name the barrel.
    expect(src).not.toMatch(/^import \{[^}]*\} from 'lucide-react-native';/m);
    expect(src).toContain("from 'lucide-react-native/icons/activity';");
  });
});
