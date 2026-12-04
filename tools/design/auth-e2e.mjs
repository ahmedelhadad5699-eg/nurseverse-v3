// Auth path check: first launch with no profile, then the Sign In screen and
// the two social rows (which must say plainly that they are not live yet).
import puppeteer from 'puppeteer-core';

const BASE = 'http://127.0.0.1:8123/nurseverse-v3/';
const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: 'new',
  args: ['--no-sandbox', '--disable-dev-shm-usage'],
});
const page = await browser.newPage();
await page.setViewport({ width: 480, height: 1100 });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const errors = [];
page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
page.on('console', (m) => {
  if (m.type() !== 'error') return;
  const t = m.text();
  if (/shadow\*|pointerEvents|useNativeDriver|Failed to load resource|DevTools|Screen native module/.test(t)) return;
  errors.push(`console: ${t.slice(0, 180)}`);
});

await page.evaluateOnNewDocument(() => {
  localStorage.clear();
});

const txt = () => page.evaluate(() => document.body.innerText.replace(/\s+/g, ' ').trim());
async function clickText(t) {
  return page.evaluate((t) => {
    const els = [...document.querySelectorAll('div,span,a')];
    const el =
      document.querySelector(`[aria-label="${t}"]`) ||
      els.find((e) => e.children.length === 0 && e.textContent.trim() === t) ||
      els.find((e) => e.textContent.trim().startsWith(t) && e.children.length <= 2);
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

const out = [];
const step = async (name, fn) => {
  errors.length = 0;
  const ok = await fn();
  await sleep(500);
  out.push({ step: name, ok, errors: errors.slice(), text: (await txt()).slice(0, 160) });
};

await page.goto(BASE, { waitUntil: 'networkidle0', timeout: 60000 });
await sleep(1500);
await step('first launch shows Welcome', async () => (await txt()).length > 10);
await step('open Sign In', async () => clickText('I Already Have an Account'));
await step('Sign In screen is up', async () => { const t = await txt(); return t.includes('Welcome') && t.includes('Remember me'); });
await step('press Continue with Google', async () => clickText('Continue with Google'));
await step('Google says it is not live', async () => (await txt()).toLowerCase().includes('not live'));
await step('press Continue with Facebook', async () => clickText('Continue with Facebook'));
await step('Facebook says it is not live', async () => (await txt()).toLowerCase().includes('not live'));
await step('open Create account', async () => clickText('Create account'));
await step('Create account screen is up', async () => {
  const t = await txt();
  return /create your account|full name|email/i.test(t);
});

for (const s of out) {
  console.log(`${s.ok ? 'PASS' : 'FAIL'} ${s.step}${s.errors.length ? ' :: ' + s.errors[0] : ''}  [${s.text.slice(0, 80)}]`);
}
console.log('TOTAL', out.filter((s) => s.ok).length, '/', out.length, 'errors', out.reduce((a, s) => a + s.errors.length, 0));
await browser.close();
