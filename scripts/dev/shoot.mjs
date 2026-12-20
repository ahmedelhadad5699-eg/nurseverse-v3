import puppeteer from 'puppeteer-core';

const BASE = 'http://127.0.0.1:8123/nurseverse-v3/';
const profile = {
  profile: {
    name: 'Ahmed',
    email: 'ahmed@example.com',
    role: 'Nurse',
    academic: {},
    createdAtISO: '2026-11-01T10:00:00.000Z',
  },
  signedIn: true,
};

const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: 'new',
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--force-device-scale-factor=2'],
});

async function newPage() {
  const page = await browser.newPage();
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
  await page.evaluateOnNewDocument((p) => {
    localStorage.setItem('@nurseverse/profile/v1', JSON.stringify(p));
  }, profile);
  return page;
}

async function clickText(page, text) {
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
  if (!ok) throw new Error('not found: ' + text);
}

async function waitText(page, text, timeout = 15000) {
  await page.waitForFunction((t) => document.body.innerText.includes(t), { timeout }, text);
}

async function shot(page, name) {
  await new Promise((r) => setTimeout(r, 1200));
  await page.screenshot({ path: `/home/sandbox/shots/${name}.png` });
  console.log('saved', name);
}

// 1. Home
let page = await newPage();
await page.goto(BASE, { waitUntil: 'networkidle0', timeout: 60000 });
await waitText(page, 'NurseVerse');
await shot(page, '01-home');

// 2. Learn (Learning Path)
await clickText(page, 'Learn');
await waitText(page, 'Level');
await shot(page, '02-learn');

// 3. Store (from Home quick link)
await clickText(page, 'Home');
await waitText(page, 'NurseVerse');
await clickText(page, 'Store');
await waitText(page, 'Scrubs');
await shot(page, '03-store');

// 4. Owner Console PIN gate
await clickText(page, 'More');
await waitText(page, 'Owner Console');
await clickText(page, 'Owner Console');
await new Promise((r) => setTimeout(r, 1000));
await shot(page, '04-owner');

await browser.close();
console.log('DONE');
