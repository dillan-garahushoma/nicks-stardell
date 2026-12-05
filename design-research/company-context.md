# Stardell Electrical — Existing Business & Technical Context

**Date compiled:** 2026-12-05  
**Source:** Complete inspection of the repository at `c:\Users\garah\Downloads\stardell-electrical` (`README.md`, `package.json`, `index.html`, `vite.config.js`, `tailwind.config.js`, `postcss.config.js`, `src/main.jsx`, `src/index.css`, `src/App.jsx`, `public/favicon.svg`, `public/eca.png`, `public/elpa-email-logo.jpg`).

> **Scope note:** There is no standalone company PRD or verified business specification in this repository. All information below is strictly categorised by what is observable in code versus what is claimed in website copy versus what requires external or client verification.

---

## 1. Facts Explicitly Present in the Repository

### Technical Stack & Architecture
- **Package name / version:** `stardell-electrical-demo`, v1.0.0 (`package.json`).
- **Framework & libraries:** React `^18.3.1`, ReactDOM `^18.3.1`, Vite `^5.4.11`, Tailwind CSS `^3.4.15`, PostCSS `^8.4.49`, Autoprefixer `^10.4.20`, Lucide React `^0.460.0` (`package.json`).
- **Application structure:** Single-file UI concentrated in `src/App.jsx` (1,633 lines) mounted via `src/main.jsx`.
- **Navigation model:** React `useState` state-based view switching (`activePage`: `'home' | 'about' | 'services' | 'faqs' | 'contact'`). There is no URL routing library (e.g., `react-router-dom`) and no URL-based deep linking.
- **Typography:** Google Fonts `Barlow` (weights 400, 500, 600, 700, 800, 900) imported via `@import` in `src/index.css` and applied globally to `body, button, input, textarea, select`.
- **Current colour tokens observed in `src/App.jsx` & `src/index.css`:**
  - Deep Navy: `#10263D`
  - Electrical Blue: `#123B63`
  - Cobalt (SVG emblem fill): `#002EE6` (with stroke `#02083D` in `public/favicon.svg` and `#10263D` in `StardellEmblemSvg` in `src/App.jsx`)
  - Steel Blue: `#52728C`
  - Pale Blue Surface / Border: `#EAF1F6`, `#D6E2EC`, `#AFC3D4`
  - Supporting Neutrals & Accents: `#FFFFFF`, `#FBFDFF`, Tailwind `slate-50` through `slate-900`, `emerald-50/100/500/600/700`, `blue-800/900`.
- **Visual motifs:**
  - Custom `.blueprint-surface`, `.blueprint-surface--compliance`, and `.blueprint-panel` CSS classes in `src/index.css` using grid gradients and an inline SVG circuit-trace pattern (`#52728C` stroke at 0.34 opacity).
  - Star-"A" SVG emblem (`public/favicon.svg` and `StardellEmblemSvg` in `src/App.jsx`; also dynamically injected as a data-URI favicon in `useEffect`).
  - Motion effects in `src/App.jsx`: `ViewportBreatheSection` (IntersectionObserver scale/opacity/translate transition + continuous `viewportBreathe` 5.5s keyframe), `emblemFloat`, and `pulseGlowRing` (no `prefers-reduced-motion` handling present).
- **Forms:** Two quotation request forms exist (one on the `home` view, one on `contact` view). Both call `handleQuoteSubmit(e)` which sets `quoteSubmitted = true` in local React state. Neither transmits data to an API, email server, or CRM; the confirmation copy explicitly notes it is a demo form (`"This demo form does not transmit submissions; the live website will need an email or backend integration to deliver requests to Stardell."`).
- **External media & assets in `src/` and `public/`:**
  - `public/favicon.svg`: 473 bytes, Star-"A" polygon + path SVG.
  - `public/eca.png`: 29,678 bytes, ECA(SA) logo ("HOME OF ECA ELECTRICAL CONTRACTORS' ASSOCIATION (SA) YOUR TRUSTED ELECTRICAL CONTRACTORS").
  - `public/elpa-email-logo.jpg`: 76,088 bytes, ELPA logo ("ELPA EARTHING AND LIGHTNING PROTECTION ASSOCIATION").
  - External third-party image URLs hardcoded in `src/App.jsx` (`SERVICES_DATA` and hero/about sections): Pexels URLs, Webflow CDN (`cdn.prod.website-files.com`), OLX Poland CDN (`ireland.apollo.olxcdn.com`), HGA (`hga.com`), and Earthcore Minerals (`earthcoreminerals.in`). None of these are local project photographs.
