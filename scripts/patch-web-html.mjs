// Post-export web tweaks that Expo's template does not provide:
// 1. dark page background so nothing white flashes outside the React root;
// 2. web app manifest link (installable PWA);
// 3. service worker registration (offline app shell + static asset cache).
import { readFileSync, writeFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join as joinPath } from 'node:path';
import { createHash } from 'node:crypto';

const path = 'dist/index.html';
if (!existsSync(path)) {
  console.error('dist/index.html not found — run expo export first');
  process.exit(1);
}

let html = readFileSync(path, 'utf8');

// Absolute base path: relative manifest/icon/font URLs break when a
// deep link is served by 404.html at e.g. /nurseverse-v3/Main/More.
const BASE_PATH = '/nurseverse-v3';
// Canonical public origin for absolute OG/Twitter URLs (crawlers ignore
// relative og:image). Matches the live GitHub Pages deployment.
const SITE_URL = 'https://ahmedelhadad5699-eg.github.io/nurseverse-v3';

// Content-Security-Policy (meta form — GitHub Pages cannot set headers,
// so frame-ancestors/X-Content-Type-Options are not available here).
// script-src does NOT keep 'unsafe-inline': the only inline scripts
// are the shell scripts this patch injects (early errors, SW register,
// link fix, prefetch), and the hash step at the end of this file pins
// each one by sha256 in the final policy — injected markup therefore
// cannot execute script. script-src-attr 'none' likewise bans inline
// event handlers. style-src MUST keep 'unsafe-inline': RN-web injects
// <style> elements and style attributes at runtime with generated
// content that cannot be hashed ahead of time; removing it blanks
// the app. worker-src keeps blob: because Supabase realtime-js can
// spawn a heartbeat worker from a blob URL. Everything else is
// locked down: no plugins/objects, no
// <base> hijack, forms post only to self, and connect-src names the
// only backends the client talks to (Supabase REST/Auth/Realtime/
// Storage + the ai-proxy function on the same host, and the two
// public drug-reference APIs). connect-src names the ONE Supabase
// project host (keep in sync with SUPABASE_URL in
// src/backend/config.ts and the preconnect below) — a *.supabase.co
// wildcard would let injected code exfiltrate to any attacker's
// Supabase project. img-src allows https: because forum posts may
// attach an https image (validated in src/community/social.ts);
// media-src does not: lesson audio is same-origin or a blob: URL
// (NarrationPlayer), so no https media origin is ever needed.
// frame-src 'self': only the owner's own welcome.html frame (v19); no external iframe (OAuth
// is a top-level redirect), so no frame may be planted inside it.
// upgrade-insecure-requests: any stray http subresource is upgraded
// rather than loaded in cleartext. Deliberate consequence for the
// opt-in error-reporting endpoint (src/reliability/errorLog.ts): on
// web, a learner-supplied collector outside this allow-list is
// blocked by the browser — the Settings card says so honestly
// instead of promising a send the policy forbids. Inserted right
// after <meta charset> so the policy is parsed before any load.
const CSP =
  "default-src 'self'; script-src 'self'; script-src-attr 'none'; " +
  "style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https:; " +
  "media-src 'self' data: blob:; font-src 'self' data:; " +
  "connect-src 'self' https://bddrzagtzuhrhytthfwp.supabase.co " +
  'wss://bddrzagtzuhrhytthfwp.supabase.co ' +
  'https://rxnav.nlm.nih.gov https://api.fda.gov; ' +
  "worker-src 'self' blob:; manifest-src 'self'; object-src 'none'; " +
  "frame-src 'self'; base-uri 'self'; form-action 'self'; " +
  'upgrade-insecure-requests';
const CSP_TAG = `<meta http-equiv="Content-Security-Policy" content="${CSP}" />`;
if (html.includes('Content-Security-Policy')) {
  // Upgrade in place: re-running this patch on an existing dist must
  // not silently keep a previous build's weaker policy.
  html = html.replace(/<meta http-equiv="Content-Security-Policy" content="[^"]*"\s*\/>/i, CSP_TAG);
} else {
  html = /<meta charset="[^"]*"\s*\/>/i.test(html)
    ? html.replace(/(<meta charset="[^"]*"\s*\/>)/i, `$1${CSP_TAG}`)
    : html.replace(/(<head[^>]*>)/i, `$1${CSP_TAG}`);
}

const HEAD_TAGS = [
  '<style>html{scroll-padding-top:16px;scroll-padding-bottom:88px;}html,body{background-color:#04101F;overflow-x:clip;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility;overscroll-behavior-y:none;-webkit-tap-highlight-color:transparent;}::selection{background:rgba(0,229,255,.35);color:#E8F4FF;}:focus-visible{outline:2px solid #00E5FF !important;outline-offset:2px;border-radius:6px;}::-webkit-scrollbar{width:10px;height:10px;}::-webkit-scrollbar-track{background:#04101F;}::-webkit-scrollbar-thumb{background:#123049;border-radius:8px;border:2px solid #04101F;}::-webkit-scrollbar-thumb:hover{background:rgba(0,229,255,.55);} .nv-skip{position:absolute;left:12px;top:-72px;min-height:44px;display:inline-flex;align-items:center;gap:6px;z-index:9999;background:#04101F;color:#00E5FF;border:1px solid #00E5FF;border-radius:10px;padding:10px 16px;font:700 14px system-ui,sans-serif;text-decoration:none;transition:top .15s ease;}.nv-skip:focus-visible{top:12px;} @media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms !important;animation-delay:0ms !important;animation-iteration-count:1 !important;transition-duration:.01ms !important;transition-delay:0ms !important;scroll-behavior:auto !important;}}</style>',
  '<meta property="og:title" content="NurseVerse V3 — Global Nursing Education" />',
  '<meta property="og:description" content="751 openable nursing lessons (718-lesson curriculum + 33 specialty), English first with Arabic underneath, NCLEX diagnostics and clinical simulations." />',
  '<meta property="og:type" content="website" />',
  `<link rel="manifest" href="${BASE_PATH}/manifest.json" />`,
  '<meta name="theme-color" content="#04101F" />',
  '<meta name="description" content="NurseVerse V3 — Global Nursing Education. 718-lesson curriculum, NCLEX diagnostics, clinical simulations and competency training, English first with Arabic underneath." />',
  `<link rel="apple-touch-icon" href="${BASE_PATH}/icon-192.png" />`,
  '<meta name="mobile-web-app-capable" content="yes" />',
  '<meta name="apple-mobile-web-app-capable" content="yes" />',
  '<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />',
  '<meta name="apple-mobile-web-app-title" content="NurseVerse" />',
  // Global polish: complete social cards (real icon asset, no fake imagery),
  // dark colour-scheme so browser chrome/scrollbars match the locked navy,
  // and no iOS auto-linking of clinical numbers as phone numbers.
  '<meta name="color-scheme" content="dark" />',
  '<meta name="format-detection" content="telephone=no" />',
  '<meta name="referrer" content="strict-origin-when-cross-origin" />',
  '<meta property="og:site_name" content="NurseVerse V3" />',
  `<meta property="og:url" content="${SITE_URL}/" />`,
  `<meta property="og:image" content="${SITE_URL}/icon-512.png" />`,
  '<meta property="og:image:width" content="512" />',
  '<meta property="og:image:height" content="512" />',
  '<meta property="og:image:alt" content="NurseVerse V3 — Global Nursing Education" />',
  '<meta property="og:locale" content="en_US" />',
  '<meta property="og:locale:alternate" content="ar_EG" />',
  '<meta name="twitter:card" content="summary" />',
  '<meta name="twitter:title" content="NurseVerse V3 — Global Nursing Education" />',
  '<meta name="twitter:description" content="751 openable nursing lessons (718-lesson curriculum + 33 specialty), English first with Arabic underneath, NCLEX diagnostics and clinical simulations." />',
  `<meta name="twitter:image" content="${SITE_URL}/icon-512.png" />`,
];

