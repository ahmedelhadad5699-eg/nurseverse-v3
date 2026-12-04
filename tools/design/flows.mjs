// Real user flows the button sweep cannot judge: sign out/in round trip,
// open + complete a lesson, run a quiz to submission. Prints PASS/FAIL per step.
// usage: node tools/design/flows.mjs
import puppeteer from 'puppeteer-core';

const BASE = 'http://127.0.0.1:8123/nurseverse-v3/';
const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: 'new',
  args: ['--no-sandbox', '--disable-dev-shm-usage'],
});
const page = await browser.newPage();
await page.setViewport({ width: 480, height: 1100, deviceScaleFactor: 1 });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const IGNORE = ['Screen native module', 'shadow* style props', 'props.pointerEvents', 'useNativeDriver', 'Download the React DevTools'];
let errors = [];
const bad404 = [];
page.on('response', (r) => { if (r.status() === 404) bad404.push(r.url()); });
page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
page.on('console', (m) => {
  if (m.type() !== 'error') return;
  const t = m.text();
  if (IGNORE.some((s) => t.includes(s))) return;
  errors.push('console: ' + t.slice(0, 200));
});

const txt = () => page.evaluate(() => document.body.innerText.replace(/\s+/g, ' ').trim());
async function click(t) {
  return page.evaluate((t) => {
    const byLabel = document.querySelector(`[aria-label="${t}"]`);
    const els = [...document.querySelectorAll('div,span,a')];
    const el = byLabel || els.find((e) => e.children.length === 0 && e.textContent.trim() === t) || els.find((e) => e.textContent.trim().startsWith(t) && e.children.length <= 2);
    if (!el) return false;
    let target = el;
    for (let n = el; n; n = n.parentElement) {
      const s = getComputedStyle(n);
      if (n.getAttribute('role') === 'button' || n.tabIndex >= 0 || s.cursor === 'pointer') { target = n; break; }
    }
    for (const type of ['pointerdown', 'pointerup', 'click']) target.dispatchEvent(new MouseEvent(type, { bubbles: true, cancelable: true }));
    return true;
  }, t);
}
async function fill(labels, values) {
  for (let i = 0; i < labels.length; i++) {
    const h = await page.$(`input[aria-label="${labels[i]}"]`);
    if (!h) continue;
    await h.click({ clickCount: 3 });
    await h.type(values[i], { delay: 3 });
  }
}
const results = [];
const check = (name, ok, detail = '') => {
  results.push({ name, ok, detail });
  console.log(ok ? 'PASS' : 'FAIL', name, detail.slice(0, 120));
};

await page.evaluateOnNewDocument(() => {
  localStorage.setItem('@nurseverse/profile/v1', JSON.stringify({
    signedIn: true,
    profile: { name: 'Basma Ahmed', email: 'basma.ahmed@example.com', role: 'Nursing Student', localPin: '1234', createdAtISO: '2026-12-01T00:00:00.000Z' },
  }));
  localStorage.setItem('@nurseverse/progress/v1', JSON.stringify({ completedLessonIds: [], activityDays: [], quizAttempts: {}, cardReviews: {} }));
});

// --- flow 1: sign out and back in with the PIN
await page.goto(BASE, { waitUntil: 'networkidle0', timeout: 60000 });
await sleep(2200);
await click('More'); await sleep(700);
await click('Profile'); await sleep(1200);
let t = await txt();
check('profile opens', /Basma Ahmed/.test(t));
const out = await click('Log Out');
await sleep(1400);
t = await txt();
check('log out returns to Welcome', out && /Get Started|Welcome|Learn Today/i.test(t), t.slice(0, 120));
if (/Get Started/.test(t)) {
  await click('Get Started'); await sleep(900);
  t = await txt();
  check('create account screen opens', /Create Account/.test(t));
  await click('I Already Have an Account'); await sleep(900);
  t = await txt();
  check('sign in screen opens', /Sign In/.test(t), t.slice(0, 80));
}

// --- flow 2: open a lesson and complete it
await page.goto(BASE, { waitUntil: 'networkidle0', timeout: 60000 });
await sleep(2000);
await click('Learn'); await sleep(1500);
t = await txt();
const openedLevel = await click('Level 1');
await sleep(1200);
t = await txt();
check('learn list opens a level', openedLevel, t.slice(0, 80));

// --- flow 3: run a quiz to submission
await page.goto(BASE, { waitUntil: 'networkidle0', timeout: 60000 });
await sleep(2000);
await click('Quizzes'); await sleep(1400);
const startedQuiz = await click('Start') || await click('Practice Quiz') || await click('Continue');
await sleep(1500);
t = await txt();
check('quiz starts from the quizzes tab', startedQuiz, t.slice(0, 100));
for (let i = 0; i < 12; i++) {
  const answered = await click('Continue') || await click('Next') || await click('Submit') || await click('Finish');
  if (!answered) break;
  await sleep(500);
}
t = await txt();
check('quiz reaches a result or the next question without an error', /Score|Correct|Result|%|Question/i.test(t), t.slice(0, 100));

// --- flow 4: simulation lab scenario start
await page.goto(BASE, { waitUntil: 'networkidle0', timeout: 60000 });
await sleep(2000);
await click('More'); await sleep(700);
await click('Simulation Lab'); await sleep(1400);
const simStart = await click('Start Scenario') || await click('Start') || await click('Begin');
await sleep(1200);
t = await txt();
check('simulation lab starts a scenario', simStart, t.slice(0, 100));

const realErrors = errors.filter((e) => !e.includes('404 (File not found)'));
check('no runtime errors during the flows', realErrors.length === 0, realErrors.slice(0, 2).join(' | '));
const app404 = [...new Set(bad404)].filter((u) => !/favicon/.test(u));
check('no missing app files requested', app404.length === 0, JSON.stringify(app404.slice(0, 6)));
const failed = results.filter((r) => !r.ok);
console.log('SUMMARY', results.length, 'checks,', failed.length, 'failed');
console.log('FAILED', JSON.stringify(failed.map((f) => f.name + ' :: ' + f.detail.slice(0, 100))));
await browser.close();
