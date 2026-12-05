# Track E — Depth, Glass, Refraction & Motion Research

**Date:** 2026-12-06  
**Testbed:** [glass/test.html](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/glass/test.html)

---

## 1. Glass & Refraction Research Findings

### Sources Investigated
- **kube.io — "Liquid Glass in the Browser: Refraction with CSS and SVG"**: Uses SVG `<feImage>` + `<feDisplacementMap>` to bend pixels along a curved lens gradient map, topped with specular rim shadows.
- **Aave Labs — "Building Glass for the Web"** (`aave.com`): Demonstrates cross-browser refractive glass controls (sliders, switches) built via procedural displacement maps and specular overlays without WebGL.
- **Open-source Liquid Glass repos** (`rizroze/liquid-glass`, `deepika-builds/liquid-glass`, `Z1Code/glass-refraction`, React Bits `GlassSurface`): All rely on SVG `feDisplacementMap` + `backdrop-filter: url(#...)` in Chromium, falling back to plain `backdrop-filter: blur()` in Safari/Firefox because Safari and Firefox do not support SVG filter URLs inside `backdrop-filter`.
- **dev.to — "Liquid Glass on the Web: 6 Ways"**: Compares standard CSS `backdrop-filter`, SVG turbulence/displacement, pseudo-element specular rims, and solid fallback layers.

### Measured Browser Benchmark (`design-research/glass/test.html`)
We measured real frame timings via `requestAnimationFrame` over a continuously panning electrical panel photograph + SVG circuit lines:

