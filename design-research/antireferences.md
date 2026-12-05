# Antireferences — Weak Patterns Observed in Real Electrical & Engineering Websites

**Date:** 2026-12-06  
**Rule:** A pattern is only rejected after documenting a real captured example and identifying why it fails commercially, visually, or technically for Stardell Electrical.

---

## 1. Berea Electrical (`https://bereaelectrical.co.za/`) — Scanline Overlays, Hard-Hat Stock & Low-Contrast Hero Copy
- **Evidence Screenshot:** [G-berea-electrical-1440-hero.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/G/G-berea-electrical-1440-hero.png) | [Source Notes](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/sources/berea-electrical/notes.md)
- **Measured metrics:** H1 `Roboto Condensed` `36px` desktop / `36px` mobile (zero responsive scaling); `1,620 KB` page weight.
- **Observed failures:**
  1. **Unreadable contrast on hero overlay:** Orange text (`"Electrical Contractor - 30 years Service in Durban."`) sits directly over dark workwear and glasses frames with no dark scrim, dropping legibility near `~2.0:1`.
  2. **Brand header contrast failure:** Deep red uppercase wordmark (`BEREA ELECTRICAL`) over a translucent charcoal header disappears into the background.
  3. **Generic hard-hat macro stock + diagonal halftone scanlines:** Visual noise across the entire hero adds zero technical trust and obscures detail.
  4. **Missing primary action:** Slider pagination dots occupy focal priority while no primary quotation or inspection CTA is visible above the fold.

---

## 2. KBS Electrical Contractors (`https://kbselectrical.co.za/`) — Repeated 3-Column Icon Cards & Clip-Art Header
- **Evidence Screenshot:** [G-kbs-electrical-1440-hero.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/G/G-kbs-electrical-1440-hero.png) | [Source Notes](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/sources/kbs-electrical/notes.md)
- **Measured metrics:** **`h1Count: 0`** (no `<h1>` anywhere on the homepage!); Body `Kanit` `16px`.
- **Observed failures:**
  1. **Template-formula layout:** Red 4-column icon bar -> centered paragraph -> solitary red button -> repeated 3-column grey card grid (`COC Certificates`, `Electric Fencing`, `Commercial/Industrial`) with flat silhouette icons. Looks assembled from a generic trade theme in ten minutes.
  2. **Header gimmick:** Glowing red lightbulb clip-art embedded in the black top banner looks dated rather than engineered.
  3. **No visual proof of workmanship:** Zero photography of actual electrical boards, testing instruments, or site installations above the fold.

---

## 3. Pinetown Electrical Contractors (`https://www.pinetownelectricalcontractors.co.za/`) — Default CMS Leaks & Shallow Architecture
- **Evidence Screenshot:** [G-pinetown-electrical-1440-hero.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/G/G-pinetown-electrical-1440-hero.png) | [Source Notes](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/sources/pinetown-electrical/notes.md)
- **Measured metrics:** Page `<title>`: `"Pinetown Electrical Contractors | Durban Electrical Contractors | My WordPress Blog"`; H1 `Oswald` `34px`; Body `Open Sans` `14px`.
- **Observed failures:**
  1. **Unfinished CMS hygiene:** Default `"My WordPress Blog"` tagline remains live in the browser title bar—undermining professional credibility before a user even reads the page.
  2. **Generic stock props:** Macro pliers and stripped wire over blurred architectural drawings with zero brand context or service clarity.
  3. **Three-link dead-end navigation:** Only `HOME`, `GALLERY`, `CONTACT US` exist—forcing homeowners and commercial facility managers to guess whether CoCs, DB boards, or solar backup are covered.

---

## 4. KZN Electrical (`https://kznelectrical.co.za/`) — Broken Mobile Overflow & Unrelated Stock Metaphors
- **Evidence Screenshot:** [G-kzn-electrical-1440-hero.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/G/G-kzn-electrical-1440-hero.png) | [Source Notes](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/sources/kzn-electrical/notes.md)
- **Measured metrics:** **`overflowX: true` on `375×812` mobile**; Body `Arial` `13px`; H1 `CartoGothicStdBold` `39px`.
- **Observed failures:**
  1. **Irrelevant imagery & ghost watermark:** Frames a generic night-city traffic light-trail stock photo beside a giant faded `"Home"` watermark and overhead utility pole silhouette.
  2. **Broken mobile layout:** Horizontal overflow at `375px` width + undersized `13px` Arial body text.
  3. **Zero conversion path above the fold:** No phone number, no quotation button, and no service overview on initial load.

---

## 5. Schmidhauser (`https://schmidhauser.co.za/`) — Navigation Bloat & Neon Low-Contrast Pills
- **Evidence Screenshot:** [G-schmidhauser-1440-hero.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/G/G-schmidhauser-1440-hero.png) | [Source Notes](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/sources/schmidhauser/notes.md)
- **Measured metrics:** **`h1Count: 0`**; 10 top-level navigation items wrapping onto 2 lines at `1440px`.
- **Observed failures:**
  1. **Overcrowded header:** Ten navigation links (`About Us`, `Plumbing`, `Electrical`, `Marine Services`, `Solar`, `Construction`, `Compliance Inspections`, `HVAC Enquiries`, `Blog`, `Contact Us`) force multi-line wrapping even on `1440px` desktop.
  2. **WCAG contrast failure on CTAs:** Bright lime-green pill buttons with `#FFFFFF` uppercase text fall well below 4.5:1 AA contrast (`~2.0:1`), while white body copy overlaps a glaring incandescent filament hotspot.

---

## 6. Zero-Scrim Solar & Dated MEP Clipart (`enphase.com` & `ckr.co.za`)
- **Evidence Screenshots:**
  - [C-enphase-1440-hero.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/C/C-enphase-1440-hero.png)
  - [C-ckr-engineers-1440-hero.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/C/C-ckr-engineers-1440-hero.png)
- **Observed failures:**
  - **Enphase (`enphase.com`):** Places white `64px` display text directly across sun-flared foliage with no gradient scrim—proving that even global solar brands fail legibility when photography brightness goes unchecked.
  - **CKR Consulting Engineers (`ckr.co.za`):** Uses isometric 3D grass-block clipart and places white category labels (`PROJECTS`, `CONNECT`, `BBBEE`, `TEAM`) over bright corporate-suit stock photography (`h1Count: 0`).

---

## 7. Current Stardell Production Code (`src/App.jsx` & `src/index.css`) — Patterns to Retire
From direct inspection of `src/App.jsx` and `src/index.css`:
- **Infinite idle breathing & floating (`viewportBreathe`, `emblemFloat`, `pulseGlowRing`):** Continuously scales entire content sections (`5.5s` infinite loop) with zero `prefers-reduced-motion` guard.
- **Repeated eyebrow-line + heading + card grid rhythm** and **unverified third-party image hotlinks** (`ireland.apollo.olxcdn.com`, `hga.com` airport interior, `earthcoreminerals.in`).
- **Inconsistent address duplication** (`Factory 2, Factory 2, 59 Carrick Road, Queensburgh Malvern, 4092 Malvern, 4092`).
- **Disabled social icons** (`aria-disabled="true"` spans with zero links).
