// One-session end-to-end sweep: load the app once, then for every screen
// collect its controls and press each one, returning to the screen through the
// navigation instead of reloading the page (reloading was the slow part).
//
// usage: ONLY=11,19 node tools/design/e2e.mjs
// writes /tmp/e2e-report.json (rewritten after every screen) and prints a summary
import puppeteer from 'puppeteer-core';
import fs from 'fs';

const BASE = 'http://127.0.0.1:8123/nurseverse-v3/';
const only = (process.env.ONLY || '').split(',').filter(Boolean);
const want = (n) => only.length === 0 || only.includes(n);
const MAX_BUTTONS = Number(process.env.MAX_BUTTONS || 40);
const PRESS_WAIT = Number(process.env.PRESS_WAIT || 220);

const IGNORE = [
  'Screen native module has not been linked',
  "Screen native module hasn't been linked",
  'shadow* style props are deprecated',
  'props.pointerEvents is deprecated',
  'useNativeDriver',
  'Failed to load resource',
  'Download the React DevTools',
];

const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: 'new',
  args: ['--no-sandbox', '--disable-dev-shm-usage'],
});
const page = await browser.newPage();
await page.setViewport({ width: 480, height: 1100, deviceScaleFactor: 1 });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let errors = [];
page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
page.on('console', (m) => {
  if (m.type() !== 'error') return;
  const t = m.text();
  if (IGNORE.some((s) => t.includes(s))) return;
  errors.push(`console: ${t.slice(0, 200)}`);
});

await page.evaluateOnNewDocument(() => {
  localStorage.setItem(
    '@nurseverse/profile/v1',
    JSON.stringify({
      signedIn: true,
      profile: {
        name: 'Basma Ahmed',
        email: 'basma.ahmed@example.com',
        role: 'Nursing Student',
        academic: { institution: 'Cairo University', program: 'Nursing', year: '3rd Year' },
        localPin: '1234',
        createdAtISO: '2026-12-01T00:00:00.000Z',
      },
    })
  );
  const days = [0, 1, 2, 3, 4].map((i) => {
    const d = new Date();
    d.setDate(d.getDate() - i);
    return d.toISOString().slice(0, 10);
  });
  localStorage.setItem(
    '@nurseverse/progress/v1',
    JSON.stringify({
      completedLessonIds: ['NV-L18-001', 'NV-L18-002', 'NV-L18-003'],
      activityDays: days,
      quizAttempts: {},
      cardReviews: {},
    })
  );
});

const txt = () => page.evaluate(() => document.body.innerText.replace(/\s+/g, ' ').trim());

async function clickText(t) {
  return page.evaluate((t) => {
    const byLabel = document.querySelector(`[aria-label="${t}"]`);
    const els = [...document.querySelectorAll('div,span,a')];
    const el = byLabel || els.find((e) => e.children.length === 0 && e.textContent.trim() === t);
    if (!el) return false;
    let target = el;
    for (let n = el; n; n = n.parentElement) {
      const s = getComputedStyle(n);
      if (n.getAttribute('role') === 'button' || n.tabIndex >= 0 || s.cursor === 'pointer') {
        target = n;
        break;
      }
    }
    for (const type of ['pointerdown', 'pointerup', 'click']) {
      target.dispatchEvent(new MouseEvent(type, { bubbles: true, cancelable: true }));
    }
    return true;
  }, t);
}

async function controls() {
  return page.evaluate(() => {
    const out = [];
    const seen = new Set();
    for (const e of [...document.querySelectorAll('[role="button"], [aria-label], [tabindex="0"]')]) {
      const label = (e.getAttribute('aria-label') || e.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 48);
      if (!label || seen.has(label)) continue;
      const r = e.getBoundingClientRect();
      if (r.width < 4 || r.height < 4) continue;
      seen.add(label);
      out.push(label);
    }
    return out;
  });
}

async function press(label) {
  return page.evaluate((label) => {
    const nodes = [...document.querySelectorAll('[role="button"], [aria-label], [tabindex="0"]')];
    const el = nodes.find(
      (e) => ((e.getAttribute('aria-label') || e.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 48)) === label
    );
    if (!el) return false;
    for (const type of ['pointerdown', 'pointerup', 'click']) {
      el.dispatchEvent(new MouseEvent(type, { bubbles: true, cancelable: true }));
    }
    return true;
  }, label);
}

const NAV = /^(Home|Learning Path|Levels & Courses|Exams & Quizzes|Clinical Cases|Simulation Lab|Study Plan|Store|Forum|Doctor Channels|Challenges|Community|Library & Resources|Messages|Notifications|Settings|Profile|Log Out|Search|Clear search)$/;

const SCREENS = {
  '11': ['Home'],
  '19': ['Learn'],
  '06': ['Quizzes'],
  '01': ['Store'],
  '03': ['Community'],
  '04': ['Notifications'],
  '07': ['Messages'],
  '08': ['Clinical Cases'],
  '10': ['Challenges'],
  '12': ['Simulation Lab'],
  '13': ['Specialty Tracks'],
  '16': ['Doctor Channels'],
  '18': ['Profile'],
  '20': ['Settings'],
  '23': ['Library & Resources'],
  '24': ['Forum'],
  '25': ['More', 'Study Plan', 'Study Plan'],
};

/** Walk to a screen from wherever we are: Home first, then the nav trail. */
async function goto(trail) {
  await clickText('Home');
  await sleep(350);
  if (trail[0] !== 'Home') {
    await clickText('More');
    await sleep(350);
    for (const step of trail) {
      await clickText(step);
      await sleep(350);
    }
  }
  await sleep(200);
}

const report = [];
await page.goto(BASE, { waitUntil: 'networkidle0', timeout: 60000 });
await sleep(1200);

for (const [screen, trail] of Object.entries(SCREENS)) {
  if (!want(screen)) continue;
  errors = [];
  await goto(trail);
  const body = await txt();
  const entry = { screen, trail: trail.join(' > '), loadErrors: errors.slice(), controls: [], presses: [] };
  if (!body || body.length < 20) {
    entry.crashedOnLoad = true;
    report.push(entry);
    fs.writeFileSync('/tmp/e2e-report.json', JSON.stringify(report, null, 2));
    console.log(screen, 'CRASH ON LOAD');
    continue;
  }
  const list = (await controls()).filter((l) => !NAV.test(l) || screen === '11').slice(0, MAX_BUTTONS);
  entry.controls = list;
  for (const label of list) {
    errors = [];
    const before = await txt();
    const ok = await press(label);
    await sleep(PRESS_WAIT);
    const after = await txt();
    entry.presses.push({ label, pressed: ok, changed: after !== before, errors: errors.slice() });
    if (errors.length) console.log(screen, 'ERROR', label, errors[0].slice(0, 120));
    // only walk back when the press actually left the screen
    if (after !== before) await goto(trail);
  }
  report.push(entry);
  fs.writeFileSync('/tmp/e2e-report.json', JSON.stringify(report, null, 2));
  const bad = entry.presses.filter((p) => p.errors.length).length;
  const dead = entry.presses.filter((p) => p.pressed && !p.changed).length;
  console.log(`screen ${screen}: ${entry.presses.length} presses, ${bad} errors, ${dead} no-visible-change`);
}

const total = report.reduce((a, r) => a + r.presses.length, 0);
const broken = report.flatMap((r) => r.presses.filter((p) => p.errors.length).map((p) => `${r.screen}:${p.label}`));
console.log('SUMMARY screens', report.length, 'presses', total, 'with errors', broken.length);
if (broken.length) console.log('BROKEN', JSON.stringify(broken.slice(0, 20)));
await browser.close();