| Environment / Condition | Measured Frame Time | Measured FPS | Visual & Contrast Observation | Evidence Screenshot |
|---|---|---|---|---|
| **Chromium Desktop (`1440×900`, active pan)** | `23.6 ms` (initial) / `16.6 ms` settled | `42–60 fps` | Card `02` (`feDisplacementMap` + `rgba(255,255,255,0.08)`) loses mid-card text legibility over silver terminal lugs; Card `01` (`rgba(11,27,43,0.56)` + `blur(20px)`) and Card `03` (`0.72–0.90` scrim) maintain crisp legibility | [E-glass-test-1440-hero.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/E/E-glass-test-1440-hero.png) |
| **Microsoft Edge Desktop (`1440×900`, Edg/158)** | `17.2 ms` | `58 fps` | Identical Chromium Blink compositor behaviour; SVG displacement + specular border renders cleanly | [E-glass-test-msedge-1440.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/E/E-glass-test-msedge-1440.png) |
| **Chromium Pixel-class Emulation (`412×915`)** | `16.7 ms` | `60 fps` | On desktop GPU-backed emulation, frame pacing holds 60 fps | [E-glass-test-412-pixel.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/E/E-glass-test-412-pixel.png) |
| **Chromium Pixel Emulation + 4x CPU Slowdown (CDP)** | `16.9 ms` (JS rAF thread) | `59 fps` | **Important limitation:** CDP `Emulation.setCPUThrottlingRate(4)` throttles the main JS thread but does **not** throttle the host desktop GPU rasterizer. Real mid-range Android devices (Snapdragon 6-series / Helio) suffer GPU fill-rate stalls when full-width `backdrop-filter: blur(20px)` overlaps moving imagery. *Physical Android testing: NOT VERIFIED.* | [E-glass-test-412-pixel-4xcpu.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/E/E-glass-test-412-pixel-4xcpu.png) |
| **Reduced Motion (`prefers-reduced-motion: reduce`)** | `16.9 ms` | `59 fps` | Pan transform locked to `none`; CSS transitions/animations clamped to `0.01ms` | [E-glass-test-1440-reduced-motion.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/E/E-glass-test-1440-reduced-motion.png) |
| **Simulated Low-Tier Fallback (`body.glass-fallback`)** | `17.2 ms` | `58 fps` | Disables `backdrop-filter` entirely and switches to `rgba(11,24,38,0.94)` high-contrast opaque dark slate — zero visual breakage, maximum WCAG AAA legibility | [E-glass-test-1440-fallback.png](file:///c:/Users/garah/Downloads/stardell-electrical/design-research/screens/E/E-glass-test-1440-fallback.png) |
| **WebKit & Firefox** | **NOT TESTED** | **NOT TESTED** | Firefox and WebKit browsers are not installed in this environment (documented in `not-verified.md`). Cross-engine compatibility relies on MDN / caniuse documentation: Safari & Firefox do **not** support `backdrop-filter: url(#svg-filter)` refraction. | — |

### Contrast Scrim Rule (Mandatory over Photography)
Never place white text over un-tinted frosted glass (`rgba(255,255,255,0.08)` + `blur`), as proven directly in Card `02` of `E-glass-test-1440-hero.png` where bright metal terminal lugs bleed through. Always pair translucent overlays over electrical/solar photography with a directional dark scrim (`linear-gradient(180deg, rgba(10,22,40,0.68), rgba(10,22,40,0.90))`) to guarantee >= 4.5:1 (AA) / >= 7:1 (AAA) contrast.

### Engine-Detection & Progressive-Enhancement Strategy
Do **not** rely solely on `@supports (backdrop-filter: blur(1px))` — low-end Android phones report `true` for `@supports` while dropping frames during scroll!
1. **Tier 0 (Reduced Transparency / Low-Tier Fallback):** Check `window.matchMedia('(prefers-reduced-transparency: reduce)').matches`, `navigator.hardwareConcurrency <= 4` combined with coarse pointer (`(pointer: coarse)`), or `navigator.connection?.saveData`. Apply solid `rgba(11, 24, 38, 0.94)` surfaces with 1px `rgba(255,255,255,0.16)` borders.
2. **Tier 1 (Standard Frosted Glass — Recommended Default):** Limit `backdrop-filter: blur(16px)` strictly to compact elements (sticky header bar, small hero metadata badges < 20% viewport area) where underlying photography is static.
3. **Tier 2 (Chromium Refraction Accent):** Treat `backdrop-filter: url(#liquid-refract)` purely as an optional enhancement on small non-critical UI pills; never depend on refraction for readability.

---

## 2. Motion Pattern Evaluation for Stardell

| Pattern | Source / Standard | Browser Support (per MDN/web.dev) | Trigger / Duration / Easing | Perf Cost | Reduced Motion Behaviour | Stardell Suitability |
|---|---|---|---|---|---|---|
| **Sticky Header Glass Transition** | CSS `backdrop-filter` + IntersectionObserver sentinel | Chromium, Safari 9+, Firefox 103+ | Scroll past hero (`220ms`, `cubic-bezier(0.22, 1, 0.36, 1)`) | Low (static nav bar) | Instant state switch (`0.01ms`) | **HIGH — Adopt.** Practical, architectural polish. |
| **Draw-on-Scroll SVG Circuit / Single-Line Diagram** | CSS `stroke-dashoffset` + `animation-timeline: view()` (with IntersectionObserver fallback) | `view()` in Chrome 115+, Safari 18+, Firefox 159+ (progressive fallback via IO) | Scroll entry (`700ms–900ms`, `ease-out`) | Very Low (GPU compositor/vector stroke) | Renders complete line immediately at `dashoffset: 0` | **HIGH — Adopt sparingly** on 1–2 dark technical compliance/earthing diagrams. |
| **Headline Mask Reveal** | CSS `clip-path: inset()` / `translateY` inside `overflow: hidden` | Universal | Page load (`520ms`, `cubic-bezier(0.16, 1, 0.3, 1)`) | Very Low (transform-only) | Appears immediately at `opacity: 1, transform: none` | **HIGH — Adopt** for hero headline entrance (replaces current infinite `viewportBreathe` wobble!). |
| **Hover Image-Swap Service Index** | Pure CSS opacity crossfade or React state swap on desktop `(hover: hover)` | Universal | Pointer hover (`240ms ease-out`) | Low (preloaded `<link rel="preload">` or small WebP thumbnails) | Instant swap (`0ms`) | **HIGH — Adopt** for the 5 core service families; stacks into accordion/cards on touch devices. |
| **Pre-Blurred Focus-Pull Transition** | Crossfade between 2 pre-blurred/sharp raster images (`opacity`) instead of animating `filter: blur()` | Universal | Scroll/hover (`350ms ease`) | Very Low (never animates live `blur()`) | Disabled; shows sharp frame | **MEDIUM** — useful for hero-to-content depth if authentic project photos exist. |
| **View Transitions API (SPA Route / Filter)** | `document.startViewTransition()` | Chrome 111+, Safari 18+, Firefox 144+ | Page/filter switch (`240ms`) | Low | Guarded with `if (!matchMedia('(prefers-reduced-motion: reduce)').matches)` | **MEDIUM-HIGH** — great for smooth Services category filtering & route changes. |
| **Hero Parallax Layers** | CSS `animation-timeline: scroll()` `translateY` | Chrome 115+, Safari 18+, Firefox 159+ | Scroll (`linear`) | Low if `transform`-only and subtle (`<= 40px`) | Disabled (`transform: none`) | **MEDIUM** — subtle depth only; never parallax text columns. |
| **Pinned Scroll Storytelling** | `position: sticky` + scroll progress | Universal | Scroll (`1.5–2.5vh` track) | Medium (can trap mobile scroll) | Unpins into normal stacked flow | **LOW-MEDIUM** — use only if Stardell supplies step-by-step installation photography (before/after DB board). |
| **Magnetic Buttons (`Magnet`)** | React Bits / pointer-move transform | Pointer devices only | Mousemove (`150ms`) | Low | Disabled on touch & reduced motion | **LOW** — feels playful/agency-like rather than grounded electrical engineering. |
| **Continuous Idle "Breathing" (`viewportBreathe` / `emblemFloat`)** | Currently in production `src/App.jsx` | Universal | Infinite `2.6s` / `5.5s` loops | Wastes battery & distracts readers | Currently **missing** reduced-motion guard in `src/App.jsx`! | **REJECT / REMOVE.** Infinite subtle scaling of entire content sections hurts readability and feels artificial. |
