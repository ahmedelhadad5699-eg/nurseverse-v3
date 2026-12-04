// usage: node tools/design/shoot-my.mjs "<More link title>" out.png [seed.json] [clickLabel ...]
// Signs in a sample profile, optionally seeds localStorage from seed.json ({key: value}), opens a screen from More,
// then clicks aria-labels (or text) in order and takes a 2x phone shot (480 x 1100).
import puppeteer from 'puppeteer-core';
import fs from 'fs';
const [, , title, out, seedFile, ...after] = process.argv;
const BASE = 'http://127.0.0.1:8123/nurseverse-v3/';
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--disable-dev-shm-usage'] });
const page = await browser.newPage();
await page.setViewport({ width: 480, height: 1100, deviceScaleFactor: 2 });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const seed = seedFile && seedFile !== '-' ? JSON.parse(fs.readFileSync(seedFile, 'utf8')) : {};
async function clickText(text) {
  const ok = await page.evaluate((t) => {
    const byLabel = document.querySelector(`[aria-label="${t}"]`);
    if (byLabel) { byLabel.click(); return true; }
    const els = [...document.querySelectorAll('div,span,a')];
    const el = els.find((e) => e.children.length === 0 && e.textContent.trim() === t);
    if (!el) return false;
    let target = el;
    for (let n = el; n; n = n.parentElement) { const s = getComputedStyle(n); if (n.getAttribute('role') === 'button' || n.tabIndex >= 0 || s.cursor === 'pointer') { target = n; break; } }
    target.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
    return true;
  }, text);
  await sleep(700); return ok;
}
await page.evaluateOnNewDocument((seed) => {
  localStorage.setItem('@nurseverse/profile/v1', JSON.stringify({ signedIn: true, profile: { name: 'Sarah Ahmed', email: 'sarah@example.com', role: 'Nursing Student', academic: { institution: 'Cairo University', program: 'Nursing', year: '3rd Year' }, localPin: '1234', createdAtISO: '2026-12-01T00:00:00.000Z' } }));
  for (const [k, v] of Object.entries(seed)) localStorage.setItem(k, typeof v === 'string' ? v : JSON.stringify(v));
}, seed);
const errors = [];
page.on('response', (r) => { if (r.status() >= 400) errors.push('HTTP ' + r.status() + ' ' + r.url()); });
page.on('pageerror', (e) => errors.push(String(e)));
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
await page.goto(BASE, { waitUntil: 'networkidle0', timeout: 60000 }); await sleep(2500);
console.log('more:', await clickText('More'));
console.log('open:', await clickText(title));
await sleep(1200);
for (const a of after) console.log('click', a, await clickText(a));
await sleep(600);
await page.screenshot({ path: out });
if (errors.length) console.log('ERRORS', errors.slice(0, 5));
await browser.close();
