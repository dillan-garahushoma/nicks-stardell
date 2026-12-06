# Stardell Electrical — Asset Generation, Existing Assets & Next-Session Handoff Manifest

**Last Updated:** 2026-12-06  
**Branch:** `redesign/stardell-brand-experience`  
**Important Rule:** Every asset in `public/brand/` and `public/images/` is self-hosted locally (zero external third-party hotlinks). Both Gemini-generated studio visuals and existing licensed repository stock photographs (`design-research/prototypes/assets/images/`) are representative service imagery only and must **not** be labelled as completed Stardell projects or real employees.

---

## 1. Brand Identity Suite (`public/brand/` & `public/favicon.svg`)

| Asset | File Path | Source / Provenance | Status |
|---|---|---|---|
| Symbol Exploration Sheet | Artifact `stardell_symbol_exploration_1796548526666.jpg` | Gemini image generation (`image-generator`), guided by `media_1796547846079_39b1240e.jpg` | Complete (used as geometric source) |
| Primary Horizontal Logo (Dark surface) | `public/brand/stardell-logo-primary-dark.svg` | Clean vector reconstruction of top-left exploration mark + typeset `STARDELL` / `ELECTRICAL` | Complete |
| Primary Horizontal Logo (Light surface) | `public/brand/stardell-logo-primary-light.svg` | Clean vector reconstruction + typeset wordmark in `#0B1B2B` / `#4A5563` | Complete |
| Primary Horizontal Logo (Monochrome) | `public/brand/stardell-logo-mono.svg` | Monochrome `#000000` vector reconstruction | Complete |
| Standalone Emblem (Light / Dark / Mono) | `public/brand/stardell-emblem-{light,dark,mono}.svg` | Standalone vector symbol (`100x100` viewBox) | Complete |
| Favicon | `public/favicon.svg` | Dark `#0B1B2B` rounded badge housing light vector emblem (`64x64`) | Complete |

---

## 2. Completed Bespoke Gemini Visuals (`public/images/`)

| Visual Role | Production Files & Sizes | Aspect Ratio | Status |
|---|---|---|---|
| **Homepage Hero (Desktop)** | `public/images/hero-hardware-desktop.webp` (`1600×900`), `hero-hardware-desktop-md.webp` (`960×540`), `hero-hardware-desktop.jpg` | `16:9` | **Complete (Gemini)** |
| **Homepage Hero (Mobile)** | `public/images/hero-hardware-mobile.webp` (`900×1200`), `hero-hardware-mobile.jpg` | `3:4` | **Complete (Gemini)** |
| **Residential Electrical** (`/`, `/services`, `/services/residential`) | `public/images/service-residential.webp` (`1400×1050`), `service-residential-md.webp` (`800×600`), `service-residential.jpg` | `4:3` | **Complete (Gemini)** |
| **Commercial & Light-Industrial** (`/`, `/services`, `/services/commercial`) | `public/images/service-commercial.webp` (`1400×1050`), `service-commercial-md.webp` (`800×600`), `service-commercial.jpg` | `4:3` | **Complete (Gemini)** |

---

## 3. Next-Session Handoff: Visuals Currently Bridged by Existing Repository Photos (Awaiting Custom Gemini Generation)

Because the image-generation model quota returned `HTTP 429 RESOURCE_EXHAUSTED` mid-session, the 5 remaining bespoke visual slots (plus 2 supporting gallery detail shots) are currently powered by the **existing licensed electrical photographs in `design-research/prototypes/assets/images/`**, optimized into `public/images/`.

**To complete the custom Gemini visual library in the next session:** generate each visual below using its prompt, convert/save over the exact target filenames in `public/images/` (`1200×900` `.webp`, `800×600` `-md.webp`, and `1200×900` `.jpg`), and zero code edits will be needed.

### Slot 1 — Maintenance & Fault Finding (`service-maintenance`)
- **Current Fallback Source:** `design-research/prototypes/assets/images/service-maintenance.jpg` (Pexels `11679114`)
- **Target Files to Overwrite:** `public/images/service-maintenance.webp` (`1200×900`), `service-maintenance-md.webp` (`800×600`), `service-maintenance.jpg` (`1200×900`)
- **Used On:** Homepage Customer Intent & Service Showcase, `/services`, `/services/maintenance`, `/quote`
- **Gemini Generation Prompt:**
  > *"Close-up editorial diagnostic photograph (4:3 horizontal) for electrical maintenance and fault finding: calibrated digital multimeter test probe making contact with a brass terminal inside a tidy modern DIN-rail electrical distribution board with clean colour-coded conductors and miniature circuit breakers. Shallow depth of field isolating the probe tip and neat copper wiring, warm-neutral studio lighting, photorealistic commercial photography. Strictly no text, no brand names, no logos, no watermarks."*

