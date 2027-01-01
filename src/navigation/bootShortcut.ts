/**
 * TEMPORARY STUB (PR3): the original bootShortcut module was never committed to git.
 * Maps the home-screen shortcut values from public/manifest.json to route names.
 * Replace with the original file when it is restored on main.
 */
export interface BootShortcutTarget {
  name: string;
  params?: undefined;
}

const SHORTCUT_ROUTES: Record<string, string> = {
  community: 'Community',
  quizzes: 'Quizzes',
  flashcards: 'Flashcards',
  dictionary: 'NursingDictionary',
};

export function parseBootShortcut(search: string): BootShortcutTarget | null {
  const go = new URLSearchParams(search).get('go');
  if (!go) return null;
  const name = Object.prototype.hasOwnProperty.call(SHORTCUT_ROUTES, go)
    ? SHORTCUT_ROUTES[go]
    : undefined;
  return name ? { name } : null;
}
