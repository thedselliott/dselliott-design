// Phase 8 cross-browser check: run with `node scripts/qa-browsers.mjs [screenshot folder]` after `npm run build`.
// Needs Playwright's browsers: `npx playwright install chromium webkit firefox`.
// Every page in Chromium (Chrome, Edge), WebKit (Safari), Firefox and WebKit on an emulated iPhone (iOS Safari):
// script errors, failed requests, sideways scroll, and the shared interactions (menu, Display settings with a
// switch to Dark, the first lightbox on the page). Screenshots of each page's first screen per browser, if asked.
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, readdirSync, mkdirSync } from 'node:fs';
import { join, extname } from 'node:path';
import { chromium, webkit, firefox, devices } from 'playwright';

const DIST = 'dist';
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif', '.ico': 'image/x-icon', '.xml': 'application/xml', '.txt': 'text/plain' };
const server = createServer((req, res) => {
  let p = join(DIST, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, 'index.html');
  if (!existsSync(p)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': types[extname(p)] || 'application/octet-stream' });
  res.end(readFileSync(p));
}).listen(0);
const base = `http://localhost:${server.address().port}`;
const pages = [];
const walk = (dir) => { for (const f of readdirSync(dir, { withFileTypes: true })) { const full = join(dir, f.name); if (f.isDirectory()) { if (f.name !== 'dev') walk(full); } else if (f.name === 'index.html' || f.name === '404.html') pages.push('/' + full.slice(DIST.length + 1).replace(/index\.html$/, '')); } };
walk(DIST);
const shots = process.argv[2]; if (shots) mkdirSync(shots, { recursive: true });

const runs = [
  ['chromium', chromium, { viewport: { width: 1440, height: 900 } }],
  ['webkit', webkit, { viewport: { width: 1440, height: 900 } }],
  ['firefox', firefox, { viewport: { width: 1440, height: 900 } }],
  ['ios-safari', webkit, { ...devices['iPhone 15'] }],
];
const issues = [];
for (const [name, engine, opts] of runs) {
  const browser = await engine.launch();
  const context = await browser.newContext(opts);
  await context.addInitScript(() => { try { localStorage.setItem('notice-dismissed', '1'); } catch (e) {} });
  const page = await context.newPage();
  let where = '';
  page.on('pageerror', (e) => issues.push(`[${name}] ${where}: script error: ${e.message.split('\n')[0]}`));
  page.on('console', (m) => { if (m.type() === 'error') issues.push(`[${name}] ${where}: console error: ${m.text().slice(0, 140)}`); });
  page.on('requestfailed', (r) => issues.push(`[${name}] ${where}: failed to load ${r.url().replace(base, '')} (${r.failure()?.errorText})`));
  page.on('response', (r) => { if (r.status() >= 400 && !r.url().endsWith('/404.html') && !where.startsWith('/404')) issues.push(`[${name}] ${where}: ${r.status()} for ${r.url().replace(base, '')}`); });
  for (const path of pages) {
    where = path;
    await page.goto(base + path, { waitUntil: 'load' });
    await page.waitForTimeout(400);
    const sideways = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (sideways > 0) issues.push(`[${name}] ${path}: scrolls sideways by ${sideways}px`);
    if (shots) await page.screenshot({ path: join(shots, `${name}${path.replace(/\//g, '_') || '_home'}.png`) });
    try {
      // Menu opens and closes.
      await page.locator('[data-overlay-open="site-menu"]').first().click();
      await page.locator('#site-menu[open]').waitFor({ timeout: 2000 });
      await page.keyboard.press('Escape');
      await page.locator('#site-menu[open]').waitFor({ state: 'detached', timeout: 2000 }).catch(async () => { if (await page.locator('#site-menu[open]').count()) throw new Error('menu did not close'); });
      // Display settings: switch to Dark, check the page background turns dark, switch back.
      await page.locator('[data-overlay-open="display-settings"]').first().click();
      await page.locator('#display-settings[open]').waitFor({ timeout: 2000 });
      await page.locator('#display-settings input[value="dark"]').check({ force: true });
      const dark = await page.evaluate(() => { const c = getComputedStyle(document.body).backgroundColor.match(/\d+/g).map(Number); return (c[0] + c[1] + c[2]) / 3 < 80; });
      if (!dark) issues.push(`[${name}] ${path}: choosing Dark didn't darken the page`);
      await page.locator('#display-settings input[value="system"]').check({ force: true });
      await page.keyboard.press('Escape');
      await page.waitForTimeout(350);
      // First lightbox on the page, if any.
      const opener = page.locator('[data-lightbox-open]').filter({ visible: true }).first();
      if (await opener.count()) {
        await opener.scrollIntoViewIfNeeded();
        await opener.click();
        await page.locator('dialog[open][data-lightbox]').waitFor({ timeout: 2000 });
        const img = await page.evaluate(() => { const i = document.querySelector('dialog[open][data-lightbox] li:not([hidden]) img'); return i ? i.complete && i.naturalWidth > 0 : false; });
        if (!img) { await page.waitForTimeout(800); const ok = await page.evaluate(() => { const i = document.querySelector('dialog[open][data-lightbox] li:not([hidden]) img'); return !!i && i.naturalWidth > 0; }); if (!ok) issues.push(`[${name}] ${path}: lightbox image didn't load`); }
        await page.keyboard.press('Escape');
      }
    } catch (e) { issues.push(`[${name}] ${path}: interaction failed: ${e.message.split('\n')[0]}`); }
  }
  await browser.close();
  console.log(`${name}: ${pages.length} pages done`);
}
server.close();
const unique = [...new Set(issues)];
console.log(unique.length ? `\n${unique.length} issue(s):\n` + unique.join('\n') : '\nNo issues in any browser.');
