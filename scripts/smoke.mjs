// Quick smoke test: every route in EN/AR x dark/light loads without page errors and renders content,
// and a page whose code cannot be downloaded leaves a message and a working menu.
// Usage: node scripts/smoke.mjs  (dev server on 127.0.0.1:5173, or set BASE_URL). Writes nothing.
import { chromium } from 'playwright-core';
const BASE = process.env.BASE_URL ?? 'http://127.0.0.1:5173/';
const routes = { '': 'home', overview: 'overview', observatory: 'hub', journey: 'journey', insights: 'insights', lab: 'lab', simulator: 'sim', engineering: 'engineering', team: 'team', present: 'present' };
const browser = await chromium.launch({ channel: 'chrome' });
let fails = 0;
/** Waits for the route itself, not for a fixed time, so a slow connection is not reported as a broken page. */
const shows = (page, id) => page.waitForFunction((want) => document.body.dataset.route === want && (document.querySelector('main')?.textContent?.length ?? 0) > 100, id, { timeout: 30000 }).then(() => true, () => false);
const report = (ok, text) => { if (!ok) fails++; console.log(`${ok ? 'ok  ' : 'FAIL'} ${text}`); };

async function everyRoute(lang, theme) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errs = [];
  page.on('pageerror', (e) => errs.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  for (const [r, id] of Object.entries(routes)) {
    await page.goto(`${BASE}?lang=${lang}&theme=${theme}#/${r}`);
    const shown = await shows(page, id);
    await page.waitForTimeout(400); // late errors
    const info = await page.evaluate(() => ({ dir: document.documentElement.dir, theme: document.documentElement.dataset.theme, len: document.querySelector('main')?.textContent?.length ?? 0 }));
    report(shown && !errs.length && info.len > 200 && info.dir === (lang === 'ar' ? 'rtl' : 'ltr') && info.theme === theme,
      `${lang}/${theme} #/${r} dir=${info.dir} theme=${info.theme} text=${info.len}${errs.length ? ' errors: ' + errs.join(' | ').slice(0, 300) : ''}`);
    errs.length = 0;
  }
  await page.close();
}

async function missingFile(lang) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.route(/\/(assets\/team-[^/]*\.js|src\/pages\/team\.ts)/, (r) => r.abort());
  await page.goto(`${BASE}?lang=${lang}#/overview`);
  await shows(page, 'overview');
  await page.evaluate(() => { location.hash = '#/team'; });
  report(await shows(page, 'failed') && await page.locator('main button').isVisible(), `${lang} a page that cannot be downloaded shows a message and a reload button`);
  await page.evaluate(() => { location.hash = '#/insights'; });
  report(await shows(page, 'insights'), `${lang} the next link still works`);
  await page.close();
}

await Promise.all(['en', 'ar'].flatMap((lang) => [everyRoute(lang, 'dark'), everyRoute(lang, 'light')]));
await Promise.all([missingFile('en'), missingFile('ar')]);
await browser.close();
console.log(fails ? `${fails} failed` : 'All passed');
process.exit(fails ? 1 : 0);
