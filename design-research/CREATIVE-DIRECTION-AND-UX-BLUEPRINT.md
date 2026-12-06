# Stardell Electrical — Creative Direction & UX Blueprint

**Status:** Direction selected for concept development; not production specifications  
**Prepared:** 6 December 2026  
**Branch:** planning/stardell-creative-direction  
**Research basis:** design-research/  
**Scope:** Art direction, information architecture, customer journeys, conversion strategy and design-system principles. No production implementation authorised by this document.

---

## 1. Executive decision

The recommended starting direction is **Engineering Editorial Warmth**, with a deliberate refinement: the homepage hero should be explored as a **centered, full-bleed photographic composition**, rather than adopting the left-aligned split hero in the original research proposal.

The website should feel like an experienced creative agency designed it for a real electrical contractor: composed, confident, tactile, visually varied and commercially clear. It must not look like a collection of AI-generated sections.

The creative idea is:

> **Electrical expertise for the places you live and work.**

This is a strategic proposition, not final approved homepage copy. It connects Stardell’s residential and commercial scope without implying an unverified uptime guarantee, response-time promise, accreditation or project history.

The experience should move from atmosphere and orientation to customer need, technical capability, evidence, process and enquiry. Every section must earn its place.

### Decisions made for concept development

| Area | Starting decision | Status |
|---|---|---|
| Overall direction | Engineering Editorial Warmth | Selected hypothesis |
| Hero composition | Centered oversized type over full-bleed relevant photography | Must be prototyped and compared |
| Foundation palette | Precision Navy & Warm Limestone, Palette 01 | Selected for concept |
| Typography | Space Grotesk + Instrument Sans + JetBrains Mono | Selected for concept |
| Brand blue | Existing cobalt emblem retained; cobalt used sparingly | Subject to logo/brand confirmation |
| Navigation | Compact, logo left, clear links and one primary quote action | Selected |
| Service architecture | Five equally discoverable service families | Selected IA principle; commercial priority still needs confirmation |
| Conversion | Direct contact for urgent/straightforward needs; adaptive quote for planned work | Selected UX principle |
| Motion | Purposeful, restrained, input-responsive; no idle loops | Selected |
| Gallery | Publish only when genuine Stardell project evidence exists | Hard rule |

**Important:** these decisions establish a coherent starting point. They do not mean every layout, headline, image or interaction has been validated. The centered hero is a specific concept-test requirement.

---

## 2. Brand and visual direction

### 2.1 Creative territory

**Engineering Editorial Warmth** balances three qualities:

1. **Engineering competence:** precision, technical clarity, orderly information and confidence.
2. **Human familiarity:** homes, workplaces, property owners and real electrical problems.
3. **Editorial craft:** commanding typography, visual pacing, strong photography and generous negative space.

Avoid turning the business into a futuristic technology brand. Stardell is a practical electrical contractor. Its design can be modern and expressive without looking like a SaaS platform, hardware startup or gaming interface.

The visual language should be closer to a high-end architecture and engineering publication than a generic trade-service template.

### 2.2 Colour system

Use Palette 01, Precision Navy & Warm Limestone, as the initial working palette.

| Token | Value | Intended role |
|---|---|---|
| Warm limestone | #F6F5F1 | Main page canvas |
| Crisp white | #FFFFFF | Selected clean surfaces, forms and image framing |
| Warm stone | #EAE7DF | Secondary surfaces and quiet separation |
| Deep navy | #0B1B2B | Dark photographic environments, technical bands and footer |
| Main ink | #0F1C2A | Primary text on light surfaces |
| Muted ink | #4A5563 | Supporting text |
| Navy action | #0F4C81 | Primary action colour |
| Action hover | #0A365C | Hover/active action state |
| Existing Star-A cobalt | #002EE6 | Existing emblem identity and rare graphic accent |
| Subtle border | #D6D2C7 | Hairlines and structural separation |

The existing Star-A emblem should not be stretched into a full visual system. Its bright cobalt and dark outline work on light backgrounds. On dark surfaces, place it in a crisp light containment tile or use an approved reverse mark if the company supplies one. Do not put the existing dark-outlined emblem directly onto dark navy and hope it remains legible.

Use the blue as an accent, not as a background wash across the entire site. Do not introduce green or amber as decorative brand colours. Semantic colours are reserved for real form and status feedback.

Suggested overall balance, to be tuned in page prototypes:
- Approximately 65–75% warm light surfaces.
- Approximately 15–25% deep navy / dark photographic surfaces.
- A small remainder for stone, white and deliberate action accents.

Do not enforce those percentages mechanically. They describe the intended balance, not a quota per page.

### 2.3 Typography

Use the research Pairing 01 as the working system:

- **Display:** Space Grotesk, primarily 500–700.
- **Body and interface:** Instrument Sans, 400–700.
- **Technical metadata:** JetBrains Mono, sparingly.

Use Space Grotesk for large statements and selected editorial headings. Use Instrument Sans for paragraphs, navigation, forms, service details and smaller headings. Use JetBrains Mono only when technical notation genuinely benefits from its character: measurements, circuit references, section indices or verified standards. Do not put every eyebrow, caption and label into monospace.

