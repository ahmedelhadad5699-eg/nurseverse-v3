/**
 * Design-to-10 audit regressions (2026-12-10, all devices):
 * measured in the built web app at 320/390/768/1440 + landscape —
 * no document horizontal overflow, but these gaps were real:
 * - "Flashcards" tab label clipped at 320dp and 390dp (theme test).
 * - Home section titles ellipsised at 320dp; search inputs 17px tall.
 * - Installed PWA locked to portrait in the manifest.
 * - Drawer modal fade + Tutor auto-scroll ignored reduced motion;
 *   NCLEX bars animated on first frame (local hook started false).
 * - Arabic lines right-aligned without writingDirection:'rtl'
 *   (punctuation/numbers land wrong on native), skip-link Arabic
 *   had no lang/dir and the link was under 44px tall.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const read = (rel: string) => readFileSync(join(__dirname, rel), 'utf8');
const root = (rel: string) => readFileSync(join(__dirname, '..', rel), 'utf8');

describe('responsive / touch', () => {
  test('manifest does not lock the installed app to portrait', () => {
    const manifest = JSON.parse(root('public/manifest.json'));
    expect(manifest.orientation).toBe('any');
  });

  test('Home section titles wrap instead of ellipsising, action is focusable', () => {
    const home = read('screens/HomeScreen.tsx');
    expect(home).toContain('numberOfLines={2}');
    expect(home).not.toMatch(/accessibilityRole="header" numberOfLines=\{1\}/);
    expect(home).toContain('onFocus={() => setActionFocused(true)}');
  });

  test('search inputs are a full 44pt touch target, not just the text line', () => {
    // Whitespace-tolerant: Prettier may wrap the style object.
    expect(read('screens/HomeScreen.tsx')).toMatch(
      /accessibilityLabel="Search lessons, topics, or anything"\s+style=\{\s*\{[^}]*minHeight: 44/,
    );
    expect(read('screens/QuizzesScreen.tsx')).toMatch(
      /accessibilityLabel="Search quizzes"\s+autoFocus\s+style=\{\s*\{[^}]*minHeight: 44/,
    );
  });
});

describe('reduced motion', () => {
  test('drawer modal, tutor scroll and NCLEX use the canonical hook', () => {
    expect(read('components/SideDrawer.tsx')).toContain(
      "animationType={reducedMotion ? 'none' : 'fade'}",
    );
    expect(read('screens/TutorScreen.tsx')).toContain('animated: !reducedMotion');
    const nclex = read('screens/NclexDiagnosticScreen.tsx');
    expect(nclex).toContain("from '../hooks/useReducedMotion'");
    expect(nclex).not.toContain('function useReducedMotion');
  });

  test('web shell CSS kills iteration/delay too, and focus clears the tab bar', () => {
    const patch = root('scripts/patch-web-html.mjs');
    expect(patch).toContain('animation-iteration-count:1');
    expect(patch).toContain('scroll-padding-bottom:88px');
    expect(patch).toContain('overflow-x:clip');
    expect(patch).toContain(':focus-visible{outline:2px solid #00E5FF');
  });
});

describe('RTL / Arabic underneath', () => {
  test('every Arabic line in LessonDetail carries writingDirection rtl', () => {
    const lesson = read('screens/LessonDetailScreen.tsx');
    // Style objects may wrap across lines (Prettier): check each
    // right-aligned style block, not each physical line.
    const blocks = lesson.match(/\{[^{}]*textAlign: 'right'[^{}]*\}/g) ?? [];
    const arabic = blocks.filter((b) => !b.includes('vital'));
    expect(arabic.length).toBeGreaterThan(20);
    for (const block of arabic) {
      expect(block).toContain("writingDirection: 'rtl'");
    }
  });

  test('skip link Arabic is lang/dir marked and the link is 44px', () => {
    const patch = root('scripts/patch-web-html.mjs');
    expect(patch).toContain('<span lang="ar" dir="rtl">');
    expect(patch).toContain('.nv-skip{position:absolute;left:12px;top:-72px;min-height:44px');
  });
});

describe('double header / web document title', () => {
  // These screens render their own ScreenShell header + back button, so
  // the native stack header must stay off or two headers stack up.
  const OWN_HEADER_ROUTES = [
    'Analytics',
    'Review',
    'FlashcardDeck',
    'Calculator',
    'DiseaseDetail',
    'DKACarePlan',
    'Diseases',
    'DrugReference',
    'SpecialtyDetail',
  ];

  test.each(OWN_HEADER_ROUTES)('%s route hides the native stack header', (route) => {
    const nav = read('navigation/AppNavigator.tsx');
    const block = nav.match(new RegExp(`<Stack\\.Screen[^>]*?name="${route}"[\\s\\S]*?/>`));
    expect(block).not.toBeNull();
    expect(block![0]).toContain('headerShown: false');
  });

  test('document.title follows the focused route on web only', () => {
    const nav = read('navigation/AppNavigator.tsx');
    expect(nav).toContain('onStateChange=');
    expect(nav).toContain('onReady=');
    expect(nav).toContain("Platform.OS !== 'web'");
    expect(nav).toContain("typeof document === 'undefined'");
    expect(nav).toContain('document.title =');
    for (const route of OWN_HEADER_ROUTES) {
      expect(nav).toContain(`${route}:`);
    }
  });

  test('completed-lesson toggle label switches to onCyan on success fill', () => {
    const lesson = read('screens/LessonDetailScreen.tsx');
    expect(lesson).toContain('color: completed ? COLORS.onCyan : UI.text');
    expect(lesson).toContain('backgroundColor: completed ? COLORS.success');
  });
});
