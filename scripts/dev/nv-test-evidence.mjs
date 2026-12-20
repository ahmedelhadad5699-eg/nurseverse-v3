import puppeteer from 'puppeteer-core';
const BASE = process.argv[2] || 'http://127.0.0.1:8123/nurseverse-v3/';
const OUT = '/home/hatch/workspace/your_files/nurseverse-test-evidence';
const profile = { profile: { name: 'Ahmed', email: 'ahmed@example.com', role: 'Nurse', academic: {}, createdAtISO: '2026-11-01T10:00:00.000Z' }, signedIn: true };
const browser = await puppeteer.launch({ executablePath: '/opt/meta-chromium/chrome', headless: 'new', args: ['--no-sandbox','--disable-dev-shm-usage'] });
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
await page.evaluateOnNewDocument((p) => { try { localStorage.setItem('@nurseverse/profile/v1', JSON.stringify(p)); } catch(e){} }, profile);
const errors = [];
page.on('pageerror', e => errors.push(String(e).slice(0,200)));
page.on('response', r => { if (r.status() >= 400) errors.push(r.status() + ' ' + r.url()); });
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function shot(name) {
  await sleep(2500);
  const text = await page.evaluate(() => document.body.innerText.slice(0, 400));
  const failed = /could not load/.test(text);
  await page.screenshot({ path: `${OUT}/${name}.png` });
  console.log(name, failed ? 'FAILED-LOAD' : 'OK', JSON.stringify(text.replace(/\n+/g,' | ').slice(0,160)));
  return !failed;
}
async function clickText(t) {
  const ok = await page.evaluate((txt) => {
    const els = [...document.querySelectorAll('div,span,a')];
    const el = els.find(e => e.children.length === 0 && e.textContent.trim() === txt);
    if (!el) return false;
    let target = el;
    for (let n = el; n; n = n.parentElement) {
      const s = getComputedStyle(n);
      if (n.getAttribute('role') === 'button' || n.tabIndex >= 0 || s.cursor === 'pointer') { target = n; break; }
    }
    target.click(); return true;
  }, t);
  console.log('click', t, ok);
  await sleep(1500);
}
await page.goto(BASE, { waitUntil: 'networkidle2', timeout: 90000 });
let allOk = await shot('01-home');
for (const [tab, file] of [['Learn','02-learn'],['Quizzes','03-quizzes'],['Flashcards','04-flashcards'],['Tools','05-tools'],['More','06-more'],['Home','07-home-again']]) {
  await clickText(tab);
  allOk = (await shot(file)) && allOk;
}
// a lazy (non-tab) screen via More
await clickText('More'); await sleep(1000);
await clickText('Settings');
allOk = (await shot('08-settings-lazy')) && allOk;
console.log('ALL_OK', allOk);
console.log('ERRORS', JSON.stringify(errors.slice(0,20)));
await browser.close();