The research measured an approximately 90.6 KB combined variable WOFF2 Latin payload for the three families. Self-host the required subsets, retain the SIL Open Font Licence notices and avoid render-blocking CSS font imports.

**Typography rules**
- Headlines should be large because the composition needs them, not because a fixed viewport formula says so.
- Use clamp-based scaling and carefully chosen line lengths.
- Avoid all-caps as the default heading style.
- Avoid oversized text that wraps into awkward orphan words.
- Body copy should remain comfortable at mobile sizes.
- Do not use a third font family simply to decorate a section.

---

## 3. Homepage hero — the signature composition

### 3.1 Concept

The first concept to prototype is a cinematic, centered hero.

The photograph should feel like the environment behind the words, not like an image card placed beside a text block. The heading sits in the foreground. The image is composed to create depth and atmosphere while leaving a natural low-detail region behind the text.

**Proposed copy direction**

Headline:

> Electrical expertise for the places you live and work.

Supporting copy:

> Residential and commercial electrical installations, maintenance, compliance and backup-power services from Queensburgh, KwaZulu-Natal.

Primary action: **Explore services**  
Secondary action: **Request a quotation**

The support copy and geographic statement must be reviewed with Stardell before publication. Current repository content supports the business being based in Queensburgh/Malvern and serving residential and commercial customers, but the exact service radius is not verified.

Alternative headline explorations for the concept test:
- “Powering the places that matter.”
- “For the electrical systems your property depends on.”
- “Good electrical work starts with understanding the property.”

Do not turn the hero into a slogan-only brand film. A first-time visitor must still understand that Stardell is an electrical contractor.

### 3.2 Composition specification

**Desktop**
- A full-width image environment, ideally spanning most of the initial viewport below a restrained header.
- Centered headline with a deliberate two- or three-line break.
- Narrow supporting copy beneath the headline.
- Two actions maximum in the hero.
- No eyebrow pill, decorative dot, status badge or artificial counter above the headline.
- No floating dashboard, fake metrics, unnecessary logo wall or redundant trust strip.
- Keep the focal subject slightly off the headline axis so the text does not obscure the important visual detail.
- Use a directional scrim or carefully graded overlay behind the text. Confirm actual contrast at the brightest image regions.
- Allow the image to continue behind the text and edges; avoid the boxed-right-image convention.

**Image subject direction**
Priority order:
1. Genuine Stardell installation, inspection or workshop photograph.
2. Genuine electrical environment photographed specifically for the business.
3. Clearly representative licensed or generated imagery for concept exploration only.

The image should be specific enough to communicate electrical work: a well-composed distribution board, an actual installation environment, an inverter/backup-power setting, or a residential/commercial electrical context. Avoid generic smiling electricians, hard-hat stock poses, unrelated industrial machinery and abstract blue energy effects.

If the business cannot provide suitable photography, make a representative concept image and label it internally. Never publish it as a completed Stardell project.

**Layering**
- Base: edge-to-edge photographic environment.
- Layer 1: image treatment and directional tonal scrim.
- Layer 2: centered headline and supporting copy.
- Layer 3: restrained navigation and primary actions.
- Optional subtle foreground detail only when it adds real depth; do not add floating panels simply to make the hero look complex.

**Mobile**
- Preserve the photographic atmosphere, but re-compose the image rather than merely shrinking the desktop crop.
- Use a simpler, shorter headline break.
- Keep actions easy to tap and visible without an enormous scroll.
- If the image cannot maintain legibility on a small screen, use an art-directed mobile crop or a solid tonal transition.
- Do not put essential text over a busy face, electrical label or high-detail focal point.

### 3.3 Required hero experiments

Produce three materially different hero experiments before selecting a final one:

A. **Centered cinematic:** full-bleed installation/architectural image, centered display type, restrained actions.

B. **Architectural asymmetry:** headline integrated across a full-width image with an off-axis subject and editorial alignment, inspired by the strongest local and MEP references.

C. **Light studio editorial:** warm limestone canvas, large centered type and a dramatic isolated electrical installation image that overlaps the visual field without sitting inside a rounded card.

Evaluate all three for:
- First-glance understanding.
- Visual authority.
- Typography quality.
- Photographic relevance.
- Depth and negative space.
- Contrast and mobile crop.
- Brand fit.
- Conversion clarity.
- Performance and asset requirements.

Do not decide using desktop attractiveness alone.

---

## 4. Navigation and site architecture

### 4.1 Header

The header should be light, quiet and confident.

Proposed desktop structure:
- Star-A / wordmark on the left.
- Four or five concise navigation destinations.
- Telephone shortcut where it fits without crowding.
- One clear Request a Quote action.

Proposed navigation:
- Services
- Our Work (only when authentic project material is available)
- About
- Service Areas
- Contact

Compliance should be prominent in the Services architecture, not necessarily a permanent top-level item. It can become a top-level destination if discovery and search research show it warrants that priority.

Avoid a thick contact strip plus a large navigation bar plus multiple floating CTAs. Do not repeat the telephone number three times in the same viewport.

**Mobile**
- Logo and a clear menu control.
- The drawer should expose the service families and contact routes without a cramped list.
- A bottom quick-action bar may provide Call, WhatsApp and Quote only after the WhatsApp destination and business hours are confirmed.
- Do not assume the existing landline supports WhatsApp. The current link requires business verification.

