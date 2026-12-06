# Stardell Electrical — Content Verification Register

**Last Updated:** 2026-12-06  
**Purpose:** Tracks all business claims, contact channels, regulatory credentials, and operational boundaries so unverified statements are excluded from public copy until confirmed by Stardell Electrical.

---

## 1. Confirmed / Retained Policy & Contact Baseline

| Item | Value Used in Redesign | Status | Notes |
|---|---|---|---|
| **Business Name** | Stardell Electrical | Confirmed in repo | Preserved across logo lockup, metadata, and legal copy |
| **Telephone** | `031 464 5099` (`tel:0314645099`) | Present in existing site; confirm before launch | Single canonical source in `src/data/site.ts` |
| **Email** | `info@stardell.co.za` (`mailto:info@stardell.co.za`) | Present in existing site; confirm destination | Single canonical source in `src/data/site.ts` |
| **Solar Equipment Policy** | *"Stardell installs brand-new solar equipment only. Pre-owned or second-hand solar equipment is not installed."* | **Mandatory business rule** | Enforced on Homepage FAQ, Services Overview, Solar & Backup Power page, and Quotation Wizard |
| **Service Families (5)** | Residential Electrical, Commercial & Light Industrial, Maintenance & Fault Finding, Compliance & Electrical Protection, Solar & Backup Power | Confirmed in existing catalogue (`SERVICES_DATA`) | Equal navigational discoverability across site |

---

## 2. Unverified Claims Omitted or Marked Pending Confirmation

| Claim / Data Point | Reason Excluded / Guarded | Public Copy Behaviour in Redesign | Required Client Action |
|---|---|---|---|
| **Physical Address & Postcode** | Existing `src/App.jsx` contains duplicated, inconsistent strings (`Factory 2, Factory 2, 59 Carrick Road, Queensburgh Malvern, 4092 Malvern, 4092 — ABOVE TOMS HARDWARE` vs `Queensburgh, Malvern, 4092`). | Duplicated strings removed. References general Queensburgh / Malvern workshop context without publishing an unconfirmed exact street-unit block or Google Maps embed until verified. | Confirm canonical street unit, suburb boundary, landmark, and postcode, then enable verified address & map link in `src/data/site.ts`. |
| **Operating Hours** | Existing code states `Mon – Fri: 07:30 – 17:00` without confirmation. | Displayed only with confirmation-pending note on Contact/FAQ context or withheld from guaranteed SLA claims; zero 24/7 or after-hours emergency claims made. | Confirm current weekday/weekend trading hours and call-out policy. |
| **WhatsApp on Landline (`27314645099`)** | Existing `wa.me` link routes to landline `031 464 5099`; unconfirmed whether registered on WhatsApp Business. | **Removed as an active button** until Stardell confirms a monitored WhatsApp Business number. | Confirm whether `031 464 5099` supports WhatsApp Business or supply dedicated mobile number. |
| **Master Electrical Licence** | Existing code claims Master Electrical Licence without licence number, MIE ID, or DoEL certificate. | **Omitted** from public claims; reserved slot documented in register. | Supply MIE/DoEL registration number and authorised signatory name. |
| **ECA(SA) & ELPA Memberships** | `public/eca.png` and `public/elpa-email-logo.jpg` exist in repo without active membership IDs or verification. | **Omitted** from public trust strips and footer badges until active status and permitted mark usage are confirmed. | Confirm active membership numbers and current-year certificates for ECA(SA) and ELPA. |
| **Service Area Boundaries** | Existing copy alternates between Queensburgh/Malvern/Cavendish and "across KZN". | **No invented suburb list or unverified KZN-wide guarantee.** Dedicated `/service-areas` page explains Queensburgh/Malvern base and provides a direct suburb-availability check via phone/enquiry. | Confirm exact service suburbs, call-out radius, and any travel fee boundaries. |
| **Years in Operation, Project Counts, Team Bios, Testimonials** | Absent from repository. | **Strictly omitted.** Zero fabricated statistics, reviews, client logos, staff names, or project counts. | Supply genuine team details, approved project photography, and verified testimonials if desired. |
| **Solar/Inverter/Generator Brands, Pricing, Warranties, Supply vs. Install-Only** | Absent from repository. | **Strictly omitted.** No invented product brands, package prices, kW sizing claims, performance guarantees, or savings figures. | Confirm whether Stardell supplies hardware, installs client-supplied new hardware, or both. |
| **Quotation Form Delivery Endpoint** | Existing site only toggled local React state (`quoteSubmitted`). | Dedicated submission adapter in `src/lib/enquiryAdapter.ts` clearly flags prototype/local simulation mode (`VITE_ENQUIRY_ENDPOINT` not configured) and **never pretends business delivery succeeded** unless a real configured endpoint returns HTTP 2xx. | Configure `VITE_ENQUIRY_ENDPOINT` (Formspree, owned API, or CRM endpoint) and test attachment & email delivery before launch. |
| **Social Media Links** | Existing footer rendered disabled `<span>` icons (`aria-disabled="true"`). | **Removed completely** until Stardell supplies live profile URLs. | Supply verified Facebook / Instagram / LinkedIn URLs if active. |
