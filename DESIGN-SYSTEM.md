# Stardell Electrical — Design System

## 1. Visual Language & 60 / 30 / 10 Triadic Colour Architecture
**Centered cinematic + studio editorial + sculptural product presentation.**  
The colour system pairs two harmonious core foundations — **Deep Navy (`#0B1B2B`)** and **Warm Limestone / White (`#F6F5F1` / `#FFFFFF`)** — with a deliberate third **"odd one out" signal accent** (**Electric Copper-Amber `#C84E17` / `#F27830`**) reserved strictly for focal user attention, primary conversion CTAs, active workflow states, and key highlights.

## 2. Colour Tokens (`src/styles/tokens.css` & `tailwind.config.js`)

| Role | Token / Class | Hex | Contrast Notes |
|---|---|---|---|
| Warm primary canvas (60%) | `--bg-limestone` / `bg-limestone` | `#F6F5F1` | Light editorial canvas |
| Crisp clean surface | `--bg-white` / `bg-white` | `#FFFFFF` | Forms, light morph face |
| Warm stone surface (30%) | `--bg-stone` / `bg-stone` | `#EAE7DF` | Quiet separation |
| Deep architectural navy (60%) | `--bg-navy` / `bg-navy` | `#0B1B2B` | Dark studio & schematic bands |
| Deepest hero slate | `--bg-navy-deep` / `bg-navy-deep` | `#07121E` | Hero & overlays |
| Primary ink | `--text-main` / `text-ink` | `#0F1C2A` | Body & display on light |
| Supporting ink | `--text-muted` / `text-ink-muted` | `#4A5563` | Muted prose |
| Secondary navy action | `--action-primary` / `bg-action` | `#0F4C81` | Supporting buttons |
| **3rd Signal Accent (Light surfaces, 10%)** | `--signal-accent` / `bg-signal` / `text-signal` | `#C84E17` (`hover #A83E0E`) | `4.61:1` with `#FFFFFF` text |
| **3rd Signal Accent (Dark surfaces, 10%)** | `--signal-bright` / `bg-signal-bright` / `text-signal-bright` | `#F27830` (`hover #FF8942`) | `6.22:1` with `#0B1B2B` ink |
| Brand cobalt heritage | `--accent-cobalt` / `text-cobalt` | `#002EE6` | Reserved minimal reference |
| Subtle border | `--border-subtle` / `border-hairline` | `#D6D2C7` | Hairlines & rules |

## 3. Typography (`public/fonts/`)
Self-hosted SIL OFL-1.1 variable WOFF2 subsets:
- **Display:** `Space Grotesk` (`font-display`) — restrained, proportioned editorial headlines (`clamp(1.95rem, 3.4vw, 2.9rem)` on interior heroes; `clamp(2.15rem, 4.3vw, 3.6rem)` on Homepage Hero).
- **Interface & Body:** `Instrument Sans` (`font-sans`) — navigation, prose, buttons, forms.
- **Technical Notation:** `JetBrains Mono` (`font-mono`) — telephone numbers, schematic labels, reference codes.

## 4. Controls & Glass System (`src/components/ui/button.tsx`, `src/styles/globals.css`)
- **Primary attention CTAs:** Solid `#C84E17` pills on light surfaces (`#FFFFFF` text) and `#F27830` pills on dark surfaces (`#0B1B2B` text).
- **Secondary / glass pills:** Restrained `backdrop-filter: blur(14px)` glass pills (`glass-pill`) on dark photography with opaque fallbacks under `prefers-reduced-transparency: reduce`.

## 5. Brand Identity (`public/brand/` & `src/components/brand/StardellLogo.tsx`)
- Reconstructed open architectural star/spark vector mark (`100×100` viewBox) paired with typeset `STARDELL` / `ELECTRICAL` lockup.
- Variants: primary dark/light horizontal SVGs, standalone dark/light/monochrome emblem SVGs, and `public/favicon.svg`.
