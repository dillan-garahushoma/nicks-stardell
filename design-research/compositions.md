# Track C — Composition & Visual Storytelling Research

**Date:** 2026-12-06  
**Scope:** Analysis of 26 live inspected sites (hardware/design leaders, global electrical/energy brands, MEP engineering firms, and South African / KZN electrical & solar contractors) plus Track D/E/F composition tests. Every pattern below is grounded in verified screenshots and computed measurements.

---

## 1. Hero Compositions with Imagery Behind or Underneath Oversized Typography

### Pattern C1 — Asymmetric Dark-Scrimmed Architectural Hero + Mixed-Weight Display (`DurbanSolar`)
- **Source & URL:** DurbanSolar — `https://durbansolar.co.za/`
- **Screenshot:** [G-durban-solar-1440-hero.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/G/G-durban-solar-1440-hero.png) | [Source Notes](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/sources/durban-solar/notes.md)
- **What it achieves:** Immediately anchors local geographic authority (`"Built for Durban"`), frames real brick-and-roof South African architecture behind commanding `92.16px` typography, and places primary CTAs + credential bar above the fold.
- **Composition & visual hierarchy:** Floating dark translucent pill nav at top -> full-width two-line `92.16px` display headline (`Archivo`, upright `800` + italic light contrast) -> 2-column split beneath headline (dot-matrix graphic texture left, subhead + dual CTAs right) -> horizontal `CERTIFIED AND COMPLIANT` trust marquee at bottom of `900px` fold.
- **Layers & z-order:** `z-0` full-bleed photo -> `z-10` vertical/radial dark scrim + subtle dot grid -> `z-20` white headline & orange/outline CTAs -> `z-40` floating pill navbar.
- **Typography & imagery:** `Archivo` `92.16px` (desktop) scaling cleanly to `44px` (`375px` mobile), `16px` body; warm dusk residential photo darkened to `#0C0C0E` luminance floor.
- **Construction / Difficulty / Perf risks:** CSS Grid + dark gradient scrim + `backdrop-filter` header pill; **Medium** difficulty; keeps total transfer at `867 KB`.
- **Stardell fit & exclusions:** **Top Hero Candidate.** Adapt the mixed-weight editorial headline, dark architectural scrim, and trust bar; do **not** copy the battery-only scope or the orange SaaS-style announcement banner.

### Pattern C2 — Split Oversized Display Over Live Telemetry / Hardware Context (`SPAN`)
- **Source & URL:** SPAN — `https://www.span.io/`
- **Screenshot:** [C-span-io-1440-hero.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/C/C-span-io-1440-hero.png)
- **What it achieves:** Pairs an oversized 3-word stacked left headline directly over a close-up electrical panel/circuit-breaker control frame on the right.
- **Layers & z-order:** `z-0` cropped hardware/hand photograph -> `z-10` directional left-to-right gradient scrim -> `z-20` oversized left H1 + lower-right caption -> `z-30` hexagonal press strip -> `z-40` transparent nav.
- **Typography & imagery:** Tight stacked sans-serif H1 on left (`0` visual clutter behind the letters because subject sits right-of-center).
- **Stardell fit & exclusions:** Ideal for Stardell's **DB Board Upgrades / Smart Protection / Commercial Switchgear** hero variation. Exclude the bottom-left accessibility widget and floating chat launcher.

### Pattern C3 — Asymmetric Display Typography Over Darkened Collaboration Photography (`GHT Limited`)
- **Source & URL:** GHT Limited — `https://www.ghtltd.com/`
- **Screenshot:** [C-ght-mep-1440-hero.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/C/C-ght-mep-1440-hero.png)
- **What it achieves:** Breaks the predictable "centered text on dark box" cliché by splitting `"Combining"` / `"Passion and Purpose"` across left and right columns directly over full-bleed MEP engineering photography.
- **Typography & imagery:** `Matter` `82px` (`39.2px` on mobile) over subtly darkened real-people photo; clean white bottom index strip (`PROJECTS 1/3`).
- **Stardell fit & exclusions:** Strong inspiration for About Us or Commercial MEP capability headers; requires adding a clear primary CTA and direct phone number for local contractor conversion.

### Pattern C4 — Monumental Dark-Matte Editorial Centering (`WSP`)
- **Source & URL:** WSP — `https://www.wsp.com/`
- **Screenshot:** [C-wsp-1440-hero.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/C/C-wsp-1440-hero.png)
- **What it achieves:** High-contrast architectural weight (`96px` `PPNeueMontreal-Bold` on `#1B1918` matte charcoal) with sharp zero-radius rectangular CTA and hairline-divided utility header.
- **Performance risk:** `4,033 KB` due to background video; Stardell should replace ambient video with a static/subtle WebP photo + explicit motion toggle.

