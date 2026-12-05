# Track B — Typography Research & Pairing Evaluation

**Date:** 2026-12-05  
**Test methodology:** Six candidate display/body/monospace pairings plus the current production `Barlow` baseline were rendered in live Chromium (`1440×900` desktop, `375×812` mobile) on identical specimen pages (`design-research/typography/*.html`), testing hero display scale (`11vw` = `158.4px` desktop, `15vw` = `56.25px` mobile), secondary headings (`43.2px`), body prose (`16px`), UI buttons, form controls, and technical specification tables. Package versions and Latin WOFF2 byte sizes were verified directly against `@fontsource` / `@fontsource-variable` v5.3.0 registries via jsDelivr API.

---

## 1. Honest Evaluation of Existing Typeface: Barlow

- **Current production setup (`src/index.css`):** `@import url('https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600;700;800;900&display=swap')` applied uniformly to `body, button, input, textarea, select`.
- **Measured specimen:** [barlow-baseline.html](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/typography/barlow-baseline.html) | [Desktop Hero](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/B/B-barlow-baseline-1440-hero.png) | [Mobile](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/B/B-barlow-baseline-375-hero.png)
- **Fontsource package & payload:** `@fontsource/barlow@5.3.0` (static weights, SIL OFL 1.1). Each Latin weight is ~21.4 KB–23.0 KB (`400`: 22,196 B; `500`: 22,008 B; `600`: 22,772 B; `700`: 22,788 B; `800`: 22,976 B; `900`: 22,368 B). Loading all 6 weights via Google Fonts costs **135,108 B (~132 KB)** of Latin WOFF2 alone across 6 separate font requests, plus render-blocking `@import` inside CSS.
- **Strengths:**
  - Slightly condensed industrial proportions rooted in California highway signage (inspired by DIN/grotesk engineering forms); holds `11vw` (`158.4px`) on a single line cleanly (`POWER & SAFETY.` fits without awkward wrapping).
  - Strong, workmanlike clarity at `600–800` weights for headings.
- **Weaknesses:**
  - Using one static family for *everything* flattens hierarchy: body copy, form labels, service descriptions, and headings all share the exact same slightly squarish, tight-set voice.
  - At `15–16px` body scale, Barlow feels slightly rigid in longer technical explanations (such as CoC compliance or solar restriction notes) compared to dedicated UI/body grotesks like `Instrument Sans`, `IBM Plex Sans`, or `Inter`.
  - No variable font distribution in Fontsource (`@fontsource/barlow` is static multi-file); no dedicated monospace companion for ratings (`230V`, `SANS 10142-1`, `031 464 5099`).
- **Verdict:** **Do not retain regular `Barlow` as the sole all-purpose font.** Either replace it with a sharper display/body/mono trio (Pairing 01 or 02), **or** demote `Barlow Condensed` strictly to poster-scale display headings paired with `Inter` + `JetBrains Mono` (Pairing 05) if Stardell wants typographic continuity with its current identity.

---

## 2. Six Candidate Typography Pairings

### Pairing 01 — Contemporary Neo-Grotesque Precision (Strongest All-Rounder)
- **Display:** `Space Grotesk` (`@fontsource-variable/space-grotesk@5.3.0`, variable `wght` 300–700)
- **Body:** `Instrument Sans` (`@fontsource-variable/instrument-sans@5.3.0`, variable `wght` 400–700, `wdth` 75–100)
- **Monospace:** `JetBrains Mono` (`@fontsource-variable/jetbrains-mono@5.3.0`, variable `wght` 100–800)
- **Licence:** SIL Open Font License 1.1 (all three)
- **Self-hosting suitability:** Excellent — all three are available as single-file variable WOFF2 assets in Fontsource.
- **Measured WOFF2 Latin Subset Sizes (`@5.3.0`):**
  - `space-grotesk-latin-wght-normal.woff2`: **22,288 B (21.8 KB)**
  - `instrument-sans-latin-wght-normal.woff2`: **30,092 B (29.4 KB)** (or `wdth+wght` standard: 57,332 B)
  - `jetbrains-mono-latin-wght-normal.woff2`: **40,404 B (39.5 KB)**
  - **Combined self-hosted payload:** **92,784 B (~90.6 KB)** across 3 requests (31% lighter than 6 weights of static Barlow, while adding an entire monospace family).
