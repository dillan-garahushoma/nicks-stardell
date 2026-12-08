# Stardell Electrical — Design System

## 1. Visual Language & Colour Architecture
**Centered cinematic + studio editorial + sculptural product presentation.**  
The colour system uses the Precision Navy & Warm Limestone foundation: **Deep Navy (`#0B1B2B` / `#07121E`)** and **Warm Limestone / White (`#F6F5F1` / `#FFFFFF`)**, anchored by **Primary Action Blue (`#0F4C81`)** and **Warm Stone (`#EAE7DF`)** for quiet surface separation.

## 2. Colour Tokens (`src/styles/tokens.css` & `tailwind.config.js`)

| Role | Token / Class | Hex |
|---|---|---|
| Warm primary canvas | `--bg-limestone` / `bg-limestone` | `#F6F5F1` |
| Crisp clean surface | `--bg-white` / `bg-white` | `#FFFFFF` |
| Warm stone surface | `--bg-stone` / `bg-stone` | `#EAE7DF` |
| Deep architectural navy | `--bg-navy` / `bg-navy` | `#0B1B2B` |
| Deepest hero slate | `--bg-navy-deep` / `bg-navy-deep` | `#07121E` |
| Primary ink | `--text-main` / `text-ink` | `#0F1C2A` |
| Supporting ink | `--text-muted` / `text-ink-muted` | `#4A5563` |
| Primary action blue | `--action-primary` / `bg-action` | `#0F4C81` (`hover #0A365C`) |
| Brand cobalt heritage | `--accent-cobalt` / `text-cobalt` | `#002EE6` |
| Subtle border | `--border-subtle` / `border-hairline` | `#D6D2C7` |

## 3. Typography (`public/fonts/`)
Self-hosted SIL OFL-1.1 variable WOFF2 subsets:
- **Display:** `Space Grotesk` (`font-display`) — headlines and major editorial statements (`clamp(1.95rem, 3.4vw, 2.9rem)` on interior heroes; `clamp(2.2rem, 4.2vw, 3.55rem)` on Homepage Hero).
- **Interface & Body:** `Instrument Sans` (`font-sans`) — navigation, prose, buttons, forms.
- **Technical Notation:** `JetBrains Mono` (`font-mono`) — telephone numbers, schematic labels, reference codes.

## 4. Controls & Glass System (`src/components/ui/button.tsx`, `src/styles/globals.css`)
- **Light surfaces:** Solid `#0F4C81` pills (`bg-action text-limestone hover:bg-action-hover`) with tactile hover lift & arrow glide (`btn-tactile`, `btn-arrow`), or hairline outline pills.
- **Dark / photographic surfaces:** Solid `#F6F5F1` primary pills (`glass-pill-solid`, `#0B1B2B` ink) paired with restrained translucent `backdrop-filter: blur(14px)` glass pills (`glass-pill`) and opaque fallbacks under `prefers-reduced-transparency: reduce`.

## 5. Brand Identity (`public/brand/` & `src/components/brand/StardellLogo.tsx`)
- Reconstructed open architectural star/spark vector mark (`100×100` viewBox) paired with typeset `STARDELL` / `ELECTRICAL` lockup.
- Variants: primary dark/light horizontal SVGs, standalone dark/light/monochrome emblem SVGs, and `public/favicon.svg`.