### Pattern C5 — 3-Zone Architectural Grid Frame (`Vercel`)
- **Source & URL:** Vercel — `https://vercel.com/`
- **Screenshot:** [C-vercel-1440-hero.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/C/C-vercel-1440-hero.png)
- **What it achieves:** Places display H1 + 2 balanced pill CTAs left, focal hardware/emblem centerpiece center, and a crisp 3-line capability index right inside a 1px hairline-ruled grid.
- **Stardell fit & exclusions:** Replace Vercel's abstract triangle with a crisp studio-lit DB board, inverter, or Star-A architectural framing; keep the 1px structural gridlines.

### Pattern C6 — Hardware + Topology Overlay Composition (`Ubiquiti`)
- **Source & URL:** Ubiquiti — `https://ui.com/`
- **Screenshot:** [C-ubiquiti-1440-hero.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/C/C-ubiquiti-1440-hero.png)
- **What it achieves:** Combines physical rack/conduit photography on the left with a clean single-line schematic/topology view in the foreground—bridging physical workmanship and electrical engineering logic.

### Pattern C7 — Residential Architecture with Integrated Hardware Elevation (`Sunrun`)
- **Source & URL:** Sunrun — `https://www.sunrun.com/`
- **Screenshot:** [C-sunrun-1440-hero.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/C/C-sunrun-1440-hero.png)
- **What it achieves:** Shows solar roof panels AND wall-mounted battery hardware in one residential photo behind a top-scrimmed headline and utility phone bar.
- **Exclusions:** Exclude cookie modal + bottom-right AI chat widget clutter.

### Pattern C8 — Editorial Macro Hardware Framing (`Nothing Tech`)
- **Source & URL:** Nothing — `https://nothing.tech/`
- **Screenshot:** [C-nothing-tech-1440-hero.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/C/C-nothing-tech-1440-hero.png)
- **What it achieves:** Floating translucent pill header + lower-left technical eyebrow & headline over macro industrial hardware photography.

### Pattern C9 — Centered Studio Hardware Isolation (`Apple`)
- **Source & URL:** Apple — `https://www.apple.com/`
- **Screenshot:** [C-apple-1440-hero.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/C/C-apple-1440-hero.png)
- **What it achieves:** Maximum clarity: `34px–48px` title, 1-sentence subhead, 2 balanced pills (`Learn more`, secondary outline), crisp studio hardware cutout below.

### Pattern C10 — Isometric 50/50 Split Scrim Contrast Lesson (`CKR Consulting Engineers` vs `Enphase`)
- **Sources:** `https://ckr.co.za/` ([C-ckr-engineers-1440-hero.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/C/C-ckr-engineers-1440-hero.png)) & `https://enphase.com/` ([C-enphase-1440-hero.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/C/C-enphase-1440-hero.png))
- **Lesson:** `ckr.co.za` proves a left 50% dark scrim preserves copy legibility over bright daytime graphics, whereas `enphase.com` proves placing white display type over sunlit greenery *without* a scrim fails contrast immediately.

### Pattern C11 — Dark Obsidian Precision Left-Aligned Hero (`Linear`)
- **Source & URL:** Linear — `https://linear.app/`
- **Screenshot:** [C-linear-1440-hero.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/C/C-linear-1440-hero.png)
- **What it achieves:** `64px` `Inter Variable` tight-tracked left headline (`278 KB` total page weight) transitioning cleanly into a high-detail system frame below.

### Pattern C12 — Local Fleet & Site Authenticity (`VNS Electrical`)
- **Source & URL:** VNS Electrical — `https://www.vnselectrical.co.za/`
- **Screenshot:** [G-vns-electrical-1440-hero.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/G/G-vns-electrical-1440-hero.png)
- **Lesson:** Real Queensburgh service vans outside a solar-equipped property build strong local trust, even though VNS's carousel UI and `5.4 MB` unoptimized images drag it down. Combining authentic KZN photography with Pattern C1/C2 typography gives Stardell an immediate competitive edge.

---

## 2. Interior-Page Header Patterns (Beyond Title + Paragraph)