// 4. preload the icon font. Expo injects the @font-face from JS, so on a cold
// load every Ionicons glyph paints as an empty square until the 442 KB TTF
// arrives (~14 s on a slow first visit). Preloading the exact asset the bundle
// will ask for puts it in flight before the first paint.
function findAsset(dir, match) {
  for (const entry of readdirSync(dir)) {
    const full = joinPath(dir, entry);
    if (statSync(full).isDirectory()) {
      const hit = findAsset(full, match);
      if (hit) return hit;
    } else if (match.test(entry)) {
      return full;
    }
  }
  return null;
}
const fontFile = existsSync('dist/assets')
  ? findAsset('dist/assets', /^Ionicons\.[0-9a-f]+\.ttf$/)
  : null;
// Fail loud, never publish silently degraded: without the font preload
// + precache below, icons paint as empty squares on slow first visits
// and the offline shell loses its font. A missing asset here means the
// export layout changed — fix this script, do not ship around it.
if (!fontFile) {
  console.error(
    'patch-web-html: Ionicons font not found under dist/assets — export layout changed? Refusing to publish without font preload/precache.',
  );
  process.exit(1);
}
const fontHref = BASE_PATH + '/' + fontFile.replace(/^dist\//, '');
{
  // fetchpriority=low: no icon can paint until the entry bundle has
  // downloaded AND executed, so the 442 KB font must not steal
  // bandwidth from that bundle on a slow first visit. It only needs
  // to arrive by first render, which the entry preload below gates.
  const tag = `<link rel="preload" href="${fontHref}" as="font" type="font/ttf" crossorigin fetchpriority="low" />`;
  if (!html.includes('as="font"')) HEAD_TAGS.push(tag);
}

// 4a. brand logo (boot splash + auth/home headers render it at
// <=220pt). Since v112 the logo is embedded in the entry bundle as a
// data URI (src/ui/brandLogo.ts) because the binary logo.png never
// reached gh-pages through the text-only publish pipeline and every
// logo rendered broken live — so there is no asset to preload or
// precache. Fail loud unless the inline logo is really in the entry
// bundle (or, if a future export emits the asset again, preload it
// low-priority and precache it as before).
const logoFile = existsSync('dist/assets')
  ? findAsset('dist/assets', /^logo\.[0-9a-f]+\.png$/)
  : null;
let logoHref = null;
if (logoFile) {
  logoHref = BASE_PATH + '/' + logoFile.replace(/^dist\//, '');
  if (!html.includes('as="image"')) {
    HEAD_TAGS.push(
      `<link rel="preload" href="${logoHref}" as="image" type="image/png" fetchpriority="low" />`,
    );
  }
} else {
  const logoSrc = readFileSync('src/ui/brandLogo.ts', 'utf8');
  const marker = logoSrc.match(/'([A-Za-z0-9+/=]{40,})'/)?.[1]?.slice(0, 40);
  const entryFile = existsSync('dist/_expo/static/js/web')
    ? readdirSync('dist/_expo/static/js/web').find((f) => /^AppEntry-.*\.js$/.test(f))
    : null;
  const entryText = entryFile
    ? readFileSync(joinPath('dist/_expo/static/js/web', entryFile), 'utf8')
    : '';
  if (!marker || !entryText.includes(marker)) {
    console.error(
      'patch-web-html: brand logo neither emitted as an asset nor embedded in the entry bundle — refusing to publish a logo-less shell.',
    );
    process.exit(1);
  }
  console.log('patch-web-html: brand logo embedded inline in entry bundle (no preload needed)');
}

// 4b. preload the entry bundle at high priority. Expo puts its
// <script defer> at the end of <body>, so without this the preload
// scanner only queues the ~4.8 MB entry after the head resources
// (including the font above). The entry is the critical path to
// first paint; say so explicitly.
const entrySrc = html.match(/<script src="([^"]+_expo\/[^"]+AppEntry-[^"]+\.js)"/)?.[1];
// Fail loud: no entry script means this is not a usable export; the
// SW stamp, preload and precache below would all silently degrade.
if (!entrySrc) {
  console.error(
    'patch-web-html: AppEntry script not found in dist/index.html — refusing to publish a shell with no entry bundle.',
  );
  process.exit(1);
}
if (!html.includes('as="script"')) {
  HEAD_TAGS.push(`<link rel="preload" href="${entrySrc}" as="script" fetchpriority="high" />`);
}

// 4c. preconnect the Supabase origin (auth session restore / community
// / sync run against it right after boot for signed-in learners), so
// the first API call skips DNS + TLS setup on mobile data. Keep this
// origin in sync with SUPABASE_URL in src/backend/config.ts; a stale
// value only wastes one idle handshake, it cannot break requests.
// crossorigin matches the CORS mode supabase-js fetches with, which
// is required for the preconnected socket to be reused.
HEAD_TAGS.push(
  '<link rel="preconnect" href="https://bddrzagtzuhrhytthfwp.supabase.co" crossorigin />',
);

// Insert each head tag once. Dedupe by meta name/property or link rel, not
// just exact string, so an Expo-template tag with different content never
// ends up duplicated alongside ours on a re-run.
function headTagPresent(tag) {
  if (html.includes(tag)) return true;
  const key = tag.match(/<meta (?:name|property)="([^"]+)"/)?.[1];
  if (key) return new RegExp(`<meta (?:name|property)="${key.replace(/[:]/g, '\\:')}"`).test(html);
  const rel = tag.match(/<link rel="([^"]+)"/)?.[1];
  if (rel && rel !== 'preload') return html.includes(`rel="${rel}"`);
  return false;
}
for (const tag of HEAD_TAGS) {
  if (!headTagPresent(tag)) html = html.replace('</head>', `${tag}</head>`);
}

