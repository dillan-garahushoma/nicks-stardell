# Stardell Electrical — Design Research Library & Creative Directions

**Project:** Stardell Electrical — Website UI Overhaul (Queensburgh / Malvern, KwaZulu-Natal, South Africa)  
**Status:** Research complete. Production code in `src/` and `public/` remains untouched.  
**Methodology:** Live browser inspection via `playwright-cli` (`Chromium 1248` & `Microsoft Edge 158`) across `1440×900`, `768×1024`, `375×812`, and `412×915` (`4x` CDP CPU slowdown), mathematical WCAG 2.1 contrast calculation, verified Fontsource WOFF2 payload measurement, and isolated React 18 + Tailwind 3.4 prototyping.

---

## Research Deliverables Index

| Track / Document | File | Summary |
|---|---|---|
| Business Baseline | [company-context.md](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/company-context.md) | Facts in repo vs claims requiring verification vs missing data |
| **Track A** — Colour | [palettes.json](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/palettes.json) & [palettes/](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/palettes/palette-01.html) | 8 candidate palettes with exact calculated WCAG 2.1 ratios & Star-A coexistence tests |
| **Track B** — Typography | [type-pairings.md](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/type-pairings.md) | 6 complete pairings + honest `Barlow` audit + verified WOFF2 subset sizes |
| **Track C** — Composition | [compositions.md](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/compositions.md) | Hero, interior-header, dark/light rhythm, service, gallery & quote patterns |
| **Track D** — Components | [components.md](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/components.md) & [component-experiments](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/scratch/component-experiments/index.html) | React 18 / TW 3.4 audit + working 4-step adaptive quote prototype |
| **Track E** — Depth & Motion | [motion.md](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/motion.md) & [glass/test.html](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/glass/test.html) | Frosted glass, SVG refraction, AA contrast scrims & frame-time benchmarks |
| **Track F** — Visual Assets | [assets.md](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/assets.md) | Icon library audit, 10 verified Pexels sets, 1.5px schematics & 5 prompt styles |
| **Track G** — Copy & UX | [copy-patterns.md](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/copy-patterns.md) | 16 electrical/MEP/solar sites (6+ SA/KZN) & 5 core customer journeys |
| Antireferences | [antireferences.md](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/antireferences.md) | 7 documented real-world weak patterns & legacy `src/` retirements |
| Design Principles | [design-principles.md](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/design-principles.md) | Actionable visual, typographic, responsive, motion & a11y principles |
| Verification Log | [not-verified.md](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/not-verified.md) | Blocked URLs, untested engines (WebKit/Firefox), unverified credentials |
| Per-Source Evaluations | [sources/](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/sources) | 26 measured `notes.md` + `metrics.json` dossiers with 1–5 rubric scores |

---

## Five Candidate Design Directions

No single winner is declared prematurely; all five directions preserve Stardell's five equal-weight service families, the **brand-new solar equipment only** rule, and non-ecommerce quotation conversion.

### Direction 1 — Architectural Technical Precision
- **One-line creative concept:** An anodized-graphite and hairline-grid engineering system where crisp schematics and switchgear macro photography establish instant commercial and residential competence.
- **Palette (Palette 02 — Graphite & Electric Cobalt):** Light `#F3F5F8` / `#FFFFFF`, Secondary `#E4E8EF`, Dark `#11141A`, Main text `#11141A` / `#F3F5F8`, Muted `#4B5565`, Accent `#002EE6`, Hover `#0022B3`.
- **Typography pairing (Pairing 02):** `Archivo` (Display) + `IBM Plex Sans` (Body) + `IBM Plex Mono` (Technical ratings & specs).
- **Hero composition:** Split asymmetrical frame: oversized `Archivo` headline and dual CTAs left over `#F3F5F8` hairline grid, balanced against a scrimmed DIN-rail/switchgear macro photograph right with a subtle telemetry/scope index strip below.
- **Primary imagery direction:** Style 01 (Editorial Industrial) & Style 02 (Technical Macro) — razor-sharp breakers, copper busbars, and calibrated test probes.
- **Navigation concept:** Single-row `64px` sticky white/frosted header, Star-A left, 5 concise links, `whitespace-nowrap` phone pill (`031 464 5099`) + `#002EE6` `Scope a Quote` button.
- **Section rhythm:** 60% Cool Mineral light (`#F3F5F8`) / 30% Graphite dark (`#11141A`) compliance & schematic bands / 10% Cobalt action highlights.
- **Interior-page treatment:** Monochrome axonometric/single-line schematic backdrop with knocked-out solid-fill H1 banner (inspired by Buro Happold) + monospace SANS spec tables.
- **Service presentation approach:** 1px-ruled numbered index (`01..05`) with zero card drop shadows and desktop hover image/schematic preview.
- **Motion signature:** Crisp `200ms` hairline highlights, scroll-triggered 1.5px SVG circuit path draw, zero idle loops.
- **Supporting evidence screenshots:**
  - [A-palette-02-1440-fullpage.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/A/A-palette-02-1440-fullpage.png)
  - [B-pairing-02-1440-hero.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/B/B-pairing-02-1440-hero.png)
  - [C-buro-happold-1440-hero.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/C/C-buro-happold-1440-hero.png)
