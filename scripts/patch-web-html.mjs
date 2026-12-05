// Post-export web tweaks that Expo's template does not provide:
// 1. dark page background so nothing white flashes outside the React root;
// 2. web app manifest link (installable PWA);
// 3. service worker registration (offline app shell + static asset cache).
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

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

writeFileSync(path, html);
console.log('patched dist/index.html (dark background, manifest, service worker)');
