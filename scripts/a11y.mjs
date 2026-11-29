// Runs an axe accessibility scan on every built page, in Light and Dark, including each lightbox and overlay opened.
// Needs `npm run build` first. Exits non-zero if any violation is found.
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, readdirSync } from 'node:fs';
import { join, extname } from 'node:path';
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';

const DIST = 'dist';
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.woff': 'font/woff', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif', '.txt': 'text/plain' };

const server = createServer((req, res) => {
  let p = join(DIST, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, 'index.html');
  if (!existsSync(p)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': types[extname(p)] || 'application/octet-stream' });
  res.end(readFileSync(p));
}).listen(0);
const base = `http://localhost:${server.address().port}`;

const pages = [];
const walk = (dir) => {
  for (const f of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, f.name);
    if (f.isDirectory()) walk(full);
    else if (f.name.endsWith('.html')) pages.push('/' + full.slice(DIST.length + 1).replace(/index\.html$/, ''));
  }
};
walk(DIST);

const browser = await chromium.launch();
let failures = 0;
for (const theme of ['light', 'dark']) {
  const context = await browser.newContext();
  await context.addInitScript((t) => { try { localStorage.setItem('theme', t); } catch (e) {} }, theme);
  const page = await context.newPage();
  for (const path of pages) {
    await page.goto(base + path);
    const report = (where, violations) => {
      for (const v of violations) {
        failures++;
        console.error(`[${theme}] ${where}: ${v.id} (${v.impact}) ${v.help}`);
        for (const n of v.nodes.slice(0, 5)) console.error(`    ${n.target.join(' ')}`);
      }
    };
    report(path, (await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze()).violations);
    // Dialogs are hidden until opened, so open each lightbox and overlay and scan it too.
    const dialogs = await page.$$eval('[data-lightbox-open], [data-overlay-open]', (els) => [...new Set(els.map((e) => e.dataset.lightboxOpen || e.dataset.overlayOpen))]);
    for (const id of dialogs) {
      await page.locator(`[data-lightbox-open="${id}"], [data-overlay-open="${id}"]`).first().click();
      await page.locator(`#${id}[open]`).waitFor();
      await page.waitForTimeout(400); // let the 300ms fade-in finish, or contrast is measured mid-fade
      report(`${path} #${id}`, (await new AxeBuilder({ page }).include(`#${id}`).withTags(['wcag2a', 'wcag2aa']).analyze()).violations);
      await page.keyboard.press('Escape');
    }
  }
  await context.close();
}
await browser.close();
server.close();
console.log(`Scanned ${pages.length} page(s) in Light and Dark: ${failures} violation(s).`);
process.exit(failures ? 1 : 0);
