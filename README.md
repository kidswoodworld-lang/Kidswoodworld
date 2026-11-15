# Kids Wood World — Website

A showcase (non-ecommerce) website for Kids Wood World, the children's
furniture brand of Najmat Al Sajaa Carpentry, Sharjah, UAE. Visitors browse
delivered projects and designs and contact you on WhatsApp — there's no
cart or checkout anywhere in this codebase.

## Tech stack

- **Next.js 14** (App Router) — server-rendered pages for real SEO, not a
  client-only animated app
- **Tailwind CSS** — utility styling driven by the design tokens in
  `tailwind.config.js`
- **Framer Motion** — the hero animation and scroll-reveal effects

## "MVC" folder structure

Next.js doesn't use MVC natively, but the codebase is organized to match it:

| MVC role   | Where it lives                          | What it is |
|------------|------------------------------------------|------------|
| **Model**  | `data/*.js`                              | Plain JS data: `siteConfig.js` (company info, contact, nav), `categories.js`, `projects.js` |
| **View**   | `components/*.js`                        | Presentational pieces: `Hero`, `Header`, `Footer`, `CategoryGrid`, `ProjectGrid`, `ProcessSteps`, `TrustPoints` |
| **Controller** | `app/**/page.js`                     | Each route reads the model data and hands it to the view components |

To change site-wide text, contact details, or nav links, edit
`data/siteConfig.js` — nothing else needs to change.

## Running it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000. For a production build:

```bash
npm run build
npm start
```

## Adding or changing photos

Photos live in `public/images/`:

- `public/images/categories/` — the 5 homepage category photos (replace a
  file, keep its filename).
- `public/images/gallery/<category>/` — gallery photos, one folder per
  category (`bunk-beds`, `full-room-sets`, `study-units`,
  `wardrobes-storage`, `kids-beds`).

To add a photo: resize it to about 1400px wide, put it in the right gallery
folder, then add one line to `data/projects.js`:

```js
{ slug: "bunk-beds-58", title: "Blue bunk bed with slide", category: "bunk-beds", image: "/images/gallery/bunk-beds/bunk-beds-58.jpg" },
```

The first 3 entries in that file are the ones previewed on the homepage.
The `/projects` page shows every entry with category filter tabs and a
full-size viewer; category cards on the homepage link to the filtered view.

## SEO already wired in

- Per-page `<title>` / `<meta description>` via Next's `metadata` export
  (see `app/about/page.js`, `app/projects/page.js`, `app/contact/page.js`)
- Open Graph + Twitter card tags in `app/layout.js`
- JSON-LD `FurnitureStore` structured data in `app/layout.js` (helps Google
  understand this is a local UAE business)
- Auto-generated `sitemap.xml` (`app/sitemap.js`) and `robots.txt`
  (`app/robots.js`)
- Semantic HTML (`<address>`, heading hierarchy, alt text on the logo)

Once you have a real domain, update `siteConfig.url` in `data/siteConfig.js`.

## Pages

- `/` — Home: hero, animated stats, categories, process, materials, trust
  points, testimonials, recent projects, FAQ preview, closing CTA
- `/projects` — full delivered-projects gallery
- `/materials` — Materials & Craftsmanship: the Italy/Spain/Malaysia
  sourcing story in more depth
- `/about` — Our Workshop: company story
- `/faq` — full FAQ list
- `/contact` — WhatsApp, email, address, embedded map

## Animation inventory

- Scroll progress bar across the top of every page (`ScrollProgress.js`)
- Ambient parallax background blobs, fixed behind all content, drifting
  slowly with scroll (`ParallaxBlobs.js`)
- Page-enter fade/rise on every route change (`app/template.js`)
- Header shrinks and gains a shadow on scroll; active nav link has a
  sliding underline (`Header.js`)
- Hero: cursor-parallax on the signature halo/blocks element, animated
  underline draw-on under "your child", floating accent dots, bouncing
  scroll cue
- Animated count-up numbers in the stats section, triggered on scroll
  into view (`StatsCounter.js`)
- Staggered scroll-reveals + hover lift on category cards, material
  cards, and project cards
- Auto-advancing testimonial carousel with crossfade (`Testimonials.js`)
- Accordion expand/collapse on the FAQ (`FAQAccordion.js`)

All motion respects `prefers-reduced-motion` via the global rule in
`app/globals.css`.

## What's still a placeholder

- Gallery photos have titles but no location/year yet (add them to `data/projects.js` if wanted)
- Sample WhatsApp number and email are pulled from your public Facebook
  page — double check they're still current
- The 3 testimonials on the homepage are placeholder text (`data/testimonials.js`)
  — replace with real parent reviews before launch, never invented quotes
  under a real name
- Google Maps embed uses a text search query, not exact coordinates; swap
  in the exact lat/long once you have them for a pin-accurate map

## Design direction

Palette and type pulled directly from your logo: halo blue, sunshine
yellow, coral red and leaf green on a warm paper background, with a
rounded display face (Baloo 2) for headings, a handwritten accent face
(Caveat) for the small workshop-label captions, and Nunito for body copy.
The hero's floating halo + toy blocks are the one deliberately animated
"signature" moment; everything else uses restrained scroll-reveals so the
whole page doesn't feel busy.
