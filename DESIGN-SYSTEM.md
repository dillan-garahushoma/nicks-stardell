# Stardell Electrical — Design System

## 1. Visual Language
**Centered cinematic + studio editorial + sculptural product presentation.**  
Alternates purposefully between Warm Limestone (`#F6F5F1`), Warm Stone (`#EAE7DF`), and Deep Navy (`#0B1B2B`) with organic curved section transitions and asymmetric masked imagery (`mask-organic-a`, `mask-organic-b`).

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
| Primary action blue | `--action-primary` / `bg-action` | `#0F4C81` |
| Action hover | `--action-hover` / `bg-action-hover` | `#0A365C` |
| Brand cobalt accent | `--accent-cobalt` / `text-cobalt` | `#002EE6` |
| Subtle border | `--border-subtle` / `border-hairline` | `#D6D2C7` |

## 3. Typography (`public/fonts/`)
Self-hosted SIL OFL-1.1 variable WOFF2 subsets:
- **Display:** `Space Grotesk` (`font-display`) — headlines and major editorial statements.
- **Interface & Body:** `Instrument Sans` (`font-sans`) — navigation, prose, buttons, forms.
- **Technical Notation:** `JetBrains Mono` (`font-mono`) — telephone numbers, schematic labels, reference codes.

## 4. Controls & Glass System (`src/components/ui/button.tsx`, `src/styles/globals.css`)
- **Light surfaces:** Solid `#0F4C81` rounded pills (`solidNavy`) or hairline outline pills (`outlineDark`).
- **Dark / photographic surfaces:** Solid `#F6F5F1` primary pills (`glass-pill-solid`) paired with restrained translucent `backdrop-filter: blur(14px)` glass pills (`glass-pill`, `rgba(255,255,255,0.11)` with `1px rgba(255,255,255,0.24)` rim) and opaque fallbacks under `prefers-reduced-transparency: reduce`.

## 5. Brand Identity (`public/brand/` & `src/components/brand/StardellLogo.tsx`)
- Reconstructed open architectural star/spark vector mark (`100×100` viewBox) paired with typeset `STARDELL` / `ELECTRICAL` lockup.
- Variants: primary dark/light horizontal SVGs, standalone dark/light/monochrome emblem SVGs, and `public/favicon.svg`.

## 6. Motion & Accessibility Rules
- **No decorative numbering** anywhere in user-facing UI or wizard progress.
- **No continuous idle loops** (`animate-pulse` removed from Timeline).
- **Reduced motion:** Respects `prefers-reduced-motion: reduce` across scroll reveals, SVG line drawing, and the `ServiceMorphShowcase` spring transition.
