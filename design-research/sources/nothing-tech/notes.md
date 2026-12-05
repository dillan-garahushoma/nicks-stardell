# Source Evaluation: nothing-tech

- **Source name:** Nothing | UK
- **Exact URL:** https://nothing.tech/
- **Industry / Category:** Hardware Editorial & Technical Typography (Track C)
- **Date inspected:** 2026-12-06
- **What it is:** Hardware brand combining dot-matrix/technical typography with monochrome photographic depth.
- **Why it was selected:** Selected to examine how technical display typography and dark/light hardware framing establish authority.

## Three Things It Does Exceptionally Well
1. Distinctive dot-matrix/monospace label accents paired with crisp editorial headlines
2. Subtle top translucent pill header floating cleanly over full-bleed hardware macro imagery
3. Restrained palette relying on monochrome greys and one sharp accent

## Visual & Technical Breakdown
- **Hero composition:** Full-bleed macro hardware background with floating translucent header and lower-left editorial title.
- **Layers and approximate z-order:** z-0 macro photo -> z-10 dark scrim -> z-20 headline/CTA -> z-40 floating pill navbar (modal overlay when region prompt triggers).
- **Type families loaded:** Geist Variable:100 900, Geist Mono Variable:100 900, NType82-Regular:400, Ndot-Regular:55, Ndot-Bold:57, LatteraMonoLL:400
- **Actual computed typography values (Desktop 1440×900 & Mobile 375×812):**
  - **H1 (Desktop):** `NType82-Regular, sans-serif` · `48px` · weight `400` · line-height `48px` · letter-spacing `normal`
  - **H1 (Mobile 375px):** `32px` · line-height `32px`
  - **H2 (Desktop):** `NType82-Regular, sans-serif` · `32px` · weight `400` · line-height `32px`
  - **Body (Desktop):** `NType82-Regular, sans-serif` · `16px` · line-height `22.4px`
- **Palette (measured computed CSS values):**
  - **Dominant backgrounds:** #595A5A (`rgba(89, 90, 90, 0.05)`), #040404 (`rgb(4, 4, 4)`), #F4F4F4 (`rgb(244, 244, 244)`), #FFFFFF (`rgb(255, 255, 255)`), #FFFFFF (`rgba(255, 255, 255, 0.8)`)
  - **Dominant text / foregrounds:** #000000 (`rgb(0, 0, 0)`), #040404 (`rgb(4, 4, 4)`), #595A5A (`rgb(89, 90, 90)`), #FFFFFF (`rgb(255, 255, 255)`), #D8D9D9 (`rgb(216, 217, 217)`)
  - **Primary button:** bg `#FFFFFF` / text `#040404` / radius `4px`
  - **Secondary button:** bg `#000000` / text `#040404` / radius `0px`
- **Spacing, content widths & grid structure:** Max measured container width `1152px`; total document height `9096px`; header height `95px`.
- **Buttons and hover/interaction observations:** Sharp uppercase monospace action buttons (`DISCOVER >`) and high-contrast yellow modal CTA.
- **Motion behaviour:** Smooth state transitions; zero distracting particle effects.
- **Mobile (375×812) observations:** Horizontal overflow: `false`; mobile doc height `7595px`.
- **Accessibility observations:** `lang` attribute present: `true`; `<h1>` count: `1`; images missing `alt`: `14` of `14`; skip-to-content link present: `false`.
- **Performance observations:** Total transferred `824 KB` across measured resource entries; `14` `<img>` elements.
- `https://cdn.shopify.com/oxygen-v2/43495/38485/80939/5304764/assets/DVQYVosZ.woff2` (17 KB)
- `https://cdn.shopify.com/oxygen-v2/43495/38485/80939/5304764/assets/DGPYmcrD.woff2` (6 KB)

## Stardell Applicability
- **What would fail for Stardell:** Full-screen region-picker modal obscures the first impression; low-contrast transparent hero button needs stronger fill.
- **What could be adapted:** Adapt floating pill header restraint and monospace eyebrow labels (`01 · COMPLIANCE`).

## Evidence Screenshots
- [C-nothing-tech-1440-hero.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/C/C-nothing-tech-1440-hero.png)
- [C-nothing-tech-1440-fullpage.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/C/C-nothing-tech-1440-fullpage.png)
- [C-nothing-tech-768-hero.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/C/C-nothing-tech-768-hero.png)
- [C-nothing-tech-375-hero.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/C/C-nothing-tech-375-hero.png)
- [C-nothing-tech-375-fullpage.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/C/C-nothing-tech-375-fullpage.png)

## Research Rubric Scores (1–5)
| Category | Score |
|---|---|
| Typographic authority | 5 / 5 |
| Composition and depth | 4 / 5 |
| Whitespace and rhythm | 4 / 5 |
| Colour restraint | 5 / 5 |
| Motion with purpose | 4 / 5 |
| Form and interaction craft | 3 / 5 |
| Mobile quality | 4 / 5 |
| Business fit for Stardell | 3 / 5 |