- **Social media icons in footer:** Instagram, Facebook, and Twitter icons are rendered as `<span>` elements with `aria-disabled="true"` and no outbound links (`src/App.jsx:1495-1511`).

---

## 2. Statements Currently Made by the Website

### Identity & Contact
- **Business name:** Stardell Electrical.
- **Telephone:** `031 464 5099` (also formatted as `tel:0314645099`).
- **Email:** `info@stardell.co.za`.
- **WhatsApp:** `https://wa.me/27314645099?text=Hi%20Stardell%20Electrical%2C%20I%20would%20like%20to%20request%20a%20quote%20for%20electrical%20work.`
- **Operating hours:** `Mon – Fri: 07:30 – 17:00` (`src/App.jsx:1276`).
- **Location text (inconsistent strings across views):**
  - Top bar & About & Contact: `Factory 2, Factory 2, 59 Carrick Road, Queensburgh Malvern, 4092 Malvern, 4092 — ABOVE TOMS HARDWARE`
  - About card: `Factory 2, 59 Carrick Road, Queensburgh Malvern, 4092 / Malvern`
  - Home map & Footer: `Factory 2, 59 Carrick Road, Queensburgh, Malvern, 4092` (`Above Toms Hardware`).

### Customer Groups Mentioned
- Homeowners and residential property owners (houses, townhouses, apartments).
- Property buyers, sellers, and insurers requiring Electrical Certificates of Compliance (COC).
- Landlords and property managers.
- Commercial and light-industrial clients (shops, offices, workshops, business premises).

### Service Catalogue (10 entries in `SERVICES_DATA`)
1. **Residential:**
   - `Home Wiring & Rewiring` (new-build wiring, partial/full rewiring, plug points, stove/geyser circuits, earth leakage & surge upgrades).
   - `Indoor, Outdoor & Security Lighting` (LED downlights, day-night perimeter floodlights, garden lighting, motion sensors, weatherproof exterior wiring).
2. **Maintenance:**
   - `DB Board Upgrades & Repairs` (DIN-rail replacements, breaker upgrades, earth leakage troubleshooting, circuit schedules, surge arrestors).
   - `Fault Finding & Electrical Repairs` (short-circuit & open-neutral tracing, geyser thermostat/element checks, damaged sockets/switches/isolators).
3. **Compliance:**
   - `Electrical Certificates of Compliance (COC)` (pre-sale & transfer inspections, earth continuity & insulation resistance testing, remedial repairs).
4. **Commercial:**
   - `Commercial & Light Industrial Maintenance` (office & retail lighting/power distribution, preventative checks, three-phase & workshop power maintenance).
5. **Solar (with explicit operating restriction):**
   - `New Solar Equipment Installation` — **Explicit restriction stated in code (`src/App.jsx:198,201`):** *"The service is limited to brand-new equipment; pre-owned and second-hand solar equipment is not installed."*
6. **Backup Power:**
   - `Inverter Installation` (new inverter system installation, electrical integration, site-specific backup setup).
   - `Generator Installation` (generator installation, electrical integration, changeover arrangements).
7. **Lightning Protection:**
   - `Earthing & Lightning Protection` (lightning protection system installation, earthing system installation, inspection and certification).

### Credentials & Affiliations Stated
- **Master Electrical Licence:** Website claims Stardell Electrical holds a Master Electrical Licence (`src/App.jsx:623-624, 901-904`).
- **Industry affiliations:** Website displays logos and outbound links for **ECA(SA)** (`https://ecasa.co.za/`) and **ELPA** (`https://elpasa.org.za/`).

