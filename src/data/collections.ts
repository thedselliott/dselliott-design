// The four collection pages (Figma "… · Collection — …"): tiles that open a collection lightbox. Titles are
// exactly as in Figma. Alt text is from the build plan's Logos, Print, Style Guides and Websites tables.
// `caseStudy` adds the lightbox's "Read the case study" link (Figma links it on these items). It opens the
// chapter that shows the item (chapter ids are slugs of the chapter names), not the top of the case study.
import type { ImageMetadata } from 'astro';
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/collections/*/*.webp', { eager: true });
const img = (name: string) => {
  const f = files[`../assets/collections/${name}.webp`];
  if (!f) throw new Error(`Missing collection image: ${name}`);
  return f.default;
};
const opt = (name: string) => files[`../assets/collections/${name}.webp`]?.default;

export interface Item { title: string; alt: string; src: ImageMetadata; hover?: ImageMetadata; large?: ImageMetadata; caseStudy?: string }
export interface Collection {
  slug: string; area: string; areaLabel: string; title: string; intro: string;
  aspect: 'square-plain' | 'original'; items: Item[]; next?: { label: string; href: string };
  otherAreas: string[]; description: string;
  /** Show "See the case study" under tiles that have one (Figma does this on Logos only). */
  tileLinks?: boolean;
}
const item = (folder: string, key: string, title: string, alt: string, caseStudy?: string): Item => ({
  title, alt, caseStudy, src: img(`${folder}/${key}`), hover: opt(`${folder}/${key}-hover`), large: opt(`${folder}/${key}-large`),
});

