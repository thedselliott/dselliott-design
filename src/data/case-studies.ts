// Case studies (Figma "… · Case study — …"), extracted from the Desktop frames. Copy is exactly as in Figma;
// inline **bold**, *italic* and [links](…) are rendered by src/lib/rich.ts. Alt text is from the build plan's
// alt text tables (one description per image wherever it appears).
import type { ImageMetadata } from 'astro';
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/case-studies/*.webp', { eager: true });
const img = (name: string) => {
  const f = files[`../assets/case-studies/${name}.webp`];
  if (!f) throw new Error(`Missing case study image: ${name}`);
  return f.default;
};

export interface Pic { src: ImageMetadata; alt: string }
export type Block =
  | { t: 'p'; text: string }
  | { t: 'callout'; label: string; text: string }
  | { t: 'image'; src: ImageMetadata; alt: string }
  | { t: 'stats'; items: { number: string; label: string; color: 'aqua' | 'coral'; compact?: boolean }[] };
export interface Chapter { id: string; name: string; title: string; blocks: Block[] }
export interface CaseStudy {
  area: string; areaLabel: string; slug: string; title: string; eyebrow: string; subtitle: string; intro: string;
  description: string;
  hero: { slides: Pic[]; windowWidth?: number } | { image: Pic };
  facts: { label: string; value: string }[];
  gallery?: Pic[];
  chapters: Chapter[];
  related: { href: string; title: string; client: string; relationship: string }[];
  next?: { label: string; href: string };
}
const slug = (s: string) => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const ch = (name: string, title: string, blocks: Block[]): Chapter => ({ id: slug(name), name, title, blocks });
const p = (text: string): Block => ({ t: 'p', text });
const callout = (label: string, text: string): Block => ({ t: 'callout', label, text });
const image = (name: string, alt: string): Block => ({ t: 'image', src: img(name), alt });

const navAlt = {
  hero: 'Tribute Media mobile screens showing the new bottom navigation within thumb reach.',
  triage: 'The Tribute Media help triage on mobile: “Hi! How can we help?” with options for general inquiries, all things support, or a phone call, leading to a support page.',
  menu: 'The Tribute Media mobile menu laid over the thumb-reach heat map, with the main options in the easy-to-reach zone.',
  page: 'A Tribute Media inbound marketing page on mobile, laid over the thumb-reach heat map.',
  support: 'The Tribute Media support page on mobile, laid over the thumb-reach heat map.',
};

export const caseStudies: CaseStudy[] = [
  {
    area: 'ux-ui-design', areaLabel: 'UX/UI Design', slug: 'navigation-within-a-thumbs-reach',
    title: 'Navigation within a thumb’s reach', eyebrow: 'Agency website redesign', subtitle: 'UX/UI design',
    intro: 'Tribute Media’s own website had fallen behind the work we did for clients, especially on phones, where most of our visitors were. I rebuilt its navigation mobile-first, starting by mapping where thumbs can actually reach on a phone rather than following the usual conventions.',
    description: 'How Don S. Elliott rebuilt Tribute Media’s mobile navigation around where thumbs can actually reach.',
    hero: { image: { src: img('nav-hero'), alt: navAlt.hero } },
    facts: [
      { label: 'Role', value: 'Art Director: UX, navigation and visual design for our own site' },
      { label: 'Organization', value: 'Tribute Media, my own agency, so we were the client' },
      { label: 'Timeframe', value: 'The final year before the acquisition, alongside client work' },
      { label: 'Team', value: 'Me, plus two teammates on content and information architecture' },
    ],
    gallery: [
      { src: img('nav-gallery-1'), alt: navAlt.triage },
      { src: img('nav-gallery-2'), alt: navAlt.menu },
      { src: img('nav-gallery-3'), alt: navAlt.page },
      { src: img('nav-gallery-4'), alt: navAlt.support },
    ],
    chapters: [
      ch('The challenge', 'Our own site, last in line', [
        p('Our website wasn’t a shining example of what we could do. It was a classic case of pouring our effort into client work instead of our own. The content was built to guide visitors through the buyer’s journey, wherever they were in their decision, but it wasn’t built for the fact that most of them were on a phone.'),
        p('It showed. Infographics were too small to be useful on a phone, and buttons carried long, multi-line labels. The information architecture had grown unruly, with content buried deep and links tangling out to landing pages that didn’t look like they belonged together.'),
        callout('The real problem', 'The site was built for desktop, but our visitors were on their phones.'),
      ]),
      ch('Point of view', 'Start from the hand, not the habit', [
        p('Mobile-first often means squeezing a desktop layout onto a smaller screen. I wanted to start from the person holding the phone instead. The usual spots for the hamburger menu, search and social icons are habits, not conclusions, so I didn’t take them as given.'),
        callout('The decision', 'Put the navigation where thumbs actually reach.'),
      ]),
      ch('Research', 'Mapping reach', [
        p('Our content and marketing team ran a full audit of the site’s content and pages. Working through it, I could see patterns that pointed to one structure that would hold up across many kinds of content and page types, with mobile in mind first.'),
        p('For the navigation, I built a heat map of comfortable reach across a range of hand and finger sizes, both left- and right-handed. The most comfortable place for the menu, search and social icons wasn’t the top corners. It was toward the bottom center of the screen.'),
        image('nav-reach-map', 'A thumb-reach heat map across hand sizes, left- and right-handed: easy reach in the lower middle, stretching toward the edges, hard at the top corners.'),
        callout('What the map showed', 'Bottom center is comfortable for the most hands, left or right.'),
      ]),
      ch('The design', 'Navigation within reach', [
        p('The navigation moved to the bottom center of the screen, where it’s comfortable for the most hands, and everything on the site sat no more than 3–4 taps away.'),
        p('The help section worked as triage. Instead of a single contact form, it sorted visitors toward whatever fit them best: finding information, getting help or contacting us.'),
        p('Larger buttons, larger text and higher contrast made the site more accessible. The refreshed brand carried through, too, giving the site a more distinctive look that was clearly built around our audience.'),
        image('nav-new-navigation', 'The new Tribute Media mobile navigation and help triage, shown across several screens.'),
        callout('The principle', 'Accessibility belongs in the visual vocabulary from the start.'),
      ]),
      ch('Bringing people along', 'Defending the unconventional', [
        p('Two teammates worked with me on the content and information architecture side. The navigation itself sparked real debate inside the agency, mostly because it looked different from what was common at the time.'),
        p('I’d say the industry has since moved much closer to where I landed, with key controls placed within reach of the thumb.'),
        callout('Looking back', 'Familiar isn’t the same as usable.'),
      ]),
      ch('Outcome', 'Anything in three or four taps', [
        p('Tribute Media was acquired before the redesign was finished. The new navigation and a set of high-priority pages went live, but most of the content hadn’t been reworked yet.'),
        p('The groundwork was in place, though: a structure built to work across every content and page type, and a navigation designed for how people actually hold their phones.'),
        { t: 'stats', items: [{ number: '3–4', label: 'taps to anything on the site', color: 'coral' }] },
        callout('What it shows', 'Start from the person holding the phone, not the layout you’re used to.'),
      ]),
    ],
    related: [{ href: '/brand-design/tribute-media/', title: 'Evolving the Tribute Media brand', client: 'Brand Design case study', relationship: 'The brand behind this redesign' }],
  },
  {
    area: 'brand-design', areaLabel: 'Brand Design', slug: 'tribute-media',
    title: 'Evolving the Tribute Media brand', eyebrow: 'Agency brand refresh', subtitle: 'Brand design',
    intro: 'Tribute Media had grown from a small web shop into a full-service marketing agency, but its brand still dated from 2007. As Art Director, I refreshed the logo, mark, type and color palette to give the agency a more distinctive look everywhere it showed up.',
    description: 'How Don S. Elliott refreshed Tribute Media’s 2007 brand: logo, mark, type and a color system built for the social team.',
    hero: { slides: [
      { src: img('tribute-slide-1'), alt: 'The Tribute Media logo, refreshed: the original wordmark with its ring mark, and the new wordmark.' },
      { src: img('tribute-slide-2'), alt: 'Before and after: the original ring mark and the new “tm” mark in a blue hexagon.' },
    ] },
    facts: [
      { label: 'Role', value: 'Art Director: logo, mark, type and color' },
      { label: 'Organization', value: 'Tribute Media, my own agency, so we were the client' },
      { label: 'Timeframe', value: 'Ongoing; a serious push in the final year before the acquisition, alongside client work' },
      { label: 'Team', value: 'Just me' },
    ],
    chapters: [
      ch('The challenge', 'A brand the agency had outgrown', [
        p('Tribute Media started as a small team building websites for office solutions companies. Over time it became a full-service web marketing agency with clients nationwide, across a broad range of industries. The brand hadn’t kept up.'),
        p('The 2007 lockup of mark, wordmark and tagline was unbalanced, so over the years it got pulled apart, rearranged or trimmed to fit. The wordmark separated “tribute” from “media” with a thin weight and a thick one, and Gill Sans felt stale. The mark was meant to be a nut and bolt, but usually someone had to explain that before anyone saw it.'),
        p('This was a refresh, not a rebrand. The goal was to fix the pain points that had shown up through years of everyday use, while holding on to what people already recognized: the name, the original colors and the “TM” everyone already called us.'),
        callout('The tell', 'If a mark has to be explained, it isn’t doing its job.'),
      ]),
      ch('The logo', 'Letting the name lead', [
        p('I took the nut-and-bolt mark out of the primary lockup so the wordmark could stand on its own. Days One replaced Gill Sans, and contrasting colors now separate the two words instead of contrasting weights. As a team, we also changed the tagline to “An inbound marketing agency,” since inbound was the methodology behind all of our marketing. I set it in Rubik, in sentence case instead of all-caps Lato, which softens the whole lockup.'),
        p('The mark became a secondary logo. Employees and clients already called us “TM,” so I simplified it into a single-color TM set in the new typeface: a nod to the original that can stand on its own.'),
        callout('Why it works', 'The name leads, and the mark backs it up.'),
      ]),
      ch('Type & color', 'Built for screens and the social team', [
        p('The type changes were small and aimed at legibility on the web. Headers moved from Anton to Oswald Bold, and body text from Lato to Rubik, each gaining a little width and weight, with a touch more line height for body copy. Caveat stayed, just slightly larger.'),
        image('tribute-type', 'Type changes: Anton and Lato in the original, Oswald and Rubik in the refresh, with Caveat kept.'),
        p('The color work came from a real need. With only four colors, our social media team felt there was nothing fresh left to make. I built a set of tones, shades and hues from the three original colors, which opened up far more combinations.'),
        p('I gave the team one rule: any combination is fair game, as long as it includes at least one primary color.'),
        image('tribute-palette', 'The expanded color palette: the original three colors, extended into light and dark tints of each.'),
        callout('The rule', 'One rule, many combinations.'),
      ]),
      ch('Putting it to work', 'One brand, every platform', [
        p('The refresh pushed the brand toward something more distinctive and expanded how we showed up visually across platforms, from social posts to our own website.'),
        p('The website was the biggest test. I rebuilt it mobile-first around the new type and color, which is its own story: [Navigation within a thumb’s reach](/ux-ui-design/navigation-within-a-thumbs-reach/).'),
        image('tribute-platforms', 'The refreshed brand across a laptop, phone and business cards.'),
        callout('The point', 'A brand system should give people more options, not fewer.'),
      ]),
      ch('Outcome', 'Landed where it’s used every day', [
        p('Tribute Media was acquired before the full rollout, and the redesigned site never fully launched publicly. The brand work still landed where it mattered day to day: our marketing team gave a lot of positive feedback on how much more room the new palette and guidelines gave them for social media design.'),
        callout('What it shows', 'A good refresh fixes what people struggle with and keeps what they recognize.'),
      ]),
    ],
    related: [{ href: '/ux-ui-design/navigation-within-a-thumbs-reach/', title: 'Navigation within a thumb’s reach', client: 'UX/UI Design case study', relationship: 'The website this brand was built for' }],
    next: { label: 'Next case study', href: '/brand-design/page-one-power/' },
  },
  {
    area: 'brand-design', areaLabel: 'Brand Design', slug: 'meltz-extreme',
    title: 'An edgy logo for an extreme sandwich', eyebrow: 'Restaurant rebrand', subtitle: 'Brand design',
    intro: 'Meltz Extreme Grilled Cheese had won national fans with sandwiches that break every rule, and the owner was ready to grow through licensing. As Art Director, I designed a literally “edgy” wordmark, a stackable lockup, a secondary mark, brand guidelines and a new website. The brand now runs across signage, merch and licensed locations.',
    description: 'How Don S. Elliott designed an edgy, stackable brand for Meltz Extreme Grilled Cheese as it grew through licensing.',
    hero: { windowWidth: 346, slides: [
      { src: img('meltz-slide-1'), alt: 'The original Meltz Extreme Grilled Cheese logo.' },
      { src: img('meltz-slide-2'), alt: 'The new Meltz Extreme lockup: jagged orange “Meltz” lettering over “Extreme” and “grilled cheese,” topped with the secondary mark.' },
    ] },
    facts: [
      { label: 'Role', value: 'Art Director, responsible for all of the design' },
      { label: 'Client', value: 'Meltz Extreme Grilled Cheese, Coeur d’Alene, Idaho' },
      { label: 'Timeframe', value: 'About 3 months' },
      { label: 'Scope', value: 'Logo and secondary mark, color, typography, brand standards and guidelines, web design' },
    ],
    chapters: [
      ch('The challenge', 'An owner special, ready to grow', [
        p('Meltz opened in Coeur d’Alene, Idaho, in 2012 and soon drew national attention, with fans coming from all over the U.S. and beyond. If you can put it in a sandwich, they’ve probably done it, or at least thought about it.'),
        p('When Treasure Valley fans approached the owner about expanding, he chose licensing as the way to grow, and he wanted the brand ready for it. The original logo was admittedly an owner special, and he’d always wanted to do more with it.'),
        callout('The real problem', 'Licensing meant the brand had to work in other people’s hands.'),
      ]),
      ch('Defining the brief', 'What does “edgy” mean?', [
        p('“Edgy” came up again and again, and it’s a very subjective word. It’s personal, and it shifts across generations and demographics. Is it an attitude of rebellion? Is it meant to stir a certain emotion? Does it point to a lifestyle or a music genre? Digging deeper, I learned it described their unconventional approach to what goes into a grilled cheese sandwich, or really any sandwich.'),
        callout('What I learned', 'Edgy meant their unconventional take on what goes in a sandwich.'),
      ]),
      ch('The logo', 'Edgy, literally', [
        p('Visually, edgy meant something sharp and a bit disjointed, almost polygonal. The custom wordmark uses sharp, blocky letters that break the grid in every direction. For “Extreme,” I modified the Rock Salt typeface to make it more legible than the original, and I topped the lockup with a new twist on the mark from his old logo.'),
        p('The owner couldn’t commit to one definitive, use-everywhere version, so I proposed a lockup built from stacked pieces he could use as he saw fit. A custom wordmark paired with two other typefaces, it literally stacks wild combinations into a logo, just like the sandwiches.'),
        image('meltz-lockups', 'The stackable Meltz Extreme lockups, from “Meltz” alone to the full stack with “Extreme,” “grilled cheese” and the secondary mark.'),
        callout('The lockup', 'Unconventional client, unconventional sandwiches, unconventional lockup.'),
      ]),
      ch('The system', 'Flavor combinations', [
        p('Their sandwiches combine starches, proteins and sauces into something that works together, so I applied the same idea to the type. Gagalin and Bangerz handle headers, interchangeably and with no fixed hierarchy, and Montserrat covers body text and smaller headings.'),
        image('meltz-type', 'The Meltz type pairings: “Extreme Flavor Combinations!” set in a custom face based on Rock Salt, with Gagalin and Bangerz.'),
        p('For shirts, hats and anywhere the full lockup doesn’t fit, I made a secondary mark from the original slice of bread and X, plus the year they opened.'),
        image('meltz-secondary-mark', 'The Meltz Extreme secondary mark: an orange slice of bread crossed by an X, with “Est. 2012.”'),
        p('The color palette stayed nearly the same. I darkened the navy slightly for more contrast.'),
        callout('The idea', 'Wild combinations that still work together, just like the menu.'),
      ]),
      ch('The website', 'Making a wild menu easy to order', [
        p('The new site was built for the Boise location and set the direction the other locations’ sites would follow. Beyond the new look, the goal was to make ordering as simple as possible. The site connects visitors to a third-party ordering system that feeds straight into the restaurant’s point-of-sale system, cutting duplicate work and friction for the staff.'),
        p('I also worked with store managers on ways to help customers navigate the menu and customize their sandwiches. Since launching in late 2022, the site has kept improving in small steps through Growth Driven Design.'),
        image('meltz-website', 'The Meltz Extreme website on a laptop and phone, headlined “The Science of Savory.”'),
        callout('The principle', 'The wilder the menu, the simpler ordering needs to be.'),
      ]),
      ch('Outcome', 'From one shop to licensed locations', [
        p('There was some back and forth before we arrived at the final product, but the owner loves it. The brand rolled out across signage and merch, and he uses it heavily at his own restaurant and as the licensed brand at new locations.'),
        callout('What it shows', 'A brand built from flexible pieces can travel.'),
      ]),
    ],
    related: [{ href: '/brand-design/logos/', title: 'Logos', client: 'Brand Design collection', relationship: 'The new mark, alongside other identity work' }],
  },
];
