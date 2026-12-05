# Track F — Visual Assets, Technical Illustration & Photography Direction

**Date:** 2026-12-06  
**Visual Evidence Board:** [F-assets-board-1440.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/F/F-assets-board-1440.png) (generated from [track-f-assets.html](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/scratch/track-f-assets.html))

---

## 1. Icon Library Evaluation & Licensing

| Library | Licence | Grid & Default Stroke | Weight Variants | Electrical Technical Subject Coverage | Verdict for Stardell |
|---|---|---|---|---|---|
| **Phosphor Icons** (`phosphoricons.com`) | **MIT** | `256×256` coordinate grid | 6 native weights (`thin`, `light`, `regular`, `bold`, `fill`, `duotone`) | Strong coverage across power, lightning, plug, shield, house, building, wrench, solar/sun, battery, gauge, file-check | **PRIMARY RECOMMENDATION** — `Regular` (1.5px optical equivalent) for UI nav + `Light`/`Duotone` for technical service matrices gives unmatched weight consistency without mixing families |
| **Tabler Icons** (`tabler.io/icons`) | **MIT** | `24×24` grid, `2px` default (configurable `1.5px` / `1px`) | 6,000+ icons (`outline` + `filled`) | Broadest technical coverage (circuit-switch, solar-panel, battery-charging, bolt, certificate, multimeter/gauge, building-factory) | **STRONG ALTERNATIVE** — largest coverage of literal industrial/electrical symbols at `stroke={1.5}` |
| **Lucide** (`lucide.dev`, currently in `package.json`) | **ISC** | `24×24` grid, `2px` default (`strokeWidth` customizable, `nonScalingStroke` option) | Single outline style | Good general UI (`Zap`, `ShieldCheck`, `Wrench`, `Home`, `Building2`, `FileText`), but lacks dedicated DB-board, changeover switch, surge arrestor, and earthing rod symbols | **ACCEPTABLE IF CONSTRAINED** — keep only for UI controls if staying lean, and set `strokeWidth={1.5}` globally |
| **Iconoir** (`iconoir.com`) | **MIT** | `24×24` grid, `1.5px` default | Outline + selected Solid | Very crisp refined UI feel, narrower electrical/industrial catalogue | **SECONDARY** — better for editorial UI than switchgear |
| **Heroicons** (`heroicons.com`) | **MIT** | `24×24` outline (`1.5px`) / `20×20` solid | 3 styles, ~300 icons | Too small a set for specialized electrical/solar engineering | **INSUFFICIENT** |
| **SVG Repo** (`svgrepo.com`) | **Mixed** (CC0, CC-BY, SVG Repo Licence) | Heterogeneous grids & stroke weights | Aggregator | Individual symbols vary wildly in corner radius and stroke thickness | **REJECT FOR UI SYSTEM** — mixing inconsistent strokes degrades craft |
| **Icons8** (`icons8.com`) | **Free w/ attribution link** or Paid | Varies per pack | Many styles | Commercial use without attribution requires paid tier | **REJECT** — MIT/ISC libraries eliminate attribution clutter |