---

## 3. Claims Requiring External Verification

| Claim in Current Code | Status | Why Verification Is Required |
|---|---|---|
| **Master Electrical Licence** | **NOT VERIFIED** | No licence number, Master Installation Electrician (MIE) registration number, Department of Employment and Labour (DoEL) registration, or certificate document exists in the repo. |
| **ECA(SA) Membership** | **NOT VERIFIED** | Presence of `/public/eca.png` and link to `ecasa.co.za` is not proof of current, active membership or member number. |
| **ELPA Membership / Accreditation** | **NOT VERIFIED** | Presence of `/public/elpa-email-logo.jpg` and link to `elpasa.org.za` is not proof of current, active membership or certified installer status. |
| **Physical Address & Postcode (`4092`, `Factory 2, 59 Carrick Road`)** | **NOT VERIFIED** | Duplicated strings appear in `src/App.jsx` (`Factory 2, Factory 2... Queensburgh Malvern, 4092 Malvern, 4092`). Exact street unit, suburb boundary (Queensburgh / Malvern / Escombe), landmark ("Above Toms Hardware"), and postal code need verification. |
| **WhatsApp Number (`+27 31 464 5099`)** | **NOT VERIFIED** | The WhatsApp link uses the landline `031 464 5099` (`27314645099`). Landlines often do not support WhatsApp unless registered as WhatsApp Business; needs confirmation whether WhatsApp runs on `031 464 5099` or a mobile number. |
| **SANS 10142-1 / Lightning Protection Certification Authority** | **NOT VERIFIED** | Copy references SANS compliance and lightning protection certification, but specific accreditation scopes are not documented. |
| **Service Area ("Greater KZN")** | **NOT VERIFIED** | Copy alternates between Queensburgh/Malvern/Cavendish and "greater KZN" / "across KZN". Actual call-out radius and travel-fee boundaries are unknown. |

---

## 4. Assumptions Requiring Confirmation from Stardell

1. **Brand identity ownership:** Is the Star-"A" SVG (`public/favicon.svg`) the official primary company logo, or does a higher-resolution wordmark/lockup exist outside the repository?
2. **Primary revenue & lead priority:** Does Stardell want Solar/Backup Power/Lightning Protection weighted above residential/maintenance/COC work (as the current homepage "Priority installation services" grid implies), or equal weighting across all five service families?
3. **Equipment supply vs. installation-only:** Does Stardell supply new solar/inverter/generator hardware as part of turnkey quotes, or install client-supplied *new* hardware only, or both? (Must be confirmed before advertising supply).
4. **Operating hours & emergency call-outs:** Are hours strictly Mon–Fri 07:30–17:00, or is there after-hours/weekend emergency call-out availability?
5. **Quote intake workflow:** Where should submitted forms route (SMTP to `info@stardell.co.za`, serverless endpoint, CRM, or WhatsApp handoff)?
6. **Photography availability:** Does Stardell have authentic photographs of their team, vehicles, completed DB boards, solar/inverter installations, or commercial sites?

---

## 5. Information Missing from the Repository

The following items are **NOT VERIFIED** and must **not** be invented in design or copy:
- Years in operation / founding year: **NOT VERIFIED**
- Number of completed projects or clients served: **NOT VERIFIED**
- Team / staff size and electrician qualifications/names: **NOT VERIFIED**
- Verified customer testimonials, case studies, or Google review ratings: **NOT VERIFIED**
- Emergency / 24-7 availability or response-time SLA guarantees: **NOT VERIFIED**
- Approved equipment brands, manufacturer partnerships, or warranty terms: **NOT VERIFIED**
- Company registration number (CIPC) or VAT number: **NOT VERIFIED**
- Active social media profile URLs (Instagram, Facebook, Twitter/X are currently disabled placeholders): **NOT VERIFIED**
- Authentic project portfolio photography (all current photos are external stock/third-party URLs, including an unrelated OLX Poland image and an airport photo from HGA): **NOT VERIFIED**
- Pricing, call-out fees, or COC inspection pricing structures: **NOT VERIFIED**
