// Phase 8 responsive sweep: run with `node scripts/qa-responsive.mjs` after `npm run build`.
// Loads every page at widths from 320px to 2560px (including those between the Mobile and Desktop designs)
// and reports sideways page scroll, and any visible element that pokes past the edge of the window
// (sliders that scroll sideways on purpose, and things clipped by their container, are ignored).
// Screenshots of every page at 320, 768, 1024 and 1920 go to the folder given as the first argument, if any.
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, readdirSync, mkdirSync } from 'node:fs';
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
const walk = (dir) => { for (const f of readdirSync(dir, { withFileTypes: true })) { const full = join(dir, f.name); if (f.isDirectory()) { if (f.name !== 'dev') walk(full); } else if (f.name === 'index.html' || f.name === '404.html') pages.push('/' + full.slice(DIST.length + 1).replace(/index\.html$/, '')); } };
walk(DIST);
const shots = process.argv[2]; if (shots) mkdirSync(shots, { recursive: true });
const widths = [320, 360, 375, 390, 414, 480, 600, 700, 768, 834, 900, 1023, 1024, 1100, 1180, 1280, 1366, 1440, 1680, 1920, 2560];

const browser = await chromium.launch();
const issues = [];
for (const w of widths) {
  const context = await browser.newContext({ viewport: { width: w, height: w < 768 ? 800 : 900 }, reducedMotion: 'reduce' });
  await context.addInitScript(() => { try { localStorage.setItem('notice-dismissed', '1'); } catch (e) {} });
  const page = await context.newPage();
  for (const path of pages) {
    await page.goto(base + path);
    await page.waitForTimeout(120);
    const r = await page.evaluate(() => {
      const doc = document.documentElement;
      const sideways = doc.scrollWidth - doc.clientWidth;
      const pokes = [];
      for (const el of document.querySelectorAll('body *')) {
        const s = getComputedStyle(el); if (s.display === 'none' || s.visibility === 'hidden' || s.position === 'fixed') continue;
        const b = el.getBoundingClientRect(); if (!b.width || !b.height) continue;
        if (b.right <= innerWidth + 1 && b.left >= -1) continue;
        // Ignore anything inside a sideways scroller or a container that clips it.
        let clipped = false; for (let x = el.parentElement; x && x !== document.body; x = x.parentElement) { const ps = getComputedStyle(x); if (/(auto|scroll|hidden|clip)/.test(ps.overflowX)) { const pb = x.getBoundingClientRect(); if (pb.right <= innerWidth + 1 && pb.left >= -1) { clipped = true; break; } } }
        if (clipped || el.closest('[aria-hidden="true"]')) continue;
        pokes.push(`${el.tagName.toLowerCase()}.${(el.className?.toString() || '').split(' ')[0]} (${Math.round(b.left)}–${Math.round(b.right)})`);
      }
      return { sideways, pokes: [...new Set(pokes)].slice(0, 4) };
    });
    if (r.sideways > 0) issues.push(`${w}px ${path}: page scrolls sideways by ${r.sideways}px${r.pokes.length ? ' — ' + r.pokes.join(', ') : ''}`);
    else if (r.pokes.length) issues.push(`${w}px ${path}: past the edge (no sideways scroll): ${r.pokes.join(', ')}`);
    if (shots && [320, 768, 1024, 1920].includes(w)) await page.screenshot({ path: join(shots, `${w}${path.replace(/\//g, '_') || '_home'}.png`), fullPage: false });
  }
  await context.close();
  console.log(`${w}px done`);
}
await browser.close();
server.close();
console.log(issues.length ? `\n${issues.length} issue(s):\n` + issues.join('\n') : '\nNo layout overflow at any width.');