### Assessment Across the 16 Required Electrical Technical Subjects
Using **Phosphor** (or **Tabler** at `1.5px`) covers UI navigation icons, while **bespoke 1.5px single-weight architectural SVG schematics** (shown in `F-assets-board-1440.png`) must supply the specialist engineering subjects where generic UI icon sets fall short:
1. **Residential wiring** -> UI icon (`HouseLine`) + schematic wiring-branch diagram
2. **Electrical distribution boards** -> Custom SVG DIN-rail enclosure schematic (never a generic server rack icon!)
3. **Circuit breakers** -> Custom IEC/SANS single-pole & three-pole breaker symbol
4. **Earth leakage protection** -> Custom RCD/ELCB differential trip schematic + `ShieldCheck`
5. **Electrical testing** -> `Gauge` / multimeter probe illustration
6. **Lighting systems** -> `LightbulbFilament` / architectural downlight beam diagram
7. **Solar panels** -> `SolarPanel` (Tabler) / `SunHorizon` + schematic PV string (strictly annotated *New Equipment Only*)
8. **Inverters** -> Custom DC-to-AC sine-wave conversion block (`Schematic 02` in `F-assets-board-1440.png`)
9. **Generators** -> Custom rotary/alternator + automatic changeover switch (ATS) schematic
10. **Earthing systems** -> Standard IEC `⏚` earth electrode symbol (`Schematic 03` in `F-assets-board-1440.png`)
11. **Lightning protection** -> Air-termination down-conductor + surge arrestor path (`Schematic 03`)
12. **Commercial buildings** -> `Buildings` (Phosphor)
13. **Industrial switchgear** -> Custom three-phase busbar & isolator schematic
14. **Cables and conduits** -> Custom cross-section / armoured cable conduit diagram
15. **Electrical safety equipment** -> `HardHat` / `ShieldWarning` / insulated test gear
16. **Electrical documentation & certification** -> `Certificate` / `FileCheck`

---

## 2. Technical Illustration vs. Photography: When Each Wins

- **Use Technical Line Diagrams & Schematics when:**
  - Explaining *invisible* electrical safety systems (earthing resistance `< 10 Ω`, surge arrestor path to earth, RCD tripping logic, generator changeover isolation, CoC inspection checkpoints).
  - Creating background architectural structure on dark navy/obsidian bands (`1.5px` `#38BDF8` / `#93C5FD` vector lines on `#0B1B2B`) — replacing the current noisy tiled `.blueprint-surface` in `src/index.css`!
- **Use Real Photography when:**
  - Proving workmanship quality (neat DIN-rail wiring, labelled breakers, clean conduit bends, weatherproof exterior fittings).
  - Grounding Stardell in real KwaZulu-Natal residential and commercial environments.
- **Avoid:** unDraw-style cartoon flat illustrations (instant "cheap SaaS" look) and busy Haikei blobs/auroras. Subtle CSS/SVG micro-grain (`opacity <= 0.03`) is acceptable on flat dark/stone surfaces to add tactile depth, whereas SVGBackgrounds/Hero Patterns repeating tiles should be avoided.

---

## 3. Verified Photography Reference Sets (10 Sets — Pexels Licence)

All 10 URLs below returned `HTTP 200 image/jpeg` on 2026-12-06 and were visually verified on [F-assets-board-1440.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/F/F-assets-board-1440.png). (Note: two candidate IDs `3862372` and `4398185` were rejected after visual inspection revealed off-subject CAD desk and sunset scenery.) **Note:** Stock references are for layout prototyping only — Stardell must replace them with authentic Queensburgh/KZN job photography prior to launch (never present stock photos as completed Stardell projects).

