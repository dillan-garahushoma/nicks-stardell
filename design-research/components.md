# Track D — Components, Navigation & Adaptive Quotation Research

**Date:** 2026-12-06  
**Baseline Compatibility Target:** React `^18.3.1`, Tailwind CSS `^3.4.15` (evaluated alongside React 19 / Tailwind v4 portability notes).

---

## 1. Open-Source Component Ecosystems Evaluated

Package metadata (`version`, `license`, `peerDependencies`, `dist.unpackedSize`) was queried directly from `registry.npmjs.org` on 2026-12-06; React Bits licensing was verified via `github.com/DavidHDev/react-bits` and `reactbits.dev`.

| Source / Library | Exact Repo / Source URL | Licence | React 18 & Tailwind 3.4 Compat | Dependencies & Payload | Accessibility & Mobile Behaviour | Implementation & Maintenance Risk | Recommendation for Stardell |
|---|---|---|---|---|---|---|---|
| **shadcn/ui** | `https://github.com/shadcn-ui/ui` | **MIT** | Full React 18 + Tailwind 3.4 support (`class-variance-authority@0.7.1`, `clsx@2.1.1`, `tailwind-merge@3.7.3`) | Modular copy-paste primitives + Radix primitives (`@radix-ui/react-dialog@1.3.2` 115 KB unpacked, `@radix-ui/react-tabs@1.2.2` 55 KB unpacked) | Strong WAI-ARIA keyboard nav, focus trapping, screen-reader announcements out of the box | **Low risk.** Owned in-repo; trivial upgrade path to React 19 / Tailwind v4 | **ADOPT** for Tabs, Dialogs/Modals, Select, Accordion, and Form scaffolding |
| **React Bits** (`GlassSurface`, `BlurText`, `SplitText`, `ScrollReveal`, `Magnet`, `GlareHover`, `MagnetLines`, `Folder`, `TrueFocus`, `AnimatedList`) | `https://github.com/DavidHDev/react-bits` | **MIT + Commons Clause** (free for client sites; cannot resell as competing UI kit) | React 18 compatible, though several text/motion components pull `gsap` or `motion` (`framer-motion`) | `motion@15.0.1` (1,074 KB unpacked) or `gsap@3.15.1` (6,127 KB unpacked; Standard "no charge" commercial-restriction licence if used for paid sites with multiple clients — verify GSAP terms!) | Text-splitting (`SplitText`, `BlurText`) can break screen-reader word grouping unless `aria-label` is placed on parent and split spans are `aria-hidden="true"` | **Medium risk.** `GlassSurface` uses Chromium-specific SVG displacement (`feDisplacementMap`) with CSS blur fallback; `Magnet` and `GlareHover` are pointer-only and dead on touchscreens | **SELECTIVE ONLY:** Use CSS-only or lightweight `motion` equivalents; reject `Folder`, `MagnetLines`, `TrueFocus` (decorative gimmicks) |
| **21st.dev** | `https://21st.dev/` | Mixed per component (typically MIT) | Mixed — newer registry entries target Tailwind v4 (`@theme`) and React 19 refs; requires manual adaptation for TW 3.4 | Varies widely per author (often pulls `framer-motion` + `lucide-react`) | Varies; many community snippets omit `aria-pressed`, `focus-visible`, and `prefers-reduced-motion` | **Medium-High risk.** Curated showcase quality varies; copy code carefully rather than `npx` installing blind | **INSPIRE ONLY** — audit individual patterns and rewrite cleanly |
| **Magic UI** | `https://github.com/magicuidesign/magicui` | **MIT** | React 18 + Tailwind 3.4 compatible (`motion` / `framer-motion`) | Heavy reliance on `motion` + CSS keyframes | Decorative shimmer/marquee beams need `prefers-reduced-motion` guards | **Medium risk.** Overuse creates instant "AI SaaS" signature | **REJECT** decorative beams/meteors; only lightweight reveal or bento grid structure if stripped of glow |
| **Aceternity UI** | `https://ui.aceternity.com/` | Custom free/pro licence (not pure MIT on Pro) | React 18 + Tailwind 3.4 | Heavy `framer-motion` + Three.js / WebGL in hero effects | Heavy GPU drain on mid-range mobile; several card effects trap touch scroll | **High risk** for electrical contractor mid-range Android users | **REJECT** 3D/WebGL/aurora components |
| **HyperUI** | `https://github.com/markmead/hyperui` | **MIT** | Pure Tailwind CSS (zero JS dependency; 100% TW 3.4 compatible) | **0 KB JS** | Semantic HTML forms, clean radio tiles, high contrast | **Very Low risk** | **ADOPT** structural inspiration for radio-tile selectors and responsive headers |

