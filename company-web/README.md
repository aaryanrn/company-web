# Vektor Systems website

Marketing site for Vektor Systems, a small team of senior engineers that fixes and builds IT, websites, automations and AI tools for small businesses. The site has one job: help a visitor understand what we do in a few seconds and book a 20 minute call.

## Run it

To just look at the finished site without installing anything: `dist/` is a ready built copy. Run `npx serve dist` or upload the folder to any static host (Netlify, Vercel, Cloudflare Pages).

To work on it:

Requirements: Node.js 20 or newer and npm.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type check + production build into dist/
npm run preview   # serve the production build locally
```

`npm install` may warn that `esbuild` and `fsevents` install scripts are not allowed yet. Vite still works. If you ever see esbuild errors, run `npm install-scripts approve esbuild`.

## Stack

| Piece | Why |
|---|---|
| Vite 6 + React 18 + TypeScript | Fast dev server, small production bundle, typed content |
| Tailwind CSS v4 | Utility classes that read design tokens through CSS variables |
| framer-motion | Scroll reveals, sticky scroll scenes, interface animations |
| Lenis | Smooth scrolling on desktop only (off for touch and reduced motion) |
| @phosphor-icons/react | One consistent icon set |
| simple-icons | Monochrome logos for the tools we work with |
| @calcom/embed-react | Booking calendar, lazy loaded once a link is set |
| Clash Display + Satoshi | Headings and body text (Fontshare, free for commercial use, self hosted in `public/fonts`) |
| Geist Mono | Numbers and data inside the interface mockups only |

## Project layout

```
index.html               main page (applies the saved palette before first paint)
privacy.html, terms.html, 404.html
                         static pages, built as extra Vite entries so they share fonts, tokens and palette
vite.config.ts           multi page build config
DESIGN.md                the design rules, short version
src/
  main.tsx               app entry
  App.tsx                page order
  static-page.ts         entry for the static pages
  data/siteContent.ts    ALL copy lives here (edit text here, not in components)
  styles/
    tokens.css           colours, spacing, fonts and the 7 palettes
    index.css            Tailwind setup and named text styles (heading-1, body-3, caption-2 ...)
    fonts.css            @font-face for the self hosted fonts
  theme/palette.ts       reads, saves and syncs the chosen palette across pages and tabs
  sections/              one file per page section, in page order:
                         ConsoleHero, ToolGrid, TaglineReveal, Services, ProcessShowcase,
                         OffshoreAnswers (why us), EngagementModels, Faq, ContactSection
  components/
    console/             the interactive "Vektor console" in the hero
    demos/               live interface demos used in Services (help desk, speed, chat, workflow, backups)
    contact/             form, calendar card, Cal.com embed
    layout/              Navbar, Footer, Container
    ui/                  Button, RollText (hover label roll), SectionHeader
    PalettePicker.tsx    temporary colour switcher (bottom right)
  hooks/                 reduced motion helpers, smooth scroll, demo sequencing
public/                  favicon, fonts, og-image, robots.txt
.agents/skills/          design skills used while building (see below)
docs/website-research.md  the original research brief (buyer evidence, offers, reference sites)
dist/                    a ready built copy of the site (upload this folder to any static host)
```

## How the design was decided

The site went through several rounds. These are the decisions that stuck, and why.

### 1. The website confirms the outreach, it does not sell from scratch
Visitors mostly arrive from a cold email or LinkedIn message. Buyer research (Gartner, Hinge, Clutch) says most professional services buyers rule a firm out before ever contacting it, so the page has to answer four questions fast: what do you do, who for, is it safe, how do I start. Everything on the page maps to one of those.

### 2. Five techniques for a site that looks designed, not generated
Taken from the reference video "5 Ways to Actually Build Beautiful Websites Using Claude":

1. **Mood with a visual world.** Pick one world and one accent colour, and use the accent only for buttons, the active nav item, hover states and one key number per panel.
2. **Typography first.** A distinctive display face (Clash Display) for headings, a clean body face (Satoshi), and a clear size hierarchy. Default fonts like Inter make a page look generic.
3. **Whitespace is the main design rule.** 160px between sections on desktop, about 25 words per section at most, one idea per screen.
4. **A hero with five parts.** An outcome headline ("Stop fixing tech / Start running your business"), one specific supporting line, one specific button ("Book your free 20 minute call"), a real interface visual instead of abstract art, and a trust signal (tool logos and three short promises).
5. **A 60/30/10 colour system.** 60% background, 30% surfaces (cards, nav, panels), 10% accent. All text meets WCAG AA contrast.

### 3. Show the work instead of describing it
Instead of stock photos or long paragraphs, the page shows small working interfaces: tickets closing, a speed score rising, a chatbot booking an appointment, an order flowing through apps, backups and MFA checks. They are clearly labelled "Demo data". Nothing on the site claims clients or results we don't have.

### 4. Apple style scroll storytelling, but light
The Services section is a sticky scroll: you read four short blocks on the left while the live demo on the right switches to match. "How it works" fills a line as you scroll. All motion uses transforms and opacity only, so it stays smooth on normal laptops.

### 5. Less text
Copy was cut roughly in half twice. No hype words, no hyphens in sentences, plain English, sentence case. No prices: every job is scoped on a short call and quoted in writing.

### 6. Things we tried and dropped
- A heavy 3D sphere (three.js): impressive, but slow and it didn't explain anything.
- Hand drawn sketch animations: charming, but read as unfinished.
- Graded stock photography: looked dated.
- Pure black with neon or orange accents, and pure white: too harsh. Palettes are now soft off whites with one accent, plus a dark option.

### 7. Rules we kept from the landing page skill
Named text styles only (no random font sizes), flat backgrounds (no glow blobs), borders all the way round or not at all, one icon set, one easing curve (`cubic-bezier(0.22, 1, 0.36, 1)`), and `prefers-reduced-motion` respected everywhere (no smooth scroll, no auto cycling, content fully visible).

## Colour palettes

The site ships with 7 palettes so the owner can choose: Porcelain (default), Sand, Sage, Lavender, Sky, Blush and Night. Use the picker in the bottom right, or add `?palette=sand` to any URL. The choice is remembered and applies to every page, including privacy, terms and 404. Open tabs update live.

To lock in a final palette:
1. Copy that palette's values from `src/styles/tokens.css` into the `:root` block.
2. Set `DEFAULT_PALETTE` in `src/theme/palette.ts` and the fallback in the small script at the top of `index.html`, `privacy.html`, `terms.html` and `404.html`.
3. Remove `<PalettePicker />` from `src/App.tsx`.

## Editing content

- All copy: `src/data/siteContent.ts`.
- Booking calendar: set `contact.calLink` (for example `"your-name/intro"`) to a Cal.com link. Until then the contact section shows an illustrated calendar whose slots open a prefilled email.
- Contact form: there is no backend. Submitting opens the visitor's email app with a prefilled message to `brand.email`.
- Domain: `index.html` meta tags assume `vektorsystems.com`. Change them if the domain differs.
- Privacy and terms pages contain clearly marked `{{placeholders}}` that must be replaced with reviewed legal text before launch.

## Accessibility and performance checklist

- One `h1`, landmarks, skip link, visible focus rings, keyboard support for tabs, accordion, menu and form.
- AA contrast for all text in every palette.
- Reduced motion: no smooth scroll, no auto cycling, sticky scenes become normal sections.
- Fonts self hosted with `font-display: swap`. No images in the critical path.

## Design skills used

`.agents/skills/` contains the AI design skills used while building, mainly `landing-page-design` (structure and visual rules) and `ui-ux-pro-max` (style and palette research). They are not needed to run the site.