| # | Subject Category | Source & Verified URL | File Weight (`w=1000` / `w=1400`) | Licence | Placement Notes |
|---|---|---|---|---|---|
| 1 | **Macro electrical component / control panel** | `https://images.pexels.com/photos/28942196/pexels-photo-28942196/free-photo-of-detailed-interior-of-an-electrical-control-panel.jpeg?auto=compress&cs=tinysrgb&w=1600` | `314,080 B` (`w=1600`) | Pexels Free Licence (Commercial use OK, no attribution required) | High-density detail; works well as dark-scrimmed hero depth or Track E glass backdrop |
| 2 | **Distribution board / circuit breakers** | `https://images.pexels.com/photos/38171184/pexels-photo-38171184/free-photo-of-close-up-of-electrical-circuit-breakers-panel.jpeg?auto=compress&cs=tinysrgb&w=1400` | `187,373 B` (`w=1400`) | Pexels Free Licence | Clean DIN-rail close-up for DB Board Upgrades & Repairs |
| 3 | **Residential electrical installation** | `https://images.pexels.com/photos/5691642/pexels-photo-5691642.jpeg?auto=compress&cs=tinysrgb&w=1400` | `242,266 B` (`w=1400`) | Pexels Free Licence | Residential wiring / socket fitting context |
| 4 | **Electrical testing & CoC inspection** | `https://images.pexels.com/photos/5767595/pexels-photo-5767595.jpeg?auto=compress&cs=tinysrgb&w=1400` | `257,462 B` (`w=1400`) | Pexels Free Licence | Compliance inspection & safety verification |
| 5 | **Fault finding & panel tools** | `https://images.pexels.com/photos/11679114/pexels-photo-11679114.jpeg?auto=compress&cs=tinysrgb&w=1400` | `159,098 B` (`w=1400`) | Pexels Free Licence | Maintenance & troubleshooting card |
| 6 | **Solar & inverter roof installation** | `https://images.pexels.com/photos/17762230/pexels-photo-17762230/free-photo-of-solar-panels-on-house-roof.jpeg?auto=compress&cs=tinysrgb&w=1400` | `141,881 B` (`w=1400`) | Pexels Free Licence | Tiled roof PV array visually compatible with KZN residential architecture |
| 7 | **Commercial electrical / conduit** | `https://images.pexels.com/photos/14129563/pexels-photo-14129563.jpeg?auto=compress&cs=tinysrgb&w=1400` | `83,841 B` (`w=1400`) | Pexels Free Licence | Clean exposed conduit & commercial lighting ceiling |
| 8 | **Architectural & security lighting** | `https://images.pexels.com/photos/1253128/pexels-photo-1253128.jpeg?auto=compress&cs=tinysrgb&w=1400` | `52,993 B` (`w=1400`) | Pexels Free Licence | Warm architectural illumination |
| 9 | **Digital multimeter precision test** | `https://images.pexels.com/photos/5806812/pexels-photo-5806812.jpeg?auto=compress&cs=tinysrgb&w=1000` | `106,515 B` (`w=1000`) | Pexels Free Licence | Technical diagnostic macro for CoC & Fault Finding |
| 10 | **Multimeter & breakers still life** | `https://images.pexels.com/photos/4398314/pexels-photo-4398314.jpeg?auto=compress&cs=tinysrgb&w=1000` | `99,968 B` (`w=1000`) | Pexels Free Licence | Tooling & protection detail |

**Audit warning on current `src/App.jsx` imagery:** Lines 209, 219, and 229 of `src/App.jsx` currently link to unverified third-party URLs (`ireland.apollo.olxcdn.com`, `hga.com` airport interior, `earthcoreminerals.in` thumbnail) that lack confirmed licensing and visual coherence. All three must be replaced before production.

---

## 4. Five Candidate Image-Generation Prompt Styles (Future Concept Art / Art Direction)

> **Strict rule:** Any image generated from these prompts must be labelled **`REPRESENTATIVE — NOT AN ACTUAL STARDELL PROJECT`** and never presented as completed company work.

1. **Style 01 — Editorial Industrial Photography (Homepage Hero / Commercial Division)**
   - **Subject:** Commercial three-phase main distribution panel with colour-coded copper busbars, clean DIN-rail breakers, and neat trunking inside a modern brick-and-concrete workshop.
   - **Camera / Lens:** 35mm architectural tilt-shift lens, tripod-mounted, eye-level slight three-quarter angle.
   - **Lighting:** Cool overcast daylight from high factory clerestory windows balanced with warm directional tungsten work light on copper terminals.
   - **Framing & DOF:** Wide horizontal 16:9 frame with darker negative space on the left third for display typography; `f/5.6` keeping front breakers razor-sharp and deep bay softly falling off.
   - **Colour Treatment & Style:** Muted mineral charcoal, desaturated steel blues, natural warm copper accents; crisp editorial magazine contrast (zero neon cyan glows).
   - **Architectural Environment & Placement:** Light-industrial South African workshop bay; Homepage Hero or Commercial Electrical landing header.