### 4.2 Recommended sitemap

**Primary pages**
1. Home
2. Services
3. About Stardell
4. Our Work — conditional on authentic projects
5. Service Areas
6. Contact / Request a Quote
7. FAQs — can initially be integrated into relevant pages rather than treated as a mandatory standalone destination.

**Five service-family landing pages**
1. Residential Electrical
2. Commercial & Light Industrial
3. Maintenance & Fault Finding
4. Compliance & Electrical Protection
5. Solar & Backup Power

Individual service detail pages should be created when there is enough unique information, search intent and proof to justify them. Do not create thin pages by splitting every bullet into a URL.

### 4.3 Service taxonomy

The five families must be easy to discover:
- Residential: wiring, rewiring, plug points, dedicated circuits, lighting.
- Commercial & Light Industrial: business premises, distribution and maintenance.
- Maintenance & Fault Finding: tripping circuits, faults, repairs and diagnostics.
- Compliance & Protection: CoC enquiries, inspections, earthing and lightning protection.
- Solar & Backup Power: new solar equipment installation, inverters and generators.

The current solar restriction must be retained precisely: Stardell's existing website says it installs brand-new solar equipment only, not pre-owned or second-hand solar equipment. Do not generalise that restriction to generators or inverters unless the business confirms it applies to them too.

**Prominence rule:** all five families need equal discoverability in the service architecture. Their homepage prominence may change once actual revenue priorities and service capacity are confirmed. Equal discoverability is not the same as equal revenue contribution.

---

## 5. Homepage narrative and section planning

The homepage should feel like a sequence of designed scenes, not a stack of standard sections.

### Scene 01 — Establish the business
**Purpose:** Immediately communicate what Stardell does and create a strong first impression.

Composition: centered cinematic hero experiment; large typography; relevant photography; concise supporting copy; two actions.

Avoid: eyebrow pill, dot, fake trust bar, three CTAs, boxed hero image.

### Scene 02 — Let visitors recognise their need
**Purpose:** Help people route themselves based on what they are trying to solve.

Copy direction:
> What needs attention in your electrical system?

Composition: large typographic service index or interactive list. On desktop, selecting a service changes a contextual image and concise explanation. On mobile, convert it into a clear stacked selector or accordion.

Possible customer situations:
- Something is tripping, failing or overheating.
- I am wiring, upgrading or renovating a property.
- I need an electrical inspection or CoC.
- I need backup power.
- My business needs electrical installation or maintenance.

Keep the exact service labels available for clarity and search. The customer-situation language is a discovery layer, not a replacement for technical naming.

### Scene 03 — Demonstrate the breadth of capability
**Purpose:** Show that Stardell works across homes and business premises and has multiple service capabilities.

Composition: a varied editorial sequence, not five equal cards. Explore a wide residential image with an adjacent short service statement, then a technical panel/installation image with a contrasting dark or light text composition. Keep each service family discoverable.

Do not imply that the images are Stardell projects unless they are genuine and approved.

### Scene 04 — Explain the work
**Purpose:** Reduce anxiety by making the process understandable.

Copy direction:
> Know what happens before the work begins.

Composition: a concise horizontal or vertical process with genuine stages confirmed by Stardell. Potential stages to validate: initial enquiry, assessment, quotation, approval, work, handover/documentation. Do not promise timeframes or process guarantees that have not been confirmed.

### Scene 05 — Proof and credibility
**Purpose:** Establish reasons to trust the contractor.

Composition: genuine project photography, real team/technician details, verified qualifications, current memberships or relevant documentation.

Until supplied, keep this section restrained. Do not fill it with invented testimonials, made-up numbers, client logos, awards or credential badges.

### Scene 06 — Service-area confidence
**Purpose:** Help a visitor establish whether Stardell can serve their property.

Composition: clean location statement, a clear map or local-area graphic and an explicit contact route to confirm availability.

The current address, postcode and geographical coverage require confirmation. Do not publish the existing duplicated address string or claim the whole of KZN is covered without verification.

### Scene 07 — Conversion
**Purpose:** Offer the next step without forcing every visitor into the same process.

Composition: a confident, high-contrast enquiry invitation with a direct phone option and a scoped quote option. Avoid a giant form dumped at the bottom of the homepage.

### Footer
Use a considered, information-rich footer with verified phone, email, physical address, operating hours, core navigation and actual social destinations only. Remove disabled social icons and placeholder links.

---

## 6. Service-page experience templates

Each service family should have a distinct composition, but share consistent navigation, typography, spacing rules and interaction behaviour.

### Residential Electrical
**Customer question:** Can you help with the electrical work required in my home?

Visual language: architectural/residential photography, warm surfaces, human scale and clear technical explanations.

Content:
- Common situations and work types.
- Wiring, rewiring, plug points, lighting and relevant upgrades.
- What information helps scope the job.
- Relevant installation photos, only if authentic or clearly representative.
- Quote/contact action.

### Commercial & Light Industrial
**Customer question:** Can you handle the electrical requirements of my premises?

Visual language: larger environmental photography, stronger geometry, technical diagrams and structured capability information.

Content:
- Types of commercial work stated in the current catalogue.
- Premises and work types served.
- Maintenance and installation scope.
- Relevant documentation and process, once confirmed.
- Site-assessment enquiry.

