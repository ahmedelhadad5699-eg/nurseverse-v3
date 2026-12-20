#!/usr/bin/env node
/**
 * Bundle-split audit: read-only source audit.
 *
 * Phase 21 measured one ~8.49 MB JS bundle; Phase 22 split it (web-only
 * lazy screens via src/navigation/screens.web.tsx + per-glyph Lucide
 * deep imports). This script measures the static contributors from
 * source only — it never reads or writes dist/ — and guards the split
 * invariants so a stray static import cannot silently re-bloat the
 * entry bundle. Build-verified before/after numbers live in the
 * Phase 22 review doc.
 *
 * Usage: node scripts/bundle-audit.mjs
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;

function walk(dir, out = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) walk(path, out);
    else if (/\.(ts|tsx)$/.test(entry.name) && !/\.test\.(ts|tsx)$/.test(entry.name))
      out.push(path);
  }
  return out;
}

const files = walk(join(ROOT, 'src')).map((path) => ({
  path: relative(ROOT, path),
  bytes: statSync(path).size,
}));

const groups = [
  ['lessonIndex light (lists/search, in bundle)', (p) => p === 'src/data/lessonIndex.ts'],
  [
    'catalog-index full (must stay OUT of runtime bundle)',
    (p) => p === 'src/data/catalog-index.ts',
  ],
  ['lessonSummaries (async chunk only)', (p) => p === 'src/data/lessonSummaries.ts'],
  ['enrichment overlay (must stay OUT of web bundle)', (p) => p.startsWith('src/data/enrichment/')],
  [
    'questionDepth overlay (QuizRunner chunk on web)',
    (p) => p.startsWith('src/data/questionDepth/'),
  ],
  [
    'curriculum-content (level chunks: web JSON / native require)',
    (p) => p.startsWith('src/data/curriculum-content/'),
  ],
  ['screens (lazy chunks on web, 4 eager)', (p) => p.startsWith('src/screens/')],
  ['data (rest)', (p) => p.startsWith('src/data/')],
  ['components + ui', (p) => p.startsWith('src/components/') || p.startsWith('src/ui/')],
  ['everything else', () => true],
];

const counted = new Set();
console.log('NurseVerse bundle source audit (read-only, dist untouched)');
for (const [label, match] of groups) {
  const members = files.filter((f) => !counted.has(f.path) && match(f.path));
  members.forEach((f) => counted.add(f.path));
  const bytes = members.reduce((sum, f) => sum + f.bytes, 0);
  console.log(`${label}: ${(bytes / 1024).toFixed(0)} KB source, ${members.length} files`);
}

console.log('\nLargest single files:');
for (const f of [...files].sort((a, b) => b.bytes - a.bytes).slice(0, 12)) {
  console.log(`  ${(f.bytes / 1024).toFixed(0)} KB  ${f.path}`);
}

// Guard the Phase 20 invariant: enrichment must not be imported by the
// web repository path, or ~2 MB of lesson text enters the JS bundle.
const webPath = ['src/content/repository.web.ts', 'src/content/repository-core.ts'];
for (const rel of webPath) {
  const text = readFileSync(join(ROOT, rel), 'utf8');
  const importsEnrichment = /from\s+['"][^'"]*enrichment/.test(text);
  console.log(`${rel}: imports enrichment = ${importsEnrichment} (must be false)`);
  if (importsEnrichment) process.exitCode = 1;
}

// Guard: no screen may import the full catalog (22 MB of lesson/quiz
// source); screens read catalog-index + repository chunks instead.
const offenders = files
  .filter((f) => f.path.startsWith('src/screens/'))
  .filter((f) =>
    /from\s+['"][^'"]*data\/catalog['"]/.test(readFileSync(join(ROOT, f.path), 'utf8')),
  )
  .map((f) => f.path);
console.log(
  `screens importing full catalog: ${offenders.length} (must be 0)${offenders.length ? ' — ' + offenders.join(', ') : ''}`,
);
if (offenders.length) process.exitCode = 1;

// Guard the Phase 22 split: AppNavigator must reach screens only through
// the platform registry, and the web registry must lazy-load every
// non-initial screen (Phase 37+: 23 eager — auth front door, all tabs,
// core learning flow, small high-traffic next-hop/deep-link screens;
// entry must stay under the ~4.95 MB publish limit).
const nav = readFileSync(join(ROOT, 'src/navigation/AppNavigator.tsx'), 'utf8');
const navDirect = /from\s+['"]\.\.\/screens\//.test(nav);
console.log(`AppNavigator imports screens directly: ${navDirect} (must be false)`);
if (navDirect) process.exitCode = 1;

const webRegistry = readFileSync(join(ROOT, 'src/navigation/screens.web.tsx'), 'utf8');
const lazyCount = (webRegistry.match(/= lazyScreen\(\(\) => import\(/g) ?? []).length;
const eagerCount = (webRegistry.match(/^import \w+Screen from '\.\.\/screens\//gm) ?? []).length;
console.log(
  `web screen registry: ${lazyCount} lazy chunks, ${eagerCount} eager (expect 39 lazy, 18 eager)`,
);
if (lazyCount !== 39 || eagerCount !== 18) process.exitCode = 1;

// Guard the light-index split: no runtime module may import the full
// catalog-index (summary prose) or statically import the curriculum
// metadata duplicate from an eager screen — both hoist ~740 KB of
// lesson metadata back into the entry bundle. Summaries load through
// src/content/lessonSummaries.ts (single dynamic-import site) and the
// curriculum duplicate through LessonDetail's dynamic import.
const catalogImporters = files
  .filter((f) => f.path !== 'src/data/catalog-index.ts')
  .filter((f) =>
    /from\s+['"][^'"]*catalog-index['"]/.test(readFileSync(join(ROOT, f.path), 'utf8')),
  )
  .map((f) => f.path);
console.log(
  `runtime modules importing full catalog-index: ${catalogImporters.length} (must be 0)${catalogImporters.length ? ' — ' + catalogImporters.join(', ') : ''}`,
);
if (catalogImporters.length) process.exitCode = 1;
for (const screen of ['LearningPathScreen', 'LessonDetailScreen', 'CurriculumScreen']) {
  const text = readFileSync(join(ROOT, `src/screens/${screen}.tsx`), 'utf8');
  const staticCurriculum = /from\s+['"]\.\.\/data\/curriculum['"]/.test(text);
  console.log(
    `${screen} statically imports curriculum duplicate: ${staticCurriculum} (must be false)`,
  );
  if (staticCurriculum) process.exitCode = 1;
}

// Guard: LucideIcon must deep-import glyphs. A value import from the
// package barrel bundles all ~2,180 icons (~1.12 MB) because Metro does
// not tree-shake it; only the type-only import may name the barrel.
const lucide = readFileSync(join(ROOT, 'src/components/LucideIcon.tsx'), 'utf8');
const barrelValueImport = /^import \{[^}]*\} from 'lucide-react-native';/m.test(lucide);
const deepImports = (lucide.match(/from 'lucide-react-native\/icons\//g) ?? []).length;
console.log(
  `LucideIcon barrel value import: ${barrelValueImport} (must be false), deep icon imports: ${deepImports}`,
);
if (barrelValueImport || deepImports === 0) process.exitCode = 1;

// Guard the offline precache contract (Phase 25): patch-web-html.mjs
// injects every hashed chunk into dist/sw.js by rewriting the exact
// `const PRECACHE = [];` placeholder, and silently skips injection if
// that shape changes — a reformat would ship a worker that precaches
// nothing and first-visit-offline would break with no build error.
// Also pin the cache split: downloaded packs/audio live in their own
// cache so a shell bump cannot wipe them, and activation must never
// delete caches outside this app's namespace (shared Pages origin).
// Strip comments first: the header explains these invariants in prose
// and must not trip (or satisfy) the code checks below.
const sw = readFileSync(join(ROOT, 'public/sw.js'), 'utf8')
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .replace(/^\s*\/\/.*$/gm, '');
const precachePlaceholder = /const PRECACHE = \[\];/.test(sw);
const cacheSplit =
  sw.includes("const CONTENT_CACHE = 'nurseverse-v3-content-") &&
  sw.includes("const SHELL_CACHE = 'nurseverse-v3-shell-");
const scopedDelete = sw.includes("k.startsWith('nurseverse-v3-')");
const globalMatch = /(^|[^.\w])caches\.match\(/.test(sw);
console.log(
  `sw.js precache placeholder: ${precachePlaceholder} (must be true), shell/content cache split: ${cacheSplit} (must be true), scoped cache deletion: ${scopedDelete} (must be true), global caches.match: ${globalMatch} (must be false)`,
);
if (!precachePlaceholder || !cacheSplit || !scopedDelete || globalMatch) process.exitCode = 1;
