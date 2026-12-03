import puppeteer from 'puppeteer-core';
const BASE = 'http://127.0.0.1:8123/nurseverse-v3/';
const profile = { profile: { name: 'Ahmed', role: 'Nurse', academic: {}, createdAtISO: '2026-11-01T10:00:00.000Z' }, signedIn: true };
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox','--disable-dev-shm-usage'] });
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
await page.evaluateOnNewDocument((p) => { localStorage.setItem('@nurseverse/profile/v1', JSON.stringify(p)); }, profile);
await page.goto(BASE, { waitUntil: 'networkidle0', timeout: 60000 });
await page.waitForFunction((t) => document.body.innerText.includes(t), { timeout: 20000 }, 'NurseVerse');
async function clickText(text) {
  const ok = await page.evaluate((t) => {
    const els = [...document.querySelectorAll('div,span,a')];
    const el = els.find((e) => e.children.length === 0 && e.textContent.trim() === t) || els.find((e) => e.textContent.trim() === t && e.children.length <= 2);
    if (!el) return false;
    let target = el;
    for (let n = el; n; n = n.parentElement) { const s = getComputedStyle(n); if (n.getAttribute('role') === 'button' || n.tabIndex >= 0 || s.cursor === 'pointer') { target = n; break; } }
    target.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
    return true;
  }, text);
  if (!ok) throw new Error('not found: ' + text);
}
await clickText('Home');
await page.waitForFunction(() => document.body.innerText.includes('Quick Actions'), { timeout: 15000 });
await clickText('Store');
await page.waitForFunction(() => document.body.innerText.includes('Shop by Category'), { timeout: 15000 });
await new Promise((r) => setTimeout(r, 1500));
async function scrollInner(px) {
  await page.evaluate((y) => {
    const divs = [...document.querySelectorAll('div')];
    const sc = divs.filter((d) => d.scrollHeight > d.clientHeight + 100).sort((a,b)=>b.scrollHeight-a.scrollHeight)[0];
    if (sc) sc.scrollTop = y;
  }, px);
  await new Promise((r) => setTimeout(r, 800));
}
await page.screenshot({ path: '/home/sandbox/shots/05-store-after.png' });
await scrollInner(1400);
await page.screenshot({ path: '/home/sandbox/shots/06-store-after-mid.png' });
await scrollInner(3400);
await page.screenshot({ path: '/home/sandbox/shots/07-store-after-products.png' });
await scrollInner(2300);
await page.screenshot({ path: '/home/sandbox/shots/08-store-after-tiles.png' });
console.log('saved');
await browser.close();
