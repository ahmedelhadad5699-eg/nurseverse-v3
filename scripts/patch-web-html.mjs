// Post-export web tweaks that Expo's template does not provide:
// 1. dark page background so nothing white flashes outside the React root;
// 2. web app manifest link (installable PWA);
// 3. service worker registration (offline app shell + static asset cache).
import { readFileSync, writeFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { join as joinPath } from 'node:path';

const path = 'dist/index.html';
if (!existsSync(path)) {
  console.error('dist/index.html not found — run expo export first');
  process.exit(1);
}

let html = readFileSync(path, 'utf8');

// Absolute base path: relative manifest/icon/font URLs break when a
// deep link is served by 404.html at e.g. /nurseverse-v3/Main/More.
const BASE_PATH = '/nurseverse-v3';

const HEAD_TAGS = [
  '<style>html,body{background-color:#04101F;}</style>',
  `<link rel="manifest" href="${BASE_PATH}/manifest.json" />`,
  '<meta name="theme-color" content="#04101F" />',
  '<meta name="description" content="NurseVerse V3 — Global Nursing Education. 718-lesson curriculum, NCLEX diagnostics, clinical simulations and competency training, English first with Arabic underneath." />',
  `<link rel="apple-touch-icon" href="${BASE_PATH}/icon-192.png" />`,
  '<meta name="mobile-web-app-capable" content="yes" />',
  '<meta name="apple-mobile-web-app-capable" content="yes" />',
  '<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />',
  '<meta name="apple-mobile-web-app-title" content="NurseVerse" />',
];

// 4. preload the icon font. Expo injects the @font-face from JS, so on a cold
// load every Ionicons glyph paints as an empty square until the 442 KB TTF
// arrives (~14 s on a slow first visit). Preloading the exact asset the bundle
// will ask for puts it in flight before the first paint.
function findFont(dir, match) {
  for (const entry of readdirSync(dir)) {
    const full = joinPath(dir, entry);
    if (statSync(full).isDirectory()) {
      const hit = findFont(full, match);
      if (hit) return hit;
    } else if (match.test(entry)) {
      return full;
    }
  }
  return null;
}
const fontFile = existsSync('dist/assets') ? findFont('dist/assets', /^Ionicons\.[0-9a-f]+\.ttf$/) : null;
if (fontFile) {
  const href = BASE_PATH + '/' + fontFile.replace(/^dist\//, '');
  const tag = `<link rel="preload" href="${href}" as="font" type="font/ttf" crossorigin />`;
  if (!html.includes('as="font"')) HEAD_TAGS.push(tag);
}

for (const tag of HEAD_TAGS) {
  if (!html.includes(tag)) html = html.replace('</head>', `${tag}</head>`);
}

const SW_REGISTER = `\n<script>
if ('serviceWorker' in navigator) {
  window.addEventListener('load', function () {
    navigator.serviceWorker.register('${BASE_PATH}/sw.js').catch(function () {});
  });
}
// Capture the install prompt so Settings can offer a real Install
// button instead of relying on the browser menu alone.
window.__nurseverseInstallPrompt = null;
window.addEventListener('beforeinstallprompt', function (event) {
  event.preventDefault();
  window.__nurseverseInstallPrompt = event;
});
window.nurseverseInstall = function () {
  var promptEvent = window.__nurseverseInstallPrompt;
  if (!promptEvent) return Promise.resolve('unavailable');
  window.__nurseverseInstallPrompt = null;
  promptEvent.prompt();
  return promptEvent.userChoice.then(function (choice) { return choice.outcome; });
};
</script>\n`;

if (!html.includes("serviceWorker.register")) {
  html = html.replace('</body>', `${SW_REGISTER}</body>`);
}

// GitHub Pages serves this app from a sub-path (/nurseverse-v3). The tab bar
// renders anchors as root-absolute paths ("/Main/More"), which resolve to the
// domain root and land on GitHub's own 404 page when a link is opened in a new
// tab or followed by a crawler. Prefix them with the app's own base path.
const LINK_FIX = `\n<script>
(function () {
  var base = '${BASE_PATH}';
  function fix(a) {
    var href = a.getAttribute('href');
    if (!href || href.charAt(0) !== '/' || href.indexOf(base + '/') === 0) return;
    a.setAttribute('href', base + href);
  }
  function scan() {
    var links = document.querySelectorAll('a[href^="/"]');
    for (var i = 0; i < links.length; i += 1) fix(links[i]);
  }
  document.addEventListener('DOMContentLoaded', scan);
  if (document.readyState !== 'loading') scan();
  new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });
})();
</script>\n`;

if (!html.includes("var base = '" + BASE_PATH + "'")) {
  html = html.replace('</body>', `${LINK_FIX}</body>`);
}

writeFileSync(path, html);
console.log('patched dist/index.html (dark background, manifest, service worker, base-path links)');

// 5. precache the exact bundle + font this build references. Without this,
// the service worker only caches the bundle when a later, SW-controlled
// load fetches it — a single first visit followed by an offline relaunch
// would serve cached HTML whose bundle request misses and fails (blank app).
const swPath = 'dist/sw.js';
if (existsSync(swPath)) {
  const scriptSrcs = [...html.matchAll(/<script src="([^"]+_expo\/[^"]+\.js)"/g)].map((m) => m[1]);
  const fontHref = html.match(/<link rel="preload" href="([^"]+\.ttf)"/)?.[1];
  const precache = [...scriptSrcs, ...(fontHref ? [fontHref] : [])];
  let sw = readFileSync(swPath, 'utf8');
  if (precache.length > 0 && sw.includes('const PRECACHE = [];')) {
    sw = sw.replace('const PRECACHE = [];', `const PRECACHE = ${JSON.stringify(precache)};`);
    writeFileSync(swPath, sw);
    console.log(`patched dist/sw.js precache (${precache.length} bundle/font URLs)`);
  }
}

// 6. narration guard. The published audio index once pointed lesson IDs at
// narration that taught a different lesson (see docs/narration-incident-
// 2026-12-10.md). Nothing under dist/audio may be published unless it is on
// the reviewed allowlist, so the build fails here instead of on the live site.
const guard = spawnSync(process.execPath, ['scripts/narration-guard.mjs', 'dist'], { stdio: 'inherit' });
if (guard.status !== 0) {
  console.error('narration guard failed: dist/audio is not publishable (see docs/narration-incident-2026-12-10.md)');
  process.exit(1);
}