// Safe areas (notch / Dynamic Island / home indicator): Expo's template
// viewport has no viewport-fit, so iOS letterboxes the page away from
// the hardware and env(safe-area-inset-*) always reads 0 — the root
// SafeAreaProvider (App.tsx) then has nothing to apply. viewport-fit=cover
// lets the locked-navy background bleed edge to edge (incl. installed
// PWA, black-translucent status bar above) while the provider pushes
// chrome clear via the real insets. Idempotent: re-runs keep one cover.
html = html.replace(
  /<meta name="viewport" content="([^"]*)"\s*\/>/,
  (_m, content) =>
    `<meta name="viewport" content="${/viewport-fit=/.test(content) ? content.replace(/viewport-fit=[^,]+/, 'viewport-fit=cover') : `${content}, viewport-fit=cover`}" />`,
);

// English-first document language/direction (Arabic is rendered underneath
// with its own RTL styling in-app). Enforce it regardless of the Expo
// template so screen readers use the right pronunciation rules.
html = html.replace(/<html([^>]*)>/i, (_m, attrs) => {
  const cleaned = attrs.replace(/\s(?:lang|dir)="[^"]*"/gi, '');
  return `<html${cleaned} lang="en" dir="ltr">`;
});

// Keyboard skip-link: first focusable element, visually hidden until
// focused (see .nv-skip above), jumping past shell chrome to the app root.
if (!html.includes('class="nv-skip"')) {
  html = html.replace(
    /(<body[^>]*>)/i,
    '$1<a class="nv-skip" href="#root">Skip to content · <span lang="ar" dir="rtl">تخطي للمحتوى</span></a>',
  );
}
if (/<div id="root"(?! tabindex)/.test(html)) {
  html = html.replace('<div id="root"', '<div id="root" tabindex="-1"');
}

// v117 instant boot splash: the entry bundle is ~886 KB gzip, so on
// slow mobile data first paint was a blank navy page for seconds —
// indistinguishable from a broken site. This static, identity-locked
// overlay (navy #04101F / cyan #00E5FF, no image fetch to compete
// with the bundle) paints with the HTML itself; the shell script
// below removes it the moment the app mounts into #root (or the
// stale-chunk rescue box appears), with a hard timeout so it can
// never trap the learner. Upgrade in place on re-patch, like the
// shell scripts, so re-running never duplicates it.
// Owner 2026-12-29: all real code, zero raster — identity radial navy,
// drawn heart-plus logo, Verse cyan, ECG, cyan progress bar, footer;
// inline SVG/CSS only (<8KB). Owner directive 2026-12-27: ECG trace in
// the locked identity (cyan #00E5FF on navy #04101F) instead of the
// circular spinner — inline SVG/CSS only, no library or image fetch, so
// it paints instantly on slow mobile data. The trace draws itself
// (stroke-dashoffset), a brighter pulse head travels along it, and
// prefers-reduced-motion shows the full trace still.
const BOOT_STYLE =
  '<style id="nv-boot-style">#nv-boot{position:fixed;inset:0;z-index:9998;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;background:radial-gradient(120% 70% at 50% 18%,#06345e 0%,#021c38 45%,#010a1e 100%);color:#f5faff;font-family:system-ui,sans-serif;text-align:center;padding:24px;box-sizing:border-box;pointer-events:none;overflow:hidden}#nv-boot:before,#nv-boot:after{content:"";position:absolute;left:-10%;right:-10%;height:180px;border-top:2px solid rgba(0,240,248,.5);border-radius:50%;pointer-events:none}#nv-boot:before{top:-120px;transform:rotate(-4deg)}#nv-boot:after{bottom:-130px;transform:rotate(-3deg);border-top-color:rgba(0,240,248,.75)}#nv-boot .nv-boot-heart{width:76px;height:76px;filter:drop-shadow(0 0 14px rgba(0,229,255,.65))}#nv-boot .nv-boot-name{font-size:34px;font-weight:800;letter-spacing:.5px}#nv-boot .nv-boot-name b{color:#00f0f8}#nv-boot .nv-boot-tag{color:#bed7eb;font-size:11px;font-weight:700;letter-spacing:4px;margin-top:-8px}#nv-boot .nv-boot-ecg{width:min(320px,82vw);height:auto;overflow:visible}#nv-boot .nv-ecg-base{fill:none;stroke:rgba(0,229,255,.18);stroke-width:2.5;stroke-linejoin:round;stroke-linecap:round}#nv-boot .nv-ecg-line{fill:none;stroke:#00f0f8;stroke-width:2.5;stroke-linejoin:round;stroke-linecap:round;stroke-dasharray:100;stroke-dashoffset:100;filter:drop-shadow(0 0 5px rgba(0,229,255,.8));animation:nv-ecg-draw 2.4s ease-in-out infinite}#nv-boot .nv-ecg-head{fill:none;stroke:#e8f4ff;stroke-width:3.5;stroke-linejoin:round;stroke-linecap:round;stroke-dasharray:10 90;stroke-dashoffset:110;filter:drop-shadow(0 0 7px rgba(0,229,255,.95));animation:nv-ecg-head 2.4s ease-in-out infinite}@keyframes nv-ecg-draw{0%{stroke-dashoffset:100;opacity:1}55%{stroke-dashoffset:0;opacity:1}80%{stroke-dashoffset:0;opacity:1}92%,100%{stroke-dashoffset:0;opacity:0}}@keyframes nv-ecg-head{0%{stroke-dashoffset:110;opacity:0}8%{opacity:1}55%{stroke-dashoffset:10;opacity:1}62%,100%{stroke-dashoffset:10;opacity:0}}#nv-boot .nv-boot-sub{color:#bed7eb;font-size:15px;line-height:1.7}#nv-boot .nv-boot-bar{width:min(280px,72vw);height:6px;border-radius:3px;background:rgba(0,195,230,.22);overflow:hidden}#nv-boot .nv-boot-bar i{display:block;height:100%;width:42%;border-radius:3px;background:linear-gradient(90deg,#00fbfc,#00e7fb);animation:nv-boot-slide 1.5s ease-in-out infinite}@keyframes nv-boot-slide{0%{transform:translateX(-110%)}100%{transform:translateX(280%)}}#nv-boot .nv-boot-foot{position:absolute;bottom:34px;left:0;right:0;color:#8fb0cc;font-size:11px;font-weight:700;letter-spacing:3px}@media (prefers-reduced-motion:reduce){#nv-boot .nv-ecg-line,#nv-boot .nv-ecg-head,#nv-boot .nv-boot-bar i{animation:none;stroke-dashoffset:0;opacity:1}#nv-boot .nv-ecg-head{display:none}}</style>';