- **Measured Browser Rendering:** H1 `158.4px / 145.7px` (1440px), `56.25px` (375px); H2 `43.2px / 47.5px`; Body `16px / 25.6px`.
- **Evidence:** [pairing-01.html](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/typography/pairing-01.html) | [Desktop Hero](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/B/B-pairing-01-1440-hero.png) | [Fullpage](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/B/B-pairing-01-1440-fullpage.png) | [Mobile](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/B/B-pairing-01-375-hero.png)
- **Visual personality & readability:** `Space Grotesk` has subtle technical ink-trap quirks (`g`, `t`, `&`) that give display titles immediate engineered character without looking sci-fi. `Instrument Sans` is crisp, wide-apertured, and effortlessly legible in forms and multi-paragraph explanations. `JetBrains Mono` brings genuine engineering precision to `SANS 10142-1`, phone numbers, and section indices.
- **Compatibility / performance concerns:** `Space Grotesk` lacks a `800–900` weight (caps at `700`), which actually prevents clumsy over-bold headlines.

---

### Pairing 02 — Industrial Swiss Engineering (Highest Technical Authority)
- **Display:** `Archivo` (`@fontsource-variable/archivo@5.3.0`, variable `wght` 100–900, `wdth` 62.5–125)
- **Body:** `IBM Plex Sans` (`@fontsource/ibm-plex-sans@5.3.0`, static weights 100–700)
- **Monospace:** `IBM Plex Mono` (`@fontsource/ibm-plex-mono@5.3.0`, static weights 100–700)
- **Licence:** SIL Open Font License 1.1 (all three)
- **Self-hosting suitability:** Very good; `Archivo` variable (`wght`-only `34,928 B`, full `wdth+wght` `90,104 B`) pairs cleanly with 3–4 static weights of `IBM Plex Sans` (~22.6 KB each) and 2 weights of `IBM Plex Mono` (~14.8 KB each).
- **Measured WOFF2 Latin Subset Sizes (`@5.3.0`):**
  - `archivo-latin-wght-normal.woff2`: **34,928 B** (full width+weight `archivo-latin-standard-normal.woff2`: **90,104 B**)
  - `ibm-plex-sans-latin-{400,500,600,700}-normal.woff2`: **93,856 B** (4 weights)
  - `ibm-plex-mono-latin-{400,500}-normal.woff2`: **29,596 B** (2 weights)
  - **Combined payload:** **~158 KB** (using `Archivo wght`) or **~214 KB** (using `Archivo wdth+wght`).
- **Measured Browser Rendering:** H1 `158.4px / 145.7px` (1440px), wraps `"POWER & SAFETY."` across 2 lines due to wide set-width; `56.25px` (375px).
- **Evidence:** [pairing-02.html](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/typography/pairing-02.html) | [Desktop Hero](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/B/B-pairing-02-1440-hero.png) | [Fullpage](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/B/B-pairing-02-1440-fullpage.png) | [Mobile](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/B/B-pairing-02-375-hero.png)
- **Visual personality & readability:** Unmistakably engineering-grade. `IBM Plex Sans` and `IBM Plex Mono` share an identical x-height and geometric DNA, making specification tables and compliance callouts look like authentic electrical documentation.
- **Compatibility / performance concerns:** Because `Archivo` has a wide default width, `11vw` display text consumes substantial vertical height unless `font-variation-settings: 'wdth' 85` is used (which requires the larger 90 KB `standard` WOFF2 file).

---

### Pairing 03 — Architectural Humanist Grotesque
- **Display:** `Plus Jakarta Sans` (`@fontsource-variable/plus-jakarta-sans@5.3.0`, variable `wght` 200–800)
- **Body:** `Public Sans` (`@fontsource-variable/public-sans@5.3.0`, variable `wght` 100–900)
- **Monospace:** `Geist Mono` (`@fontsource-variable/geist-mono@5.3.0`, variable `wght` 100–900)
- **Licence:** SIL Open Font License 1.1 (all three)
- **Self-hosting suitability:** Excellent — three ultra-compact single-axis variable WOFF2 files.
- **Measured WOFF2 Latin Subset Sizes (`@5.3.0`):**
  - `plus-jakarta-sans-latin-wght-normal.woff2`: **27,348 B (26.7 KB)**
  - `public-sans-latin-wght-normal.woff2`: **26,832 B (26.2 KB)**
  - `geist-mono-latin-wght-normal.woff2`: **23,128 B (22.6 KB)**
  - **Combined payload:** **77,308 B (~75.5 KB)** — the **lightest** full 3-family system tested.