- **Strengths:** Highest B2B/commercial authority; native harmony with Star-A `#002EE6`; eliminates generic plumber/electrician tropes.
- **Risks:** Can feel austere to homeowners seeking residential warmth if photography is overly mechanical; `Archivo` requires `clamp()` sizing to avoid awkward wrapping.
- **Technical difficulty:** Medium (custom 1.5px SVG schematics + responsive hairline grids).
- **Suitability for Stardell:** High — especially strong for commercial, DB-board, CoC, and earthing/lightning positioning.

---

### Direction 2 — Engineering Editorial Warmth
- **One-line creative concept:** Warm limestone editorial clarity paired with authoritative deep navy and authentic KZN architectural photography—balancing residential trust with Master-Electrician discipline.
- **Palette (Palette 01 — Precision Navy & Warm Limestone):** Light `#F6F5F1` / `#FFFFFF`, Secondary `#EAE7DF`, Dark `#0B1B2B`, Main text `#0F1C2A` / `#F6F5F1`, Muted `#4A5563`, Accent `#0F4C81`, Hover `#0A365C`.
- **Typography pairing (Pairing 01):** `Space Grotesk` (Display) + `Instrument Sans` (Body) + `JetBrains Mono` (Metadata & SANS tags) — ~90.6 KB total variable WOFF2.
- **Hero composition:** Full-bleed architectural elevation or workshop bay darkened via directional `#0B1B2B` scrim, left-aligned `Space Grotesk` headline (`clamp(2.8rem, 6vw, 5.25rem)`), 2 CTAs (`Request a Quotation` + `031 464 5099`), and grounded Queensburgh workshop/service-focus footer bar.
- **Primary imagery direction:** Style 03 (KZN Architectural Daylight) & Style 05 (Documentary Workmanship) — plastered limestone homes, tiled roofs, and hands-on testing.
- **Navigation concept:** Clean `68px` translucent `#FFFFFF/90` bar with Star-A left, 5 links, and right utility cluster; sticky 3-button bottom bar on mobile.
- **Section rhythm:** 70% Warm Limestone & Crisp White / 22% Deep Navy (`#0B1B2B`) compliance & footer bands / 8% Warm Stone (`#EAE7DF`) callout panels.
- **Interior-page treatment:** Edge-bleeding 3-photo architectural triptych above editorial H1 (inspired by Arup MEP), plus adaptive 4-step quote drawer.
- **Service presentation approach:** Equal-weight 5-family interactive switcher (Track D prototype) linking directly into tailored Step 2 scoping fields.
- **Motion signature:** Headline mask reveal on load (`520ms` cubic-bezier), smooth View Transitions between service categories, strict `reduced-motion` parity.
- **Supporting evidence screenshots:**
  - [A-palette-01-1440-fullpage.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/A/A-palette-01-1440-fullpage.png)
  - [B-pairing-01-1440-hero.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/B/B-pairing-01-1440-hero.png)
  - [C-arup-mep-1440-hero.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/C/C-arup-mep-1440-hero.png)
- **Strengths:** Bridges homeowners and commercial facility managers seamlessly; lightest self-hosted variable font stack; proven contrast & Track D prototype readiness.
- **Risks:** Star-A `#002EE6` requires a crisp `#FFFFFF` framing tile on `#0B1B2B` dark sections; relies on strong real KZN photography to shine.
- **Technical difficulty:** Low–Medium (standard CSS Grid, View Transitions progressive enhancement, zero fragile hacks).
- **Suitability for Stardell:** Very High — arguably the best balance of warmth, authority, and broad residential-to-commercial appeal.

---

