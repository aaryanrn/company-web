# DESIGN.md: Vektor Systems v4, "mission control at night"

Source of truth for the visual direction. It follows the five techniques from the owner's reference video
("5 Ways to Actually Build Beautiful Websites Using Claude"), plus the owner's notes:
less text, Apple-like scroll reveals, interactive, balanced visuals and words, no stock photos, no India/location mentions.

## 1. Mood: dark premium, one visual world
The world is a control room after hours: near-black walls, crisp white type, one signal-blue light.
Dark base `#0A0A0B`. One accent, signal blue `#2F5FFF`, used ONLY for primary CTAs, the active nav item,
hover states and key data callouts (e.g. a live metric). Never on headings, body text or decoration.

## 2. Typography first
- **Clash Display** (500/600) for every heading (`heading-*` utilities already use `--font-display`).
- **Satoshi** (400/500/700) for body and UI.
- **Geist Mono** only for numbers and data inside interface mockups.
- Strong hierarchy: hero `heading-1 lg:heading-1-lg`, sections `heading-2`, card titles `heading-5`, body `body-7`/`body-3`.
- Clash Display reads best with slight negative tracking (around −0.02em); don't over-tighten.

## 3. Whitespace is the primary design directive
Section padding is 160px desktop and 112px mobile (`--section-pad`). Give every block room. At most one idea per screen.
When in doubt, add space and remove words. Max ~25 words of body copy per section.

## 4. The hero has five parts
1. Outcome headline: "Stop fixing tech / Start running your business"
2. A subheadline with one specific detail (days not months, fixed quote)
3. One specific CTA: "Book your free 20 minute call"
4. A real interface visual: an interactive "Vektor console" mock showing actual work (tickets closing, site speed, automations, backups), not abstract art
5. One trust signal: the tool logo bar plus "Fixed quote · You own the code · Reply within 4 hours"

## 5. Colour system 60/30/10
- 60% `--bg-canvas` #0A0A0B
- 30% `--bg-surface` #111113, `--bg-card` #141416, `--bg-elevated` #1C1C1F (nav, cards, panels, dividers)
- 10% `--accent` #2F5FFF (white text on it, 5.0:1); `--accent-text` #6F8FFF for accent-coloured text on dark (5.3:1)
- Text: #F4F4F5 / #A1A1AA / #8B8B94, all ≥ 4.5:1 on the base.

## Rules kept from the landing-page skill
Named text styles only (no `text-[NNpx]`), flat backgrounds (no gradient blobs or glows), full borders or none,
Phosphor icons, base curve `var(--ease-out)`, reduced motion respected, no hyphens in copy, no invented facts.
