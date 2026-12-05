# Not Verified & Unresolved Items Log

**Date:** 2026-12-06  
**Rule:** Every missing asset, unverified business claim, blocked reference URL, untested browser/device, or runtime anomaly observed during research is recorded here explicitly.

---

## 1. Missing Agency Playbook & Production Environment Gaps
- **`AGENCY-PLAYBOOK.md`:** Does not exist in the repository root (`c:\Users\garah\Downloads\stardell-electrical`). Tooling was audited directly on the local environment (`playwright-cli` v0.1.22, Chromium 1248, Microsoft Edge 158, Python 3.12.10, Node v24.14.1).
- **Local root Vite dev preview (`lucide-react` resolution error):** Attempting to run the untouched production app (`node node_modules/vite/bin/vite.js --port 4173`) produced HTTP 500 on `/src/App.jsx` (`Pre-transform error: Failed to resolve entry for package "lucide-react"` in `node_modules`). Per the strict rule not to modify production configuration or `node_modules` / `src/`, the root package was left untouched and baseline inspection of the existing site relied on direct source reading of `src/App.jsx`, `src/index.css`, `index.html`, and `public/*`.

---

## 2. Unverified Business & Credential Claims (from `src/App.jsx`)
All of the following appear in existing website copy or assets without corroborating documentation in the repository and remain **NOT VERIFIED**:
- **Master Electrical Licence:** No licence number, Master Installation Electrician (MIE) registration ID, or Department of Employment and Labour (DoEL) registration certificate is present.
- **ECA(SA) Membership:** `public/eca.png` and outbound link to `https://ecasa.co.za/` exist, but active membership number/status is **NOT VERIFIED**.
- **ELPA Membership / Accreditation:** `public/elpa-email-logo.jpg` and outbound link to `https://elpasa.org.za/` exist, but active membership/certification ID is **NOT VERIFIED**.
- **Exact Physical Address & Postcode:** `src/App.jsx` contains inconsistent duplicated strings (`Factory 2, Factory 2, 59 Carrick Road, Queensburgh Malvern, 4092 Malvern, 4092 — ABOVE TOMS HARDWARE` vs `Factory 2, 59 Carrick Road, Queensburgh, Malvern, 4092`). Exact unit/street/postcode verification required from Stardell.
- **WhatsApp Number on Landline (`27314645099`):** `src/App.jsx` routes WhatsApp links to landline `031 464 5099`; whether WhatsApp Business is active on that landline or a separate mobile number exists is **NOT VERIFIED**.
- **Geographic Service Area Boundaries:** Copy alternates between Queensburgh/Malvern/Cavendish and "greater KZN" / "across KZN". Exact call-out zones and travel fee policies are **NOT VERIFIED**.
- **Years in operation, completed project count, staff size, client testimonials, after-hours/emergency call-out availability, response-time SLAs, equipment supply arrangements, and social media profile URLs:** All **NOT VERIFIED** (must not be invented).
- **Official Brand Asset Suite:** Only `public/favicon.svg` (and inline `StardellEmblemSvg`) exists; no high-resolution wordmark, dark-mode logo variant, or brand guidelines file exists in the repository.

---

## 3. Blocked, Timed-Out, or Inaccessible External Reference Sites
Time-boxing (~6 minutes max; 28s open / 50s audit hard cap) exposed the following inaccessible or blocked URLs during `playwright-cli` inspection:
1. **`https://frame.work/` (`framework`):** Returned `Error 408` page in headless Chromium (`C-framework-1440-hero.png` showed only `"Error 408"`). **NOT VERIFIED.**
2. **`https://www.se.com/za/en/` (`schneider-electric`):** Timed out after 28,000ms on navigation (`FAILED_OPEN`). **NOT VERIFIED.**
3. **`https://www.tesla.com/energy` (`tesla-energy`):** Returned `"Access Denied"` (Akamai bot protection). **NOT VERIFIED.**
4. **`https://global.abb/group/en` (`abb`):** Failed with `net::ERR_HTTP2_PROTOCOL_ERROR`. **NOT VERIFIED.**
5. **`https://www.introba.com/` (`introba`):** Blocked by Cloudflare (`Attention Required! | Cloudflare`). **NOT VERIFIED.**
6. **`https://1komma5.com/` (`1komma5`):** Timed out after 50,000ms during audit (`FAILED_AUDIT`). **NOT VERIFIED.**
7. **`https://eagleeyesolutions.co.za/` (`eagle-eye-solutions`):** Audit script failed/timed out (`FAILED_AUDIT`). **NOT VERIFIED.**
8. **`https://www.gkc.ca/` (`gkc-arch`):** Loaded DOM (`408 KB`), but after 2.4s still displayed a blocking splash preloader (`□ □ □`) in `C-gkc-arch-1440-hero.png` — visual hero composition **NOT VERIFIED** beyond preloader observation.

---

## 4. Untested Browsers & Physical Hardware Limitations (Track E)
- **WebKit (Safari) & Firefox:** Neither Firefox nor WebKit browser binaries are installed on this Windows machine (`AppData\Local\ms-playwright` contains Chromium 1248 only, alongside system Microsoft Edge 158). Therefore, WebKit and Firefox runtime rendering, `backdrop-filter` glass behaviour, and View Transitions behaviour were **NOT TESTED** locally; compatibility statements in `motion.md` cite MDN / caniuse documentation rather than direct local execution.
- **Physical Android Hardware:** Mobile testing used Chromium desktop viewport emulation (`375×812` and `412×915`) and CDP `Emulation.setCPUThrottlingRate(4)` (`4x` JS main-thread slowdown). Because CDP CPU throttling does **not** throttle host desktop GPU rasterization, real mid-range Android GPU fill-rate costs for `backdrop-filter: blur(20px)` remain **NOT VERIFIED** on physical hardware.
- **Image Generation Samples (Track F):** No generative AI images were produced (`assets.md` delivers the 5 materially different prompt styles ready for future visual exploration; no generated assets exist to misrepresent as Stardell work).
