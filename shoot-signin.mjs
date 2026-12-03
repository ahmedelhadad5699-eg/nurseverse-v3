import puppeteer from 'puppeteer-core';

const BASE = 'http://127.0.0.1:8123/nurseverse-v3/';
const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: 'new',
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--force-device-scale-factor=2'],
});
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });

async function clickText(text) {
  const ok = await page.evaluate((t) => {
    const els = [...document.querySelectorAll('div,span,a')];
    const el = els.find((e) => e.children.length === 0 && e.textContent.trim() === t)
      || els.find((e) => e.textContent.trim() === t && e.children.length <= 2);
    if (!el) return false;
    let target = el;
    for (let n = el; n; n = n.parentElement) {
      const s = getComputedStyle(n);
      if (n.getAttribute('role') === 'button' || n.tabIndex >= 0 || s.cursor === 'pointer') { target = n; break; }
    }
    target.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
    return true;
  }, text);
  await new Promise((r) => setTimeout(r, 600));
  return ok;
}
async function fillInputs(values) {
  const inputs = await page.$$('input');
  for (let i = 0; i < values.length && i < inputs.length; i++) {
    if (values[i] == null) continue;
    await inputs[i].click({ clickCount: 3 });
    await inputs[i].type(values[i], { delay: 5 });
  }
}

await page.goto(BASE, { waitUntil: 'networkidle0', timeout: 60000 });
await new Promise((r) => setTimeout(r, 1500));
console.log('welcome:', await clickText('Get Started →'));
await new Promise((r) => setTimeout(r, 1000));
// Step 1
await fillInputs(['Basma Ahmed', 'basma.ahmed@example.com', '+20 10 1234 5678', '12 / 05 / 2003', 'Egypt', '1234', '1234']);
await clickText('Female');
console.log('next1:', await clickText('Next →'));
// Step 2
await fillInputs(['Cairo University - Faculty of Nursing', '20251234']);
await clickText('1st Year');
await clickText('Nursing');
await clickText('2029');
console.log('next2:', await clickText('Next →'));
// Step 3
await clickText('Nursing Student');
console.log('next3:', await clickText('Next →'));

console.log('create:', await page.evaluate(() => {
  const els = [...document.querySelectorAll('div')].filter((e) => e.children.length === 0 && e.textContent.trim() === 'Create Account');
  const el = els[els.length - 1];
  if (!el) return false;
  let t = el;
  for (let n = el; n; n = n.parentElement) { if (n.tabIndex >= 0 || getComputedStyle(n).cursor === 'pointer') { t = n; break; } }
  t.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
  return true;
}));
await new Promise((r) => setTimeout(r, 1500));
console.log('keys:', await page.evaluate(() => Object.keys(localStorage)));
await new Promise((r) => setTimeout(r, 1500));
await page.evaluate(() => {
  const k = '@nurseverse/profile/v1';
  const raw = localStorage.getItem(k);
  console.log('stored', !!raw);
  if (raw) { const v = JSON.parse(raw); v.signedIn = false; localStorage.setItem(k, JSON.stringify(v)); }
});
await page.goto(BASE, { waitUntil: 'networkidle0', timeout: 60000 });
await new Promise((r) => setTimeout(r, 1500));
console.log('already:', await clickText('I Already Have an Account'));
await new Promise((r) => setTimeout(r, 1200));
await page.screenshot({ path: '/home/sandbox/shots/11-signin.png' });
console.log('saved');
await browser.close();