### Slot 2 — Compliance & Electrical Protection (`service-compliance`)
- **Current Fallback Source:** `design-research/prototypes/assets/images/service-compliance.jpg` (Pexels `5767595`)
- **Target Files to Overwrite:** `public/images/service-compliance.webp` (`1200×900`), `service-compliance-md.webp` (`800×600`), `service-compliance.jpg` (`1200×900`)
- **Used On:** Homepage Customer Intent & Service Showcase, `/services`, `/services/compliance`, `/quote`
- **Gemini Generation Prompt:**
  > *"Technical editorial macro photograph (4:3 horizontal) of professional electrical compliance testing and earthing protection detail: clean copper earth bar conductors, DIN-rail surge protection module, and test leads inside an orderly modern distribution enclosure. Studio directional light, photorealistic depth of field, zero fabricated seals, certificates, logos, or text."*

### Slot 3 — Solar & Backup Power Hardware (`service-solar-inverter`)
- **Current Fallback Source:** `design-research/prototypes/assets/images/hero-breakers.jpg` (Pexels `38171184`)
- **Target Files to Overwrite:** `public/images/service-solar-inverter.webp` (`1200×900`), `service-solar-inverter-md.webp` (`800×600`), `service-solar-inverter.jpg` (`1200×900`)
- **Used On:** `/services/solar-backup` morph carousel, `/services` morph carousel, `/services/maintenance` gallery
- **Gemini Generation Prompt:**
  > *"Clean studio architectural photograph (4:3 horizontal) of a brand-new modern wall-mounted hybrid solar inverter, sleek stacked lithium battery module, and tidy galvanized steel AC/DC isolator conduit mounted on a smooth matte warm stone wall (#EAE7DF tone). Diffused architectural daylight from upper left casting soft grounded shadows, minimalist industrial hardware aesthetic, strictly no text, brand logos, manufacturer markings, or watermarks."*

### Slot 4 — Rooftop Solar Installation (`service-solar-rooftop`)
- **Current Fallback Source:** `design-research/prototypes/assets/images/service-solar.jpg` (Pexels `17762230`)
- **Target Files to Overwrite:** `public/images/service-solar-rooftop.webp` (`1200×900`), `service-solar-rooftop-md.webp` (`800×600`), `service-solar-rooftop.jpg` (`1200×900`)
- **Used On:** Homepage Customer Intent & Service Showcase, `/services`, `/services/solar-backup`, `/quote`
- **Gemini Generation Prompt:**
  > *"Architectural daylight photograph (4:3 horizontal) of a contemporary South African suburban home with warm plastered limestone walls, dark charcoal tiled roof, and flush-mounted brand-new monocrystalline solar PV array cleanly integrated into the roofline at golden hour. Natural foliage and realistic architectural proportion, zero text, logos, or watermarks."*

### Slot 5 — Workmanship & Field Inspection (`craftsmanship-workshop`)
- **Current Fallback Source:** `design-research/prototypes/assets/images/hero-panel-macro.jpg` (Pexels `28942196`)
- **Target Files to Overwrite:** `public/images/craftsmanship-workshop.webp` (`1200×900`), `craftsmanship-workshop-md.webp` (`800×600`), `craftsmanship-workshop.jpg` (`1200×900`)
- **Used On:** `/about`, `/services` commercial/compliance galleries
- **Gemini Generation Prompt:**
  > *"Over-the-shoulder documentary installation photograph (4:3 horizontal) of an unbranded electrical technician in clean navy workwear inspecting a copper earthing clamp and orderly galvanized conduit beside a masonry wall using calibrated hand tools in soft natural daylight. Candid focus on hands and precision workmanship, no posed portrait, no logos, no text, and not depicting an identifiable actual employee."*

### Supporting Existing Repo Gallery Assets (Already Active)
- `public/images/detail-multimeter.{webp,jpg}` ← `design-research/prototypes/assets/images/detail-multimeter.jpg` (Pexels `5806812`)
- `public/images/detail-lighting.{webp,jpg}` ← `design-research/prototypes/assets/images/detail-lighting.jpg` (Pexels `1253128`)