1. **Triptych Project Strip + Editorial Serif/Display H1 (`arup-mep`):** [C-arup-mep-1440-hero.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/C/C-arup-mep-1440-hero.png) — `<- Back to services` breadcrumb above a 3-panel architectural photo strip bleeding right, with `68px` headline anchored below. Ideal for Stardell's **Commercial & Industrial** or **Residential** service pages.
2. **Axonometric MEP Schematic Backdrop + Solid Knocked-Out Title Strip (`buro-happold`):** [C-buro-happold-1440-hero.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/C/C-buro-happold-1440-hero.png) — Grey monochrome technical 3D schematic across the header with a crisp white rectangular container behind the black H1. Ideal for **Compliance (CoC) & Earthing/Lightning Protection**.
3. **Split Macro Component + Framed Editorial Callout Card (`wago`):** [C-wago-1440-hero.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/C/C-wago-1440-hero.png) — Isolated electrical terminal/breaker macro on left paired with contextual application photo & sharp white overlay card on right.
4. **Hardware Lineup + Instant Search / Category Strip (`victron-energy`):** [C-victron-energy-1440-hero.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/C/C-victron-energy-1440-hero.png) — Five horizontal category tiles immediately below the hero header enabling 1-click jumping into Inverter, Solar, or Backup subsystems.
5. **1px-Ruled Black Technical Directory Bar (`teenage-engineering`):** [C-teenage-engineering-1440-hero.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/C/C-teenage-engineering-1440-hero.png) — Thin-stroke custom SVG schematics inside top directory cells.
6. **Utility Top Bar + Dark Scrimmed Residential Architecture (`sunrun`):** [C-sunrun-1440-hero.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/C/C-sunrun-1440-hero.png) — Pairs location context + direct phone line above an architectural elevation.
7. **Asymmetric Split Display + Scroll Index Strip (`ght-mep`):** [C-ght-mep-1440-hero.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/C/C-ght-mep-1440-hero.png) — Clean `PROJECTS 1/3` footer strip integrated into the hero viewport.
8. **Track A Palette Lab Editorial Header (`palette-01.html`):** [A-palette-01-1440-fullpage.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/A/A-palette-01-1440-fullpage.png) — Warm limestone `#F6F5F1` canvas with large `Space Grotesk` headline left and a structured `Surface Distribution` / `Scope` card right.

---

## 3. Dark / Light Rhythm, Service, Gallery, Technical & Quotation Patterns

### Dark / Light Section-Rhythm Patterns (8 Observed)
1. **DurbanSolar (`G-durban-solar-1440-fullpage.png`):** Dark scrimmed hero -> `#0D0D0F` telemetry/estimator bands -> clean dark card gallery -> interactive daylight/night house scrub -> dark FAQ & footer.
2. **Apple (`C-apple-1440-fullpage.png`):** Crisp off-white studio hardware bands alternating with deep black pro-hardware bands (`#000000`).
3. **Teenage Engineering (`C-teenage-engineering-1440-fullpage.png`):** Black technical directory bar -> cool grey/white 1px-ruled tile modules -> stark high-contrast product cards.
4. **Track A Palette 01 (`A-palette-01-1440-fullpage.png`):** 70% Warm Limestone (`#F6F5F1`) & `#FFFFFF` -> 22% Deep Navy (`#0B1B2B`) mid-page technical band / footer -> 8% Warm Stone (`#EAE7DF`) callouts.
5. **Linear (`C-linear-1440-fullpage.png`):** `#08090A` obsidian canvas with subtle tonal step-ups (`#111214`, `#18191B`) separated by `1px rgba(255,255,255,0.08)` hairlines rather than drop shadows.
6. **Vercel (`C-vercel-1440-fullpage.png`):** Crisp `#FFFFFF` grid cells alternating with `#FAFAFA` recessed bands and a stark `#000000` developer showcase.
7. **Victron Energy (`C-victron-energy-1440-fullpage.png`):** Royal-blue hardware band -> warm `#F4F4F1` category strip -> deep navy real-world case study card.
8. **WSP (`C-wsp-1440-fullpage.png`):** Matte `#1B1918` charcoal hero -> `#FFFFFF` editorial news/project grids -> dark charcoal footer.

