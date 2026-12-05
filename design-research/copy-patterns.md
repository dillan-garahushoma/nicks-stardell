# Track G — Copy Architecture & Customer Journey Research

**Date:** 2026-12-06  
**Sources Analysed (16 Electrical, Solar, MEP & Infrastructure Sites — including 6+ SA / KZN Competitors):**
1. **DurbanSolar** (`https://durbansolar.co.za/`) — Durban / KZN
2. **VNS Electrical** (`https://www.vnselectrical.co.za/`) — Queensburgh / Escombe, KZN
3. **Berea Electrical** (`https://bereaelectrical.co.za/`) — Durban / Queensburgh / Malvern, KZN
4. **Pinetown Electrical Contractors** (`https://www.pinetownelectricalcontractors.co.za/`) — Pinetown, KZN
5. **Reliant Energy** (`https://reliantenergy.co.za/`) — Umhlanga, KZN
6. **KZN Electrical** (`https://kznelectrical.co.za/`) — KwaZulu-Natal
7. **CKR Consulting Engineers** (`https://ckr.co.za/`) — South Africa MEP
8. **KBS Electrical Contractors** (`https://kbselectrical.co.za/`) — Cape Town (CoC specialist)
9. **Schmidhauser** (`https://schmidhauser.co.za/`) — Cape Town
10. **Maritz Electrical** (`https://maritzelectrical.co.za/`) — South Africa Commercial
11. **Victron Energy** (`https://www.victronenergy.com/`) — Global Inverter / Energy Systems
12. **Enphase ZA** (`https://enphase.com/`) — South Africa Solar Microinverters
13. **SPAN** (`https://www.span.io/`) — Smart Electrical Panels
14. **Sunrun** (`https://www.sunrun.com/`) — Residential Solar & Storage
15. **GHT Limited** (`https://www.ghtltd.com/`) — MEP Engineering
16. **Arup Building Services** (`https://www.arup.com/services/building-services-engineering`) — MEP Engineering

*(Note: No competitor copy is reused; observations below extract structural UX and information-architecture patterns only. Claims about Stardell credentials, years, or coverage not verified in the repo remain **NOT VERIFIED**.)*

---

## 1. Content Pattern Analysis Across the Market

### Hero Headlines
- **Weak pattern (VNS, Reliant, Maritz):** Vague superlatives or generic category labels (*"Specializing in routine maintenance..."*, *"Eco-friendly energy solutions for a sustainable future"*, *"Unparalleled supplier..."*). They fail to anchor location, customer problem, or service scope.
- **Strong pattern (DurbanSolar, SPAN, GHT):** Anchors concrete outcome + geography or system specificity in 6–9 words (`"Solar and battery power that stays on. Built for Durban."`, `"Harness your power"`, `"We design MEP systems that balance complex innovation and simplicity."`).
- **Opportunity for Stardell:** Pair clear KZN electrical authority with equal scope visibility—covering residential/commercial contracting, CoC compliance, maintenance, earthing/lightning, and new solar/backup systems without sounding like a generic directory.

### Navigation Structures
- **Failure observed:** 10-link wrapping headers (`schmidhauser.co.za`) or 3-link bare headers (`pinetownelectricalcontractors.co.za`).
- **Winning pattern:** 4–5 clear primary links (`Services`, `Compliance & Safety`, `Solar & Backup`, `About`, `Contact`) paired with two utility actions (`031 464 5099` + `Request a Quote`). Direct phone and WhatsApp shortcuts must sit cleanly on desktop without wrapping on `375px` mobile.

### Service Labels & Explanations
- Local KZN competitors blur services into generic bullet lists without separating **customer intent** (urgent fault vs property-transfer CoC vs planned solar upgrade vs commercial maintenance).
- **Opportunity for Stardell:** Structure services into five equal-weight families (`Residential Electrical`, `Commercial & Light Industrial`, `Maintenance & Fault Finding`, `Compliance & Protection`, `Solar & Backup Power`), explaining *what happens during the job* (e.g., SANS 10142-1 testing + remedial repair + CoC) rather than marketing adjectives.
- **Mandatory operating restriction:** Preserve in all Solar UX/copy that **Stardell installs brand-new solar equipment only (no pre-owned or second-hand solar hardware)**.

### Qualifications, Compliance & Trust Signals
- **Gap across local KZN sites:** Several sites drop unverified `"30 years"` or `"24 Hour"` badges without registration details, while `durbansolar.co.za` stands out by grouping recognisable industry marks (`ECSA`, `SAPVIA PVGreenCard`) into a restrained monochrome trust strip.
- **Stardell discipline:** Because Stardell's Master Electrical Licence number, ECA(SA) member ID, and ELPA accreditation status are currently **NOT VERIFIED**, the UI must present verified facts cleanly (`Factory 2, 59 Carrick Road`, `031 464 5099`, `info@stardell.co.za`, `Mon–Fri 07:30–17:00`) and reserve structured slots for official licence/membership numbers once confirmed by Stardell. Never invent years of experience, client counts, or testimonials.

