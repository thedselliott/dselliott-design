// Phase 8 keyboard walk-through: run with `node scripts/qa-keyboard.mjs` after `npm run build`.
// For every page at desktop (1440x900) and mobile (375x812) widths it:
//   - checks the first Tab lands on the skip link, and that the skip link works
//   - tabs through the whole page, checking each stop has a visible focus indicator, is on screen once
//     focused, and isn't hidden from view or from screen readers
//   - lists anything focusable and visible that Tab never reaches
//   - opens each dialog (menu, Display settings, lightboxes) from the keyboard, checks focus moves in and
//     stays trapped there, and that Escape closes it and returns focus to the button that opened it
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, readdirSync } from 'node:fs';
import { join, extname } from 'node:path';
import { chromium } from 'playwright';

const DIST = 'dist';
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif' };
const server = createServer((req, res) => {
  let p = join(DIST, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, 'index.html');
  if (!existsSync(p)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': types[extname(p)] || 'application/octet-stream' });
  res.end(readFileSync(p));
}).listen(0);
const base = `http://localhost:${server.address().port}`;
const pages = [];
const walk = (dir) => { for (const f of readdirSync(dir, { withFileTypes: true })) { const full = join(dir, f.name); if (f.isDirectory()) walk(full); else if (f.name === 'index.html' || f.name === '404.html') pages.push('/' + full.slice(DIST.length + 1).replace(/index\.html$/, '')); } };
walk(DIST);
const only = process.argv[2];

const describe = () => {
  const el = document.activeElement;
  if (!el || el === document.body) return null;
  const s = getComputedStyle(el), r = el.getBoundingClientRect();
  const ring = (s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0) || s.boxShadow !== 'none';
  // Some components draw the ring on a child or pseudo-element; accept a focus-visible rule that changes anything.
  const label = (el.getAttribute('aria-label') || el.textContent || el.getAttribute('title') || '').trim().replace(/\s+/g, ' ').slice(0, 40);
  let hidden = false; for (let x = el; x; x = x.parentElement) { if (x.getAttribute?.('aria-hidden') === 'true' || x.inert || getComputedStyle(x).visibility === 'hidden') hidden = true; }
  const onScreen = r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth && r.width > 0 && r.height > 0;
  return { key: `${el.tagName.toLowerCase()}${el.id ? '#' + el.id : ''} "${label}"`, ring, hidden, onScreen, inDialog: !!el.closest('dialog[open]') };
};

const browser = await chromium.launch();
const issues = [];
const note = (where, msg) => { issues.push(`${where}: ${msg}`); };
for (const [vw, vh, label] of [[1440, 900, 'desktop'], [375, 812, 'mobile']]) {
  const context = await browser.newContext({ viewport: { width: vw, height: vh }, reducedMotion: 'reduce' });
  await context.addInitScript(() => { try { localStorage.setItem('notice-dismissed', '1'); } catch (e) {} });
  const page = await context.newPage();
  for (const path of pages) {
    if (only && path !== only) continue;
    const where = `[${label}] ${path}`;
    await page.goto(base + path);
    await page.waitForTimeout(150);
    // 1. Skip link first, and it moves focus to main.
    await page.keyboard.press('Tab');
    const first = await page.evaluate(describe);
    if (!first || !/skip/i.test(first.key)) note(where, `first Tab lands on ${first?.key ?? 'nothing'}, not the skip link`);
    else {
      if (!first.onScreen) note(where, 'skip link is focused but not visible');
      await page.keyboard.press('Enter');
      const after = await page.evaluate(() => document.activeElement?.id || document.activeElement?.tagName);
      if (!/main/i.test(after)) note(where, `skip link moved focus to ${after}, not main`);
    }
    // 2. Tab through the page.
    await page.goto(base + path); await page.waitForTimeout(150);
    const seen = []; const seenKeys = new Set();
    for (let i = 0; i < 400; i++) {
      await page.keyboard.press('Tab');
      await page.waitForTimeout(40); // let scroll-driven chrome (Back to top) catch up, as it would for a person
      const d = await page.evaluate(describe);
      if (!d) break;
      if (seenKeys.has(d.key) && d.key === seen[0]?.key) break; // wrapped around
      seen.push(d); seenKeys.add(d.key);
      if (!d.ring) {
        // The ring may be drawn on a child or pseudo-element: compare the area around the element focused vs not.
        const box = await page.evaluate(() => { const r = document.activeElement.getBoundingClientRect(); return { x: Math.max(0, r.x - 6), y: Math.max(0, r.y - 6), width: Math.min(innerWidth, r.width + 12), height: Math.min(innerHeight, r.height + 12) }; });
        let changed = true;
        if (box.width > 0 && box.height > 0) {
          const on = await page.screenshot({ clip: box });
          await page.evaluate(() => { window.__qaEl = document.activeElement; document.activeElement.blur(); });
          await page.waitForTimeout(60);
          const off = await page.screenshot({ clip: box });
          await page.evaluate(() => window.__qaEl.focus({ focusVisible: true, preventScroll: true }));
          changed = !on.equals(off);
        }
        if (!changed) note(where, `no visible focus indicator on ${d.key}`);
      }
      if (!d.onScreen) note(where, `${d.key} is focused but off screen`);
      if (d.hidden) note(where, `${d.key} takes focus but is hidden (aria-hidden, inert or invisible)`);
      if (d.inDialog) note(where, `${d.key} inside a closed-page dialog takes focus`);
    }
    // 3. Focusable, visible elements Tab never reached.
    const reachable = await page.evaluate(() => {
      const sel = 'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"]), summary';
      return [...document.querySelectorAll(sel)].filter((el) => {
        if (el.closest('dialog:not([open]), [hidden], [inert], [aria-hidden="true"]')) return false;
        const s = getComputedStyle(el), r = el.getBoundingClientRect();
        return s.visibility !== 'hidden' && s.display !== 'none' && r.width > 0 && r.height > 0;
      }).map((el) => `${el.tagName.toLowerCase()}${el.id ? '#' + el.id : ''} "${(el.getAttribute('aria-label') || el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40)}"`);
    });
    for (const k of reachable) if (!seenKeys.has(k)) note(where, `never reached by Tab: ${k}`);
    // 4. Dialogs from the keyboard.
    const openers = await page.$$eval('[data-lightbox-open], [data-overlay-open]', (els) => {
      const seen = new Set(); return els.filter((e) => { const id = e.dataset.lightboxOpen || e.dataset.overlayOpen; const r = e.getBoundingClientRect(); if (seen.has(id) || !r.width) return false; seen.add(id); return true; }).map((e) => e.dataset.lightboxOpen || e.dataset.overlayOpen);
    });
    for (const id of openers) {
      const opener = page.locator(`[data-lightbox-open="${id}"], [data-overlay-open="${id}"]`).filter({ visible: true }).first();
      if (!(await opener.count())) continue;
      await opener.focus();
      await page.keyboard.press('Enter');
      try { await page.locator(`#${id}[open]`).waitFor({ timeout: 1500 }); } catch { note(where, `Enter on the #${id} opener didn't open it`); continue; }
      await page.waitForTimeout(350);
      let escaped = false;
      for (let i = 0; i < 25; i++) {
        const inside = await page.evaluate((d) => { const a = document.activeElement; return !a || a === document.body || !!a.closest(`#${d}`); }, id);
        if (!inside) { escaped = true; break; }
        await page.keyboard.press('Tab');
      }
      if (escaped) note(where, `focus escapes #${id} to the page behind it while it's open`);
      await page.keyboard.press('Escape');
      await page.waitForTimeout(400);
      const open = await page.locator(`#${id}[open]`).count();
      if (open) note(where, `Escape didn't close #${id}`);
      const back = await page.evaluate((d) => { const a = document.activeElement; return !!a && (a.dataset.lightboxOpen === d || a.dataset.overlayOpen === d); }, id);
      if (!back) note(where, `closing #${id} didn't return focus to its opener`);
    }
    console.log(`${where}: ${seen.length} tab stops, ${openers.length} dialog(s)`);
  }
  await context.close();
}
await browser.close();
server.close();
console.log(issues.length ? `\n${issues.length} issue(s):\n` + [...new Set(issues)].join('\n') : '\nNo keyboard issues found.');
