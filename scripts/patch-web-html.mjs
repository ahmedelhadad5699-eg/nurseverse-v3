// Post-export web tweaks that Expo's template does not provide:
// 1. dark page background so nothing white flashes outside the React root;
// 2. web app manifest link (installable PWA);
// 3. service worker registration (offline app shell + static asset cache).
import { readFileSync, writeFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join as joinPath } from 'node:path';

const path = 'dist/index.html';
if (!existsSync(path)) {
  console.error('dist/index.html not found — run expo export first');
  process.exit(1);
}

let html = readFileSync(path, 'utf8');

const HEAD_TAGS = [
  '<style>html,body{background-color:#030B15;}</style>',
  '<link rel="manifest" href="./manifest.json" />',
  '<meta name="theme-color" content="#030B15" />',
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
  const href = './' + fontFile.replace(/^dist\//, '');
  const tag = `<link rel="preload" href="${href}" as="font" type="font/ttf" crossorigin />`;
  if (!html.includes('as="font"')) HEAD_TAGS.push(tag);
}

for (const tag of HEAD_TAGS) {
  if (!html.includes(tag)) html = html.replace('</head>', `${tag}</head>`);
}

const SW_REGISTER = `\n<script>
if ('serviceWorker' in navigator) {
  window.addEventListener('load', function () {
    navigator.serviceWorker.register('./sw.js').catch(function () {});
  });
}
</script>\n`;

if (!html.includes("serviceWorker.register")) {
  html = html.replace('</body>', `${SW_REGISTER}</body>`);
}

// GitHub Pages serves this app from a sub-path (/nurseverse-v3). The tab bar
// renders anchors as root-absolute paths ("/Main/More"), which resolve to the
// domain root and land on GitHub's own 404 page when a link is opened in a new
// tab or followed by a crawler. Prefix them with the app's own base path.
const BASE_PATH = '/nurseverse-v3';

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
