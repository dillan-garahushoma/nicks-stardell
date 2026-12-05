# Stardell Electrical — Design Principles (Emerging from Research)

**Date:** 2026-12-06  
**Purpose:** Evidence-backed principles to govern the upcoming Stardell Electrical website overhaul without locking in a premature visual skin.

---

## 1. Typography Principles
- **Separate display, body, and technical voices:** Retire `Barlow` as a single all-purpose family. Use a sharper display grotesque (`Space Grotesk`, `Archivo`, or `Barlow Condensed` strictly for poster display) paired with a high-legibility body grotesque (`Instrument Sans`, `IBM Plex Sans`, or `Inter`) and a tabular monospace (`JetBrains Mono` or `IBM Plex Mono`) for SANS standards, electrical ratings (`230V`, `400V`, `30mA`), and phone numbers (`031 464 5099`).
- **Self-host compact variable WOFF2 subsets:** Replacing 6 static Google Fonts weights (~132 KB) with variable `@fontsource-variable/*` subsets keeps total font payload around ~75–91 KB with zero render-blocking `@import`.
- **Responsive display clamping:** Cap hero headlines at `clamp(2.75rem, 6.2vw, 5.75rem)` unless using a condensed display face (`Barlow Condensed`); add `whitespace-nowrap` on phone-number header pills and scroll/stack wrappers on specification tables below `640px` to prevent `375px` horizontal overflow.

## 2. Composition Principles
- **Equal rank for all five service families:** Residential electrical, Commercial & Light Industrial, Maintenance & Fault Finding, Compliance & Protection (CoC), and Solar & Backup Power must share equal architectural prominence—never treat general electrical or commercial maintenance as secondary footnotes under solar.
- **No ecommerce mechanics:** Stardell is an installation and contracting firm, not a hardware store. Never use shopping-cart metaphors, SKU pricing cards, or "Add to Quote" quantity steppers.
- **Hairline grids over card clutter:** Prefer `1px` architectural rules, numbered indices (`01..05`), and asymmetric 2-column splits over repeated 3-column shadowed card grids.
- **Distinct interior-page atmospheres:** Give service and compliance subpages rich headers (e.g., photo triptychs for Commercial/Residential; monochrome schematic diagrams with solid title strips for CoC/Earthing).

## 3. Image Principles
- **Authentic KZN context over stock clichés:** Generic hard-hat smiles, glowing filament lightbulbs, and unrelated third-party hotlinks (`olxcdn`, `hga.com` airport interior) destroy trust.
- **Gate project galleries on real photos:** Do not publish a "Completed Projects" gallery populated with Pexels stock images. Until Stardell supplies genuine DB-board, solar, and commercial photographs, use verified stock strictly as clearly scoped service illustrations or keep the gallery gated.
- **Mandatory directional scrims:** Any white typography placed over daylight or hardware photography requires a directional dark gradient scrim (`rgba(10,22,40,0.68)` to `0.90`) verified at `>= 4.5:1` WCAG AA contrast.

## 4. Colour Principles
- **Retire clinical `#FFFFFF` + generic blue-gradient monotony:** Ground light layouts on warm architectural neutrals (`#F6F5F1` limestone or `#FAF9F6` gallery white) contrasted against deep ink/navy (`#0B1B2B`) or anodized graphite (`#11141A`).
- **Star-A emblem coexistence rule:** Our calculated WCAG measurements prove `#002EE6` cobalt drops to `2.01:1–2.32:1` on dark foundations and its `#02083D` stroke disappears. On dark headers or footers, always house the Star-A mark inside a crisp light badge/tile (`#FFFFFF` or `#F6F5F1`) or introduce an approved white keyline variant.
- **Verify every contrast pair mathematically:** All body text, muted metadata, buttons, links, and `:focus-visible` outlines must meet WCAG AA (`>= 4.5:1` text, `>= 3.0:1` UI/focus).

## 5. Motion Principles
- **Eliminate continuous idle loops:** Remove the current infinite `viewportBreathe` (`5.5s`) and `emblemFloat` (`2.6s`) animations. Motion must respond to user intent (navigation reveals, scroll-entry schematic draws, filter transitions) and rest still once settled.
- **Strict `prefers-reduced-motion: reduce` support:** Every transition, scroll reveal, and View Transition must degrade cleanly to instant opacity/state updates (`0.01ms`) when reduced motion is enabled.
- **Compact glass only, with opaque fallbacks:** Restrict `backdrop-filter: blur()` to sticky headers and small static overlays (`< 20%` viewport), never animate live `blur()`, and provide solid high-contrast `rgba(11,24,38,0.94)` fallbacks for low-tier mobile hardware (`hardwareConcurrency <= 4` / `prefers-reduced-transparency`).

## 6. Interaction, Responsive & Accessibility Principles
- **Adaptive conversion over flat forms:** Route visitors cleanly between immediate contact (`tel:0314645099` / verified WhatsApp) for urgent faults and a 4-step adaptive scoping flow (`Service Family -> Adaptive Property & Scope -> Optional DB Photo -> Contact Preference`) for planned CoC, Solar, and Commercial jobs.
- **Preserve business policies explicitly:** Surface *"Brand-new solar equipment only — pre-owned or second-hand solar equipment is not installed"* directly within the Solar service view and adaptive Step 2 quote flow.
- **Mobile-first endurance (`375×812`):** Maintain zero horizontal overflow (`overflowX: false`), keep total initial page weight well under `1 MB` (avoiding the `5.4 MB` bloat observed on local competitors), keep touch targets `>= 44px`, and include a safe-area-padded sticky bottom mobile bar (`Call`, `WhatsApp`, `Scope Quote`).
- **Semantic HTML & keyboard navigation:** Enforce one visible `<h1>` per route, meaningful `alt` text on all photos, skip-to-content link, `aria-live="polite"` form confirmations, and `>= 3:1` `:focus-visible` outlines.

## 7. Summary: Patterns to Avoid vs. Patterns to Prioritise
| Avoid (Observed Failures) | Prioritise (Research-Backed Winners) |
|---|---|
| Repeated 3-column grey cards & clip-art icon strips (`kbselectrical.co.za`) | Hairline-ruled numbered service index + equal-weight 5-family switcher |
| Text over bright photos/bulbs with no scrim (`enphase.com`, `schmidhauser.co.za`) | Directional dark scrim (`>= 7:1`) + solid knocked-out title strips |
| 10-link wrapping headers (`schmidhauser.co.za`) or 3-link dead-ends (`pinetown`) | 4–5 focused links + `whitespace-nowrap` phone CTA + primary Quote CTA |
| Decorative WebGL/auroras/particles or infinite breathing loops (`src/App.jsx`) | Purposeful `transform`/`opacity` reveals + crisp 1.5px technical schematics |
| Unverified claims ("30 years", fake ratings, disabled social icons) | Verified Queensburgh workshop facts + explicit `NOT VERIFIED` slots until confirmed |
