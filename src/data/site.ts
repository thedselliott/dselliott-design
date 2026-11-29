// Site map: the four areas of work and the pages under each. Drives the menu (an area is marked current
// on its own page and on every page under it; a deeper page is listed under its area while you're on it).
export interface Page { label: string; href: string }
export interface Area extends Page { pages: Page[] }

export const areas: Area[] = [
  {
    label: 'Art/Creative Direction', href: '/art-creative-direction/', pages: [
      { label: 'Modernizing idaho.gov', href: '/art-creative-direction/modernizing-idaho-gov/' },
      { label: 'Building Narwhal', href: '/art-creative-direction/building-narwhal/' },
    ],
  },
  {
    label: 'Brand Design', href: '/brand-design/', pages: [
      { label: 'Logos', href: '/brand-design/logos/' },
      { label: 'Print', href: '/brand-design/print/' },
      { label: 'Style Guides & Brand Boards', href: '/brand-design/style-guides-brand-boards/' },
      { label: 'Tribute Media', href: '/brand-design/tribute-media/' },
      { label: 'Page One Power', href: '/brand-design/page-one-power/' },
      { label: 'Meltz Extreme', href: '/brand-design/meltz-extreme/' },
    ],
  },
  {
    label: 'UX/UI Design', href: '/ux-ui-design/', pages: [
      { label: 'State of Idaho Design System', href: '/ux-ui-design/idaho-gov-design-system/' },
      { label: 'One system, three state sites', href: '/ux-ui-design/one-system-three-state-sites/' },
      { label: 'Navigation within a thumb’s reach', href: '/ux-ui-design/navigation-within-a-thumbs-reach/' },
    ],
  },
  {
    label: 'Web Design', href: '/web-design/', pages: [
      { label: 'Websites', href: '/web-design/websites/' },
    ],
  },
];

/** Menu items for the page at `path`: the four areas, plus the current deeper page under its area. */
export function menuFor(path: string) {
  const items: { label: string; href: string; current?: boolean; child?: boolean }[] = [];
  for (const area of areas) {
    const child = area.pages.find((p) => p.href === path);
    items.push({ label: area.label, href: area.href, current: path === area.href });
    if (child) items.push({ ...child, current: true, child: true });
  }
  return items;
}
