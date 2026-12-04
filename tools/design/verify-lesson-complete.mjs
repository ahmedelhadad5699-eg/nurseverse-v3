import puppeteer from 'puppeteer-core';
const BASE = 'http://127.0.0.1:8123/nurseverse-v3/';
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--disable-dev-shm-usage'] });
const page = await browser.newPage();
await page.setViewport({ width: 480, height: 1100 });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const txt = () => page.evaluate(() => document.body.innerText.replace(/\s+/g, ' ').trim());
async function click(t) {
  return page.evaluate((t) => {
    const byLabel = document.querySelector(`[aria-label="${t}"]`) || document.querySelector(`[data-testid="${t}"]`);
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
await page.evaluateOnNewDocument(() => {
  if (localStorage.getItem('@nurseverse/qa-seeded')) return; // seed once, so a reload cannot fake a reset
  localStorage.setItem('@nurseverse/qa-seeded', '1');
  localStorage.setItem('@nurseverse/profile/v1', JSON.stringify({ signedIn: true, profile: { name: 'Basma Ahmed', email: 'b@e.com', role: 'Nursing Student', localPin: '1234', createdAtISO: '2026-12-01T00:00:00.000Z' } }));
  localStorage.setItem('@nurseverse/progress/v1', JSON.stringify({ completedLessonIds: [], activityDays: [], quizAttempts: {}, cardReviews: {} }));
});
await page.goto(BASE, { waitUntil: 'networkidle0' }); await sleep(2200);
// open a lesson
const levelTab = await click('Learn tab');
await sleep(1600);
const openedLevel = await click('Level 1');
await sleep(1600);
const openedLesson = await click('Introduction to Nursing');
await sleep(1600);
console.log('tab', levelTab, 'level', openedLevel, 'lesson', openedLesson);
console.log('lesson screen:', (await txt()).slice(0, 120));
const before = JSON.parse(await page.evaluate(() => localStorage.getItem('@nurseverse/progress/v1')));
const pressed = await click('Mark lesson complete');
await sleep(1200);
const after = JSON.parse(await page.evaluate(() => localStorage.getItem('@nurseverse/progress/v1')));
console.log('pressed', pressed);
console.log('completed before', JSON.stringify(before.completedLessonIds), 'after', JSON.stringify(after.completedLessonIds));
console.log('activityDays', JSON.stringify(after.activityDays));
console.log('button now reads:', (await txt()).match(/Completed — tap to undo|Mark complete/)?.[0]);
await page.reload({ waitUntil: 'networkidle0' });
await sleep(2200);
const persisted = JSON.parse(await page.evaluate(() => localStorage.getItem('@nurseverse/progress/v1')));
console.log('persisted after reload', JSON.stringify(persisted.completedLessonIds));
await browser.close();
