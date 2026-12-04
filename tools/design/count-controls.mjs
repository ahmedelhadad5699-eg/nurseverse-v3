// Count the interactive controls each screen exposes, so the QA pass can state
// honest coverage (pressed vs available) instead of a bare number.
import puppeteer from 'puppeteer-core';
import fs from 'fs';
const BASE = 'http://127.0.0.1:8123/nurseverse-v3/';
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--disable-dev-shm-usage'] });
const page = await browser.newPage();
await page.setViewport({ width: 480, height: 1100 });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
await page.evaluateOnNewDocument(() => {
  if (localStorage.getItem('@nurseverse/qa-seeded')) return;
  localStorage.setItem('@nurseverse/qa-seeded', '1');
  localStorage.setItem('@nurseverse/profile/v1', JSON.stringify({ signedIn: true, profile: { name: 'Basma Ahmed', email: 'b@e.com', role: 'Nursing Student', localPin: '1234', createdAtISO: '2026-12-01T00:00:00.000Z' } }));
  localStorage.setItem('@nurseverse/progress/v1', JSON.stringify({ completedLessonIds: ['NV-L18-001'], activityDays: [], quizAttempts: {}, cardReviews: {} }));
});
async function click(t) {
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
    for (const type of ['pointerdown', 'pointerup', 'click']) target.dispatchEvent(new MouseEvent(type, { bubbles: true, cancelable: true }));
    return true;
  }, t);
}
const count = () => page.evaluate(() => {
  const seen = new Set();
  let n = 0;
  for (const e of document.querySelectorAll('[role="button"], [aria-label], [tabindex="0"]')) {
    const label = (e.getAttribute('aria-label') || e.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 48);
    if (!label || seen.has(label)) continue;
    const r = e.getBoundingClientRect();
    if (r.width < 4 || r.height < 4) continue;
    seen.add(label); n++;
  }
  return n;
});
const SCREENS = {
  '11': ['Home'], '19': ['Learn tab'], '06': ['Quizzes'], '01': ['More', 'Store'], '03': ['More', 'Community'],
  '04': ['More', 'Notifications'], '07': ['More', 'Messages'], '08': ['More', 'Clinical Cases'], '10': ['More', 'Challenges'],
  '12': ['More', 'Simulation Lab'], '13': ['More', 'Specialty Tracks'], '16': ['More', 'Doctor Channels'],
  '18': ['More', 'Profile'], '20': ['More', 'Settings'], '23': ['More', 'Library & Resources'], '24': ['More', 'Forum'],
  '25': ['More', 'Study Plan', 'Study Plan'],
};
const out = {};
for (const [n, steps] of Object.entries(SCREENS)) {
  await page.goto(BASE, { waitUntil: 'networkidle0' });
  await sleep(1500);
  for (const s of steps) { await click(s); await sleep(900); }
  out[n] = await count();
}
console.log(JSON.stringify(out));
fs.writeFileSync('/tmp/smoke-available.json', JSON.stringify(out, null, 2));
await browser.close();