- **Measured Browser Rendering:** H1 `158.4px / 150.5px`, Body `16px / 25.6px`.
- **Evidence:** [pairing-03.html](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/typography/pairing-03.html) | [Desktop Hero](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/B/B-pairing-03-1440-hero.png) | [Fullpage](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/B/B-pairing-03-1440-fullpage.png) | [Mobile](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/B/B-pairing-03-375-hero.png)
- **Visual personality & readability:** Clean, approachable, civic-grade clarity (`Public Sans` was derived from Libre Franklin for USWDS). `Plus Jakarta Sans` adds subtle geometric warmth for residential homeowners, while `Geist Mono` feels sharp in data tables.
- **Compatibility / performance concerns:** `Plus Jakarta Sans` is widely used in modern SaaS sites; at smaller headline sizes it risks looking slightly "tech-startup" unless anchored by strong industrial photography and disciplined grid structure.

---

### Pairing 04 — Expressive Variable Character
- **Display:** `Bricolage Grotesque` (`@fontsource-variable/bricolage-grotesque@5.3.0`, variable `opsz` 12–96, `wdth` 75–100, `wght` 200–800)
- **Body:** `DM Sans` (`@fontsource-variable/dm-sans@5.3.0`, variable `opsz` 9–40, `wght` 100–1000)
- **Monospace:** `Space Mono` (`@fontsource/space-mono@5.3.0`, weights 400, 700)
- **Licence:** SIL Open Font License 1.1 (all three)
- **Self-hosting suitability:** Moderate — multi-axis variable files are heavier (`131.5 KB` for full `Bricolage Grotesque`, or `41.3 KB` for `wght`-only).
- **Measured WOFF2 Latin Subset Sizes (`@5.3.0`):**
  - `bricolage-grotesque-latin-wght-normal.woff2`: **41,344 B** (`standard` full axes: **131,548 B**)
  - `dm-sans-latin-wght-normal.woff2`: **36,932 B** (`opsz`: **62,724 B**)
  - `space-mono-latin-{400,700}-normal.woff2`: **33,244 B**
  - **Combined payload:** **~111.5 KB** (`wght`-only) to **~227.5 KB** (full optical-size axes).
- **Measured Browser Rendering:** H1 `158.4px / 147.3px`, Body `16px / 25.6px`.
- **Evidence:** [pairing-04.html](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/typography/pairing-04.html) | [Desktop Hero](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/B/B-pairing-04-1440-hero.png) | [Fullpage](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/B/B-pairing-04-1440-fullpage.png) | [Mobile](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/B/B-pairing-04-375-hero.png)
- **Visual personality & readability:** High personality and distinct editorial curves — impossible to mistake for a generic electrical template. However, `Bricolage Grotesque` tilts slightly playful/studio-agency rather than heavy electrical compliance, and `Space Mono` renders noticeably wider in tight technical tables than `JetBrains Mono` or `IBM Plex Mono`.

---

### Pairing 05 — Condensed Industrial Heritage (Barlow Evolved)
- **Display:** `Barlow Condensed` (`@fontsource/barlow-condensed@5.3.0`, static weights 600, 700, 800)
- **Body:** `Inter` (`@fontsource-variable/inter@5.3.0`, variable `opsz` 14–32, `wght` 100–900)
- **Monospace:** `JetBrains Mono` (`@fontsource-variable/jetbrains-mono@5.3.0`, variable `wght` 100–800)
- **Licence:** SIL Open Font License 1.1 (all three)
- **Self-hosting suitability:** Very good — restricting `Barlow Condensed` to just weights `600, 700, 800` keeps its payload modest (~67.2 KB).
- **Measured WOFF2 Latin Subset Sizes (`@5.3.0`):**
  - `barlow-condensed-latin-{600,700,800}-normal.woff2`: **67,216 B** (3 weights)
  - `inter-latin-wght-normal.woff2`: **48,256 B** (`opsz` version: **72,920 B**)
  - `jetbrains-mono-latin-wght-normal.woff2`: **40,404 B**
  - **Combined payload:** **~155.9 KB** (standard `wght`) or **~180.5 KB** (`Inter opsz`).
