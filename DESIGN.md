# DESIGN.md — Vektor Systems Visual System (Spatial UI / VisionOS)

Rethemed with `ui-ux-pro-max` around **Spatial UI (`spatial-ui-visionos`)**, preserving the existing semantic token architecture in [tokens.css](file:///c:/Users/sanjh/Desktop/company-web/src/styles/tokens.css) across both **Light** and **Dark** modes.

---

## 1. Spatial UI Material Tokens

- **Backdrop Blur & Saturation:** `--glass-blur: 40px`, `--glass-saturate: 180%`
- **Floating Window Radii:** `--radius-lg: 24px` (windows/cards), `--radius-md: 16px` (nested spatial tiles), `--radius-pill: 9999px` (CTAs & segmented controls)
- **Depth & Specular Rim:** `--shadow-card: 0 8px 32px rgba(0, 0, 0, 0.08)` (light) / `0 8px 32px rgba(0, 0, 0, 0.34)` (dark), combined with `--glass-specular` inner highlights.
- **Gaze-Hover & Focus Scale:** `--hover-scale: 1.02`, `--focus-ring` >= 3:1 state contrast (`#0071E3` light, `#5EACFF` dark), and `prefers-reduced-motion` compliance.

---

## 2. Semantic Color Tokens (`Light` & `Dark`)

| Token | Light Mode | Dark Mode | Role |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#ECEFF4` | `#12151C` | Spatial ambient backdrop |
| `--bg-surface` | `rgba(255, 255, 255, 0.36)` | `rgba(30, 35, 46, 0.48)` | Translucent spatial section bands |
| `--bg-card` | `rgba(255, 255, 255, 0.58)` | `rgba(38, 44, 58, 0.58)` | Floating frosted glass windows |
| `--bg-elevated` | `rgba(255, 255, 255, 0.74)` | `rgba(52, 60, 78, 0.66)` | Nested spatial panels & navbar |
| `--bg-contrast` | `rgba(22, 26, 35, 0.88)` | `rgba(20, 24, 32, 0.86)` | High-contrast manifesto glass band |
| `--text-primary` | `#111318` | `#F5F7FA` | Primary headings & copy (`>= 11:1`) |
| `--text-secondary` | `#474D59` | `#B8C0CC` | Supporting text & labels (`>= 6.0:1`) |
| `--accent-primary` | `#0071E3` | `#006EE6` | Active controls & primary CTAs (`>= 4.8:1` with `#FFFFFF`) |
| `--accent-text` | `#005EC4` | `#5EACFF` | Links & active labels (`>= 5.9:1`) |