export const collections: Collection[] = [
  {
    slug: 'logos', area: 'brand-design', areaLabel: 'Brand Design', title: 'Logos', aspect: 'square-plain', tileLinks: true,
    intro: 'Marks are some of my favorite things to make. Select any logo for a closer look, and look for the ones with a case study behind them.',
    description: 'Fourteen logos by Don S. Elliott, from monograms to full lockups.',
    next: { label: 'Next collection', href: '/brand-design/print/' },
    otherAreas: ['art-creative-direction', 'ux-ui-design', 'web-design'],
    items: [
      item('logos', 'advanced-coating', 'Advanced Coating Parylene Coating Specialists Logo', 'A wordmark beside an A and C monogram, with the tagline “Parylene coating specialists.”'),
      item('logos', 'aurora', 'Aurora HubSpot Theme Logo', '“Aurora” in bold blue capitals.'),
      item('logos', 'carpet-detective', 'Carpet Detective Carpet Cleaning Service Logo', '“Carpet Detective, Carpet Care” in blue slab-serif lettering.'),
      item('logos', 'cooney-conway', 'Cooney & Conway Law Firm Logo', '“Cooney & Conway” in small caps beside a green C&C monogram.'),
      item('logos', 'discover-downtown-meridian', 'Discover Downtown Meridian Logo', '“discover” in a gray serif above “Downtown Meridian” in spaced capitals.'),
      item('logos', 'feast-enterprises', 'Feast Enterprises Franchisee Logo', 'A red circle with “Feast” in white hand lettering over a plate, and “Enterprises” below.'),
      item('logos', 'florence-brewing', 'Florence Brewing Company Logo', 'A circular badge in orange line art, with the name arcing around a tower.'),
      item('logos', 'idaho-records-management', 'Idaho Records Management Logo', 'A red block-letter “irm” monogram beside the name.'),
      item('logos', 'iph', 'Intermountain Pet Hospital “IPH” Logo', '“IPH” in blue beside a red heart holding a dog and cat.'),
      item('logos', 'meltz-extreme', 'Meltz Extreme Grilled Cheese Logo', '“Meltz” in jagged orange letters over “Extreme” in black hand lettering.', '/brand-design/meltz-extreme/#the-logo'),
      item('logos', 'neudesign', 'neUdesign Architecture Logo', 'The neUdesign Architecture wordmark with a round U mark.'),
      item('logos', 'page-one-power', 'Page One Power Link Building Services Logo', 'A blue P formed from a chain link, beside “Page One Power.”', '/brand-design/page-one-power/#the-logo'),
      item('logos', 'sterling-mattress', 'Sterling Mattress Company Logo', '“Sterling” in a navy script over “Mattress” in red capitals, with a curved underline.'),
      item('logos', 'tribute-media', 'Tribute Media Web Marketing Agency Logo', 'The Tribute Media wordmark in green and blue, with “An inbound marketing agency.”', '/brand-design/tribute-media/#the-logo'),
    ],
  },
  {
    slug: 'print', area: 'brand-design', areaLabel: 'Brand Design', title: 'Print', aspect: 'square-plain',
    intro: 'Business cards, packaging, booklets and giveaways: the places a brand gets picked up and held.',
    description: 'Print by Don S. Elliott: business cards, packaging, booklets and giveaways.',
    next: { label: 'Next collection', href: '/brand-design/style-guides-brand-boards/' },
    otherAreas: ['art-creative-direction', 'ux-ui-design', 'web-design'],
    items: [
      item('print', 'buy-idaho', 'Buy Idaho tote bag', 'A tote bag covered in a repeating Buy Idaho pattern.'),
      item('print', 'cooney-conway', 'Cooney & Conway e-book', 'Pages of the Cooney & Conway e-book, in green and white.'),
      item('print', 'florence-brewing', 'Florence Brewing coasters', 'Round and square Florence Brewing coasters with the brewery badge.'),
      item('print', 'gen-3', 'Gen 3 booklet', 'The Gen 3 booklet, open to its inside spread.'),
      item('print', 'neudesign-joy', 'neUdesign “Joy” sticker', 'A round yellow sticker reading “Joy is a big deal.”'),
      item('print', 'page-one-power', 'Page One Power business cards', 'Page One Power business cards in blue and dark teal with the chain-link P.'),
      item('print', 'tribute-media', 'Tribute Media business cards', 'Tribute Media business cards with the new “tm” mark.'),
    ],
  },
  {
    slug: 'style-guides-brand-boards', area: 'brand-design', areaLabel: 'Brand Design', title: 'Style Guides & Brand Boards', aspect: 'square-plain',
    intro: 'The standards behind the identities: type, color, voice, and usage rules that keep a brand consistent wherever it shows up.',
    description: 'Style guides and brand boards by Don S. Elliott.',
    next: { label: 'Next case study', href: '/brand-design/tribute-media/' },
    otherAreas: ['art-creative-direction', 'ux-ui-design', 'web-design'],
    items: [
      item('guides', 'hamilton-raye', 'Hamilton Raye style guide', 'An open spread of the Hamilton Raye style guide, showing its table of contents.'),
      item('guides', 'page-one-power', 'Page One Power brand guide', 'An open spread of the Page One Power brand guide, “Additional Design Elements,” with photography and line icons.', '/brand-design/page-one-power/#putting-it-to-work'),
      item('guides', 'idaho-gov', 'idaho.gov style guide', 'The idaho.gov style guide cover, with a forest photo, peeling open to an inside page.'),
      item('guides', 'tribute-media', 'Tribute Media brand quick reference sheet', 'The Tribute Media brand quick reference sheet: logo, colors and type on one page.'),
      item('guides', 'meltz-extreme', 'Meltz Extreme brand quick reference sheet', 'The Meltz Extreme brand quick reference sheet: lockups, type and colors.'),
    ],
  },
  {
    slug: 'websites', area: 'web-design', areaLabel: 'Web Design', title: 'Websites', aspect: 'original',
    intro: 'Home pages from across industries and points in my career, each one a snapshot in time. Select any site for a closer look.',
    description: 'Nine website home pages by Don S. Elliott, from across industries and 25 years of builds.',
    otherAreas: ['art-creative-direction', 'brand-design', 'ux-ui-design'],
    items: [
      item('websites', 'buena-vida', 'Buena Vida', 'A full-screen photo homepage headlined “Experience Profound and Immediate Transformation,” on a laptop and phone.'),
      item('websites', 'govs-cup', 'Gov\'s Cup', 'A homepage headlined “Help keep Idaho’s brightest minds in Idaho,” with a motorcycle giveaway, on a laptop and phone.'),
      item('websites', 'hgi', 'HGI', 'A homepage headlined “You asked. We listened.” with a smiling person and service icons, on a laptop and phone.'),
      item('websites', 'intermountain-vet', 'Intermountain Vet', 'A homepage headlined “Happy, Healthy Pets & Families” with a dog photo and veterinarians, on a laptop and phone.'),
      item('websites', 'juniper-spring', 'Juniper Spring', 'A homepage with a couple and the invitation “Share your love story,” on a laptop and phone.'),
      item('websites', 'mxt', 'MXT', 'A skincare homepage headlined “Find your best skin,” with product photos, on a laptop and phone.'),
      item('websites', 'nexus', 'Nexus', 'A homepage headlined “Restoring Hope. Reshaping Futures.” over an illustration, on a laptop and phone.'),
      item('websites', 'one-tribe', 'One Tribe', 'A homepage with a pregnancy photo and a mission statement about serving mothers, on a laptop and phone.'),
      item('websites', 'we-build-idaho', 'We Build Idaho', 'A homepage headlined “Idaho’s future is bright” over a photo of a welder, on a laptop and phone.'),
    ],
  },
];