2. **Style 02 — Technical Macro Photography (CoC Testing & Fault Finding)**
   - **Subject:** Extreme close-up of a calibrated digital multifunction electrical tester probe contacting a brass earth bar and neatly ferruled DIN-rail terminal block.
   - **Camera / Lens:** 90mm macro lens, `f/4`, shallow surgical focus plane isolating the probe tip and laser-printed circuit label.
   - **Lighting:** Soft overhead diffused studio strip light casting clean specular edges on brushed metal and matte polymer breaker housings.
   - **Framing:** Tight 4:3 composition with clear diagonal cable geometry leading toward the probe contact point.
   - **Colour Treatment & Style:** High-clarity cool slate neutrals with restrained amber/red probe accent; authentic hardware macro photography.
   - **Architectural Environment & Placement:** Interior of a residential/commercial distribution enclosure; Compliance (CoC) & Maintenance section dividers.

3. **Style 03 — Architectural Daylight Photography (Residential & New Solar Integration)**
   - **Subject:** Contemporary KwaZulu-Natal coastal-suburban home with plastered limestone walls, dark charcoal roof tiles, flush-mounted monocrystalline new solar array, and subtle architectural soffit downlights at late golden hour.
   - **Camera / Lens:** 24mm perspective-corrected architectural wide lens, `f/8` deep focus.
   - **Lighting:** Subtropical late-afternoon golden sun skimming textured plaster, balanced with warm 3000K architectural downlights under the eaves.
   - **Framing:** Balanced architectural elevation showing roof array cleanly integrated into roofline alongside tidy exterior conduit drop.
   - **Colour Treatment & Style:** Warm limestone whites, deep slate shadows, natural KZN foliage greens (never hyper-saturated HDR).
   - **Architectural Environment & Placement:** Queensburgh/Kloof/Umhlanga residential architecture; Solar & Residential Electrical showcase.

4. **Style 04 — Premium Product Still Life (New Backup Power & Protection Hardware)**
   - **Subject:** Brand-new wall-mounted hybrid inverter, lithium battery module, and tidy surface-mounted AC/DC isolator boxes installed with laser-straight galvanized conduit on a smooth matte stone garage wall.
   - **Camera / Lens:** 50mm normal prime lens, straight-on orthographic architectural elevation, `f/7.1` edge-to-edge sharpness.
   - **Lighting:** Clean diffused architectural skylight from upper left creating soft, realistic wall shadows without harsh flash glare.
   - **Framing:** Symmetrical 4:5 vertical or 1:1 square product composition centered with generous clean wall margin.
   - **Colour Treatment & Style:** Minimalist industrial hardware aesthetic (inspired by Teenage Engineering / Victron technical sheets); neutral stone, anodized matte grey, crisp white casings.
   - **Architectural Environment & Placement:** Clean plastered utility wall; Backup Power & Inverter service page.

5. **Style 05 — Documentary Installation Photography (Earthing, Lightning & Field Craftsmanship)**
   - **Subject:** Over-the-shoulder documentary frame of a qualified electrician in clean navy workwear (unbranded, no cheesy stock hard-hat grin) tightening a copper earth-rod clamp and inspection pit connection beside an external masonry wall.
   - **Camera / Lens:** 50mm documentary prime, `f/2.8` natural depth separating hands, torque wrench, and copper earth bar from muted outdoor background.
   - **Lighting:** Natural overcast outdoor daylight; zero artificial strobe.
   - **Framing:** Candid 3:2 reportage framing focused on hands, calibrated tooling, and clean workmanship rather than posed portraits.
   - **Colour Treatment & Style:** Film-like tonal restraint, warm natural earth and copper tones, subtle shadow contrast.
   - **Architectural Environment & Placement:** Outdoor South African masonry perimeter wall; About Us & Earthing/Lightning Protection sections.