if (html.includes('id="nv-boot-style"')) {
  html = html.replace(/<style id="nv-boot-style">[\s\S]*?<\/style>/, BOOT_STYLE);
} else {
  html = html.replace('</head>', `${BOOT_STYLE}</head>`);
}
const ECG_PATH =
  'M2 42 H58 q6-10 12 0 H92 l6 6 8-34 9 42 7-14 h34 q7-12 14 0 H318';
const BOOT_OVERLAY =
  `<div id="nv-boot" role="status" aria-label="Loading NurseVerse"><svg class="nv-boot-heart" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 86 C30 68 14 54 14 36 C14 22 24 13 36 13 C43 13 48 17 50 22 C52 17 57 13 64 13 C76 13 86 22 86 36 C86 54 70 68 50 86 Z" fill="none" stroke="#00f0f8" stroke-width="5" stroke-linejoin="round"/><path d="M50 34 V58 M38 46 H62" stroke="#00f0f8" stroke-width="6" stroke-linecap="round"/><path d="M74 78 A34 34 0 0 0 88 30" fill="none" stroke="#e8f4ff" stroke-width="3.4" stroke-linecap="round"/><circle cx="89" cy="27" r="4.4" fill="none" stroke="#e8f4ff" stroke-width="3"/><circle cx="72" cy="82" r="4.4" fill="#e8f4ff"/></svg><div class="nv-boot-name">Nurse<b>Verse</b> V3</div><div class="nv-boot-tag">GLOBAL NURSING EDUCATION</div><svg class="nv-boot-ecg" viewBox="0 0 320 80" aria-hidden="true"><path class="nv-ecg-base" d="${ECG_PATH}"/><path class="nv-ecg-line" pathLength="100" d="${ECG_PATH}"/><path class="nv-ecg-head" pathLength="100" d="${ECG_PATH}"/></svg><div class="nv-boot-sub">Loading your nursing platform…<br><span lang="ar" dir="rtl">جاري تحميل منصة التمريض…</span></div><div class="nv-boot-bar"><i></i></div><div class="nv-boot-foot">BETTER NURSES &bull; HEALTHIER TOMORROWS</div></div>`;
html = html.replace(/<div id="nv-boot"[\s\S]*?<\/div><\/div>/, '');
html = html.replace(/(<body[^>]*>)/i, `$1${BOOT_OVERLAY}`);

// Phase 26 hard-refresh rescue. The old registration (plain sw.js URL,
// on window load, nothing else) left stuck devices stuck: no update
// check while a PWA sat resumed in memory, the HTTP cache (GitHub
// Pages max-age=600) could answer the update check with the old
// worker, and skipWaiting/clients.claim swapped the controller
// without reloading the page, whose old JS then requested deleted
// lazy-chunk hashes (blank screens). Now: the worker URL is stamped
// with the entry-bundle hash so every build is a new script URL,
// updateViaCache:'none' bypasses the HTTP cache for the worker,
// reg.update() runs on register / tab-visible / hourly, and a
// controller change after an upgrade reloads the page exactly once
// (first-install claim does not reload). Publish order matters:
// sw.js must land before index.html (index last), as in Phase 25.
// Shell suffix: a shell-only release (v90 update rescue) keeps the same
// entry hash, so the stamp must still change or the version check and
// the sw.js?v= URL would see 'no update'. Identity untouched: navy
// #04101F / cyan #00E5FF / logo / mascot unchanged (Ahmed, 2026-12-18).
const BUILD_STAMP = (html.match(/AppEntry-([0-9a-f]+)\.js/)?.[1] ?? 'dev') + '-v134';

// Early error buffer + build stamp (error monitoring). The app's own
// handlers (src/reliability/errorLog.ts) install from a React effect,
// so a crash while the entry bundle evaluates — the blank-navy-page
// class — left no record at all. This tiny inline script runs first
// in <head> (right after the CSP meta; this script is one of the
// shell scripts the CSP pins by sha256 at the end of this file),
// stamps the build, and
// buffers up to 10 raw boot errors IN MEMORY ONLY. Nothing is
// persisted or sent here: errorLog drains the buffer on install,
// scrubs every record before storage, and nulls the buffer, which
// switches these listeners off so live errors record exactly once.
// Resource-load errors (script/img 404s) are ignored — the stale-
// chunk rescue below owns those; only JS errors/rejections buffer.
const EARLY_ERRORS = `<script id="nv-early-errors">
(function () {
  window.__nvBuild = '${BUILD_STAMP}';
  if (window.__nvEarlyErrors) return;
  window.__nvEarlyErrors = [];
  function push(source, err, message) {
    var buf = window.__nvEarlyErrors;
    if (!buf || buf.length >= 10) return;
    try {
      buf.push({
        at: Date.now(),
        source: source,
        name: err && err.name ? String(err.name).slice(0, 80) : 'Error',
        message: String((err && err.message) || message || 'Unknown boot error').slice(0, 300),
        stack: err && err.stack ? String(err.stack).slice(0, 1200) : undefined
      });
    } catch (e) {}
  }
  window.addEventListener('error', function (event) {
    if (event.target && event.target !== window && event.target.tagName) return;
    push('window-error', event.error, event.message);
  }, true);
  window.addEventListener('unhandledrejection', function (event) {
    push('unhandled-rejection', event.reason, 'Unhandled promise rejection');
  });
})();
</script>`;
// Insert once, upgrade in place on re-run (a re-patch of an existing
// dist must carry this build's stamp, not a previous build's).
if (html.includes('id="nv-early-errors"')) {
  html = html.replace(/<script id="nv-early-errors">[\s\S]*?<\/script>/, EARLY_ERRORS);
} else if (html.includes(CSP_TAG)) {
  html = html.replace(CSP_TAG, CSP_TAG + EARLY_ERRORS);
} else {
  html = html.replace(/(<head[^>]*>)/i, `$1${EARLY_ERRORS}`);
}