### Service Presentation Patterns (8 Observed)
1. **Equal-Weight 5-Family Interactive Selector (`Track D`):** [D-quote-step1-1440.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/D/D-quote-step1-1440.png) — Residential, Commercial, Maintenance, Compliance (CoC), and Solar & Backup presented as 5 peer tiles that adapt the enquiry flow below.
2. **Victron Horizontal 5-Tile Subsystem Strip:** Thumbnail hardware cut-out + concise 3-word label per category (`C-victron-energy-1440-hero.png`).
3. **Stardell Current Index List (`src/App.jsx:703`):** Numbered (`01..06`) full-width horizontal hairline rows with icon, title, concise description, and arrow—far stronger than repeated 3-column cards and worth refining with hover photo reveal (Track E).
4. **Arup Sector-Filter + Photo Triptych (`C-arup-mep-1440-hero.png`):** Breadcrumb + horizontal photo gallery + structured capability prose.
5. **Teenage Engineering Numbered 1px Cell Matrix (`C-teenage-engineering-1440-hero.png`):** Removes card shadows entirely, relying on `1px` rules and index numbers (`01..05`).
6. **SPAN Circuit-Level Control Cards (`C-span-io-1440-hero.png`):** Shows named circuits (`Dining Room Lights 20A`, `Air Conditioner 30A`)—adaptable to explaining DB board upgrades and load balancing.
7. **DurbanSolar Interactive Estimator + Scope Split (`G-durban-solar-1440-fullpage.png`):** Pairs interactive inputs with plain-English sizing outputs (for Stardell, adapt as a *Scope Estimator* without fake instant pricing).
8. **KBS SA SANS 10142-1 Compliance Prose (`G-kbs-electrical-1440-hero.png`):** Clear bulleted regulatory explanation (rejecting KBS's 3-column grey card styling).

### Project-Gallery, Technical Capability, Quote & Local-Area Patterns
- **Project Galleries (6):**
  1. `DurbanSolar` filterable horizontal installation cards (`All`, `Tesla Powerwall`, `SigenStor`, `Commercial`) with suburb/system tags (`G-durban-solar-1440-fullpage.png`).
  2. `Arup` edge-bleeding 3-photo architectural triptych (`C-arup-mep-1440-hero.png`).
  3. `GHT` numbered `1/3` full-bleed project slider (`C-ght-mep-1440-hero.png`).
  4. `Victron` narrative municipal case study (`"This town kept the water running..."`, `C-victron-energy-1440-hero.png`).
  5. `Teenage Engineering` uniform square relief grid (`C-teenage-engineering-1440-hero.png`).
  6. `Track F` verified 4-column photography + metadata tag grid (`F-assets-board-1440.png`).
  *(Rule for Stardell: Do NOT launch a fake Project Gallery populated by Pexels stock photos; keep Project Galleries gated until Stardell provides authentic KZN installation photos, or display an explicit "Representative Workmanship Guide" clearly labelled.)*
- **Technical Capability Presentations (6):** `Track F` 1.5px dark-surface SVG schematics (`F-assets-board-1440.png`); `Track B` monospace SANS 10142-1 specification tables (`B-pairing-01-1440-fullpage.png`); `Ubiquiti` single-line topology diagram (`C-ubiquiti-1440-hero.png`); `Buro Happold` axonometric MEP model (`C-buro-happold-1440-hero.png`); `SPAN` labelled circuit panel (`C-span-io-1440-hero.png`); `Track E` animated SVG schematic band (`E-glass-test-1440-hero.png`).
- **Quotation / Contact Page Patterns (5):** `Track D` 4-step adaptive quote engine + sticky Job Scope sidebar ([D-quote-step2-solar-1440.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/D/D-quote-step2-solar-1440.png)); `DurbanSolar` sticky top CTA + site-survey booking; `Schmidhauser` explicit `Compliance Inspection` vs `Fault Repair` split; `Sunrun` top utility bar phone + location; `Stardell` current Contact split (left verified contact/hours/map + right form).
- **Local-Service-Area Patterns (5):** `DurbanSolar` `"Built for Durban"` + Umhlanga example telemetry; `VNS Electrical` Queensburgh/Escombe branded fleet photo; `Berea Electrical` explicit Durban/Queensburgh/Malvern/Westville suburb header; `Pinetown Electrical` prominent landline + hours strip; `Stardell` embedded map + `Factory 2, 59 Carrick Road` anchor (pending verification of duplicate text).

---

## 4. Strongest Proposed Composition Patterns for Stardell

1. **Hero:** **Architectural Dusk Scrim + Mixed-Weight Display (C1 + C2 hybrid)** — Full-bleed dark-scrimmed real electrical/architectural imagery (never bright foliage without scrim!), `Space Grotesk` or `Archivo` oversized headline (`clamp(2.8rem, 6.2vw, 5.5rem)`), 2 balanced CTAs (`Scope a Quote` + `031 464 5099`), and a crisp horizontal credential/service-focus strip at the bottom of the `900px` fold.
2. **Service Discovery:** **Equal-Weight 5-Family Interactive Index (Track D + Pattern 3)** — Presenting Residential, Commercial, Maintenance, Compliance (CoC), and Solar & Backup (New Equipment Only) at equal visual rank, using desktop hover photo/schematic preview and clean accordion/cards on mobile.
3. **Interior Pages:** **Triptych / Axonometric Schematic Headers (Arup + Buro Happold)** — Giving each service page its own distinct atmosphere (schematic dark header for Compliance/Earthing; architectural daylight triptych for Solar/Residential; macro switchgear for Commercial).
4. **Technical Credibility:** **Dark Navy (`#0B1B2B`) Schematic + Specification Band** — Replaces the current noisy tiled `.blueprint-surface` background with intentional `1.5px` single-line SVG schematics (`F-assets-board-1440.png`) and tabular monospace SANS parameters.
5. **Conversion:** **4-Step Adaptive Quotation Engine + Sticky Mobile Contact Bar (Track D)** — Separates urgent fault callers (`Call 031 464 5099` / `WhatsApp`) from planned CoC, Solar, and Commercial scopes without any e-commerce cart friction.
