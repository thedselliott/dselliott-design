// sitemap.xml: Home plus every area and page in the site map (src/data/site.ts drives the menu, so a page
// in the menu is in the sitemap). Pages marked noindex (404, dev previews) aren't in the site map.
import type { APIRoute } from 'astro';
import { areas } from '../data/site';

export const GET: APIRoute = ({ site }) => {
  const paths = ['/', ...areas.flatMap((a) => [a.href, ...a.pages.map((p) => p.href)])];
  const urls = paths.map((p) => `  <url><loc>${new URL(p, site).href}</loc></url>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