Do not imply large industrial capacity beyond the current light-industrial and commercial service description.

### Maintenance & Fault Finding
**Customer question:** Something is wrong. What should I do next?

Visual language: close-up diagnostic photography, technical detail, clear readable instructions and strong direct contact.

Content:
- Common symptoms in plain English.
- What the service involves.
- Appropriate safe guidance; never instruct a visitor to open or work on live equipment.
- Operating-hour information and direct contact.
- Short callback/repair enquiry as an alternative to the full quote journey.

Do not imply 24/7 emergency support.

### Compliance & Electrical Protection
**Customer question:** What is required to inspect, certify or protect this property?

Visual language: editorial documentation, test-equipment photography, purposeful technical diagrams, document-like layouts and clear process steps.

Content:
- Explain what a CoC enquiry entails.
- Distinguish inspection, testing, remedial repairs and certification.
- Explain earthing and lightning-protection services.
- State the actual credential/registration position only after verification.
- Make the process and next action clear.

Do not claim a certificate will be issued by a particular person or authority until the business confirms who is legally authorised and what scope applies.

### Solar & Backup Power
**Customer question:** What backup-power installation is appropriate for my property?

Visual language: architectural energy-system photography, installation details and visual explanations. More contemporary, but not a futuristic SaaS aesthetic.

Content:
- Distinguish solar, inverter and generator installation.
- Explain that requirements depend on property and electrical scope.
- Preserve the new-solar-equipment-only restriction.
- Clarify whether Stardell supplies new equipment, installs customer-supplied equipment, or both before copy is written.
- Request the details needed for an initial assessment.

No package pricing, system sizing claims, savings promises or equipment brand partnerships without evidence.

---

## 7. Conversion journeys

### Journey A — Urgent or practical electrical fault
1. Visitor arrives from search or the homepage.
2. Recognises the symptom in the Maintenance & Fault Finding route.
3. Sees direct telephone contact and operating-hour information immediately.
4. Calls, or uses a short callback form.
5. Stardell confirms availability and scope.

Do not force this visitor through a four-step quotation wizard.

### Journey B — CoC / property transaction
1. Visitor arrives at Compliance & Protection.
2. Understands what the inspection covers and how the process works.
3. Provides property type, suburb and transaction context.
4. Optionally attaches relevant photographs/documents.
5. Sends an enquiry for follow-up.

Do not promise certification before inspection or use unverified accreditation claims.

### Journey C — Solar, inverter or generator installation
1. Visitor arrives at Solar & Backup Power.
2. Understands the difference between the installation types.
3. Sees the new-solar-equipment-only policy where relevant.
4. Provides property type, location, installation goal and equipment status.
5. Shares optional supporting information.
6. Requests an assessment/quotation.

### Journey D — Commercial customer
1. Visitor arrives at Commercial & Light Industrial.
2. Sees relevant capabilities and business-premises context.
3. Understands the likely assessment/quotation process.
4. Provides premises type, location, phase/supply information only where useful and known, scope notes and optional documents.
5. Requests a site assessment or quotation.

### Journey E — Planned residential upgrade
1. Visitor explores Residential Electrical.
2. Selects wiring, lighting, DB board or another relevant service.
3. Understands the work category and required information.
4. Sends a scoped enquiry or calls.

---

## 8. Adaptive quotation experience

The current forms do not transmit data. The new experience must not show a success state until the receiving endpoint or provider has accepted the submission.

**Design principle:** progressive disclosure. Ask only what is relevant to the selected service.

Proposed flow:

**Step 1 — What do you need help with?**
- Residential electrical.
- Commercial / light industrial.
- Maintenance / fault finding.
- Compliance / protection.
- Solar / backup power.

**Step 2 — Tell us about the property and work.**

Adapt the questions based on the service selected.

Possible fields:
- Property type.
- Suburb / area.
- Relevant service requirement.
- Property transfer context for CoC, if applicable.
- Equipment ownership/status for solar or inverter, once clarified.
- Commercial premises type and relevant supply details, if needed.

**Step 3 — Supporting information**
- Work description.
- Optional photos or PDF.
- Explain that attachments are optional and should not contain unnecessary personal information.

**Step 4 — Contact details**
- Name.
- Phone.
- Email, where available/required.
- Preferred response channel, subject to verified channel availability.
- Privacy acknowledgement.

**Submission result**
- Validate on the server or provider.
- Prevent accidental duplicate submissions where practical.
- Deliver the enquiry to the confirmed business destination.
- Provide an accessible confirmation only after acceptance.
- Provide a fallback contact route if the submission fails.
- Log the submission without exposing sensitive data in client-side logs.

**Urgent fault alternative:** clear direct call action before the full form. No assumption of emergency availability.

The prototype in design-research is a useful interaction reference, not a production-approved form or a tested email integration.

---

## 9. Components and interaction principles

### Reusable components
- Brand header and responsive navigation.
- Footer and contact information group.
- Editorial hero.
- Customer-situation selector.
- Image-led service index.
- Service detail composition.
- Process sequence.
- Project image gallery (conditional on genuine work).
- Technical diagram/illustration.
- Verified credential panel.
- FAQ disclosure.
- Adaptive quote form.
- Contact action group.
- Mobile quick-action navigation.