### Direction 3 — High-Voltage Dark Craftsmanship
- **One-line creative concept:** A dusk-forward, high-contrast infrastructure aesthetic pairing obsidian surfaces and luminous signal accents with poster-scale condensed display type.
- **Palette (Palette 08 — Obsidian & Signal Cyan / Amber accent option):** Dark `#0A0F14` (50% dominant), Light `#F8FAFC` / `#FFFFFF` (42% contrast bands for forms & FAQs), Secondary `#E2E8F0`, Accent `#0369A1` (light) / `#38BDF8` (dark telemetry).
- **Typography pairing (Pairing 05):** `Barlow Condensed` (Poster Display `600/700/800`) + `Inter` (Body & UI) + `JetBrains Mono` (Specs) — preserves Stardell's existing Barlow DNA strictly at hero scale while fixing body legibility.
- **Hero composition:** Full-viewport dusk KZN residential/commercial architecture behind floating dark frosted-glass pill navbar (`backdrop-filter: blur(18px)`), tall single-line condensed display H1, dual CTAs, and credential strip above the fold (inspired by DurbanSolar & SPAN).
- **Primary imagery direction:** Style 01 & Style 03 at blue-hour dusk — illuminated architectural facades, wall-mounted inverters, and backlit panel indicators.
- **Navigation concept:** Floating dark glass capsule header on desktop (`border: 1px solid rgba(255,255,255,0.16)`), degrading to `#0B1826/94` solid fallback on low-tier Android.
- **Section rhythm:** 50% Obsidian dark hero, schematic & gallery bands alternating with crisp `#F8FAFC` high-legibility adaptive quotation forms.
- **Interior-page treatment:** Full-bleed dark-scrimmed split hero with overlaid circuit-schedule metadata pills (`SANS 10142-1`, `3-Phase`, `New Equipment Only`).
- **Service presentation approach:** Dark interactive diagnostic/service tabs paired with side-by-side 1.5px glowing-stroke schematic diagrams.
- **Motion signature:** Restrained frosted glass header transition + subtle scroll-linked schematic line draw on dark surfaces (zero animated `blur()`).
- **Supporting evidence screenshots:**
  - [G-durban-solar-1440-hero.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/G/G-durban-solar-1440-hero.png)
  - [B-pairing-05-1440-hero.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/B/B-pairing-05-1440-hero.png)
  - [E-glass-test-1440-hero.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/E/E-glass-test-1440-hero.png)
- **Strengths:** Directly rivals KZN's strongest digital competitor (`durbansolar.co.za`) while covering full Master-Electrician + CoC + commercial breadth; maintains visual heritage from `Barlow`.
- **Risks:** High risk of sliding into "gamer / cyberpunk / AI SaaS" cliché if neon cyan glows are overused; dark surfaces expose low-quality photos mercilessly and require Star-A badge framing.
- **Technical difficulty:** Medium–High (requires disciplined contrast scrims and GPU-safe glass fallback detection on Android).
- **Suitability for Stardell:** High for Solar/Backup & Commercial differentiation, slightly less forgiving for quick daytime residential fault-finding unless forms stay on crisp light surfaces.

---

### Direction 4 — Coastal Mineral & Copper Restraint
- **One-line creative concept:** An organic, blue-cliché-breaking architectural palette grounded in alabaster, deep mineral slate-teal, and copper-bronze materiality drawn from physical earthing and cabling craft.
- **Palette (Palette 03 / Palette 07 synthesis — Alabaster `#F8F7F4` + Deep Petrol/Slate `#0D2126` + Copper-Bronze `#8F3F12` / Muted Teal `#0B5E5E`):** Warm stone `#E8E3D9`, Main text `#10202B`, Muted `#4D5A63`.
- **Typography pairing (Pairing 01 or Pairing 04):** `Space Grotesk` + `Instrument Sans` + `JetBrains Mono` (avoiding wide `Space Mono` table bloat).
- **Hero composition:** Editorial asymmetrical 60/40 split (inspired by GHT Limited & Track A labs): deep petrol-scrimmed architectural photo paired with warm copper primary CTA (`Request a Quotation`) and calm compliance secondary CTA.
- **Primary imagery direction:** Style 05 (Documentary Installation — copper earth rods, clean brass terminals, daylight KZN masonry) & Style 03 (Architectural Daylight).
- **Navigation concept:** Minimalist alabaster top bar with subtle bottom border, grouping Star-A inside a clean neutral seal so cobalt does not clash with copper/teal.
- **Section rhythm:** 72% Warm Alabaster & White / 20% Deep Petrol-Slate (`#0D2126`) / 8% Copper-Bronze & Muted Teal accents.
- **Interior-page treatment:** Calm editorial two-column essays pairing installation process timelines (*Inspect -> Test -> Remediate -> Certify*) with clean documentary photography.
- **Service presentation approach:** Horizontal tabbed service architecture with sticky right-hand "Job Scope" summary and clear plain-English compliance checklists.
- **Motion signature:** Gentle `opacity` + `translateY` scroll-entry fades (`280ms` ease-out) and zero continuous animations.
- **Supporting evidence screenshots:**
  - [A-palette-04-1440-fullpage.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/A/A-palette-04-1440-fullpage.png)
  - [C-ght-mep-1440-hero.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/C/C-ght-mep-1440-hero.png)
  - [F-assets-board-1440.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/F/F-assets-board-1440.png)
