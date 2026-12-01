// The four group pages (Figma "… · Group page"): one card per collection or case study, each with a sideways
// gallery. Copy is exactly as in Figma. Alt text is from the build plan's alt text tables (an image used in
// several places keeps one description). `hover` is the misregistered version shown on hover (Figma "Shot hover").
import type { ImageMetadata } from 'astro';
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/groups/*.webp', { eager: true });
const img = (name: string) => {
  const f = files[`../assets/groups/${name}.webp`];
  if (!f) throw new Error(`Missing group image: ${name}`);
  return f.default;
};

export interface GalleryImage {
  src: ImageMetadata; alt: string;
  hover?: ImageMetadata;   // collection/case-study cards: swaps on hover, links to the card's page
  large?: ImageMetadata;   // gallery cards: the bigger version shown in the lightbox
  fit?: 'contain' | 'cover';
  multiply?: boolean;      // white background: multiply onto the page (Figma sets this per image)
}
export interface Card {
  id: string; eyebrow: string; title: string; summary: string; href: string; action: string;
  kind: 'lightbox' | 'link';            // lightbox: images open a gallery; link: images link to href
  lightboxTitle?: string; aspect: '4/3' | '16/10'; images: GalleryImage[];
}
export interface Group { slug: string; title: string; count?: string; cards: Card[]; otherAreas: string[] }

const alt = {
  idahoHero: 'The redesigned idaho.gov home page on a laptop, with “Idaho” set over a forest photo.',
  idahoListing: 'An idaho.gov listing page with photo cards, shown on a laptop.',
  idahoMap: 'An idaho.gov page with a map of Idaho, shown on a laptop.',
  idahoTokens: 'The idaho.gov design tokens set up as variables in Figma, shown on a laptop.',
  idahoComponents: 'A mobile idaho.gov page built from the component library: “Facts & Symbols” cards with photos, headings and links.',
  idahoContent: 'An idaho.gov content page on a laptop, featuring a geode photo and a “Did you know?” section.',
};

export const groups: Group[] = [
  {
    slug: 'art-creative-direction', title: 'Art/Creative Direction', count: '2 case studies',
    otherAreas: ['brand-design', 'ux-ui-design', 'web-design'],
    cards: [
      {
        id: 'modernizing-idaho-gov', eyebrow: 'State website modernization', title: 'Modernizing idaho.gov',
        summary: 'Reframing idaho.gov from a destination into a trusted directory, with a visual language and design system that’s now spreading to other state sites.',
        href: '/art-creative-direction/modernizing-idaho-gov/', action: 'Read case study', kind: 'lightbox', lightboxTitle: 'Modernizing idaho.gov', aspect: '4/3',
        images: [
          { src: img('acd-idaho-1'), large: img('acd-idaho-1-large'), alt: alt.idahoHero },
          { src: img('acd-idaho-2'), large: img('acd-idaho-2-large'), alt: alt.idahoListing, fit: 'cover' },
          { src: img('acd-idaho-3'), large: img('acd-idaho-3-large'), alt: alt.idahoMap, fit: 'cover' },
          { src: img('acd-idaho-4'), large: img('acd-idaho-4-large'), alt: alt.idahoTokens, fit: 'cover' },
        ],
      },
      {
        id: 'building-narwhal', eyebrow: 'Agency website system', title: 'Building Narwhal',
        summary: 'I led the design of Narwhal, a component system that powered hundreds of sites. After an acquisition, it helped turn around a web department, taking profit margin from about 18% to 50%+ in nine months.',
        href: '/art-creative-direction/building-narwhal/', action: 'Read case study', kind: 'lightbox', lightboxTitle: 'Building Narwhal', aspect: '4/3',
        images: [
          { src: img('acd-narwhal-1'), alt: 'A site built using Narwhal for Drupal, on a laptop and phone.' },
          { src: img('acd-narwhal-2'), alt: 'A site built using Narwhal for HubSpot, on a laptop and phone.' },
          { src: img('acd-narwhal-3'), alt: 'Wally, the Narwhal mascot: a grinning cartoon narwhal on a blue hexagon.' },
        ],
      },
    ],
  },
  {
    slug: 'brand-design', title: 'Brand Design', count: '3 collections, 3 case studies',
    otherAreas: ['art-creative-direction', 'ux-ui-design', 'web-design'],
    cards: [
      {
        id: 'logos', eyebrow: 'Collection · 14 logos', title: 'Logos',
        summary: 'Marks are some of my favorite things to make. A selection of logos, from monograms to full lockups, a few with the whole story behind them.',
        href: '/brand-design/logos/', action: 'View collection', kind: 'link', aspect: '16/10',
        images: [
          { src: img('brand-logos-1'), hover: img('brand-logos-1-hover'), alt: '“Aurora” in bold blue capitals.' },
          { src: img('brand-logos-2'), hover: img('brand-logos-2-hover'), alt: '“Sterling” in a navy script over “Mattress” in red capitals, with a curved underline.' },
          { src: img('brand-logos-3'), hover: img('brand-logos-3-hover'), alt: 'A blue P formed from a chain link, beside “Page One Power.”' },
          { src: img('brand-logos-4'), hover: img('brand-logos-4-hover'), alt: 'The Tribute Media wordmark in green and blue, with “An inbound marketing agency.”' },
        ],
      },
      {
        id: 'print', eyebrow: 'Collection · 7 pieces', title: 'Print',
        summary: 'Business cards, packaging, booklets and giveaways: the places a brand gets picked up and held.',
        href: '/brand-design/print/', action: 'View collection', kind: 'link', aspect: '16/10',
        images: [
          { multiply: true, src: img('brand-print-1'), hover: img('brand-print-1-hover'), alt: 'Page One Power business cards in blue and dark teal with the chain-link P.' },
          { multiply: true, src: img('brand-print-2'), hover: img('brand-print-2-hover'), alt: 'Round and square Florence Brewing coasters with the brewery badge.' },
          { multiply: true, src: img('brand-print-3'), hover: img('brand-print-3-hover'), alt: 'A tote bag covered in a repeating Buy Idaho pattern.' },
          { multiply: true, src: img('brand-print-4'), hover: img('brand-print-4-hover'), alt: 'Tribute Media business cards with the new “tm” mark.' },
        ],
      },
      {
        id: 'style-guides-brand-boards', eyebrow: 'Collection', title: 'Style Guides & Brand Boards',
        summary: 'The standards behind the identities: type, color, voice, and usage rules that keep a brand consistent wherever it shows up.',
        href: '/brand-design/style-guides-brand-boards/', action: 'View collection', kind: 'link', aspect: '16/10',
        images: [
          { multiply: true, src: img('brand-guides-1'), alt: 'An open spread of the Hamilton Raye style guide, showing its table of contents.' },
          { src: img('brand-guides-2'), alt: 'An open spread of the Page One Power brand guide, “Additional Design Elements,” with photography and line icons.' },
          { src: img('brand-guides-3'), alt: 'The idaho.gov style guide cover, with a forest photo, peeling open to an inside page.' },
          { src: img('brand-guides-4'), alt: 'The Tribute Media brand quick reference sheet: logo, colors and type on one page.' },
        ],
      },
      {
        id: 'tribute-media', eyebrow: 'Agency brand refresh', title: 'Evolving the Tribute Media brand',
        summary: 'As Art Director, I refreshed my own agency’s 2007 brand: the logo, a new TM mark, type, and a color system built to give our social team more room.',
        href: '/brand-design/tribute-media/', action: 'Read case study', kind: 'link', aspect: '16/10',
        images: [
          { src: img('brand-tribute-1'), alt: 'Before and after: the original Tribute Media logo above the refreshed wordmark.', fit: 'cover' },
          { src: img('brand-tribute-2'), alt: 'Before and after: the original ring mark and the new “tm” mark in a blue hexagon.', fit: 'cover' },
          { src: img('brand-tribute-3'), alt: 'The expanded color palette: the original three colors, extended into light and dark tints of each.' },
          { src: img('brand-tribute-4'), alt: 'Type changes: Anton and Lato in the original, Oswald and Rubik in the refresh, with Caveat kept.' },
        ],
      },
      {
        id: 'page-one-power', eyebrow: 'SEO agency rebrand', title: 'Giving link builders a mark of their own',
        summary: 'Page One Power’s mark read as an earbud. I rebuilt their identity around the link itself and carried it through color, type, photography and a brand guide.',
        href: '/brand-design/page-one-power/', action: 'Read case study', kind: 'link', aspect: '16/10',
        images: [
          { src: img('brand-pop-1'), alt: 'Before and after: the original Page One Power logo with its round P mark, and the new logo with a P formed from a chain link.' },
          { src: img('brand-pop-2'), alt: 'The original round P mark beside the new chain-link P.' },
          { src: img('brand-pop-3'), alt: 'The Page One Power type system: Quicksand Bold in all caps for headlines, with Barlow Condensed, Barlow Medium and Barlow Light.' },
          { src: img('brand-pop-4'), alt: 'The Page One Power website on a laptop and phone.' },
        ],
      },
      {
        id: 'meltz-extreme', eyebrow: 'Restaurant rebrand', title: 'An edgy logo for an extreme sandwich',
        summary: 'A sandwich shop known for breaking the rules wanted to grow through licensing. I pinned down what “edgy” really meant and built a stackable brand that now runs across signage, merch and licensed locations.',
        href: '/brand-design/meltz-extreme/', action: 'Read case study', kind: 'link', aspect: '16/10',
        images: [
          { src: img('brand-meltz-1'), alt: 'Before and after: the original Meltz logo above the new stacked lockup with jagged “Meltz” lettering.' },
          { src: img('brand-meltz-2'), alt: 'The Meltz Extreme secondary mark: an orange slice of bread crossed by an X, with “Est. 2012.”' },
          { src: img('brand-meltz-3'), alt: 'The Meltz type pairings: “Extreme Flavor Combinations!” set in a custom face based on Rock Salt, with Gagalin and Bangerz.' },
          { multiply: true, src: img('brand-meltz-4'), alt: 'The Meltz Extreme website on a laptop and phone, headlined “The Science of Savory.”' },
        ],
      },
    ],
  },
  {
    slug: 'ux-ui-design', title: 'UX/UI Design', count: '3 case studies',
    otherAreas: ['art-creative-direction', 'brand-design', 'web-design'],
    cards: [
      {
        id: 'idaho-gov-design-system', eyebrow: 'State website modernization', title: 'State of Idaho Design System',
        summary: 'Building idaho.gov’s design system: tokens, components and governance before modernizing the site itself.',
        href: '/ux-ui-design/idaho-gov-design-system/', action: 'Read case study', kind: 'lightbox', lightboxTitle: 'State of Idaho Design System', aspect: '4/3',
        images: [
          { src: img('acd-idaho-1'), large: img('acd-idaho-1-large'), alt: alt.idahoHero },
          { src: img('ux-idaho-2'), large: img('ux-idaho-2-large'), alt: alt.idahoTokens },
          { src: img('ux-idaho-3'), large: img('ux-idaho-3-large'), alt: alt.idahoComponents },
          { src: img('ux-idaho-4'), large: img('ux-idaho-4-large'), alt: alt.idahoContent, fit: 'cover' },
        ],
      },
      {
        id: 'one-system-three-state-sites', eyebrow: 'Design system extension', title: 'One system, three state sites',
        summary: 'Extending the idaho.gov design system to two more state agencies, built at the same time in about half the time.',
        href: '/ux-ui-design/one-system-three-state-sites/', action: 'Read case study', kind: 'lightbox', lightboxTitle: 'One system, three state sites', aspect: '4/3',
        images: [
          { multiply: true, src: img('ux-three-1'), alt: 'The redesigned Idaho State Board of Education home page on a laptop.' },
          { multiply: true, src: img('ux-three-2'), alt: 'The redesigned Idaho Public Charter School Commission home page on a laptop.' },
          { src: img('ux-three-3'), large: img('ux-three-3-large'), alt: 'New components for OSBE: an upcoming events carousel and a sidebar information block.' },
          { multiply: true, src: img('ux-three-4'), alt: 'The build flow: designs in Figma, through Claude using MCP, to a React prototype, then to a WordPress site.' },
        ],
      },
      {
        id: 'navigation-within-a-thumbs-reach', eyebrow: 'Agency website redesign', title: 'Navigation within a thumb’s reach',
        summary: 'Our agency’s own site had fallen behind on mobile. I rebuilt its navigation around where thumbs can actually reach on a phone, putting everything within 3–4 taps.',
        href: '/ux-ui-design/navigation-within-a-thumbs-reach/', action: 'Read case study', kind: 'link', aspect: '4/3',
        images: [
          { src: img('ux-thumb-1'), alt: 'The Tribute Media help triage on mobile: “Hi! How can we help?” with options for general inquiries, all things support, or a phone call, leading to a support page.', fit: 'cover' },
          { src: img('ux-thumb-2'), alt: 'The Tribute Media mobile menu laid over the thumb-reach heat map, with the main options in the easy-to-reach zone.', fit: 'cover' },
          { src: img('ux-thumb-3'), alt: 'A Tribute Media inbound marketing page on mobile, laid over the thumb-reach heat map.', fit: 'cover' },
          { src: img('ux-thumb-4'), alt: 'The Tribute Media support page on mobile, laid over the thumb-reach heat map.', fit: 'cover' },
        ],
      },
    ],
  },
  {
    slug: 'web-design', title: 'Web Design',
    otherAreas: ['art-creative-direction', 'brand-design', 'ux-ui-design'],
    cards: [
      {
        id: 'websites', eyebrow: 'Collection · 9 sites', title: 'Websites',
        summary: 'A selection from 400+ website builds spanning 25 years. Websites never stand still, so each one is a snapshot of a specific moment: some have since been refreshed, and a few are long gone.',
        href: '/web-design/websites/', action: 'View collection', kind: 'link', aspect: '16/10',
        images: [
          { src: img('web-sites-1'), hover: img('web-sites-1-hover'), alt: 'A full-screen photo homepage headlined “Experience Profound and Immediate Transformation,” on a laptop and phone.' },
          { src: img('web-sites-2'), hover: img('web-sites-2-hover'), alt: 'A homepage headlined “Help keep Idaho’s brightest minds in Idaho,” with a motorcycle giveaway, on a laptop and phone.' },
          { src: img('web-sites-3'), hover: img('web-sites-3-hover'), alt: 'A homepage headlined “You asked. We listened.” with a smiling person and service icons, on a laptop and phone.' },
          { src: img('web-sites-4'), hover: img('web-sites-4-hover'), alt: 'A skincare homepage headlined “Find your best skin,” with product photos, on a laptop and phone.' },
        ],
      },
    ],
  },
];

/** Area names for the mobile "Other areas of expertise" links, by area slug. */
export const areaFor: Record<string, string> = {
  'art-creative-direction': 'Art/Creative Direction', 'brand-design': 'Brand Design',
  'ux-ui-design': 'UX/UI Design', 'web-design': 'Web Design',
};

/** Role names for the "Other areas of expertise" ticker, by area slug. */
export const roleFor: Record<string, string> = {
  'art-creative-direction': 'Art/Creative Director', 'brand-design': 'Brand Designer',
  'ux-ui-design': 'UX/UI Designer', 'web-design': 'Web Designer',
};