### Decorative WebGL / Three.js Ruling
- **Rejected:** Decorative Three.js / WebGL backgrounds, particle fields, and 3D globes add 150 KB–600 KB+ gzipped JS, trigger GPU memory spikes on mid-range Android devices common in South Africa, and provide zero trust or conversion value for electrical contracting enquiries.

---

## 2. Prototype Validation in `/design-research/scratch/component-experiments/`

We built and tested an isolated React `18.3.1` + Tailwind `3.4` prototype ([index.html](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/scratch/component-experiments/index.html)) in headless Chromium via `playwright-cli`:
- **Verified zero console errors**, zero horizontal overflow on mobile (`overflowX375: false`), and interactive state transitions across all 4 steps.
- **Evidence screenshots:**
  - Step 1 (Equal-weight 5-family discovery + Step 1): [D-quote-step1-1440.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/D/D-quote-step1-1440.png)
  - Step 2 (Solar & Backup Power selected — dynamically surfaces the *brand-new solar equipment only* policy banner and adapts option chips): [D-quote-step2-solar-1440.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/D/D-quote-step2-solar-1440.png)
  - Step 3 (Optional DB-board photo/PDF attachment + technical description): [D-quote-step3-1440.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/D/D-quote-step3-1440.png)
  - Step 4 & Confirmation (`aria-live="polite"` non-ecommerce summary): [D-quote-step4-1440.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/D/D-quote-step4-1440.png) | [D-quote-confirmed-1440.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/D/D-quote-confirmed-1440.png)
  - Mobile `375×812` with sticky 3-action bar (`Call` / `WhatsApp` / `Scope Quote`): [D-quote-step1-375.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/D/D-quote-step1-375.png)

---

## 3. Recommended Component Architecture for Stardell

1. **Logo-Left Utility Header:** Star-A mark + wordmark left; 4–5 concise navigation items (`Services`, `Projects` [when real photos exist], `Compliance & Safety`, `About`, `Contact`); right-aligned direct phone (`031 464 5099` with `whitespace-nowrap`) + primary `Request Quote` CTA.
2. **Equal-Weight 5-Family Service Selector:** Never bury Residential, Commercial, Maintenance, or Compliance beneath Solar. Present all 5 families in an interactive horizontal index or segmented switcher where clicking any family updates both service detail and pre-configures the quotation flow.
3. **Adaptive 4-Step Quotation Engine (No Ecommerce Mechanics):**
   - **No pricing carts, "Add to Quote" quantity steppers, or SKU checkouts.**
   - **Step 1:** Service family tile (`Residential`, `Commercial`, `Maintenance & Fault Finding`, `Compliance & CoC`, `Solar & Backup Power`).
   - **Step 2:** Branching fields tailored to the chosen family (e.g., CoC asks *Property Transfer vs Insurance* and *Property Type*; Solar displays the **new equipment only** policy explicitly; Maintenance surfaces the direct phone number `031 464 5099` for urgent faults).
   - **Step 3:** Optional photo upload (`accept="image/*,.pdf"`) for DB board / site photos + brief description.
   - **Step 4:** Name, phone/WhatsApp, email, preferred reply channel (`Phone Call`, `WhatsApp`, `Email`), paired with a sticky **Job Scope Summary** panel on desktop (`lg:col-span-4`).
4. **Sticky Mobile Contact Bar (`< 768px`):** Three equal-priority taps (`Call 031 464 5099`, `WhatsApp`, `Scope Quote`) anchored safely above mobile browser chrome with `pb-24` clearance on `<main>`.
5. **Credential Display Pattern:** Because Master Electrical Licence numbers, ECA(SA) member IDs, and ELPA certification IDs are currently **NOT VERIFIED**, design the credential strip to accommodate verifiable registration numbers/links once supplied by Stardell — never fake badge counts or unverifiable star ratings.