const SW_REGISTER = `\n<script>
(function () {
  // v117: remove the static boot splash as soon as the app mounts
  // (first child of #root — app loading splash or stale-chunk rescue
  // box alike). Hard 45s fallback: the overlay must never outlive a
  // failed boot and hide the rescue UI.
  (function () {
    var boot = document.getElementById('nv-boot');
    var root = document.getElementById('root');
    if (!boot) return;
    var done = false;
    function dismiss() {
      if (done) return;
      done = true;
      // v134: a successful mount clears the boot-rescue flag, so a
      // later stuck launch in the same session can rescue once again
      // (the flag only blocks a loop within one stuck boot).
      try { sessionStorage.removeItem('nv-boot-rescue'); } catch (e) {}
      if (boot.parentNode) boot.parentNode.removeChild(boot);
    }
    if (!root || root.firstChild) { dismiss(); return; }
    var observer = new MutationObserver(function () {
      if (root.firstChild) { observer.disconnect(); dismiss(); }
    });
    observer.observe(root, { childList: true });
    // v132 (Ahmed 2026-12-29: loading stood forever on his phone):
    // never trap the learner on the splash.
    // v134 (Ahmed 2026-12-29: platform would not open after v133,
    // while every live file answered 200 — a stale/poisoned saved
    // shell on the phone is the likely cause, and a plain reload
    // just re-read it): if the app still has not mounted after 12s
    // and the browser is online, rescue automatically ONCE per
    // session+build — delete ONLY the shell caches
    // (nurseverse-v3-shell-*; the content cache with downloaded
    // lessons/audio and all account/local data stay untouched),
    // then reload once with a cache-bust query so the fresh shell
    // is fetched. Offline never deletes the shell (it is the only
    // copy that can open without a connection), and a second stuck
    // boot in the same session shows the manual retry instead of
    // looping; that button runs the same shell-only clear by hand.
    var warned = false;
    var rescuing = false;
    function rescueFlagged() {
      try {
        return sessionStorage.getItem('nv-boot-rescue') === String(window.__nvBuild || '1');
      } catch (e) {
        return /[?&]nvrescue=/.test(window.location.search);
      }
    }
    function clearShellAndReload() {
      if (rescuing || done) return;
      rescuing = true;
      try {
        sessionStorage.setItem('nv-boot-rescue', String(window.__nvBuild || '1'));
      } catch (e) {}
      var finished = false;
      function finish() {
        if (finished) return;
        finished = true;
        if (done) return;
        var url = new URL(window.location.href);
        url.searchParams.set('v', String(window.__nvBuild || ''));
        url.searchParams.set('nvrescue', String(Date.now()));
        window.location.replace(url.toString());
      }
      // A hung Cache Storage API must not trap the splash either.
      setTimeout(finish, 3000);
      if (!window.caches || !caches.keys) { finish(); return; }
      caches.keys().then(function (keys) {
        return Promise.all(keys.filter(function (k) {
          return k.indexOf('nurseverse-v3-shell-') === 0;
        }).map(function (k) { return caches.delete(k); }));
      }).then(finish, finish);
    }
    function note(text) {
      boot.style.pointerEvents = 'auto';
      var msg = document.createElement('div');
      msg.setAttribute('lang', 'ar'); msg.setAttribute('dir', 'rtl');
      msg.setAttribute('style', 'color:#e8f4ff;font-size:16px;line-height:1.8;max-width:320px');
      msg.textContent = text;
      boot.appendChild(msg);
    }
    function warn() {
      if (done || warned || rescuing) return;
      warned = true;
      note(navigator.onLine === false
        ? 'مفيش اتصال بالإنترنت دلوقتي. المنصة هتفتح من النسخة المحفوظة لو موجودة، أو حاول تاني لما النت يرجع.'
        : 'المنصة لسه ما فتحتش. دوس إعادة المحاولة وهننضّف النسخة المحفوظة من الشل بس — دروسك وصوتك وحسابك زي ما هما.');
      var btn = document.createElement('button');
      btn.textContent = 'إعادة المحاولة · Retry';
      btn.setAttribute('style', 'border:1px solid #00f0f8;background:linear-gradient(90deg,#00fbfc,#00e7fb);color:#02101f;border-radius:999px;padding:12px 28px;font-weight:800;font-size:16px;cursor:pointer');
      btn.addEventListener('click', function () {
        if (navigator.onLine === false) window.location.reload();
        else clearShellAndReload();
      });
      boot.appendChild(btn);
    }
    function stuck() {
      if (done || rescuing) return;
      if (navigator.onLine === false || rescueFlagged()) { warn(); return; }
      warned = true;
      note('المنصة ما فتحتش من النسخة المحفوظة، فبننضّف الشل القديم وبنعيد التحميل مرة واحدة تلقائياً… دروسك وصوتك وحسابك مش هيتمسوا.');
      clearShellAndReload();
    }
    if (navigator.onLine === false) setTimeout(warn, 2500);
    window.addEventListener('offline', warn);
    setTimeout(stuck, 12000);
    setTimeout(function () { observer.disconnect(); if (!warned) dismiss(); }, 45000);
  })();
  // Entry chunk 404 (stale index/chunk map): reload once per session
  // to pick up the fresh shell; if it still fails, show an honest
  // retry instead of a blank navy page. Never loops.
  window.addEventListener('error', function (event) {
    var t = event.target;
    if (!t || t.tagName !== 'SCRIPT' || !/_expo\\//.test(t.src || '')) return;
    try {
      var last = Number(sessionStorage.getItem('nv-stale-reload') || 0);
      if (!last || Date.now() - last > 120000) {
        sessionStorage.setItem('nv-stale-reload', String(Date.now()));
        window.location.reload();
        return;
      }
    } catch (e) {}
    var root = document.getElementById('root');
    if (root && !root.firstChild) {
      var box = document.createElement('div');
      box.setAttribute('style', 'min-height:100%;display:flex;flex-direction:column;gap:12px;align-items:center;justify-content:center;background:#04101F;color:#fff;font-family:sans-serif;padding:24px;text-align:center');
      var en = document.createElement('div');
      en.textContent = 'This screen could not load. Check your connection and try again.';
      var ar = document.createElement('div');
      ar.textContent = 'الشاشة دي ما اتحملتش. اتأكد من النت وحاول تاني.';
      var btn = document.createElement('button');
      btn.textContent = 'Retry · إعادة المحاولة';
      btn.setAttribute('style', 'border:1px solid #00E5FF;background:transparent;color:#00E5FF;border-radius:12px;padding:10px 20px;font-weight:700');
      btn.addEventListener('click', function () {
        try { sessionStorage.removeItem('nv-stale-reload'); } catch (e) {}
        window.location.reload();
      });
      box.appendChild(en);
      box.appendChild(ar);
      box.appendChild(btn);
      root.appendChild(box);
    }
  }, true);
  // v90 version check: GitHub Pages CDN (max-age=600) + the SW
  // navigation-timeout race could keep an open/resumed page on the
  // previous build (Ahmed saw the old embedded Forum after v86 was
  // published). Poll build-version.json no-store; on mismatch reload
  // ONCE per build via a cache-bust query (auth/local data untouched).
  (function () {
    var build = window.__nvBuild;
    if (!build || build === 'dev') return;
    function checkVersion() {
      // v116: a hidden/backgrounded tab (or offline phone) must not
      // burn mobile data polling every minute for a build it cannot
      // show yet. visibilitychange/online below re-check the moment
      // the learner actually returns, so freshness is unchanged.
      if (document.hidden || navigator.onLine === false) return;
      fetch('${BASE_PATH}/build-version.json?t=' + Date.now(), { cache: 'no-store' })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (v) {
          if (!v || !v.build || v.build === build) return;
          try {
            if (sessionStorage.getItem('nv-version-reload') === v.build) return;
            sessionStorage.setItem('nv-version-reload', v.build);
          } catch (e) {}
          var url = new URL(window.location.href);
          url.searchParams.set('v', v.build);
          window.location.replace(url.toString());
        })
        .catch(function () {});
    }
    setTimeout(checkVersion, 3000);
    setInterval(checkVersion, 60 * 1000);
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') checkVersion();
    });
    window.addEventListener('online', checkVersion);
  })();
  if (!('serviceWorker' in navigator)) return;
  var hadController = !!navigator.serviceWorker.controller;
  var reloading = false;
  navigator.serviceWorker.addEventListener('controllerchange', function () {
    if (!hadController || reloading) return;
    reloading = true;
    window.location.reload();
  });
  function register() {
    navigator.serviceWorker
      .register('${BASE_PATH}/sw.js?v=${BUILD_STAMP}', { updateViaCache: 'none' })
      .then(function (reg) {
        var lastCheck = 0;
        function check() {
          // v116: same hidden/offline guard as the version check —
          // no update fetch while backgrounded; visible/online
          // re-checks immediately on return.
          if (document.hidden || navigator.onLine === false) return;
          // Throttle to one check a minute: visibilitychange fires on
          // every app switch, but the old 15-minute throttle left an
          // open page on the previous build long after publishing
          // (Ahmed, 2026-12-18). sw.js is small and updateViaCache
          // is 'none', so a minute cadence is cheap insurance.
          if (Date.now() - lastCheck < 60 * 1000) return;
          lastCheck = Date.now();
          reg.update().catch(function () {});
        }
        check();
        document.addEventListener('visibilitychange', function () {
          if (document.visibilityState === 'visible') check();
        });
        window.addEventListener('online', check);
        setInterval(check, 60 * 1000);
      })
      .catch(function () {});
  }
  // Returning / stuck devices (existing controller or registration)
  // register immediately: the Phase 26 update rescue must not wait.
  // A true first visit defers registration to load + idle instead:
  // install precaches the entry bundle + font with cache:'reload',
  // which on first visit duplicates the very downloads first paint
  // is waiting on and starves them on slow mobile data. Deferring
  // sequences precache (and, via controllerchange, the chunk
  // prefetch) after the app is already on screen.
  function deferRegister() {
    var idle = function () {
      if ('requestIdleCallback' in window) requestIdleCallback(register, { timeout: 3000 });
      else setTimeout(register, 1000);
    };
    if (document.readyState === 'complete') idle();
    else window.addEventListener('load', idle);
  }
  if (hadController) register();
  else if (navigator.serviceWorker.getRegistration) {
    navigator.serviceWorker.getRegistration()
      .then(function (reg) { if (reg) register(); else deferRegister(); })
      .catch(deferRegister);
  } else deferRegister();
})();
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

// Inject once; if a previous (pre-Phase-26) registration block is
// already in the HTML, strip it first so re-running this patch on an
// existing dist upgrades the registration instead of duplicating it
// or leaving the stuck-device behaviour in place.
// Always upgrade in place: the previous guard skipped re-injection
// when any updateViaCache block existed, so a re-patched dist kept
// the old registration code (and its update throttle) forever.
html = html.replace(/\n*<script>[\s\S]*?__nurseverseInstallPrompt[\s\S]*?<\/script>\n?/, '');
html = html.replace('</body>', `${SW_REGISTER}</body>`);

// GitHub Pages serves this app from a sub-path (/nurseverse-v3). The tab bar
// renders anchors as root-absolute paths ("/Main/More"), which resolve to the
// domain root and land on GitHub's own 404 page when a link is opened in a new
// tab or followed by a crawler. Prefix them with the app's own base path.
// Only added subtrees are scanned. The previous version re-ran a
// document-wide querySelectorAll('a[href^="/"]') on EVERY DOM
// mutation batch — in a React app that mutates constantly (lists,
// timers, animations) that is steady main-thread tax on low-end
// phones for links that were already fixed. React sets href when it
// creates the anchor, so scanning added nodes covers new links;
// the one full scan at startup covers anything already present.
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
  function fixTree(node) {
    if (!node || node.nodeType !== 1) return;
    if (node.tagName === 'A') fix(node);
    if (!node.querySelectorAll) return;
    var links = node.querySelectorAll('a[href^="/"]');
    for (var i = 0; i < links.length; i += 1) fix(links[i]);
  }
  document.addEventListener('DOMContentLoaded', scan);
  if (document.readyState !== 'loading') scan();
  new MutationObserver(function (mutations) {
    for (var i = 0; i < mutations.length; i += 1) {
      var added = mutations[i].addedNodes;
      for (var j = 0; j < added.length; j += 1) fixTree(added[j]);
    }
  }).observe(document.documentElement, { childList: true, subtree: true });
})();
</script>\n`;

