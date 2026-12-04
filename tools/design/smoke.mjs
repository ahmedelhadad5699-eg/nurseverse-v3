// App-wide QA smoke: load every screen, then press every button on it and
// record real failures (JS errors, dead buttons, crashes).
// usage: ONLY=11,04 node tools/design/smoke.mjs
// Writes /tmp/smoke-report.json and prints a summary.
import puppeteer from 'puppeteer-core';
import fs from 'fs';

const BASE = 'http://127.0.0.1:8123/nurseverse-v3/';
const only = (process.env.ONLY || '').split(',').filter(Boolean);
const want = (n) => only.length === 0 || only.includes(n);
const MAX_BUTTONS = Number(process.env.MAX_BUTTONS || 14);
const WIDE = process.env.WIDE === '1';
const SKIP = Number(process.env.SKIP || 0);
const NAV = /^(Home|Learning Path|Levels & Courses|Exams & Quizzes|Clinical Cases|Simulation Lab|Study Plan|Store|Forum|Doctor Channels|Challenges|Community|Library & Resources|Messages|Notifications|Settings|Profile|Log Out|Search|Clear search|.* tab)$/;
const CONTENT_ONLY = process.env.CONTENT_ONLY === '1'; // slice the button list so a long screen fits in one run

const IGNORE = [
  'Screen native module has not been linked',
  'Screen native module hasn\'t been linked',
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
const SCALE = Number(process.env.SLEEP_SCALE || 1);
const sleep = (ms) => new Promise((r) => setTimeout(r, Math.round(ms * SCALE)));

let errors = [];
page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
page.on('console', (m) => {
  if (m.type() !== 'error') return;
  const t = m.text();
  if (IGNORE.some((s) => t.includes(s))) return;
  errors.push(`console: ${t.slice(0, 220)}`);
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

async function clickText(t) {
  return page.evaluate((t) => {
    const byLabel = document.querySelector(`[aria-label="${t}"]`);
    const els = [...document.querySelectorAll('div,span,a')];
    const el = byLabel || els.find((e) => e.children.length === 0 && e.textContent.trim() === t);
    if (!el) return false;
    let target = el;
    for (let n = el; n; n = n.parentElement) {
      const s = getComputedStyle(n);
      if (n.getAttribute('role') === 'button' || n.tabIndex >= 0 || s.cursor === 'pointer') { target = n; break; }
    }
    for (const type of ['pointerdown', 'pointerup', 'click']) {
      target.dispatchEvent(new MouseEvent(type, { bubbles: true, cancelable: true }));
    }
    return true;
  }, t);
}

async function bodyText() {
  return page.evaluate(() => document.body.innerText.replace(/\s+/g, ' ').trim());
}

async function buttons() {
  return page.evaluate(() => {
    const out = [];
    const seen = new Set();
    const nodes = [...document.querySelectorAll('[role="button"], [aria-label], [tabindex="0"]')];
    nodes.forEach((e, i) => {
      const label = (e.getAttribute('aria-label') || e.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 48);
      if (!label) return;
      const key = label;
      if (seen.has(key)) return;
      seen.add(key);
      const r = e.getBoundingClientRect();
      if (r.width < 4 || r.height < 4) return;
      out.push({ i, label });
    });
    return out;
  });
}

async function press(label) {
  return page.evaluate((label) => {
    const nodes = [...document.querySelectorAll('[role="button"], [aria-label], [tabindex="0"]')];
    const el = nodes.find((e) => ((e.getAttribute('aria-label') || e.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 48)) === label);
    if (!el) return false;
    for (const type of ['pointerdown', 'pointerup', 'click']) {
      el.dispatchEvent(new MouseEvent(type, { bubbles: true, cancelable: true }));
    }
    return true;
  }, label);
}

const ROUTES = {
  '11': async () => clickText('Home'),
  '19': async () => clickText('Learn'),
  '06': async () => clickText('Quizzes'),
  '01': async () => clickText('Store'),
  '03': async () => clickText('Community'),
  '04': async () => clickText('Notifications'),
  '07': async () => clickText('Messages'),
  '08': async () => clickText('Clinical Cases'),
  '10': async () => clickText('Challenges'),
  '12': async () => clickText('Simulation Lab'),
  '13': async () => clickText('Specialty Tracks'),
  '16': async () => clickText('Doctor Channels'),
  '18': async () => clickText('Profile'),
  '20': async () => clickText('Settings'),
  '23': async () => clickText('Library & Resources'),
  '24': async () => clickText('Forum'),
  '25': async () => {
    await clickText('More');
    await sleep(700);
    await clickText('Study Plan');
    await sleep(700);
    return clickText('Study Plan');
  },
};

const report = [];
for (const [n, go] of Object.entries(ROUTES)) {
  if (!want(n)) continue;
  errors = [];
  await page.goto(BASE, { waitUntil: 'networkidle0', timeout: 60000 });
  await sleep(1200);
  const inMore = !['11', '19', '06'].includes(n);
  if (inMore) {
    await clickText('More');
    await sleep(800);
  }
  const opened = await go();
  await sleep(900);
  const loaded = errors.slice();
  const screenText = await bodyText();
  const entry = { screen: n, opened, loadErrors: loaded, buttons: [] };
  if (!screenText || screenText.length < 20) {
    entry.crashedOnLoad = true;
    report.push(entry);
    console.log(n, 'CRASH ON LOAD', loaded.slice(0, 2));
    continue;
  }
  const all = await buttons();
  const list = (CONTENT_ONLY ? all.filter((b) => !NAV.test(b.label)) : all).slice(SKIP, SKIP + MAX_BUTTONS);
  for (const b of list) {
    if (/^(Home tab|Learn tab|Store tab|Forum tab|More tab)$/.test(b.label)) continue;
    errors = [];
    const before = await bodyText();
    const ok = await press(b.label);
    await sleep(450);
    const after = await bodyText();
    const errs = errors.slice();
    const navigated = after !== before;
    entry.buttons.push({ label: b.label, pressed: ok, navigated, errors: errs });
    if (errs.length) console.log(n, 'BUTTON ERROR', b.label, errs[0].slice(0, 140));
    if (navigated && !WIDE) {
      await page.goBack({ waitUntil: 'domcontentloaded' }).catch(() => {});
      await sleep(700);
      if ((await bodyText()) !== before) {
        // history did not restore the screen: reload and re-enter it
        await page.goto(BASE, { waitUntil: 'networkidle0', timeout: 60000 });
        await sleep(1400);
        if (inMore) { await clickText('More'); await sleep(700); }
        await go();
        await sleep(1100);
      }
    }
  }
  report.push(entry);
  fs.writeFileSync('/tmp/smoke-report-' + (only.join('-') || 'all') + (SKIP ? '-s' + SKIP : '') + '.json', JSON.stringify(report, null, 2));
  const bad = entry.buttons.filter((b) => b.errors.length).length;
  console.log(`screen ${n}: ${entry.buttons.length} buttons, ${bad} with errors, loadErrors ${loaded.length}`);
}

fs.writeFileSync('/tmp/smoke-report-' + (only.join('-') || 'all') + (SKIP ? '-s' + SKIP : '') + '.json', JSON.stringify(report, null, 2));
const totalButtons = report.reduce((a, r) => a + r.buttons.length, 0);
const broken = report.flatMap((r) => r.buttons.filter((b) => b.errors.length).map((b) => `${r.screen}:${b.label}`));
console.log('SUMMARY screens', report.length, 'buttons', totalButtons, 'with errors', broken.length);
if (broken.length) console.log('BROKEN', JSON.stringify(broken.slice(0, 20)));
await browser.close();