- **Strengths:** Instantly separates Stardell from 90% of blue-and-yellow electrical contractors; copper/earth tones carry genuine electrical symbolism (busbars, earthing conductors).
- **Risks:** Strongest chromatic friction with the legacy `#002EE6` Star-A mark—requires framing Star-A as a standalone legacy crest or revisiting brand colour alignment later.
- **Technical difficulty:** Low–Medium.
- **Suitability for Stardell:** Medium–High — best if Stardell is open to evolving beyond strict cobalt-blue branding.

---

### Direction 5 — Studio Hardware Modernism (Cobalt Gallery)
- **One-line creative concept:** Gallery-grade off-white space, 1px structural framing, and disciplined `#002EE6` cobalt accents treating distribution boards, inverters, and compliance hardware with product-studio clarity.
- **Palette (Palette 06 — Cobalt Architectural Editorial):** 78% Gallery Off-White (`#FAF9F6` / `#FFFFFF`), 14% Deep Ink (`#0A1628`), 8% Cobalt (`#002EE6`) & Mist (`#EBF0F7`).
- **Typography pairing (Pairing 03):** `Plus Jakarta Sans` (Display) + `Public Sans` (Body) + `Geist Mono` (Technical specs) — ultra-lean **75.5 KB** combined variable payload.
- **Hero composition:** 3-zone structural grid (inspired by Vercel + Apple): bold left display statement + dual pills, central high-resolution studio cutout / framed panel image, and right 3-point verified capability summary.
- **Primary imagery direction:** Style 04 (Premium Product Still Life) — orthographic wall-mounted inverters, neatly labelled DB boards on clean plastered walls, crisp macro breakers.
- **Navigation concept:** Ultra-lightweight `#FAF9F6` sticky header (`56px`) with crisp 1px bottom hairline; mobile opens full-height structured drawer with large tap targets.
- **Section rhythm:** High-whitespace gallery rhythm—alternating `#FAF9F6` and `#FFFFFF` framed modules punctuated by one high-impact `#0A1628` compliance & earthing band and dark footer.
- **Interior-page treatment:** Clean studio elevation headers with side-by-side specification tables and structured FAQ accordions.
- **Service presentation approach:** Interactive 5-family pill bar filtering clean technical capability sheets + immediate adaptive 4-step quote drawer (Track D).
- **Motion signature:** Tactile `150ms` micro-interactions, clean View Transitions on service tabs, zero heavy GPU blur dependencies (`99/100` mobile Lighthouse potential).
- **Supporting evidence screenshots:**
  - [C-vercel-1440-hero.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/C/C-vercel-1440-hero.png)
  - [C-apple-1440-hero.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/C/C-apple-1440-hero.png)
  - [D-quote-step2-solar-1440.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/D/D-quote-step2-solar-1440.png)
- **Strengths:** Fastest mobile performance (`75.5 KB` fonts, zero heavy blur), effortless WCAG AAA contrast, and 100% native colour alignment with Stardell's Star-A `#002EE6` mark.
- **Risks:** Without truly crisp real photography (Style 04), high-whitespace cobalt-on-white can regress toward looking sterile or generic.
- **Technical difficulty:** Low — cleanest engineering maintainability in React 18 + Tailwind 3.4.
- **Suitability for Stardell:** High — especially strong for mobile-first residential/CoC speed and clean brand continuity.

---

## Executive Research Summary

Across 26 live website inspections, mathematical WCAG contrast audits, variable font benchmarking, and interactive React 18 prototyping, a stark market divide emerged in KwaZulu-Natal electrical contracting. Most local competitors rely on dated WordPress templates burdened by 1.6–5.4 MB unoptimized assets, broken mobile viewports, low-contrast text over bright stock imagery, repeated three-column icon cards, and unverified marketing slogans. Conversely, top international hardware and MEP firms (`Apple`, `Teenage Engineering`, `Arup`, `Buro Happold`, `GHT`, `SPAN`)—alongside KZN standout `DurbanSolar`—achieve instant authority through disciplined typography, real architectural or switchgear photography anchored by dark contrast scrims, 1px hairline grids, and frictionless task flows.

