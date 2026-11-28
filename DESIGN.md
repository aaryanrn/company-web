# DESIGN.md — Vektor Systems Visual System

This document is the canonical design contract for Vektor Systems. Every component, section, and visual schematic in `src/` must strictly enforce these tokens and constraints.

---

## 1. Color Palette (Light-First with Deliberate Dark Contrast)

| Token | Hex / Value | Usage |
| :--- | :--- | :--- |
| `--surface-primary` | `#FFFFFF` | Primary page canvas, light bands, elevated modal surfaces |
| `--surface-secondary` | `#F5F5F7` | Bento cards, alternating structural bands, utility footer |
| `--surface-dark-primary` | `#000000` | Full-bleed dark manifesto pause |
| `--surface-dark-elevated` | `#161617` | Elevated panels inside dark contrast surfaces |
| `--text-primary-light` | `#1D1D1F` | Headings, strong labels, primary body on light surfaces |
| `--text-secondary-light` | `#6E6E73` | Supporting copy, eyebrows, captions on light surfaces |
| `--text-primary-dark` | `#F5F5F7` | Headings and primary copy on `#000000` / `#161617` |
| `--text-secondary-dark` | `#86868B` | Secondary copy and metadata on dark surfaces |
| `--border-hairline-light` | `rgba(0, 0, 0, 0.08)` | Card edges, navbar bottom hairline, structural dividers |
| `--border-hairline-dark` | `rgba(255, 255, 255, 0.12)` | Dividers and panel borders on dark surfaces |
| `--accent-primary` | `#0066CC` | Primary pill CTAs, primary text links, active focus rings |
| `--accent-hover` | `#0077ED` | Hover state for primary pill CTAs and active links |

### Accent Usage Rule
`#0066CC` / `#0077ED` is the **only** chromatic action color. Never use it for decorative badges, card backgrounds, or ambient borders.

---

## 2. Typography

- **Font Stack:** `-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Inter", system-ui, sans-serif` (`Inter` loaded via Google Fonts as cross-platform fallback).
- **Display Headlines:** `font-semibold` (`600`), tracking `-0.03em`, line-height `1.05`–`1.1`.
- **Body Copy:** `17px`–`19px` (`1.0625rem`–`1.1875rem`), line-height `1.5`, max measure `62ch` for editorial readability.
- **Metrics & Numerals:** Always apply `font-variant-numeric: tabular-nums` (`tabular-nums`) to stats, latency readouts, phase numbers, and metrics.

---

## 3. Layout, Spacing & Radii

- **Max Content Widths:**
  - Editorial sections: `1120px`
  - Bento grids: `1280px`
- **Vertical Section Rhythm:** `py-24 md:py-36` (`96px` mobile / `144px` desktop) between major sections.
- **Corner Radii:**
  - Bento cards & architectural frames: `20px`–`28px` (`rounded-[24px]`)
  - Primary CTA buttons: `9999px` (`rounded-full`)

---

## 4. Motion Choreography

- **Easing Curve:** `cubic-bezier(0.22, 1, 0.36, 1)` (`[0.22, 1, 0.36, 1]`).
- **Scroll Reveal:** Opacity `0 -> 1` + `16px` vertical translation (`y: 16 -> 0`) with `viewport={{ once: true, amount: 0.2 }}`.
- **Accessibility:** Honor `prefers-reduced-motion` via `<MotionConfig reducedMotion="user">` and custom `useReducedMotion` hook.

---

## 5. Explicit Anti-AI-Slop Constraints

- **NO** purple, indigo, cyan, or neon gradients anywhere.
- **NO** glowing drop shadows, glowing borders, or dark-blue SaaS backgrounds (`#0F172A` / `#0B0F19`).
- **NO** floating 3D blobs, particle canvases, pulsing status dots, or stock photos of robots/brains.
- **NO** generic marketing clichés (*"Unleash"*, *"Supercharge"*, *"Revolutionize"*, *"Next-Gen"*, *"Elevate your business"*, *"Seamless synergy"*).
- **NO** cluttered 6-icon feature grids, fake customer logo carousels, or `"MOST POPULAR"` neon badges.
- **NO** unverified external image URLs. All visual centerpieces must be bespoke, crisp React + SVG + CSS schematics.