// Always upgrade in place (same rule as SW_REGISTER/prefetch): a
// re-patch must produce byte-identical shell scripts in a fixed
// order, never rotate/duplicate them or pin a previous build's copy.
html = html.replace(
  /\n*<script>\n\(function \(\) \{\n {2}var base = '\/nurseverse-v3';[\s\S]*?<\/script>\n?/,
  '',
);
html = html.replace('</body>', `${LINK_FIX}</body>`);

// Phase 34 (Ahmed: most pages still not opening via link): lazy screen
// chunks failed on his 4G / stale shell. After first paint, fetch the
// lazy screen chunks in the background so the service worker caches
// them; by the time a screen is tapped it loads from cache instantly.
//
// Phase 67 rewrite — the Phase 34 version was itself starving tapped
// screens, three ways:
//  1. It fetched EVERY non-entry chunk, including the 14 authored*
//     question-depth data chunks (~15.9 MB) and CodeBlueSim (~784 KB):
//     ~17.8 MB of background traffic on Ahmed's 4G. Now only screen
//     chunks up to 128 KB are prefetched (~0.95 MB total); big/data
//     chunks load on demand when their screen is actually opened.
//  2. It never consumed the response body, and fetch() resolves on
//     headers — so "sequential" fetches actually overlapped and the
//     bodies downloaded in parallel (the Phase 27 precache failure
//     all over again). Now each body is awaited (arrayBuffer) before
//     the next fetch starts, with a pause between chunks.
//  3. It started 1.5s after load whether or not the service worker
//     controlled the page yet (uncontrolled fetches bypass the SW
//     cache and only sit in the 10-minute HTTP cache), never checked
//     res.ok (a stale-shell 404 counted as success), and never
//     retried a dropped chunk. Now it waits for SW control (5s cap),
//     verifies ok, retries each chunk once, and pauses while the tab
//     is hidden, offline, or on save-data / 2G.
// Order: high-traffic next hops first (Profile/Settings/StudyPlan/
// QuizRunner and the Tools/More destinations Ahmed taps), then the
// rest smallest-first. Drug Reference is eager now; it stays first in
// the priority list so it is still covered if it ever returns to lazy
// for entry-size reasons. The loader's own retries still cover a tap
// before prefetch reaches a chunk.
const PREFETCH_PRIORITY = [
  'DrugReferenceScreen',
  'ProfileScreen',
  'SettingsScreen',
  'StudyPlanScreen',
  'QuizRunnerScreen',
  'DiseasesScreen',
  // Nursing Audio Dictionary (2026-12-23): Tools next-hop like Drug
  // Reference; prefetched only while its chunk stays <=128 KB.
  'NursingDictionaryScreen',
  'SpecialtiesScreen',
  'SpecialtyDetailScreen',
  'LibraryScreen',
  'MessagesScreen',
  'ReviewScreen',
  'ExamScreen',
  'NclexDiagnosticScreen',
  'CommunityScreen',
  'ForumScreen',
  'StoreScreen',
  'DKACarePlanScreen',
];
const PREFETCH_MAX_BYTES = 128 * 1024;
// v113: Community (~216 KB) and DiseaseDetail (~256 KB) are high-traffic
// next hops that the 128 KB cap silently excluded despite their priority
// listing, so tapping them always waited on a cold chunk fetch. They are
// prefetched LAST (after every <=128 KB chunk, so they never starve the
// small next hops) under a hard 256 KB cap, with the same sequential,
// low-priority, hidden/offline/save-data/2G guards. SpecialtyDetail
// (~366 KB) and CodeBlueSim (~519 KB) stay on-demand.
const PREFETCH_LARGE_MAX_BYTES = 256 * 1024;
const PREFETCH_LARGE_SCREENS = ['CommunityScreen', 'DiseaseDetailScreen'];
const chunkDir = 'dist/_expo/static/js/web';
if (!existsSync(chunkDir)) {
  // Not fatal (a single-bundle export needs no prefetch), but never
  // silent: lazy screens would lose their background warm-up.
  console.warn(
    `patch-web-html: WARNING ${chunkDir} not found — no screen-chunk prefetch injected.`,
  );
}
if (existsSync(chunkDir)) {
  // Always upgrade in place (like SW_REGISTER above): the old
  // includes-guard meant re-patching an existing dist kept the
  // previous build's prefetch script forever, so shell-only fixes
  // to it (v116 hidden/offline pause) would never reach phones.
  html = html.replace(/\n*<script id="nv-prefetch-chunks">[\s\S]*?<\/script>\n?/, '');
  const rank = (f) => {
    const i = PREFETCH_PRIORITY.findIndex((name) => f.startsWith(`${name}-`));
    return i === -1 ? PREFETCH_PRIORITY.length : i;
  };
  const chunks = readdirSync(chunkDir)
    .filter((f) => f.endsWith('.js') && f.includes('Screen-'))
    .map((f) => ({ f, size: statSync(joinPath(chunkDir, f)).size }))
    .filter(
      (c) =>
        c.size <= PREFETCH_MAX_BYTES ||
        (c.size <= PREFETCH_LARGE_MAX_BYTES &&
          PREFETCH_LARGE_SCREENS.some((name) => c.f.startsWith(`${name}-`))),
    )
    .sort(
      (a, b) =>
        Number(a.size > PREFETCH_MAX_BYTES) - Number(b.size > PREFETCH_MAX_BYTES) ||
        rank(a.f) - rank(b.f) ||
        a.size - b.size,
    )
    .map((c) => `${BASE_PATH}/_expo/static/js/web/${c.f}`);
  const PREFETCH = `\n<script id="nv-prefetch-chunks">
(function(){
var urls=${JSON.stringify(chunks)};
var i=0,retried={},busy=false,started=false;
function conn(){return navigator.connection||{}}
function blocked(){var c=conn();return document.hidden||navigator.onLine===false||c.saveData||/(^|-)2g$/.test(c.effectiveType||'')}
function wait(ms){return new Promise(function(r){setTimeout(r,ms)})}
function step(){
  if(!started||busy||i>=urls.length)return;
  // v116: while hidden/offline/save-data, wake every 15s instead of
  // 3s (visibility/online listeners below resume instantly on
  // return, so no chunk waits longer than before in practice).
  if(blocked()){setTimeout(step,15000);return}
  busy=true;
  var url=urls[i];
  var go=function(){
    fetch(url,{priority:'low'}).then(function(res){
      if(!res.ok)throw new Error('prefetch '+res.status);
      return res.arrayBuffer();
    }).then(function(){busy=false;i+=1;setTimeout(step,250)}).catch(function(){
      busy=false;
      if(!retried[url]){retried[url]=1;setTimeout(step,2000)}
      else{i+=1;setTimeout(step,250)}
    });
  };
  // Repeat visit: chunks already in the SW cache need no fetch at
  // all. The SW would answer cache-first anyway, but that still
  // round-trips the worker and materialises each body via
  // arrayBuffer() (~764 KB total) on every launch. Read-only
  // caches.match on our own hashed chunk URLs is safe on the shared
  // Pages origin. A miss/error falls through to the real fetch.
  if(window.caches&&caches.match){
    caches.match(url).then(function(hit){
      if(hit){busy=false;i+=1;setTimeout(step,50)}else go();
    }).catch(go);
  }else go();
}
document.addEventListener('visibilitychange',function(){if(!document.hidden)step()});
window.addEventListener('online',step);
function start(){
  var begin=function(){started=true;setTimeout(step,1500)};
  if(!('serviceWorker' in navigator)){begin();return}
  if(navigator.serviceWorker.controller){begin();return}
  var done=false;
  var go=function(){if(!done){done=true;begin()}};
  navigator.serviceWorker.addEventListener('controllerchange',go);
  // 30s cap, not 5s: first-install registration is deferred to
  // load+idle (see SW_REGISTER) and install then precaches the
  // entry+font before claiming, so control can legitimately arrive
  // well after 5s on slow data. Starting earlier would fetch chunks
  // uncontrolled — bypassing the SW cache this prefetch exists to
  // fill — and compete with the precache. If the worker never
  // controls (blocked/failed), prefetch still runs after the cap
  // and at least warms the HTTP cache.
  setTimeout(go,30000);
}
if(document.readyState==='complete')start();else window.addEventListener('load',start);
})();
</script>\n`;
  html = html.replace('</body>', `${PREFETCH}</body>`);
  console.log(
    `injected sequential prefetch for ${chunks.length} screen chunks (<=128KB priority first, named <=256KB high-traffic last)`,
  );
}

// Fail loud if any inline shell script does not parse: template-literal
// escape eating shipped a SyntaxError that killed SW registration on
// every load (2026-12-11). Parse-only check, never executed here.
for (const m of html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)) {
  if (!m[1].trim()) continue;
  try {
    new Function(m[1]);
  } catch (e) {
    console.error(
      `patch-web-html: inline shell script does not parse (${e.message}) — refusing to publish.`,
    );
    process.exit(1);
  }
}

// Pin every inline shell script by sha256 in the CSP (see the policy
// comment at the top): script-src stays 'self' + these hashes, with
// NO 'unsafe-inline', so markup injected at runtime cannot execute.
// Hashes are computed from the exact final bytes between the script
// tags — the same bytes the browser hashes. Fail loud if the meta or
// the scripts are missing: shipping 'unsafe-inline' again, or a
// policy that blocks our own shell, must break the build here.
{
  const hashes = [];
  for (const m of html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)) {
    if (!m[1].trim()) continue;
    hashes.push(`'sha256-${createHash('sha256').update(m[1], 'utf8').digest('base64')}'`);
  }
  if (hashes.length === 0) {
    console.error(
      'patch-web-html: no inline shell scripts found to pin in CSP — refusing to publish.',
    );
    process.exit(1);
  }
  const pinned = CSP.replace("script-src 'self';", `script-src 'self' ${hashes.join(' ')};`);
  if (pinned === CSP) {
    console.error('patch-web-html: CSP script-src pinning failed — refusing to publish.');
    process.exit(1);
  }
  const before = html;
  html = html.replace(
    /<meta http-equiv="Content-Security-Policy" content="[^"]*"\s*\/>/i,
    `<meta http-equiv="Content-Security-Policy" content="${pinned}" />`,
  );
  if (html === before) {
    console.error('patch-web-html: CSP meta not found for hash pinning — refusing to publish.');
    process.exit(1);
  }
  console.log(`pinned ${hashes.length} inline shell scripts in CSP (no script unsafe-inline)`);
}