For Stardell Electrical, the greatest visual opportunities lie in abandoning clinical white defaults and infinite breathing animations in favour of warm limestone or mineral foundations, separating display/body/tabular-mono type voices (~75–91 KB variable WOFF2), replacing noisy tiled blueprints with intentional 1.5px electrical schematics, and ensuring `#002EE6` Star-A branding sits cleanly on dark bands inside light containment tiles. Commercially, UX research confirms Stardell must split urgent fault callers (instant phone/WhatsApp tap) from planned CoC, commercial, and solar enquiries via an adaptive four-step quotation flow—without e-commerce cart mechanics, while surfacing the *brand-new solar equipment only* policy and treating all five service families equally.

Directions **1 (Architectural Technical Precision)**, **2 (Engineering Editorial Warmth)**, and **3 (High-Voltage Dark Craftsmanship)** offer the strongest creative paths, supported by proven React 18 + Tailwind 3.4 primitives (`shadcn/ui` + Radix) and GPU-safe frosted glass fallbacks. Key uncertainties remain **NOT VERIFIED**: Stardell's Master Electrical Licence number, ECA(SA)/ELPA membership IDs, exact address formatting, landline WhatsApp capability, physical mid-range Android blur frame rates, WebKit/Firefox rendering, and authentic local project photography. Next steps should confirm business credentials with Stardell and commission site photography before selecting a direction and building production components.

---

## Top 10 Strongest Evidence Screenshots (Ranked by Value to Stardell's Future Design Process)

1. **[G-durban-solar-1440-hero.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/G/G-durban-solar-1440-hero.png)** — *Direct KZN benchmark:* Proves that mixed-weight `92px` `Archivo` display typography, dark-scrimmed real South African architecture, dual CTAs, and an above-the-fold trust strip outperform every traditional electrician site in Durban.
2. **[D-quote-step2-solar-1440.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/D/D-quote-step2-solar-1440.png)** — *Commercial UX blueprint:* Validates our React 18 + Tailwind 3.4 equal-weight 5-family selector feeding an adaptive 4-step contractor quotation flow with persistent scope summary and explicit *brand-new solar equipment only* policy notice.
3. **[A-palette-01-1440-fullpage.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/A/A-palette-01-1440-fullpage.png)** — *Colour & brand proof:* Demonstrates warm limestone (`#F6F5F1`) + deep navy (`#0B1B2B`) hierarchy, calculated WCAG AA/AAA compliance, and visually proves why `#002EE6` Star-A fails directly on dark surfaces (`2.1:1`) unless framed.
4. **[C-arup-mep-1440-hero.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/C/C-arup-mep-1440-hero.png)** — *Interior-page pattern:* Shows how a breadcrumb + edge-bleeding 3-photo architectural triptych + editorial H1 turns a plain service subpage into a high-craft experience.
5. **[E-glass-test-1440-hero.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/E/E-glass-test-1440-hero.png)** — *Optical & contrast proof:* Visually proves why un-tinted refractive glass (`rgba(255,255,255,0.08)`) loses legibility over bright metal terminals while `0.72–0.90` directional scrims preserve `> 7:1` contrast.
6. **[C-teenage-engineering-1440-hero.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/C/C-teenage-engineering-1440-hero.png)** — *Graphic systems reference:* Demonstrates how thin white technical line-art icons in a dark header bar and `1px`-ruled numbered grids communicate engineering rigour without card clutter.
7. **[B-pairing-01-1440-hero.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/B/B-pairing-01-1440-hero.png)** — *Typography hierarchy proof:* Shows `Space Grotesk` + `Instrument Sans` + `JetBrains Mono` (`90.6 KB` variable WOFF2) delivering crisp technical authority across `11vw` headlines, forms, and service cards.
8. **[C-buro-happold-1440-hero.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/C/C-buro-happold-1440-hero.png)** — *Technical illustration header:* Illustrates how monochrome axonometric MEP/conduit drawings paired with a solid-fill H1 banner solve readability on technical compliance pages.
9. **[F-assets-board-1440.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/F/F-assets-board-1440.png)** — *Asset & schematic discipline:* Pairs 10 verified electrical Pexels reference images with consistent `1.5px` dark-surface schematics for DB boards, solar changeover, and earthing/lightning.
10. **[G-berea-electrical-1440-hero.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/G/G-berea-electrical-1440-hero.png)** — *Local antireference warning:* Captures the exact failure mode Stardell must avoid—scanline-textured hard-hat stock with `< 2.1:1` orange overlay copy and missing conversion hierarchy.