### Local Service-Area Presentation
- **Observed patterns:** KZN competitors either bury suburbs in SEO-stuffed footer comma lists or provide zero suburb clarity.
- **Better pattern:** Pair the verified Queensburgh/Malvern workshop anchor (`Factory 2, 59 Carrick Road, Queensburgh, Malvern` — resolving exact postcode/unit string duplication first) with an honest proximity overview (Queensburgh, Malvern, Escombe, Cavendish, Pinetown, Westville, and greater Durban/KZN enquiries by arrangement — exact boundary **NOT VERIFIED** pending client confirmation) plus a clean interactive map link.

### Quotation Form Labels, Validation & Confirmation States
- **Current Stardell weakness:** Both homepage and Contact forms use identical flat 7-field dropdown forms with a demo disclaimer.
- **Stronger pattern (validated in Track D):** Progressive disclosure / 4-step adaptive scoping (`Service Family -> Adaptive Property & Scope -> Optional DB Board Photo -> Contact Preference`) with clear inline helper notes, `aria-live="polite"` confirmation summaries, and non-blocking WhatsApp/Phone alternatives for urgent faults.

### FAQ Structures
- Best references (`durbansolar.co.za`) place concise 5–7 item accordions addressing **process, compliance, municipal/SANS rules, and service coverage** right above the footer CTA rather than isolating FAQs solely on a hidden subpage.

---

## 2. Five Core Customer Journeys for Stardell

| Customer Journey | Search Intent | Ideal Landing / Entry Point | Required Information | Key Trust Signals | Main Action & Form Needs | Likely Friction Points |
|---|---|---|---|---|---|---|
| **1. Homeowner with an electrical problem** (tripping earth leakage, dead plug circuit, geyser/stove trip) | High-urgency diagnostic / local repair (`electrician Queensburgh / Malvern`) | Home or Maintenance & Fault Finding section | Plain-English symptom guide (tripping RCD vs overloaded breaker), safe first checks, operating hours (`Mon–Fri 07:30–17:00`) | Local Queensburgh address, real phone (`031 464 5099`), clean DB-board diagnostic imagery | **Direct Phone / WhatsApp tap first**, or short 3-field fault callback (Symptom, Suburb, Phone) | Long multi-step quote forms when power is out; unclear whether after-hours call-outs exist (currently **NOT VERIFIED**) |
| **2. Property buyer / seller requiring a CoC** | Transactional compliance deadline (`electrical COC Queensburgh / Durban`) | Compliance & Protection (CoC) view | Step-by-step CoC process (physical inspection -> earth/insulation testing -> remedial quote if faults found -> compliance issue) | Master Electrical Licence slot (once verified), ECA(SA) affiliation context, SANS 10142-1 process clarity | **Book CoC Inspection** (Property type, Suburb, Transfer timeline, Optional DB board photo) | Confusion over whether remedial repairs are quoted separately from the inspection fee |
| **3. Homeowner planning an inverter or solar installation** | Considered high-ticket research (`solar inverter installer Durban / Queensburgh`) | Solar & Backup Power view | Clear distinction between inverters, generators, and PV; **explicit notice: brand-new solar equipment only**; changeover & surge integration | Verified installation photos (once supplied), ELPA / earthing & surge context, clear scoping without ecommerce SKU clutter | **Scope Backup / Solar Quote** (System goal: Solar PV / Inverter / Generator, Phase, Suburb, Optional DB photo) | Being pushed into rigid package prices before site inspection; trying to book installation of second-hand hardware |
| **4. Commercial customer seeking maintenance** | B2B reliability & vendor vetting (`commercial electrical maintenance Pinetown / KZN`) | Commercial & Light Industrial view | Three-phase distribution, office/workshop lighting, preventative checks, compliance/earthing capability | Clean industrial switchgear photography, clear contactable office (`info@stardell.co.za`, `031 464 5099`), verified credentials once confirmed | **Request Commercial Site Assessment** (Premises type, Supply type 1-ph/3-ph, Suburb, Scope notes / PDF spec upload) | Residential-only tone or cartoonish stock imagery that fails facility-manager scrutiny |
| **5. Customer requiring an electrical installation or upgrade** (rewiring, DB upgrade, security lighting, lightning protection) | Planned renovation or safety upgrade | Residential or Specialist Protection view | Scope clarity (DIN-rail DB upgrades, dedicated appliance circuits, weatherproof exterior lighting, earthing/lightning certification) | Neat DIN-rail workmanship photos, ELPA affiliation context for lightning protection | **Request Installation Quote** (Work category, Property type, Suburb, Optional photo upload) | Unclear whether small jobs (single plug/light) are accepted alongside full DB upgrades |