writeFileSync(path, html);
// Phase 19 (design audit P0): GitHub Pages deep links need 404.html to be
// the app shell itself, otherwise /nurseverse-v3/Main/... returns GitHub's
// own 404 instead of the app. Same patched HTML, written every build.
writeFileSync('dist/404.html', html);
writeFileSync(
  'dist/build-version.json',
  JSON.stringify({ build: BUILD_STAMP, shell: 'v134' }) + '\n',
);
console.log(
  'patched dist/index.html + dist/404.html (dark background, manifest, service worker, base-path links, focus-visible)',
);

// 5. precache the exact bundle + font + logo this build references.
// Without this, the service worker only caches them when a later,
// SW-controlled load fetches them — a single first visit followed by
// an offline relaunch would serve cached HTML whose bundle request
// misses and fails (blank app).
const swPath = 'dist/sw.js';
// Fail loud on every silent-skip path this section used to have: a
// published SW with an empty precache is exactly the blank-offline-app
// failure above, and it must break the build, not reach learners.
if (!existsSync(swPath)) {
  console.error(
    'patch-web-html: dist/sw.js not found — refusing to publish without a service worker.',
  );
  process.exit(1);
}
{
  const scriptSrcs = [...html.matchAll(/<script src="([^"]+_expo\/[^"]+\.js)"/g)].map((m) => m[1]);
  // Phase 22 bundle split: index.html references only the entry chunk;
  // the other screens are lazy Metro chunks. Precache every JS chunk
  // (background SW install, allSettled) so a screen first opened
  // offline still loads — total JS is smaller than the old single
  // bundle that used to be precached whole.
  // Phase 27: precache entry + font only. Precaching every lazy chunk
  // (~8 MB) on install starved on-demand chunk loads on slow mobile
  // data — the learner's tap competed with 50 background downloads.
  // v56: + brand logo (147 KB, hashed) so offline boot/auth screens
  // keep their branding; still nothing lazy.
  const precache = [...new Set([...scriptSrcs, fontHref, ...(logoHref ? [logoHref] : [])])];
  if (scriptSrcs.length === 0) {
    console.error(
      'patch-web-html: no _expo script in dist/index.html — precache would be empty. Refusing to publish.',
    );
    process.exit(1);
  }
  let sw = readFileSync(swPath, 'utf8');
  if (!/const PRECACHE = \[[^\]]*\];/.test(sw)) {
    console.error(
      'patch-web-html: PRECACHE placeholder not found in dist/sw.js — refusing to publish an SW with no precache.',
    );
    process.exit(1);
  }
  sw = sw.replace(/const PRECACHE = \[[^\]]*\];/, `const PRECACHE = ${JSON.stringify(precache)};`);
  writeFileSync(swPath, sw);
  console.log(`patched dist/sw.js precache (${precache.length} bundle/font/logo URLs)`);
}
