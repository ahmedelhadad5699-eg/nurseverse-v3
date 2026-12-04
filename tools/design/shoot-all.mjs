// Shoot every design screen in one pass.
// usage: node tools/design/shoot-all.mjs [only=01,02,...]
// Writes ~/shots/all/<NN>.png (2x, 480x1100 viewport, matching the design aspect).
import puppeteer from 'puppeteer-core';
import fs from 'fs';

const BASE = 'http://127.0.0.1:8123/nurseverse-v3/';
const OUT = `${process.env.HOME}/shots/all`;
fs.mkdirSync(OUT, { recursive: true });
const only = (process.env.ONLY || '').split(',').filter(Boolean);

const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: 'new',
  args: ['--no-sandbox', '--disable-dev-shm-usage'],
});
const page = await browser.newPage();
await page.setViewport({ width: 480, height: 1100, deviceScaleFactor: 2 });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const SEED = () =>
  page.evaluateOnNewDocument(() => {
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
        completedLessonIds: ['NV-L18-001', 'NV-L18-002', 'NV-L18-003', 'NV-L18-004', 'NV-L18-005', 'NV-L18-006'],
        activityDays: days,
        quizAttempts: {},
        cardReviews: {},
      })
    );
  });

async function clickText(t) {
  const ok = await page.evaluate((t) => {
    const byLabel = document.querySelector(`[aria-label="${t}"]`);
    if (byLabel) { byLabel.click(); return true; }
    const els = [...document.querySelectorAll('div,span,a')];
    const el =
      els.find((e) => e.children.length === 0 && e.textContent.trim() === t) ||
      els.find((e) => e.textContent.trim() === t && e.children.length <= 2);
    if (!el) return false;
    let target = el;
    for (let n = el; n; n = n.parentElement) {
      const s = getComputedStyle(n);
      if (n.getAttribute('role') === 'button' || n.tabIndex >= 0 || s.cursor === 'pointer') { target = n; break; }
    }
    target.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
    return true;
  }, t);
  if (!ok) {
    // RN-web pressables sometimes ignore a bare click(); replay the pointer
    // sequence on the element and its ancestors.
    const ok2 = await page.evaluate((t) => {
      const els = [...document.querySelectorAll('div,span,a')];
      const el = els.find((e) => e.children.length === 0 && e.textContent.trim() === t)
        || [...document.querySelectorAll(`[aria-label="${t}"]`)][0];
      if (!el) return false;
      let n = el;
      for (let i = 0; i < 6 && n; i++, n = n.parentElement) {
        for (const type of ['pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click']) {
          n.dispatchEvent(new (type.startsWith('pointer') ? PointerEvent : MouseEvent)(type, { bubbles: true, cancelable: true, view: window }));
        }
      }
      return true;
    }, t);
    await sleep(700);
    return ok2;
  }
  await sleep(650);
  return true;
}

async function fill(labels, values) {
  for (let i = 0; i < labels.length; i++) {
    const h = await page.$(`input[aria-label="${labels[i]}"]`);
    if (!h) { console.log('  no input', labels[i]); continue; }
    await h.click({ clickCount: 3 });
    await h.type(values[i], { delay: 4 });
  }
  await sleep(200);
}

async function shot(n) {
  await sleep(900);
  await page.screenshot({ path: `${OUT}/${n}.png`, fullPage: true });
  const title = await page.evaluate(() => document.body.innerText.split('\n').filter((s) => s.trim()).slice(0, 4).join(' | '));
  console.log('SHOT', n, '::', title.slice(0, 120));
}

const want = (n) => only.length === 0 || only.includes(n);

// ---------------------------------------------------------------- signed out
await page.goto(BASE, { waitUntil: 'networkidle0', timeout: 60000 });
await sleep(2000);
if (want('09')) await shot('09');

if (want('21')) { console.log('signin', await clickText('I Already Have an Account')); await shot('21'); }
if (want('05') || want('15') || want('22') || want('02')) {
  console.log('create', await clickText('Create Account'), await clickText('Get Started'));
  await sleep(800);
  if (want('05')) await shot('05');
  await fill(['Full Name', 'Email Address', 'Password', 'Confirm Password'], ['Basma Ahmed', 'basma.ahmed@example.com', '1234', '1234']);
  console.log('next1', await clickText('Create Account'));
  if (want('15')) await shot('15');
  await fill(['Student ID / Academic Number', 'Student ID', 'Academic Number'], ['20231234', '20231234', '20231234']);
  console.log('next2', await clickText('Next'));
  if (want('22')) await shot('22');
  // role step: pick the first role card, then finish
  console.log('role', await clickText('Nursing Student'));
  console.log('next3', await clickText('Next'));
  if (want('02')) await shot('02');
}

// ----------------------------------------------------------------- signed in
await SEED();
await page.goto(BASE, { waitUntil: 'networkidle0', timeout: 60000 });
await sleep(2500);

const TABS = [['11', 'Home'], ['19', 'Learn'], ['06', 'Quizzes']];
for (const [n, label] of TABS) {
  if (!want(n)) continue;
  console.log('tab', label, await clickText(label));
  await shot(n);
}

// Everything else lives in the More list; reload between screens so each
// starts from a clean stack.
const MORE = [
  ['01', 'Store'],
  ['03', 'Community'],
  ['04', 'Notifications'],
  ['07', 'Messages'],
  ['08', 'Clinical Cases'],
  ['10', 'Challenges'],
  ['12', 'Simulation Lab'],
  ['13', 'Specialty Tracks'],
  ['16', 'Doctor Channels'],
  ['18', 'Profile'],
  ['20', 'Settings'],
  ['23', 'Library & Resources'],
  ['24', 'Forum'],
];
for (const [n, title] of MORE) {
  if (!want(n)) continue;
  await page.goto(BASE, { waitUntil: 'networkidle0', timeout: 60000 });
  await sleep(1500);
  console.log('more', await clickText('More'));
  console.log('open', title, await clickText(title));
  await shot(n);
}

// Study Plan family: 14 (plan), 17 (week), 25 (phone/schedule)
if (want('14') || want('17') || want('25')) {
  await page.goto(BASE, { waitUntil: 'networkidle0', timeout: 60000 });
  await sleep(1500);
  await clickText('More');
  console.log('studyplan card', await clickText('Study Plan'));
  console.log('studyplan sidebar', await clickText('Study Plan'));
  await sleep(1000);
  console.log('  now:', (await page.evaluate(() => document.body.innerText.replace(/\n+/g, ' | '))).slice(0, 160));
  if (want('14')) await shot('14');
  const labels = await page.evaluate(() =>
    [...document.querySelectorAll('[aria-label]')].map((e) => e.getAttribute('aria-label')).filter((s) => s && s.length < 40)
  );
  console.log('studyplan labels:', JSON.stringify(labels.slice(0, 40)));
  if (want('25')) {
    await shot('25');
  }
  if (want('17') || want('14')) {
    console.log('week view', await clickText('Week view \u2192'));
    await sleep(900);
    if (want('17')) await shot('17');
    if (want('14')) {
      console.log('schedule', await clickText('Schedule view'));
      await sleep(900);
      await shot('14');
    }
  }
}

await browser.close();
console.log('done');
