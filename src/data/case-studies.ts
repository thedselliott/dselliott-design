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
  | { t: 'image'; src: ImageMetadata; alt: string; ratio?: string; fit?: 'contain' | 'cover'; lightbox?: string }
  | { t: 'stats'; items: { number: string; label: string; color: 'aqua' | 'coral'; compact?: boolean }[] };
export interface Chapter { id: string; name: string; title: string; blocks: Block[] }
export interface CaseStudy {
  area: string; areaLabel: string; slug: string; title: string; eyebrow: string; subtitle: string; intro: string;
  description: string;
  hero: { slides: Pic[]; windowWidth?: number } | { image: Pic; ratio?: string };
  facts: { label: string; value: string }[];
  gallery?: Pic[];
  /** Gallery tile and lightbox shape when it isn't 4:3 (Figma: Building Narwhal's are 590 x 369). */
  galleryRatio?: string;
  chapters: Chapter[];
  related: { href: string; title: string; client: string; relationship: string }[];
  next?: { label: string; href: string };
}
const slug = (s: string) => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const ch = (name: string, title: string, blocks: Block[]): Chapter => ({ id: slug(name), name, title, blocks });
const p = (text: string): Block => ({ t: 'p', text });
const callout = (label: string, text: string): Block => ({ t: 'callout', label, text });
const image = (name: string, alt: string, opts: { ratio?: string; fit?: 'contain' | 'cover'; lightbox?: string } = {}): Block => ({ t: 'image', src: img(name), alt, ...opts });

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
    area: 'brand-design', areaLabel: 'Brand Design', slug: 'page-one-power',
    title: 'Giving link builders a mark of their own', eyebrow: 'SEO agency rebrand', subtitle: 'Brand design',
    intro: 'Page One Power, a link-building agency in Eagle, Idaho, had reached a growth crossroads. Their mark read as an earbud, and nothing in the brand said what they did. I rebuilt the identity around the link itself, then carried it through color, type, photography, a brand guide and the art direction of a new website.',
    description: 'How Don S. Elliott rebuilt Page One Power’s identity around the link itself: a P that links, plus color, type, a brand guide and website art direction.',
    hero: { windowWidth: 346, slides: [
      { src: img('pop-slide-1'), alt: 'Before and after: the original Page One Power logo with its round P mark, and the new logo with a P formed from a chain link.' },
      { src: img('pop-slide-2'), alt: 'The original round P mark beside the new chain-link P.' },
    ] },
    facts: [
      { label: 'Role', value: 'Creative Director of web: rebrand, style guide, print and art direction, plus client communication and project management' },
      { label: 'Organization', value: 'Page One Power, a client of the agency that acquired Tribute Media' },
      { label: 'Deliverables', value: 'Logo and secondary mark, color, type, service tiles, photography direction, brand guide, business cards' },
      { label: 'Team', value: 'The brand was mine; our web team designed and built the site under my art direction' },
    ],
    chapters: [
      ch('The challenge', 'A logo that said “earbud”', [
        p('Page One Power started in 2010 and earned a reputation as one of the top link-building firms in the world. They grow clients’ organic search visibility by creating valuable content and earning authoritative backlinks through publisher relationships. As the founders prepared to take a more active role, they saw their brand and website as pivotal to what came next.'),
        p('The old mark used negative space inside a circle to form a P, but these days everyone saw an earbud. Nothing in the brand pointed to link building.'),
        image('pop-old-logo', 'The original Page One Power mark: a P made from negative space in a black circle, which read as an earbud.'),
        p('The client was open to almost anything, with a few specifics: line art that tied in with the way they already used icons on their website and printed collateral, rounded edges, and a feel that was precise and professional but approachable. And one firm directive: lose the orange.'),
        callout('The real problem', 'The brand had to say “link building” without spelling it out.'),
      ]),
      ch('The logo', 'A P that links', [
        p('I used the familiar link symbol as the negative space inside a monogram P. The link overlaps the edges of the P, so the letter itself looks like it could connect to something else. I made color and white-background versions for places where line art alone wasn’t strong enough, and added a secondary mark as a freebie.'),
        p('The wordmark sets “Page One” in Quicksand, matching the stroke weight of the mark, and offsets it with a weightier Barlow Condensed for “Power.” Both sit on a baseline that lets the descender of the P drop below, slightly breaking the blocky structure of the lockup.'),
        image('pop-logo', 'The new Page One Power mark: a P formed from a chain link.'),
        callout('Why it works', 'The mark shows what they do: a P that links.'),
      ]),
      ch('The system', 'Four colors, a lot of mileage', [
        p('Color started with losing the orange. I paired a pure, energetic blue with a deep teal, almost navy, for a professional foundation with more freshness than a typical corporate palette. Khaki and cream added warmth and contrast, so four colors could go a long way.'),
        p('Quicksand Bold in all caps handles headers, echoing the wordmark. Barlow Condensed works as an accent, and Barlow Light carries the body text, adding the precision that balances Quicksand’s playfulness.'),
        image('pop-type', 'The Page One Power type system: Quicksand Bold in all caps for headlines, with Barlow Condensed, Barlow Medium and Barlow Light.'),
        p('Much of Page One Power’s “secret sauce” is how they combine methods, almost like a recipe tailored to each client. I turned each method into a tile, identified by its initials with the full name below, like elements in a periodic table. The tiles stack side by side, like Scrabble tiles, to show what goes into a given solution.'),
        p('Their photography had leaned on noisy black-and-white images that felt like they came off a copier. I replaced them with bright, open offices with collaboration at the center, selected or adjusted to bring out the brand colors.'),
      ]),
      ch('Putting it to work', 'From brand guide to website', [
        p('I packaged the visual language into a concise, scannable brand guide, with do’s and don’ts, usage tips, imagery, icons, patterns and example social posts, so any designer working with the brand would have what they needed.'),
        image('pop-brand-guide', 'An open spread of the Page One Power brand guide, “Additional Design Elements,” with photography and line icons.'),
        p('On the website, content and information architecture weren’t in scope, and with link-building experts you have to be careful not to undo their hard-won work. Our web team designed and built the site under my art direction, using the new visuals to break up long pages. Case studies and blog posts got more visual weight to put proof of success in front of visitors, and better type, new icons and the service tiles made dense pages easier to read.'),
        image('pop-website', 'The Page One Power website on a laptop and phone.'),
        p('Business cards weren’t in scope either, but when the client needed them in a hurry, I had print-ready files at their printer the same day they asked.'),
        image('pop-business-cards', 'Page One Power business cards in blue and dark teal with the chain-link P.', { ratio: '773 / 400' }),
        callout('Why the guide mattered', 'With the standards in place, a same-day turnaround was easy.'),
      ]),
      ch('Outcome', 'A brand they couldn’t wait to roll out', [
        p('The client responded positively to the work throughout. They really liked the new brand and were excited to roll it out across their printed materials and web presence. Seeing it play out across every application brought out a personality the old brand never had.'),
        callout('What it shows', 'When the mark explains itself, everything built on it gets easier.'),
      ]),
    ],
    related: [{ href: '/brand-design/logos/', title: 'Logos', client: 'Brand Design collection', relationship: 'The new mark, alongside other identity work' }],
    next: { label: 'Next case study', href: '/brand-design/meltz-extreme/' },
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
  {
    area: 'art-creative-direction', areaLabel: 'Art/Creative Direction', slug: 'building-narwhal',
    title: 'Building Narwhal', eyebrow: 'Agency website system', subtitle: 'Art & creative direction',
    intro: 'At Tribute Media, we kept outgrowing every base we built websites on, so we made our own: Narwhal, a Drupal system of components that looked great out of the box and could scale to enterprise sites. I led every design aspect of it, and it went on to power hundreds of sites. After a larger agency acquired Tribute Media, Narwhal helped turn around its web department, and I went from web designer to Creative Director of web.',
    description: 'How Don S. Elliott led the design of Narwhal, the website system behind hundreds of sites, and used it to turn around an agency web department.',
    hero: { windowWidth: 446, slides: [
      { src: img('narwhal-slide-1'), alt: 'A site built using Narwhal for Drupal, on a laptop and phone.' },
      { src: img('narwhal-slide-2'), alt: 'A site built using Narwhal for HubSpot, on a laptop and phone.' },
    ] },
    facts: [
      { label: 'Role', value: 'Art Director at Tribute Media: every design aspect of Narwhal, from its sub-brand to components, pages and documentation visuals. Later Creative Director of web at the acquiring agency.' },
      { label: 'Organization', value: 'Tribute Media, then the agency that acquired it' },
      { label: 'Scale', value: 'Hundreds of client builds' },
      { label: 'Team', value: 'Developers built and maintained it; marketing and copywriting shaped content and IA; the design was mine' },
    ],
    gallery: [
      { src: img('narwhal-gallery-1'), alt: 'A homepage headlined “Restoring Hope. Reshaping Futures.” over an illustration, on a laptop and phone.' },
      { src: img('narwhal-gallery-2'), alt: 'A homepage headlined “You asked. We listened.” with a smiling person and service icons, on a laptop and phone.' },
      { src: img('narwhal-gallery-3'), alt: 'A homepage headlined “Help keep Idaho’s brightest minds in Idaho,” with a motorcycle giveaway, on a laptop and phone.' },
      { src: img('narwhal-gallery-4'), alt: 'A homepage headlined “Idaho’s future is bright” over a photo of a welder, on a laptop and phone.' },
    ],
    galleryRatio: '590 / 369',
    chapters: [
      ch('The challenge', 'Outgrowing every starting point', [
        p('We’d always built on some kind of base that we customized and expanded. But as our development and marketing expertise grew, nothing that already existed could keep up with our specialization, or with the way we saw the process of planning, designing and building a website.'),
        callout('The real problem', 'Off-the-shelf starting points couldn’t keep up with how we worked.'),
      ]),
      ch('Point of view', 'Great by default, endlessly customizable', [
        p('We pictured a system made entirely of highly customizable components that would still look and work great with no customization at all. Someone could apply colors and a logo for a quick, affordable launch, or use it as the foundation for a large enterprise site, customized so far that nobody would recognize where it started.'),
        p('It needed to scale with each client, grow later, and let a change in one place cascade everywhere it was relevant, so editing stayed simple.'),
        callout('The decision', 'Build the base we couldn’t find.'),
      ]),
      ch('The system', 'A theme, a process and a guide', [
        p('Narwhal began as a Drupal theme with its own page types, views and components. Marketing and copywriting created the content and information architecture, developers turned it into a basic site, and then I came in and implemented the approved design.'),
        p('Every step was documented. In theory, a junior designer and developer new to Narwhal could follow the guide through the entire process on their own. We tested that many times and kept refining the documentation until it was a proven, step-by-step process.'),
        callout('The test', 'If a new hire could follow the guide alone, the process was done.'),
      ]),
      ch('Design leadership', 'Designing the system, not just the sites', [
        p('I was responsible for every design aspect of Narwhal: a complementary Narwhal sub-brand, the component and page designs, and the visuals in the documentation.'),
        p('The name came from our mascot, Wally the Narwhal. He was a bit of an obsession for us, and narwhal memorabilia filled the office.'),
        image('narwhal-wally', 'Wally, the Narwhal mascot: a grinning cartoon narwhal on a blue hexagon.', { ratio: '773 / 360', fit: 'cover' }),
        p('Our developers maintained Narwhal and kept upgrading it. Because of how Drupal is built, we could roll upgrades out across every client site we hosted, which was most of them. I was part of the team that kept Narwhal top of mind across the organization.'),
        callout('Why it mattered', 'Fix it once, and every site gets better.'),
      ]),
      ch('Scaling it', 'Taking Narwhal to a new agency', [
        p('After a larger agency acquired Tribute Media, I joined its web department as a web designer, one of four creatives. Part of the acquisition’s purpose was to bring our process to that team. Projects there regularly ran late and over budget, and the department averaged about an 18% profit margin. Every project started from scratch, so no estimate held.'),
        p('Narwhal was the answer we already had. We adapted it for the new agency and extended it from Drupal to HubSpot, with WordPress and Shopify planned next. Every project followed the same path. A spreadsheet mapped the information architecture, content and features to what had been sold, and that became pages in the boilerplate site. Design ran in parallel, starting with a full-width homepage that set the direction for every other page.'),
        p('The department was restructured from 13 people to 6, and I was the one creative kept on, as Creative Director of web. I had final sign-off on everything we designed, and I kept quality consistent with checklists and regular check-ins. I also worked closely with sales. Because the system was modular, pricing could be too: a menu of features with base prices and a calculator to make estimates quick. Sales sold what the system could build, and design delivered what was sold.'),
        callout('The result', 'Same system, new team: profit margin from about 18% to the low 50s in nine months.'),
      ]),
      ch('The work', 'Hundreds of sites, one foundation', [
        p('Narwhal became the foundation for hundreds of sites over the years we ran Tribute Media, including most of the sites in my [Websites collection](/web-design/websites/).'),
        image('narwhal-sites', 'Six client sites built on Narwhal, each shown on a laptop and phone.', { lightbox: 'Sites built on Narwhal' }),
      ]),
      ch('Outcome', 'From 18% to 50%+ margins in nine months', [
        p('Everyone was on board. We’d worked toward this for so long that we put real resources into building it, and it paid off. Narwhal made us predictable, measurable and profitable. Time and cost estimates got much easier, and so did onboarding designers and developers and training clients. At the new agency, most projects took about three months from strategy to launch, then kept improving in cycles guided by real data.'),
        { t: 'stats', items: [
          { number: '50%+', label: 'profit margin, up from about 18% in nine months', color: 'aqua' },
          { number: '~3', label: 'months from strategy to launch', color: 'coral' },
        ] },
        callout('What it shows', 'Build the system once, and every project starts ahead.'),
      ]),
    ],
    related: [{ href: '/web-design/websites/', title: 'Websites', client: 'Web Design collection', relationship: 'Sites built on Narwhal' }],
  },
  {
    area: 'ux-ui-design', areaLabel: 'UX/UI Design', slug: 'idaho-gov-design-system',
    title: 'State of Idaho Design System', eyebrow: 'State website modernization', subtitle: 'UX/UI design',
    intro: 'While the goal was to modernize idaho.gov stylistically and organizationally, an important layer needed to be built from the ground up first: the design system.',
    description: 'How Don S. Elliott built idaho.gov’s first design system: a token layer, a governed component library and a governance process.',
    hero: { ratio: '580 / 576', image: { src: img('idaho-ds-hero'), alt: 'The redesigned idaho.gov home page on a laptop, with “Idaho” set over a forest photo.' } },
    facts: [
      { label: 'Role', value: 'UX/UI Design Lead: discovery, information architecture, UX strategy, wireframing, website design, design system' },
      { label: 'Organization', value: 'Idaho Office of Information Technology Services (ITS), Office of the Governor' },
      { label: 'Timeframe', value: '6 months' },
      { label: 'Team', value: '4 internal (UX/UI Lead, Lead Developer, Project Manager, QA) · 2 collaborators (ITS)' },
    ],
    chapters: [
      ch('The challenge', 'No CMS, no system, no shared source of truth', [
        p('Before any of this work began, idaho.gov wasn\'t built on a CMS and had no design system or tokenization strategy of any kind. That had a direct, practical cost: with nothing centralized to update from, even simple edits meant touching hand-coded pages individually, and updates were rarely timely as a result.'),
        p('The same absence of a shared system created a second, larger problem. Idaho.gov and the individual agency and department sites it linked out to had no shared ownership model and no coordination mechanism between them. When information changed on one, there was no process to guarantee it changed on the other, so residents could encounter idaho.gov and an agency site giving contradictory information on the same topic.'),
        p('The work that followed wasn\'t just about fixing idaho.gov\'s own front end. It was about building a system disciplined and portable enough to eventually extend to agency and department sites statewide.'),
        callout('Closing the gap', 'One layer at a time: tokens, then components, then governance.'),
      ]),
      ch('Tokenization', 'A shared source of truth', [
        p('The first layer to build was the one idaho.gov never had: a shared source of truth for the values every page and component would draw from. It\'s built in three tiers. Primitive values (raw colors, spacing, and type sizes) sit at the base, defined once and never referenced directly by a component. Primitives feed into semantic tokens, named by role rather than value, so a component asking for "body text" never needs to know the underlying hex code.'),
        p('Typography and layout follow the same logic, with a responsive layer on top: type sizes, line heights, and layout values are defined per breakpoint, so a single token resolves differently on mobile versus desktop without manual adjustment.'),
        image('idaho-ds-tokens', 'The idaho.gov design tokens set up as variables in Figma, shown on a laptop.'),
        { t: 'stats', items: [
          { number: '74', label: 'primitive values', color: 'aqua' },
          { number: '75', label: 'semantic tokens: brand, surface, text, feedback, border', color: 'coral' },
          { number: '37', label: 'typography tokens, plus responsive layout tokens', color: 'aqua' },
        ] },
        callout('Built in', 'Figma Variables, portable to real CSS, WCAG 2.1 AA from the start.'),
      ]),
      ch('Component construction', 'The first governed component set', [
        p('There was no inventory to consolidate, because there was no component system to begin with. Every page had effectively been its own one-off build. The work here was building the first governed component set idaho.gov had ever had, all drawing from the token layer: buttons, cards, navigation, form fields, and page-level layout patterns, consistent by construction rather than by after-the-fact cleanup.'),
        p('That system now holds together every major page type on the site, on desktop and mobile: home, directory and services, all three branches of government, residents, education, health, business, recreation, and legal/accessibility content.'),
        image('idaho-ds-components', 'A mobile idaho.gov page built from the component library: “Facts & Symbols” cards with photos, headings and links.'),
        callout('Key insight', 'A site this large now runs on one system instead of as many systems as it has page authors.'),
      ]),
      ch('Governance', 'Who owns what', [
        p('Tokens and components solve the maintainability problem. They don\'t solve the ownership problem, which is how residents ended up seeing contradictory information on the same topic in two different places.'),
        p('The repeatable mechanism was a custom stakeholder-decision tool: a full site crawl fed into a keep/merge/archive/move interface that let stakeholders make a fast, structured call on every page, using clear criteria instead of an ad hoc spreadsheet.'),
        callout('The decision', 'Idaho.gov as directory; individual agencies as the single source of truth for their own content.'),
        { t: 'stats', items: [
          { number: '93 → 29', label: 'primary navigation links', color: 'aqua', compact: true },
          { number: '69%', label: 'reduction in primary navigation', color: 'coral', compact: true },
          { number: '8 → 0', label: 'broken links', color: 'aqua', compact: true },
        ] },
      ]),
      ch('Outcome', 'Three things it never had', [
        p('Closing the gap left idaho.gov with a 75-token semantic layer built on 74 primitives plus a 37-token typography system, all portable to real CSS; a single governed component library running consistently across every major page type; and a defined governance process that cut primary navigation from 93 links to 29.'),
        p('None of these were bolted on after the fact. Accessibility (WCAG 2.1 AA) was built into the token and component layers from the start. And because every layer was built with more than idaho.gov in mind, the same foundation soon became the starting point for another public-sector project\'s design system.'),
      ]),
    ],
    related: [
      { href: '/art-creative-direction/modernizing-idaho-gov/', title: 'Modernizing idaho.gov', client: 'State website modernization', relationship: 'Same project, as a direction story' },
      { href: '/ux-ui-design/one-system-three-state-sites/', title: 'One system, three state sites', client: 'Design system extension', relationship: 'Where this system went next' },
    ],
    next: { label: 'Next case study', href: '/ux-ui-design/one-system-three-state-sites/' },
  },
];