- **Measured Browser Rendering:** H1 `158.4px / 139.4px` (tallest vertical compactness: fits `"POWER & SAFETY."` on one dramatic line with generous above-the-fold room below it); Body `16px / 25.6px`.
- **Evidence:** [pairing-05.html](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/typography/pairing-05.html) | [Desktop Hero](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/B/B-pairing-05-1440-hero.png) | [Fullpage](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/B/B-pairing-05-1440-fullpage.png) | [Mobile](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/B/B-pairing-05-375-hero.png)
- **Visual personality & readability:** Poster-like architectural impact at `11vw`, immediately freeing vertical space while keeping visual continuity with Stardell's existing Barlow roots. `Inter` resolves every body-readability limitation of regular Barlow.
- **Compatibility / performance concerns:** Condensed display headings lose legibility below `18px`; therefore `h3` / small card titles (`20px` and under) must use `Inter` semibold/bold rather than `Barlow Condensed`, otherwise card titles look cramped (visible on card 03 in `B-pairing-05-1440-hero.png`).

---

### Pairing 06 — Editorial Serif + Technical Sans (Experimental Stress Test)
- **Display:** `Newsreader` (`@fontsource-variable/newsreader@5.3.0`, variable `opsz` 6–72, `wght` 200–800)
- **Body:** `Instrument Sans` (`@fontsource-variable/instrument-sans@5.3.0`)
- **Monospace:** `Roboto Mono` (`@fontsource-variable/roboto-mono@5.3.0`, variable `wght` 100–700)
- **Licence:** SIL OFL 1.1 (`Newsreader`, `Instrument Sans`); Apache 2.0 (`Roboto Mono`)
- **Measured WOFF2 Latin Subset Sizes (`@5.3.0`):**
  - `newsreader-latin-wght-normal.woff2`: **58,084 B** (`opsz` version: **132,000 B**)
  - `instrument-sans-latin-wght-normal.woff2`: **30,092 B**
  - `roboto-mono-latin-wght-normal.woff2`: **32,796 B**
  - **Combined payload:** **~121.0 KB** (`wght`-only) to **~194.9 KB** (`opsz`).
- **Evidence:** [pairing-06.html](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/typography/pairing-06.html) | [Desktop Hero](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/B/B-pairing-06-1440-hero.png) | [Fullpage](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/B/B-pairing-06-1440-fullpage.png) | [Mobile](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/B/B-pairing-06-375-hero.png)
- **Visual personality & readability:** Visually striking editorial elegance, reminiscent of architecture journals.
- **Commercial verdict for Stardell:** High risk of feeling like a law firm, wealth advisor, or residential interior magazine rather than an electrical engineering contractor holding a Master Electrical Licence. Useful only as a deliberate contrast in an "Architectural Editorial" direction — weak for urgent fault-finding or industrial switchgear credibility.

---

## 3. Empirical Responsive Findings from Testing (`1440px` & `375px`)

1. **`11vw` / `15vw` scaling rule:** At `1440px`, `11vw` equals `158.4px`. Wide-set fonts (`Archivo`, `Space Grotesk`, `Plus Jakarta Sans`) wrap a 3-word phrase onto 2–3 lines at `158.4px`, whereas `Barlow Condensed` (`line-height: 0.88`) holds it on a single line. Recommendation: cap display hero sizing with `clamp(2.8rem, 7.2vw, 6.25rem)` (45px–100px) unless a deliberately tall condensed display face like `Barlow Condensed` is selected.
2. **Mobile table & header pill overflow:** In our `375px` test (`overflowX375: true`), two real bugs emerged immediately:
   - The 4-column specification table caused horizontal document overflow on `375px` mobile unless wrapped in an overflow container or stacked into definition lists.
   - The header phone CTA `031 464 5099` wrapped across three stacked lines on `375px` when `white-space: nowrap` was omitted (seen directly in `B-pairing-02-375-hero.png`).
3. **Top recommendations for Stardell:**
   - **Primary recommendation:** **Pairing 01 (`Space Grotesk` + `Instrument Sans` + `JetBrains Mono`)** — ~90.6 KB total self-hosted WOFF2, distinct engineered personality, zero legibility trade-offs.
   - **Alternative 1 (Industrial/Commercial):** **Pairing 02 (`Archivo` + `IBM Plex Sans` + `IBM Plex Mono`)** — unmatched technical documentation gravity.
   - **Alternative 2 (Heritage Continuity):** **Pairing 05 (`Barlow Condensed` hero-only + `Inter` UI/body + `JetBrains Mono`)** — preserves Stardell's Barlow DNA strictly where it shines (large uppercase/tight-tracked display) while fixing body readability.
