// usage: node tools/design/shoot-tab.mjs "<tab label or More link title>" out.png [W=480] [H=1100] [clickText ...]
// Signs in with a local profile, opens the bottom tab (or a More link) and screenshots.
import puppeteer from 'puppeteer-core';
const [, , title, out, W = '480', H = '1100', ...after] = process.argv;
const BASE = 'http://127.0.0.1:8123/nurseverse-v3/';
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--disable-dev-shm-usage'] });
const page = await browser.newPage();
await page.setViewport({ width: +W, height: +H, deviceScaleFactor: 2 });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function clickText(text) {
  const ok = await page.evaluate((t) => {
    const els = [...document.querySelectorAll('div,span,a')];
    const el = els.find((e) => e.children.length === 0 && e.textContent.trim() === t)
      || els.find((e) => e.textContent.trim() === t && e.children.length <= 2)
      || document.querySelector(`[aria-label="${t}"]`);
    if (!el) return false;
    let target = el;
    for (let n = el; n; n = n.parentElement) { const s = getComputedStyle(n); if (n.getAttribute('role') === 'button' || n.tabIndex >= 0 || s.cursor === 'pointer') { target = n; break; } }
    target.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
    return true;
  }, text);
  await sleep(700); return ok;
}
await page.evaluateOnNewDocument(() => {
  localStorage.setItem('@nurseverse/profile/v1', JSON.stringify({ signedIn: true, profile: { name: 'Sarah Ahmed', email: 'sarah@example.com', role: 'Nursing Student', academic: { institution: 'Cairo University', program: 'Nursing', year: '3rd Year' }, localPin: '1234', createdAtISO: '2026-12-01T00:00:00.000Z' } }));
  if (window.__seed) window.__seed();
});
await page.goto(BASE, { waitUntil: 'networkidle0', timeout: 60000 }); await sleep(2500);
console.log('open:', await clickText(title));
await sleep(1000);
for (const a of after) console.log('click', a, await clickText(a));
await sleep(800);
await page.screenshot({ path: out });
await browser.close();
