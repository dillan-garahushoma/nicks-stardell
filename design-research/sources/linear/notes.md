# Source Evaluation: linear

- **Source name:** Linear – The system for product development
- **Exact URL:** https://linear.app/
- **Industry / Category:** Precision Software & Dark-Surface UI (Track C)
- **Date inspected:** 2026-12-06
- **What it is:** Benchmark for dark-surface typographic hierarchy, ultra-light page weight (278 KB), and hairline borders.
- **Why it was selected:** Selected to study dark foundation contrast, Inter Variable optical sizing, and lightweight engineering.

## Three Things It Does Exceptionally Well
1. Exceptional 278 KB total page transfer with zero visual bloat
2. Crisp dark surface (`#08090A`) hierarchy using subtle opacity shifts rather than heavy shadows
3. Confident left-aligned editorial headline with clear 1-line subhead

## Visual & Technical Breakdown
- **Hero composition:** Left-aligned `64px` Inter Variable headline over dark obsidian surface with crisp UI perspective below.
- **Layers and approximate z-order:** z-0 `#08090A` canvas -> z-10 subtle radial spotlight -> z-20 headline & UI preview -> z-40 sticky nav.
- **Type families loaded:** Inter Variable:100 900, Berkeley Mono:100 900
- **Actual computed typography values (Desktop 1440×900 & Mobile 375×812):**
  - **H1 (Desktop):** `"Inter Variable", "SF Pro Display", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, "Open Sans", "Helvetica Neue", sans-serif` · `64px` · weight `510` · line-height `64px` · letter-spacing `-1.408px`
  - **H1 (Mobile 375px):** `38px` · line-height `41.8px`
  - **H2 (Desktop):** `"Inter Variable", "SF Pro Display", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, "Open Sans", "Helvetica Neue", sans-serif` · `48px` · weight `510` · line-height `48px`
  - **Body (Desktop):** `"Inter Variable", "SF Pro Display", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, "Open Sans", "Helvetica Neue", sans-serif` · `16px` · line-height `24px`
- **Palette (measured computed CSS values):**
  - **Dominant backgrounds:** #FFFFFF (`rgba(255, 255, 255, 0.02)`), #2E2E32 (`rgb(46, 46, 50)`), #161718 (`rgb(22, 23, 24)`), #08090A (`rgb(8, 9, 10)`), #E5E5E6 (`rgb(229, 229, 230)`)
  - **Dominant text / foregrounds:** #F7F8F8 (`rgb(247, 248, 248)`), #8A8F98 (`rgb(138, 143, 152)`), #D0D6E0 (`rgb(208, 214, 224)`), #62666D (`rgb(98, 102, 109)`), #FFFFFF (`rgb(255, 255, 255)`)
  - **Primary button:** bg `#5E6AD2` / text `#FFFFFF` / radius `0px`
  - **Secondary button:** bg `#000000` / text `#F7F8F8` / radius `6px`
- **Spacing, content widths & grid structure:** Max measured container width `1344px`; total document height `9990px`; header height `73px`.
- **Buttons and hover/interaction observations:** High-contrast white pill primary CTA (`Sign up`) paired with muted text links.
- **Motion behaviour:** Purposeful micro-transitions (`200ms` ease-out); avoids heavy scroll-jacking.
- **Mobile (375×812) observations:** Horizontal overflow: `false`; mobile doc height `5924px`.
- **Accessibility observations:** `lang` attribute present: `true`; `<h1>` count: `1`; images missing `alt`: `27` of `39`; skip-to-content link present: `false`.
- **Performance observations:** Total transferred `278 KB` across measured resource entries; `39` `<img>` elements.
- `https://static.linear.app/fonts/InterVariable.woff2?v=4.1` (0 KB)

## Stardell Applicability
- **What would fail for Stardell:** Pure dark-mode SaaS UI aesthetic looks like software tooling if applied blindly to residential electrical contracting.
- **What could be adapted:** Adopt the 278 KB performance discipline and hairline surface layering for Stardell dark bands.

## Evidence Screenshots
- [C-linear-1440-hero.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/C/C-linear-1440-hero.png)
- [C-linear-1440-fullpage.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/C/C-linear-1440-fullpage.png)
- [C-linear-768-hero.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/C/C-linear-768-hero.png)
- [C-linear-375-hero.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/C/C-linear-375-hero.png)
- [C-linear-375-fullpage.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/C/C-linear-375-fullpage.png)

## Research Rubric Scores (1–5)
| Category | Score |
|---|---|
| Typographic authority | 5 / 5 |
| Composition and depth | 5 / 5 |
| Whitespace and rhythm | 5 / 5 |
| Colour restraint | 5 / 5 |
| Motion with purpose | 5 / 5 |
| Form and interaction craft | 4 / 5 |
| Mobile quality | 5 / 5 |
| Business fit for Stardell | 2 / 5 |