**Reuse interaction logic and design tokens, not identical visual layouts.** A five-item service index, a three-stage compliance process and a project gallery should not all be forced into the same card component.

### Interaction choices
Prioritise:
- Image transitions when a service is selected.
- Refined button press/hover states.
- Header surface transition on scroll.
- Purposeful headline entrance, if it remains readable and does not delay content.
- One or two technical SVG line-draw moments where they explain a system.
- Accessible accordions and form-state transitions.

Avoid:
- Infinite breathing, floating or pulsing loops.
- Random particles, auroras and decorative 3D.
- Magnetic controls that behave poorly on touch.
- Excessive parallax.
- Animated blur.
- Cursor effects that obscure controls.
- Scroll trapping.
- Motion that reveals essential content only after animation.

All interactions must work with keyboard and touch. Respect prefers-reduced-motion. Provide clear focus-visible states. The site must remain understandable with animation disabled.

### Component-library policy
Use existing libraries as implementation resources, not as the visual director.

- Use shadcn/ui and Radix primitives selectively for accessible dialogs, selects, accordions and form foundations.
- Use 21st.dev as inspiration only; audit each component’s author, licence, dependencies and accessibility before adaptation.
- Use React Bits only for individually justified effects. Do not install a catalogue of effects.
- Prefer CSS transitions and small motion utilities where they are sufficient.
- Avoid decorative WebGL/Three.js unless a future tested concept proves real value.

---

## 10. Photography, illustration and asset direction

### Photography hierarchy
1. Authentic Stardell work and team photography.
2. Commissioned photography of real electrical environments.
3. Licensed representative imagery for service explanation only.
4. Generated imagery for mood boards and concept prototypes only.

A generated or stock image must never be labelled or presented as a completed Stardell project.

### Visual treatment
- Prefer real equipment, real installation contexts and meaningful detail.
- Mix wide environmental frames with selective macro details.
- Use strong crops, scale and tonal treatment.
- Avoid using an image merely to fill a rectangular card.
- Avoid repeated imagery across multiple service families.
- Use a consistent photographic temperature and contrast treatment across a page.

### Illustration
Use precise, consistent technical diagrams only when they explain a process, circuit relationship or installation concept. Keep line weight, geometry and colour consistent. Avoid generic cartoon vectors and decorative circuit traces with no semantic role.

---

## 11. Page-level design quality rules

These are acceptance criteria for future prototypes.

### Anti-template rules
- No eyebrow labels or dots by default.
- No repeated heading + paragraph + three cards formula.
- No automatic three-column service grids.
- No icon on every paragraph.
- No identical section geometry repeated down the page.
- No decorative counters or fake technical telemetry.
- No unnecessary rounded cards.
- No repeated CTA after every section.
- No generic claims such as “trusted, reliable, quality service” without evidence or useful explanation.
- No fake testimonials, logos, project counts, years, licences or awards.
- No generic stock electrician portrait as the main hero image.
- No component-library demo aesthetic.

### Composition rules
- Each section starts with a customer or communication purpose.
- Layout is selected to fit the content.
- Use typography, photography, scale, alignment and negative space before adding decorative UI.
- A section can be image-led, typographic, diagrammatic, editorial, interactive or plain when that best serves its purpose.
- Maintain a deliberate rhythm of visual intensity and quiet reading space.
- Page variation should reflect distinct customer needs, not arbitrary decoration.

### Content rules
- Lead with the customer's situation or decision, then name the technical service.
- Keep exact service names available for navigation and search.
- Write in plain language without hiding technical precision.
- Explain process and scope where it reduces uncertainty.
- Avoid promises, qualifications and operating claims not confirmed by Stardell.

---

## 12. Technical and performance guardrails

Retain React/Vite unless implementation work reveals a real constraint. Do not replatform for novelty.

The production foundation currently uses React 18, Vite 5 and Tailwind 3.4. The research prototype should target that stack first.

Proposed implementation principles:
- Add real URL-based routing and page-specific metadata.
- Split the monolithic App component into layouts, pages, content data and purposeful interaction components.
- Store service content in structured data where reuse is real; do not over-abstract page compositions.
- Self-host required fonts.
- Use responsive images and appropriate modern formats.
- Avoid unlicensed remote hotlinks and fragile third-party assets.
- Keep the hero media optimised and test mobile crops.
- Lazy-load below-the-fold media.
- Keep forms server-validated and deliver to a confirmed destination.
- Include spam protection, privacy handling and accessible submission states.
- Test on actual narrow viewports and a physical mid-range Android device before launch.

Motion and glass must degrade gracefully. Keep backdrop blur to compact, mostly static areas such as navigation or a small overlay. Do not depend on SVG filter refraction for legibility or essential interaction.

---

## 13. Proof and unresolved business inputs

Before publication, confirm:

| Input | Current status | Required action |
|---|---|---|
| Official logo/wordmark | Only Star-A favicon and inline emblem found | Ask for full-resolution logo suite |
| Exact business address and postcode | Inconsistent in current source | Confirm canonical address |
| WhatsApp number | Current link uses landline | Confirm active WhatsApp Business destination |
| Operating hours | Existing site says Mon–Fri 07:30–17:00 | Confirm current hours |
| Master Electrical Licence / registration | Not verified | Request exact credential and authorised person |
| ECA(SA) membership | Not verified | Confirm active membership and permitted mark usage |
| ELPA membership/accreditation | Not verified | Confirm active status and scope |
| Service-area boundary | Broad KZN claim unverified | Confirm suburbs, call-out radius and travel policy |
| Emergency / after-hours service | Not verified | Confirm availability or do not advertise |
| Equipment supply vs installation | Not verified | Clarify solar, inverter and generator arrangement |
| Project photography | No authentic work portfolio in repo | Request images and permission to publish |
| Testimonials/reviews | Not verified | Obtain genuine approved material |
| Team and qualifications | Not verified | Confirm names, roles and credentials |
| Enquiry destination and workflow | Existing form is demo only | Confirm recipient, process and follow-up ownership |

Do not block all concept work while these inputs are collected. Use explicitly marked placeholders and keep unverified claims out of publishable copy.

---

## 14. Prototype review gates

Before implementing the whole website, produce and review the following in isolation:

### Gate 1 — Hero concepts
Three hero experiments: centered cinematic, architectural asymmetry and light studio editorial. Test desktop and mobile crops, contrast, headline breaks and clarity.

### Gate 2 — Design-system specimen
A small specimen demonstrating:
- Palette 01.
- Space Grotesk / Instrument Sans / JetBrains Mono.
- Heading hierarchy and body scale.
- Navigation and button states.
- Form fields and validation.
- One light and one dark section.
- Focus-visible and reduced-motion states.

### Gate 3 — Homepage composition
A full homepage concept using the scene sequence in Section 5. Avoid filling unknown business proof with fake content.

### Gate 4 — Distinct service pages
Create at least three contrasting service-page compositions:
- Maintenance / fault finding.
- Compliance / protection.
- Solar / backup power.

This tests whether the system can create variation without losing consistency.

### Gate 5 — Quote experience
Test adaptive paths for at least maintenance, CoC and backup-power enquiries. Test keyboard navigation, validation, mobile layout, optional attachments and failure states.

### Gate 6 — Technical review
Check console errors, page weight, image optimisation, font loading, mobile overflow, accessibility, reduced motion and basic SEO structure.

Do not move from one gate to the next merely because a screenshot looks attractive. Evaluate the actual interaction and content hierarchy.

---

## 15. Decision summary

The working design direction is **Engineering Editorial Warmth**.

The initial palette is **Precision Navy & Warm Limestone**.

The initial typography system is **Space Grotesk + Instrument Sans + JetBrains Mono**.

The homepage hero should first be explored as a **centered, cinematic, full-bleed photographic composition**, because this better reflects the desired visual ambition than the default split hero. It must be compared against two alternatives before final selection.

The broader site should be commercially grounded, visually varied and narrative-led. The customer should be able to identify their situation, understand the relevant service, see credible evidence, understand what happens next and contact Stardell through the most appropriate route.

No production files should be modified until the creative direction and prototype gates have been reviewed.

**The measure of success is not how many effects or components the website contains. It is whether every visual and interaction decision has a clear purpose—and whether the finished experience could only plausibly belong to Stardell.**


---

## 16. Sharpened creative and content decisions

The visual direction above is the selected hypothesis. The following decisions make it easier to prototype consistently.

### 16.1 Positioning and headline test

Keep the hero headline specific enough to identify the business, but memorable enough to establish a point of view. Test these three directions with the same supporting sentence and image so the headline itself is what changes:

| Route | Candidate | Strength | Risk |
|---|---|---|---|
| Clear and human | **Electrical expertise for the places you live and work.** | Connects the two principal customer contexts and explains the category | Slightly long; can feel corporate if the type treatment is too formal |
| Memorable and concise | **Power, properly handled.** | Distinctive, confident, easy to remember | Needs a clear service descriptor immediately beneath it |
| Outcome-led | **Keep your property powered and protected.** | Speaks to the customer's desired outcome | Could over-emphasise power/backup versus the full service catalogue |

The recommended baseline is the first option because it communicates category and audience without relying on a promise. The second should be the challenger. Do not combine two taglines or put a long paragraph in the hero to compensate for an unclear headline.

### 16.2 Customer-first copy framework

Use this sequence on each service page:

1. **Recognise the situation:** the issue or project the visitor has.
2. **State the relevant capability:** name the service in plain language.
3. **Explain the work:** describe what Stardell actually does.
4. **Reduce uncertainty:** explain what information is needed and what the next step is.
5. **Offer the next action:** call, request a quote, or ask a focused question.

Examples of section-heading directions to prototype:
- Maintenance: **When something keeps tripping, start with the cause.**
- Residential: **Electrical work planned around the way your home is used.**
- Commercial: **Electrical work that fits the demands of your premises.**
- Compliance: **Know what your property's electrical inspection needs to cover.**
- Solar/backup: **Plan backup power around the property—not a package on a shelf.**

These are copy directions, not claims about response times, outcomes, or guaranteed performance. The body copy must describe verified services and limitations.

### 16.3 One page, varied compositions

Do not let the design system collapse into a repeating component template. Create a small number of composition families and assign each section deliberately:

| Composition family | Appropriate content | Avoid using it for |
|---|---|---|
| Cinematic full-bleed | Homepage opening, selected service introduction | Every service subheading |
| Typographic index | Service discovery, navigation between related scopes | Detailed explanations |
| Editorial image/text split | Residential/commercial context, process explanation | Every section consecutively |
| Technical diagram | CoC, earthing, protection, system explanation | Decorative background filler |
| Structured data/table | Verified specifications, service inclusions/exclusions | Generic marketing statements |
| Open-form composition | Quote journey, contact details | Full-width unstructured content dumps |
| Gallery sequence | Genuine project evidence | Stock-photo portfolios |

Use visual intensity as a rhythm: dramatic opening, quiet reading, a strong service index, a more technical feature, then a clear conversion scene.

---

## 17. Architecture decision: do not overbuild the marketing site

The repository currently uses React 18, Vite 5 and Tailwind 3.4, with the application concentrated in one large component and state-based view switching. A marketing website with multiple service pages needs real URLs and page metadata. It does not automatically need a full-stack application framework.

| Option | Complexity | Maintenance | Cost / hosting | Lock-in | Assessment |
|---|---|---|---|---|---|
| Keep Vite + add route-based navigation and static pre-rendering | Low–medium | Low if the existing stack is retained | Low; static hosting remains viable | Low | Best first implementation path if the migration is incremental |
| Astro with React islands for interactive components | Medium migration | Low–medium for mostly static content | Low on static hosting | Low–medium | Strong alternative if the team is willing to restructure the site for content-first delivery |
| Next.js | Medium–high | Higher framework surface area | Depends on hosting and server features | Medium | Not justified unless SSR, server rendering, CMS, or application functionality becomes a real requirement |

**Recommendation:** keep the existing React/Vite foundation for the first implementation, add real URL routes, and ensure public routes are pre-rendered or otherwise delivered with indexable page content and correct metadata. Reconsider Astro only if the refactor is already substantial and the site remains predominantly content and lead generation. Do not migrate to Next.js solely because it is fashionable.

### 17.1 Form delivery options

The quote form is a business-critical lead channel. Choose the lightest option that gives Stardell reliable delivery and visibility.

| Approach | Complexity | Maintenance | Cost / lock-in | Appropriate when |
|---|---|---|---|---|
| Managed form provider (e.g. Formspree/Basin-class service) | Low | Low | Recurring provider dependency; inspect retention, limits and data location | A small business needs a reliable launch without building a backend |
| CRM-native form (e.g. HubSpot) | Low–medium | Low–medium | More platform dependency; CRM feature/plan constraints | Stardell already has a CRM and will actually manage leads there |
| Owned API endpoint + database/CRM integration + transactional email provider | Medium–high | Medium | More control; engineering and operational responsibility | Lead ownership, integrations, reporting, or custom workflow justify it |

Do not select a vendor based on a demo alone. Verify attachment handling, spam controls, data retention, access permissions, delivery failure alerts, exportability, privacy terms, and whether the business will respond to submissions. The form's success state must only follow an accepted submission.

### 17.2 Suggested application boundaries

Keep the business site content-led and avoid introducing domain complexity it does not need.

- **Route layer:** URL, metadata, page shell and navigation state.
- **Content model:** service-family content, FAQs, approved contact details and verified credentials.
- **Presentation:** page-specific compositions built from a limited set of primitives.
- **Interaction:** service selectors, accordions and adaptive enquiry state.
- **Submission boundary:** server/provider adapter for validation, persistence/delivery and error handling.
- **Observability:** privacy-aware enquiry reference, operational error logging, and conversion events that do not capture unnecessary personal data.

Suggested route/data relationship:

```mermaid
flowchart LR
  A[URL route] --> B[Page composition]
  B --> C[Service content model]
  B --> D[Shared design primitives]
  B --> E[Page-specific visual sections]
  E --> F[Customer action]
  F --> G[Enquiry boundary]
  G --> H[Confirmed delivery / CRM]
```

Keep service content out of JSX where it is genuinely reusable. Do not abstract every unique section into a universal `SectionRenderer`; page-specific art direction is part of the product.

---

## 18. Business data and content model

Maintain a single canonical source for facts that appear in multiple places. This reduces the risk of the phone number, trading hours, address, or policy diverging between the header, footer, contact page and enquiry journey.

A practical initial data model should include:

- **Business profile:** public name, legal name if needed, email, verified phone, address, hours, location coordinates and confirmed service area.
- **Service family:** slug, public label, customer problem, service description, included work, exclusions, relevant FAQs, image references, quote-intent key and verification status.
- **Credential:** exact credential name, holder (person or business), issuing/recognising body, identifier, validity/current-status date, evidence reference and display permission.
- **Project:** location at an appropriately non-sensitive level, work type, date, approved photos, description, customer permission and evidence status.
- **Enquiry schema:** service intent, property type, suburb, description, attachments, contact details, consent text version, timestamp, submission reference and delivery state.

Do not expose internal verification flags to visitors. Use them in the content workflow to stop unapproved data from reaching public pages.

---

## 19. Measurement and post-launch learning

Do not optimise solely for clicks on the largest button. Instrument the meaningful stages of the customer journey, subject to the site's privacy notice and consent requirements.

