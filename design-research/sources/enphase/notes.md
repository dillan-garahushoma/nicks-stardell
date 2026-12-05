# Source Evaluation: enphase

- **Source name:** Home – Solar & Battery Energy Systems | Enphase ZA
- **Exact URL:** https://enphase.com/
- **Industry / Category:** Solar & Microinverter Systems (ZA) (Track C)
- **Date inspected:** 2026-12-06
- **What it is:** Solar microinverter & battery platform localized for South Africa.
- **Why it was selected:** Selected to evaluate consumer-facing solar storytelling and contrast discipline.

## Three Things It Does Exceptionally Well
1. Clean dark top header separating Homeowners, Business owners, and Installers
2. Focused `Get Enphase` amber-orange action pill
3. Clean mobile responsive typography scaling (`64px` -> `32px`)

## Visual & Technical Breakdown
- **Hero composition:** Full-bleed sunlit tree canopy photo with centered `64px` white headline and two pill buttons.
- **Layers and approximate z-order:** z-0 sunlit photo -> z-20 white text (lacking scrim!) -> z-40 black header + bottom cookie card.
- **Type families loaded:** enphase-visuelt-regular:normal, enphase-visuelt-medium:normal, T-Star Pro:700
- **Actual computed typography values (Desktop 1440×900 & Mobile 375×812):**
  - **H1 (Desktop):** `enphase-visuelt-regular, sans-serif` · `64px` · weight `400` · line-height `76.8px` · letter-spacing `-1.28px`
  - **H1 (Mobile 375px):** `32px` · line-height `38.4px`
  - **H2 (Desktop):** `enphase-visuelt-regular, sans-serif` · `64px` · weight `400` · line-height `76.8px`
  - **Body (Desktop):** `enphase-visuelt-regular, sans-serif` · `16px` · line-height `normal`
- **Palette (measured computed CSS values):**
  - **Dominant backgrounds:** #FFFFFF (`rgb(255, 255, 255)`), #000000 (`rgb(0, 0, 0)`), #FAF6EF (`rgb(250, 246, 239)`), #F37321 (`rgb(243, 115, 33)`)
  - **Dominant text / foregrounds:** #141414 (`rgb(20, 20, 20)`), #000000 (`rgb(0, 0, 0)`), #6E6E73 (`rgb(110, 110, 115)`), #DCDCD6 (`rgb(220, 220, 214)`), #757575 (`rgb(117, 117, 117)`)
  - **Primary button:** bg `#FFFFFF` / text `#000000` / radius `56px`
  - **Secondary button:** bg `#000000` / text `#141414` / radius `0px`
- **Spacing, content widths & grid structure:** Max measured container width `702px`; total document height `3819px`; header height `54px`.
- **Buttons and hover/interaction observations:** High-contrast white pill (`Learn more`) + translucent ghost pill (`Watch video`).
- **Motion behaviour:** Background video loop in hero.
- **Mobile (375×812) observations:** Horizontal overflow: `false`; mobile doc height `3681px`.
- **Accessibility observations:** `lang` attribute present: `true`; `<h1>` count: `1`; images missing `alt`: `2` of `17`; skip-to-content link present: `true`.
- **Performance observations:** Total transferred `1128 KB` across measured resource entries; `17` `<img>` elements.
- `https://enphase.com/themes/custom/smalcode/dist/fonts.css?v=1` (1 KB)
- `https://enphase.com/themes/custom/smalcode/dist/fonts/EnphaseVisuelt-Regular.woff2` (53 KB)
- `https://enphase.com/themes/custom/smalcode/dist/fonts/EnphaseVisuelt-Medium.woff2` (56 KB)
- `https://fast.wistia.net/assets/external/interFontFace.js@0938780b149cb7efff14f5b99f01163885aae617` (17 KB)
- `https://enphase.com/themes/custom/smalcode/dist/fonts/T-StarPro-Bold.woff2` (34 KB)

## Stardell Applicability
- **What would fail for Stardell:** CRITICAL FAILURE OBSERVED: White text over a bright sun-flared tree canopy with zero contrast scrim drops readability below ~1.3:1. Cookie banner dominates bottom fold.
- **What could be adapted:** Use as proof of why directional dark scrims are mandatory over outdoor/solar photography.

## Evidence Screenshots
- [C-enphase-1440-hero.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/C/C-enphase-1440-hero.png)
- [C-enphase-1440-fullpage.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/C/C-enphase-1440-fullpage.png)
- [C-enphase-768-hero.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/C/C-enphase-768-hero.png)
- [C-enphase-375-hero.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/C/C-enphase-375-hero.png)
- [C-enphase-375-fullpage.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/C/C-enphase-375-fullpage.png)

## Research Rubric Scores (1–5)
| Category | Score |
|---|---|
| Typographic authority | 4 / 5 |
| Composition and depth | 3 / 5 |
| Whitespace and rhythm | 4 / 5 |
| Colour restraint | 3 / 5 |
| Motion with purpose | 3 / 5 |
| Form and interaction craft | 3 / 5 |
| Mobile quality | 4 / 5 |
| Business fit for Stardell | 3 / 5 |