Suggested events:
- Service-family selected.
- Service detail viewed.
- Phone CTA activated.
- Quote flow started.
- Quote step completed.
- Quote validation error.
- Quote submission accepted.
- Quote submission failed.
- FAQ expanded.

Do not record form values, names, phone numbers, email addresses, uploaded file names or free-text descriptions in analytics.

Initial review questions after launch:
- Which service pages create the most qualified enquiries?
- Where do visitors abandon the quote flow?
- Do visitors use the telephone route instead of the form?
- Which customer situations are difficult to route?
- Do solar visitors understand the new-equipment-only policy before submitting?
- Are commercial visitors finding enough scope detail to make an informed enquiry?

Use this evidence to adjust service prominence and page content. Do not assume all five service families generate equal revenue or have equal business value.

---

## 20. Detailed prototype acceptance checklist

### Homepage hero
- [ ] The visitor can identify Stardell as an electrical contractor at first glance.
- [ ] Centered typography feels intentional and is integrated with the photograph.
- [ ] The image supports the service category and is not misleadingly presented as a Stardell project.
- [ ] Text remains readable over the brightest and most detailed parts of the crop.
- [ ] Desktop, tablet and mobile crops have been art-directed separately.
- [ ] Headline line breaks do not create a stranded word or an awkward short final line.
- [ ] The hero has no redundant badge, decorative dot, trust strip or third CTA.
- [ ] The hero asset is optimised and does not delay first content.

### Homepage narrative
- [ ] Each section answers a different visitor question.
- [ ] The service index gives equal discovery to all five service families.
- [ ] The page has more than one composition pattern.
- [ ] There is enough quiet space to read between high-impact sections.
- [ ] Every image has a real role in the story.
- [ ] The process and proof sections contain only verified statements.
- [ ] The final enquiry action is obvious but not repeated after every section.

### Service pages
- [ ] Each page leads with a customer problem and names the service clearly.
- [ ] Work scope and exclusions are explained where needed.
- [ ] The page has a distinct composition suited to its subject.
- [ ] Related FAQs and enquiry fields are context-aware.
- [ ] Solar's new-equipment-only policy is visible in the solar journey.
- [ ] No page implies coverage, qualification, response time, emergency availability or guarantees that have not been confirmed.

### Enquiry flow
- [ ] Visitors can choose "not sure" or an equivalent route.
- [ ] Fields are conditional and do not ask irrelevant questions.
- [ ] Back-navigation preserves entered data.
- [ ] File upload is optional, validated and explained.
- [ ] Keyboard focus is managed across steps.
- [ ] Errors are inline and understandable.
- [ ] Success is shown only after the server/provider accepts the submission.
- [ ] Provider/server failure presents a retry and a direct contact alternative.
- [ ] The submission can be found and acted on by the business.

### Quality
- [ ] No console errors or broken assets.
- [ ] No horizontal overflow at narrow viewport widths.
- [ ] Navigation, accordions and quote flow work using keyboard alone.
- [ ] Reduced motion is respected.
- [ ] Touch targets are comfortably sized.
- [ ] Images have dimensions and responsive variants.
- [ ] Fonts are self-hosted and loaded without render-blocking CSS imports.
- [ ] Page routes have meaningful titles, descriptions and share metadata.
- [ ] A physical Android test is completed before launch.
- [ ] Real-user performance is measured after release.

---

## 21. Creative review scorecard

Score each concept from 1 (weak) to 5 (excellent). Add one sentence of evidence for each score; avoid scores based only on preference.

| Dimension | Weight | Review question |
|---|---:|---|
| Business comprehension | 20% | Can a first-time visitor quickly tell what Stardell does and who it serves? |
| Customer-path clarity | 20% | Can each major visitor type find a relevant service and next step? |
| Art direction | 20% | Does the page feel composed, distinctive and specific rather than templated? |
| Content credibility | 15% | Is every important claim supported, and is representative imagery clearly distinguished from project evidence? |
| Mobile experience | 15% | Does the composition feel designed for a phone, not compressed from desktop? |
| Accessibility and performance | 10% | Is the experience usable, readable, responsive and fast? |

A concept fails regardless of total score when it contains fabricated proof, hides the solar limitation, has an inaccessible navigation/form, or makes the central mobile journey unusable.

---

## 22. Handoff instruction for the design/prototyping agent

Treat this document and the existing research library as the source of truth for the next design phase.

**Your assignment is concept design, not production implementation.**

1. Read this blueprint and the existing research files before designing.
2. Build the three hero concepts and a homepage slice using the same content, comparable image quality and the same design tokens.
3. Include responsive layouts at 1440px, 768px and 375px.
4. Prototype the service index and at least one adaptive quote path.
5. Use authentic Stardell assets only where they are available. Otherwise mark imagery as representative concept material.
6. Do not fabricate credentials, testimonials, clients, statistics, team members, completed projects, operating hours or geographical coverage.
7. Do not alter `src/`, `public/`, `index.html`, `package.json` or production configuration during this concept phase.
8. Put all concept work in an isolated design/prototype directory and document how to view it.
9. Include screenshots and a short decision rationale. Explain what changed between concepts and why.
10. Recommend one direction with evidence from the scorecard; do not simply choose the most decorative result.

The goal is to make a design decision with evidence before spending time implementing the full site.
