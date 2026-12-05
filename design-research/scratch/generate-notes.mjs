import fs from 'fs';
import path from 'path';

function rgbToHex(rgbStr) {
  if (!rgbStr) return 'N/A';
  const m = rgbStr.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
  if (!m) return rgbStr;
  const toHex = n => Number(n).toString(16).padStart(2, '0').toUpperCase();
  return `#${toHex(m[1])}${toHex(m[2])}${toHex(m[3])}`;
}

// Per-site qualitative annotations + honest 1-5 rubric scores:
// [Typographic, Composition, Whitespace, Colour, Motion, Form/Interaction, Mobile, BusinessFit]
const ANNOTATIONS = {
  apple: {
    track: 'C', category: 'Consumer Hardware & Product Storytelling',
    what: 'Global benchmark for hardware photography, clean whitespace, and pill CTA discipline.',
    why: 'Selected to study above-the-fold clarity, sticky translucent navigation, and product-first lighting.',
    well: ['Ruthless above-the-fold restraint (headline, 1-line subhead, 2 pill CTAs)', 'Translucent sticky top bar with compact link density', 'Studio-lit hardware isolated on clean off-white canvas'],
    hero: 'Centered product headline above high-contrast studio hardware photography on neutral `#F5F5F7` canvas.',
    z: 'z-0 canvas -> z-10 product imagery -> z-20 centered typography -> z-40 sticky translucent navbar.',
    buttons: 'Solid blue pill primary CTA + hairline pill outline secondary CTA (`border-radius: 980px`).',
    motion: 'Crisp CSS transitions on links/buttons; restrained scroll reveals without decorative noise.',
    fail: 'Product-launch minimalism lacks local service trust signals (location, phone, CoC compliance) needed for a contractor.',
    adapt: 'Adopt the 2-CTA ceiling, pill geometry restraint, and crisp off-white studio surface discipline.',
    scores: [5, 5, 5, 5, 4, 4, 5, 2]
  },
  'teenage-engineering': {
    track: 'C', category: 'Industrial Hardware & Graphic Systems',
    what: 'Swedish audio/industrial design studio famous for utilitarian Swiss grid UI and technical line-art navigation.',
    why: 'Selected for engineering-inspired graphic systems, 1px hairline grids, and technical icon craft.',
    well: ['Ultra-clean dark header band with bespoke thin white technical line-art icons', '1px-ruled tile grid separating product modules without drop-shadow clutter', 'Unmistakable engineering precision without decorative gradients'],
    hero: 'Top black technical directory bar above crisp grey/white 1px-ruled architectural product tiles.',
    z: 'z-0 grid cells -> z-10 hardware reliefs -> z-20 monospace/grotesque index numbers.',
    buttons: 'Sharp rectangular/minimalist grid controls with crisp border state changes.',
    motion: 'Fast, mechanical hover transitions mirroring physical hardware switches.',
    fail: 'Brutalist index-only layout can feel cryptic or intimidating for a homeowner needing an urgent earth-leakage repair.',
    adapt: 'Adapt the 1px hairline grid dividers, numbered index discipline (`01..05`), and custom thin-stroke header icons.',
    scores: [4, 5, 5, 5, 4, 4, 4, 3]
  },
  'nothing-tech': {
    track: 'C', category: 'Hardware Editorial & Technical Typography',
    what: 'Hardware brand combining dot-matrix/technical typography with monochrome photographic depth.',
    why: 'Selected to examine how technical display typography and dark/light hardware framing establish authority.',
    well: ['Distinctive dot-matrix/monospace label accents paired with crisp editorial headlines', 'Subtle top translucent pill header floating cleanly over full-bleed hardware macro imagery', 'Restrained palette relying on monochrome greys and one sharp accent'],
    hero: 'Full-bleed macro hardware background with floating translucent header and lower-left editorial title.',
    z: 'z-0 macro photo -> z-10 dark scrim -> z-20 headline/CTA -> z-40 floating pill navbar (modal overlay when region prompt triggers).',
    buttons: 'Sharp uppercase monospace action buttons (`DISCOVER >`) and high-contrast yellow modal CTA.',
    motion: 'Smooth state transitions; zero distracting particle effects.',
    fail: 'Full-screen region-picker modal obscures the first impression; low-contrast transparent hero button needs stronger fill.',
    adapt: 'Adapt floating pill header restraint and monospace eyebrow labels (`01 · COMPLIANCE`).',
    scores: [5, 4, 4, 5, 4, 3, 4, 3]
  },
  linear: {
    track: 'C', category: 'Precision Software & Dark-Surface UI',
    what: 'Benchmark for dark-surface typographic hierarchy, ultra-light page weight (278 KB), and hairline borders.',
    why: 'Selected to study dark foundation contrast, Inter Variable optical sizing, and lightweight engineering.',
    well: ['Exceptional 278 KB total page transfer with zero visual bloat', 'Crisp dark surface (`#08090A`) hierarchy using subtle opacity shifts rather than heavy shadows', 'Confident left-aligned editorial headline with clear 1-line subhead'],
    hero: 'Left-aligned `64px` Inter Variable headline over dark obsidian surface with crisp UI perspective below.',
    z: 'z-0 `#08090A` canvas -> z-10 subtle radial spotlight -> z-20 headline & UI preview -> z-40 sticky nav.',
    buttons: 'High-contrast white pill primary CTA (`Sign up`) paired with muted text links.',
    motion: 'Purposeful micro-transitions (`200ms` ease-out); avoids heavy scroll-jacking.',
    fail: 'Pure dark-mode SaaS UI aesthetic looks like software tooling if applied blindly to residential electrical contracting.',
    adapt: 'Adopt the 278 KB performance discipline and hairline surface layering for Stardell dark bands.',
    scores: [5, 5, 5, 5, 5, 4, 5, 2]
  },
  stripe: {
    track: 'C', category: 'Technical Infrastructure Storytelling',
    what: 'Payments infrastructure platform known for architectural grids and multi-layer technical diagrams.',
    why: 'Selected for multi-column technical layouts and interactive capability visualization.',
    well: ['Crisp vertical hairline guide grid running cleanly down the viewport', 'Live interactive UI diagrams showing how invisible infrastructure works', 'Clear separation of high-level value proposition from developer depth'],
    hero: 'Left-aligned `Geist`/sans headline paired with diagonal flowing mesh gradient and live GDP ticker.',
    z: 'z-0 grid lines -> z-10 animated gradient mesh -> z-20 typography & dual CTAs -> z-30 partner logo strip.',
    buttons: 'Vibrant indigo pill CTA (`Get started >`) + neutral outline secondary CTA.',
    motion: 'Animated canvas mesh + smooth micro-transitions on interactive product cards.',
    fail: 'Mesh gradient / aurora aesthetic is explicitly rejected for Stardell as generic tech-startup visual shorthand.',
    adapt: 'Adapt the vertical structural guide grid and layered card storytelling—not the gradient mesh.',
    scores: [5, 5, 4, 3, 4, 5, 4, 2]
  },
  vercel: {
    track: 'C', category: 'Architectural Minimalism & Grid Hairlines',
    what: 'Cloud infrastructure platform showcasing extreme Swiss-grid clarity and stark black/white contrast.',
    why: 'Selected to study 1px structural grids, restrained palette, and architectural whitespace.',
    well: ['Pure white/off-white architectural grid with 1px structural borders', 'Tight `64px` Geist Sans display headline with generous negative space', 'Clean dual-button CTA pair (`Deploy now` black pill + `Talk to sales` white outline pill)'],
    hero: 'Asymmetric left headline + centered geometric mark + right 3-line capability index over structural grid.',
    z: 'z-0 hairline grid -> z-10 center graphic -> z-20 asymmetric text blocks -> z-40 sticky header.',
    buttons: 'Stark `#171717` pill primary CTA with crisp `#FFFFFF` secondary outline button.',
    motion: 'Snappy tab switching and subtle hover highlights.',
    fail: 'Abstract geometric minimalism feels cold and disembodied for homeowners seeking physical installation trust.',
    adapt: 'Adopt the 3-zone grid geometry (headline left, visual anchor center, 3-item summary right) using real electrical hardware photography.',
    scores: [5, 5, 5, 5, 4, 4, 5, 2]
  },
  ubiquiti: {
    track: 'C', category: 'Network & Physical Infrastructure Hardware',
    what: 'Hardware and enterprise network infrastructure vendor blending studio hardware renders with live topology schematics.',
    why: 'Selected for how physical hardware racks, cables, and technical topology diagrams share one cohesive canvas.',
    well: ['Seamless visual bridge between physical rack hardware and clean single-line topology diagrams', 'Crisp `#FFFFFF` surface letting blue status badges and hardware details pop', 'Structured technical spec comparison tables further down the page'],
    hero: 'Full-width hardware rack + live topology interface composition below a clean single-row nav.',
    z: 'z-0 `#FFFFFF` -> z-10 layered hardware/UI render -> z-40 crisp header.',
    buttons: 'Clean cobalt-blue primary CTA (`Store`) with crisp rectangular/pill proportions.',
    motion: 'Responsive interactive diagram hotspots and smooth carousel/tab states.',
    fail: 'Heavy 63-image payload (`1,010 KB` initial + lazy assets) and hardware-ecommerce framing must not turn Stardell into a store.',
    adapt: 'Adapt the pairing of physical installation photography with clean single-line electrical schematics.',
    scores: [4, 5, 4, 5, 4, 5, 4, 4]
  },
  'victron-energy': {
    track: 'C', category: 'Power Conversion & Inverter Engineering',
    what: 'Global inverter, MPPT, and off-grid energy manufacturer widely installed across South Africa.',
    why: 'Selected as an energy/inverter benchmark showing technical documentation discovery and real-world case studies.',
    well: ['Immediate technical manual search bar (`Multiplus-II Manual`) plus 5 clean horizontal category tiles', 'Editorial real-world infrastructure case study (`This town kept the water running when the power went out`)', 'Authentic hardware lineup framing without vague lifestyle stock'],
    hero: 'Deep royal-blue gradient backdrop framing real blue inverter/MPPT units around a centered headline and search bar.',
    z: 'z-0 blue radial gradient -> z-10 hardware ring -> z-20 headline & search bar -> z-30 5-tile category strip.',
    buttons: 'Dark navy pill CTA (`Discover`) + circular blue search trigger.',
    motion: 'Interactive carousel slides and clean hover states on category tiles.',
    fail: 'Heavy `4,861 KB` initial transfer weight and all-blue manufacturer branding would look derivative for a multi-service electrical contractor.',
    adapt: 'Adapt the horizontal 5-category hardware/service strip and story-led case study section.',
    scores: [4, 4, 4, 3, 3, 4, 4, 4]
  },
  enphase: {
    track: 'C', category: 'Solar & Microinverter Systems (ZA)',
    what: 'Solar microinverter & battery platform localized for South Africa.',
    why: 'Selected to evaluate consumer-facing solar storytelling and contrast discipline.',
    well: ['Clean dark top header separating Homeowners, Business owners, and Installers', 'Focused `Get Enphase` amber-orange action pill', 'Clean mobile responsive typography scaling (`64px` -> `32px`)'],
    hero: 'Full-bleed sunlit tree canopy photo with centered `64px` white headline and two pill buttons.',
    z: 'z-0 sunlit photo -> z-20 white text (lacking scrim!) -> z-40 black header + bottom cookie card.',
    buttons: 'High-contrast white pill (`Learn more`) + translucent ghost pill (`Watch video`).',
    motion: 'Background video loop in hero.',
    fail: 'CRITICAL FAILURE OBSERVED: White text over a bright sun-flared tree canopy with zero contrast scrim drops readability below ~1.3:1. Cookie banner dominates bottom fold.',
    adapt: 'Use as proof of why directional dark scrims are mandatory over outdoor/solar photography.',
    scores: [4, 3, 4, 3, 3, 3, 4, 3]
  },
  wago: {
    track: 'C', category: 'Electrical Connection & Automation Hardware',
    what: 'German electrical terminal block, DIN-rail, and industrial automation manufacturer.',
    why: 'Selected for precision electrical component photography and B2B sector navigation.',
    well: ['Crisp studio macro photography of lever-nut connectors and DIN-rail modules on clean white ground', 'Custom `WAGO Connective Var` brand typeface with strong technical precision', 'Clear B2B customer service & downloads access in header'],
    hero: 'Split showcase pairing isolated macro WAGO connectors on left with framed application card on right.',
    z: 'z-0 white canvas -> z-10 hero photo/product split -> z-20 floating white editorial card -> z-40 search header.',
    buttons: 'Clean outlined pill button (`> Read more`) with high-contrast green brand search icon.',
    motion: 'Timed story progress bars beneath hero showcase.',
    fail: 'Enterprise product-catalog search bar in header suits a 10,000-SKU manufacturer, not a KZN contracting firm.',
    adapt: 'Adapt the macro component studio lighting and sharp framed white editorial callout cards.',
    scores: [4, 4, 4, 4, 3, 4, 4, 3]
  },
  'ckr-engineers': {
    track: 'C', category: 'South African MEP & Electrical Engineering Consultancy',
    what: 'Established South African multi-disciplinary MEP consulting engineering firm.',
    why: 'Selected as a primary South African MEP benchmark to inspect local technical positioning.',
    well: ['Clean minimalist centered wordmark top bar (`About CKR`, `Our Services`, `Projects`, `Connect`)', 'Covers full South African engineering scope (HV, LV, lightning, backup power)', 'Subtle dark split scrim on left half of hero keeps headline legible'],
    hero: '50/50 dark translucent overlay over an isometric 3D renewable-energy terrain graphic, followed by 4 image tiles.',
    z: 'z-0 3D graphic -> z-10 left 50% dark scrim -> z-20 headline & 4 category tiles.',
    buttons: 'Arrow carousel controls and linked category tiles (lacks clear primary quotation CTA above fold).',
    motion: 'Multi-slide carousel rotation.',
    fail: 'Uses dated 3D isometric grass-block clipart and puts white text (`PROJECTS`, `CONNECT`, `BBBEE`, `TEAM`) over bright stock office photos with weak contrast; missing H1 element (`h1Count: 0`).',
    adapt: 'Shows how easily Stardell can differentiate locally through authentic photography, real H1 hierarchy, and clear CTAs.',
    scores: [2, 3, 3, 3, 2, 2, 3, 3]
  },
  'ght-mep': {
    track: 'C', category: 'MEP Engineering Consultancy',
    what: 'US-based Mechanical, Electrical & Plumbing engineering consultancy widely cited for clean web architecture.',
    why: 'Selected to inspect editorial typography laid directly over engineering collaboration imagery.',
    well: ['Commanding `82px` `Matter` headline split asymmetrically across full-bleed darkened hero photography', 'Ultra-clean top bar (geometric wordmark left, crisp 3-line menu icon right)', 'Projects index indicator (`PROJECTS 1/3`) anchored in crisp white bottom strip'],
    hero: 'Full-bleed darkened photograph with asymmetric `82px` white display headline and minimal bottom project pager.',
    z: 'z-0 photo -> z-10 dark tint -> z-20 split headline & scroll cue -> z-30 bottom white index strip.',
    buttons: 'Minimalist arrow navigation and downward scroll trigger.',
    motion: 'Smooth slide transitions across featured projects.',
    fail: 'Zero direct phone/contact shortcut in top bar works for large B2B RFP consultants but creates friction for urgent KZN homeowners.',
    adapt: 'Adapt the asymmetric oversized typography over dark-tinted photography + bottom index strip.',
    scores: [5, 5, 5, 5, 4, 3, 4, 4]
  },
  wsp: {
    track: 'C', category: 'Global Engineering & Infrastructure Consultancy',
    what: 'Global engineering firm with major South African MEP and power infrastructure practice.',
    why: 'Selected to study large-scale architectural typography (`96px`) and stark dark/red editorial discipline.',
    well: ['Massive `96px` `PPNeueMontreal-Bold` centered display headline on matte charcoal `#1B1918`', 'Crisp hairline-separated utility top bar dividing primary navigation from corporate/contact links', 'Clean mobile scaling (`96px` -> `42.75px`) with zero horizontal overflow'],
    hero: 'Full-viewport dark matte canvas with centered uppercase `96px` headline and sharp rectangular red CTA.',
    z: 'z-0 `#1B1918` dark canvas/video -> z-20 centered H1 + CTA -> z-40 hairline-divided dark nav.',
    buttons: 'Sharp rectangular `#E1251B` button (`Make an impact with us`) with zero border radius.',
    motion: 'Subtle ambient background toggle (`||` pause control bottom-right — strong accessibility awareness!).',
    fail: '4.0 MB initial page weight (`4,033 KB`) and abstract corporate slogan (`SEE THE WORLD DIFFERENTLY`) lack trade specificity.',
    adapt: 'Adapt the hairline-divided header, sharp architectural button geometry, and explicit motion pause control.',
    scores: [5, 4, 5, 4, 4, 3, 4, 3]
  },
  'arup-mep': {
    track: 'C', category: 'Global Building Services (MEP) Engineering',
    what: 'Arup’s dedicated Building Services Engineering (MEP) capability interior page.',
    why: 'Selected specifically as an interior-page header benchmark beyond a plain title-and-paragraph banner.',
    well: ['Horizontal 3-panel architectural project photo triptych bleeding off the right viewport edge', 'Editorial `68px` `Spectral` serif headline paired cleanly below `<- Back to services` breadcrumb', 'Clean white gallery surface letting building photography carry the colour'],
    hero: 'Breadcrumb -> 3-card architectural photo triptych -> large `68px` editorial serif H1 underneath.',
    z: 'z-0 `#FFFFFF` -> z-10 3-photo strip -> z-20 headline & breadcrumb -> z-40 sticky nav.',
    buttons: 'Subtle text breadcrumb + understated editorial links.',
    motion: 'Clean horizontal photo hover states.',
    fail: 'Large cookie banner occludes bottom-left heading on initial load.',
    adapt: 'SUPERB interior-page header pattern for Stardell’s individual Service Family pages (e.g., Commercial or Solar).',
    scores: [5, 5, 5, 5, 3, 3, 4, 4]
  },
  'buro-happold': {
    track: 'C', category: 'Global MEP & Building Environments Engineering',
    what: 'Buro Happold’s Building Services Engineering (MEP) interior specialism page.',
    why: 'Selected for technical axonometric MEP illustration integrated directly behind a knocked-out H1 strip.',
    well: ['Monochrome 3D axonometric MEP ductwork/conduit/plant-room technical illustration across hero', 'High-contrast white rectangular highlight strip behind black H1 ensures guaranteed legibility over complex linework', 'Minimalist header with clean `Menu` + search trigger'],
    hero: 'Axonometric grey technical MEP model behind a knocked-out white headline banner.',
    z: 'z-0 axonometric technical render -> z-10 white headline strip -> z-20 black H1 -> z-50 consent modal.',
    buttons: 'Minimalist outline controls.',
    motion: 'Static crisp rendering.',
    fail: 'Centered modal cookie gate blocks first-paint hero inspection.',
    adapt: 'Adapt the axonometric/schematic technical background paired with a crisp solid-fill headline container.',
    scores: [4, 5, 4, 5, 3, 3, 4, 4]
  },
  'span-io': {
    track: 'C', category: 'Smart Electrical Panels & Circuit Control',
    what: 'Hardware & software maker of smart residential electrical distribution panels.',
    why: 'Selected for how an electrical-panel product presents circuit-level clarity and oversized hero typography.',
    well: ['Oversized left-aligned stacked H1 (`Harness your power`) paired with real circuit-breaker phone telemetry UI', 'Clean bright orange pill CTA (`Upgrade Panel`) standing out against dark architectural slate', 'Clear navigation separating homeowners (`Why SPAN?`) from trade (`Professionals`)'],
    hero: 'Full-bleed dark-scrimmed photograph of hands holding a live circuit-breaker control app beside oversized left H1.',
    z: 'z-0 photo -> z-10 gradient scrim -> z-20 left H1 & right caption -> z-30 hexagonal press strip -> z-40 translucent nav.',
    buttons: 'High-contrast `#FF5500` orange pill (`Upgrade Panel`) + white outline announcement pill.',
    motion: 'Smooth scroll-linked panel reveals.',
    fail: 'Floating accessibility widget + chat launcher clutter bottom corners; US-centric smart-panel pitch differs from multi-service SANS contracting.',
    adapt: 'Adapt the pairing of circuit-level DB-board clarity with bold asymmetric typography.',
    scores: [5, 5, 4, 4, 4, 4, 4, 4]
  },
  sunrun: {
    track: 'C', category: 'Residential Solar & Storage Installer',
    what: 'Major US residential solar and battery installation provider.',
    why: 'Selected to inspect conversion-focused residential solar hero composition and location-aware header utility.',
    well: ['Utility top bar with location selector + direct toll-free quote phone line', 'Clean residential home architecture showing both rooftop solar and wall-mounted battery storage in one real frame', 'Clear scannable 3-word value headline (`Price. Quality. Confidence.`)'],
    hero: 'Residential timber-and-brick home photo with dark upper scrim, crisp white headline, and high-contrast white pill CTA.',
    z: 'z-0 photo -> z-10 top dark scrim -> z-20 headline & white pill CTA -> z-40 utility + main nav (z-50 cookie & AI chat popups).',
    buttons: 'Crisp white pill (`Get a quote`) on dark photo; dark pill further down.',
    motion: 'Minimal, conversion-focused.',
    fail: 'Aggressive bottom-left cookie popup + bottom-right "Ask AI" chat box create immediate visual clutter above the fold.',
    adapt: 'Adopt the utility top-bar phone shortcut and showing physical wall-mounted backup hardware in real residential context.',
    scores: [4, 4, 4, 4, 3, 4, 4, 4]
  },
  'durban-solar': {
    track: 'G', category: 'Durban / KZN Solar & Battery Specialist (Competitor)',
    what: 'Durban-based specialist installer of Tesla Powerwall and Sigenergy systems across KZN.',
    why: 'Selected as the highest-craft local KZN competitor discovered in Track G.',
    well: ['Strongest local KZN visual craft: `92.16px` `Archivo` mixed-weight display type over dark-scrimmed SA home architecture', 'Interactive local ZAR bill/system estimator (`R3 500` -> `5 kWp` sizing) and time-of-day load-shedding scrub', 'Filterable gallery of real Durban battery/conduit installations + ECSA / SAPVIA PV GreenCard trust bar'],
    hero: 'Floating dark glass pill navbar over dark architectural brick-and-solar home with oversized mixed-weight headline and dual CTAs.',
    z: 'z-0 SA home photo -> z-10 dark scrim & dot-grid texture -> z-20 headline + 2 CTAs + trust marquee -> z-40 floating pill nav.',
    buttons: 'High-contrast orange pill (`BOOK A SITE SURVEY ->`) + dark outline pill (`COMPARE BATTERIES`).',
    motion: 'Clean interactive gallery filters, FAQ accordions, and load-shedding timeline scrubber.',
    fail: 'Narrowly focused on premium battery/solar hardware only—does not handle general residential wiring, DB repairs, CoCs, or commercial maintenance.',
    adapt: 'BENCHMARK REFERENCE for KZN: proves Stardell can achieve this level of digital craft while winning on broader Master-Electrician + CoC + commercial + solar scope.',
    scores: [5, 5, 5, 5, 4, 5, 5, 5]
  },
  'vns-electrical': {
    track: 'G', category: 'Queensburgh / Escombe Electrical Contractor (Direct Local Competitor)',
    what: 'Local electrical and maintenance contractor operating directly in Escombe, Queensburgh.',
    why: 'Selected as Stardell’s nearest direct geographic competitor in Queensburgh.',
    well: ['Authentic photography of branded VNS service vans outside a KZN solar property builds immediate local trust', 'Clear single-row centered navigation around logo (`Home`, `About`, `Services`, `Work`, `Solar`, `Contact`)', 'Zero horizontal mobile overflow'],
    hero: 'Full-width photo carousel of branded vans + solar roof with centered uppercase white headline and amber button.',
    z: 'z-0 photo carousel -> z-10 dark flat scrim -> z-20 centered text & CTA -> z-40 white header.',
    buttons: 'Flat amber rectangular button (`CONTACT US`) with black text.',
    motion: 'Basic carousel slide fade.',
    fail: '5.45 MB (`5,447 KB`) total page weight for only 10 images; generic headline (`SPECIALIZING IN ROUTINE MAINTENANCE AND EMERGENCY REPAIRS.`); lacks H1 tag (`h1Count: 0`) and service depth.',
    adapt: 'Validates the trust value of real local KZN fleet/site photos—while showing how easy it is to outperform them on performance and UX.',
    scores: [2, 3, 3, 3, 2, 2, 3, 4]
  },
  'pinetown-electrical': {
    track: 'G', category: 'Pinetown / Durban Electrical Contractor (Local Competitor)',
    what: 'Family-run electrical contractor serving Pinetown and Durban.',
    why: 'Selected as an Inner-West KZN competitor adjacent to Queensburgh/Malvern.',
    well: ['Immediate phone numbers, office hours, and after-hours mobile number visible in orange strip right below hero', 'Zero horizontal mobile overflow'],
    hero: 'Full-width stock photo of pliers/wire strippers on blueprint drawings above a bright orange 4-column hours/phone strip.',
    z: 'z-0 stock photo -> z-20 grey nav bar + orange contact strip.',
    buttons: 'Plain text links only (`HOME`, `GALLERY`, `CONTACT US`).',
    motion: 'Static slider dots.',
    fail: 'ANTIREFERENCE: Page `<title>` still reads `"My WordPress Blog"`, 3-link minimal site lacks CoC/solar/commercial service explanations, generic stock pliers photo, dated grey header.',
    adapt: 'Keep the immediate visibility of office hours and landline, discard everything else.',
    scores: [2, 2, 2, 2, 1, 2, 3, 3]
  },
  'berea-electrical': {
    track: 'G', category: 'Durban / Queensburgh / Malvern Electrical Contractor (Direct Competitor)',
    what: 'Durban electrical contractor explicitly listing Queensburgh, Malvern, Pinetown, and Westville coverage.',
    why: 'Selected as a direct Durban/Queensburgh competitor offering domestic, commercial, CoCs, and backup power.',
    well: ['Covers broad service mix (CoCs, inverters, generators, domestic/commercial)', 'Explicitly lists address and dual phone lines in top utility bar'],
    hero: 'Close-up hard-hat electrician stock photo overlaid with diagonal scanline texture and centered `"BEE LEVEL 1"` text.',
    z: 'z-0 stock photo -> z-10 diagonal halftone pattern -> z-20 white/orange centered text -> z-40 dark transparent header.',
    buttons: 'Minimalist slider controls.',
    motion: 'Carousel slides.',
    fail: 'ANTIREFERENCE: Unreadable orange text (`Electrical Contractor - 30 years Service in Durban.`) over dark photo (`~2.0:1` contrast); dated diagonal scanline pattern; dark red logo on dark grey header fails contrast; zero primary quote CTA.',
    adapt: 'Negative benchmark demonstrating why orange-on-photo text and scanline overlays must be avoided.',
    scores: [2, 2, 2, 1, 2, 2, 3, 3]
  },
  'reliant-energy': {
    track: 'G', category: 'Umhlanga / KZN Solar Contractor (Competitor)',
    what: 'KZN solar and backup power installer based in Umhlanga.',
    why: 'Selected as a KZN solar competitor.',
    well: ['Clear 5-item navigation (`HOME`, `ABOUT`, `SERVICES`, `PRODUCTS`, `CONTACT`)', 'Addresses residential and commercial solar/battery needs across KZN'],
    hero: 'Full-bleed dusk commercial solar photo with centered Poppins headline and rounded white pill (`Get A Quote`).',
    z: 'z-0 photo -> z-20 white text + pill CTA -> z-40 white header & dark bottom cookie bar.',
    buttons: 'White rounded pill (`Get A Quote`) with crimson text.',
    motion: 'Curved SVG bottom wave divider.',
    fail: 'Horizontal mobile overflow (`ovX375: true`), generic eco-cliché copy (`"Eco-friendly energy solutions for a sustainable future"`), and dated curved-wave section divider.',
    adapt: 'Avoid cliché sustainability headlines and curved SVG wave dividers; verify `overflow-x` at 375px.',
    scores: [3, 3, 3, 3, 2, 3, 2, 3]
  },
  schmidhauser: {
    track: 'G', category: 'Cape Town Electrical & Multi-Trade Contractor',
    what: 'Multi-trade Cape Town contractor handling electrical, plumbing, marine, solar, and construction.',
    why: 'Selected to evaluate multi-service navigation and compliance CTA placement in a South African trades business.',
    well: ['Explicit `REQUEST A COMPLIANCE INSPECTION` button alongside `NEED A PLUMBER/ELECTRICIAN` in hero', 'Direct WhatsApp floating widget + visible `+27 21 424 4588` number'],
    hero: 'Close-up glowing filament lightbulb photo with left-aligned uppercase headline and two neon lime-green pill CTAs.',
    z: 'z-0 bulb photo -> z-20 white text & lime pills -> z-40 white 10-link header + bottom-right WhatsApp button.',
    buttons: 'Neon lime-green `#84CC16`-class pill buttons with white text (`< 2.2:1` contrast failure).',
    motion: 'Static hero with floating WhatsApp widget.',
    fail: 'ANTIREFERENCE: Overcrowded 10-item header wraps onto 2 lines (`Compliance Inspections`, `HVAC Enquiries`, `Contact Us`); white text on bright glowing bulb filament; neon green buttons fail WCAG AA contrast (`~2.0:1`).',
    adapt: 'Keep explicit compliance-inspection CTA language, eliminate 10-link header bloat and low-contrast lime pills.',
    scores: [2, 2, 2, 1, 2, 3, 3, 3]
  },
  'kbs-electrical': {
    track: 'G', category: 'Cape Town CoC & Commercial Electrical Contractor',
    what: 'Cape Town electrical contractor specialising in CoCs, electric fencing, and commercial compliance.',
    why: 'Selected as a dedicated SA CoC-focused contractor benchmark.',
    well: ['Strong CoC-specific page focus and clear SANS 10142-1 explanation', 'Clear trust bullets above the fold (`Authorised to issue a COC`, `Fully compliant with SA safety standards`)'],
    hero: 'No traditional photo hero—black header with glowing red filament bulb graphic above a white 4-icon trust strip and 3 grey service cards.',
    z: 'z-0 `#FFFFFF` -> z-10 grey cards -> z-40 black header.',
    buttons: 'Solid red rectangular CTA (`Request a COC Inspection`).',
    motion: 'None.',
    fail: 'ANTIREFERENCE: Missing `<h1>` (`h1Count: 0`); generic 4-icon strip + repeated 3-column grey card grid with flat clip-art icons; glowing lightbulb graphic in header; aggressive pure-red alert colour used as primary brand accent.',
    adapt: 'Adopt the clear SANS 10142-1 compliance prose while rejecting the 3-column clip-art card grid and black/red header.',
    scores: [2, 1, 3, 2, 1, 2, 3, 4]
  },
  'maritz-electrical': {
    track: 'G', category: 'South African Commercial & Lighting Contractor',
    what: 'Commercial and high-mast lighting electrical contractor in South Africa.',
    why: 'Selected to see how SA commercial-focused contractors present turnkey infrastructure.',
    well: ['Dark architectural night photography avoids cheap daytime hard-hat clichés', 'Clean geometric monogram logo + top utility bar with tender email and phone'],
    hero: 'Full-viewport night office-park photograph with centered monogram and thin orange slogan above scroll arrow.',
    z: 'z-0 night photo -> z-10 dark tint -> z-20 centered logo/text/arrow -> z-40 transparent nav + top bar.',
    buttons: 'Circular white downward-arrow scroll button only above fold.',
    motion: 'Smooth anchor scroll.',
    fail: 'Thin orange headline (`24px` Roboto) over lit office windows loses contrast and feels undersized; zero actionable quote CTA above the fold.',
    adapt: 'Adopt clean commercial architecture photography at dusk/night, but pair with large high-contrast white display type and a clear primary CTA.',
    scores: [2, 3, 3, 3, 2, 2, 3, 3]
  },
  'kzn-electrical': {
    track: 'G', category: 'KwaZulu-Natal Electrical Engineering & Maintenance (Competitor)',
    what: 'KwaZulu-Natal electrical contractor established 1997.',
    why: 'Selected as a regional KZN electrical competitor.',
    well: ['Clean regional identity crest and concise 5-tab navigation (`Home`, `Services`, `Project Gallery`, `About`, `Contact`)'],
    hero: 'Dated grey-gradient banner with utility-pole sketch, oversized ghost `"Home"` watermark, and framed blue traffic-light-trail stock photo.',
    z: 'z-0 dark charcoal -> z-10 faded `"Home"` watermark + utility pole -> z-20 stock photo -> z-30 grey header.',
    buttons: 'Tab bar links only; zero CTA.',
    motion: 'None.',
    fail: 'ANTIREFERENCE: Broken mobile horizontal overflow (`ovX375: true`); 13px Arial body text; irrelevant stock traffic-light-trails photo; giant faded `"Home"` watermark; empty placeholder appearance.',
    adapt: 'Pure negative benchmark illustrating legacy KZN contractor web debt that Stardell can immediately outclass.',
    scores: [1, 1, 1, 2, 1, 1, 1, 2]
  }
};

for (const [slug, meta] of Object.entries(ANNOTATIONS)) {
  const mPath = `design-research/sources/${slug}/metrics.json`;
  if (!fs.existsSync(mPath)) { console.log('MISSING metrics:', slug); continue; }
  const m = JSON.parse(fs.readFileSync(mPath, 'utf8'));
  if (m.status !== 'OK' || !m.data) { console.log('NOT OK:', slug); continue; }
  const dt = m.data.desktop;
  const mb = m.data.mobile;
  const prefix = `design-research/screens/${meta.track}/${meta.track}-${slug}`;

  const bgs = (dt.topBackgrounds || []).slice(0, 5).map(([c]) => `${rgbToHex(c)} (\`${c}\`)`).join(', ') || 'Not captured';
  const txts = (dt.topTextColors || []).slice(0, 5).map(([c]) => `${rgbToHex(c)} (\`${c}\`)`).join(', ') || 'Not captured';
  const fonts = (dt.fontsLoaded || []).slice(0, 6).join(', ') || 'System/fallback';
  const fontFiles = (dt.fontFiles || []).map(f => `- \`${f.name}\` (${Math.round(f.bytes / 1024)} KB)`).join('\n') || '- None detected via PerformanceResourceTiming';

  const screenPaths = [
    `${prefix}-1440-hero.png`,
    `${prefix}-1440-fullpage.png`,
    `${prefix}-768-hero.png`,
    `${prefix}-375-hero.png`,
    `${prefix}-375-fullpage.png`
  ].filter(p => fs.existsSync(p));

  const lines = [
    `# Source Evaluation: ${slug}`,
    '',
    `- **Source name:** ${dt.title || slug}`,
    `- **Exact URL:** ${m.url}`,
    `- **Industry / Category:** ${meta.category} (Track ${meta.track})`,
    `- **Date inspected:** ${m.dateInspected}`,
    `- **What it is:** ${meta.what}`,
    `- **Why it was selected:** ${meta.why}`,
    '',
    '## Three Things It Does Exceptionally Well',
    `1. ${meta.well[0]}`,
    `2. ${meta.well[1]}`,
    `3. ${meta.well[2]}`,
    '',
    '## Visual & Technical Breakdown',
    `- **Hero composition:** ${meta.hero}`,
    `- **Layers and approximate z-order:** ${meta.z}`,
    `- **Type families loaded:** ${fonts}`,
    '- **Actual computed typography values (Desktop 1440×900 & Mobile 375×812):**',
    `  - **H1 (Desktop):** ${dt.h1 ? `\`${dt.h1.fontFamily}\` · \`${dt.h1.fontSize}\` · weight \`${dt.h1.fontWeight}\` · line-height \`${dt.h1.lineHeight}\` · letter-spacing \`${dt.h1.letterSpacing}\`` : 'No visible `<h1>` detected (h1Count: 0)'}`,
    `  - **H1 (Mobile 375px):** ${mb?.h1 ? `\`${mb.h1.fontSize}\` · line-height \`${mb.h1.lineHeight}\`` : 'No visible `<h1>` detected'}`,
    `  - **H2 (Desktop):** ${dt.h2 ? `\`${dt.h2.fontFamily}\` · \`${dt.h2.fontSize}\` · weight \`${dt.h2.fontWeight}\` · line-height \`${dt.h2.lineHeight}\`` : 'None detected'}`,
    `  - **Body (Desktop):** ${dt.body ? `\`${dt.body.fontFamily}\` · \`${dt.body.fontSize}\` · line-height \`${dt.body.lineHeight}\`` : 'N/A'}`,
    '- **Palette (measured computed CSS values):**',
    `  - **Dominant backgrounds:** ${bgs}`,
    `  - **Dominant text / foregrounds:** ${txts}`,
    `  - **Primary button:** ${dt.primaryBtn ? `bg \`${rgbToHex(dt.primaryBtn.backgroundColor)}\` / text \`${rgbToHex(dt.primaryBtn.color)}\` / radius \`${dt.primaryBtn.borderRadius}\`` : 'None detected above fold'}`,
    `  - **Secondary button:** ${dt.secondaryBtn ? `bg \`${rgbToHex(dt.secondaryBtn.backgroundColor)}\` / text \`${rgbToHex(dt.secondaryBtn.color)}\` / radius \`${dt.secondaryBtn.borderRadius}\`` : 'None detected above fold'}`,
    `- **Spacing, content widths & grid structure:** Max measured container width \`${dt.maxContainerWidth || 'Full-bleed / fluid'}px\`; total document height \`${dt.docHeight}px\`; header height \`${dt.header?.height || 'N/A'}px\`.`,
    `- **Buttons and hover/interaction observations:** ${meta.buttons}`,
    `- **Motion behaviour:** ${meta.motion}`,
    `- **Mobile (375×812) observations:** Horizontal overflow: \`${mb?.overflowX}\`; mobile doc height \`${mb?.docHeight || 'N/A'}px\`.`,
    `- **Accessibility observations:** \`lang\` attribute present: \`${dt.a11y?.hasLang}\`; \`<h1>\` count: \`${dt.a11y?.h1Count}\`; images missing \`alt\`: \`${dt.a11y?.imgsMissingAlt}\` of \`${dt.imgCount}\`; skip-to-content link present: \`${dt.a11y?.hasSkipLink}\`.`,
    `- **Performance observations:** Total transferred \`${dt.totalTransferredKB} KB\` across measured resource entries; \`${dt.imgCount}\` \`<img>\` elements.`,
    fontFiles,
    '',
    '## Stardell Applicability',
    `- **What would fail for Stardell:** ${meta.fail}`,
    `- **What could be adapted:** ${meta.adapt}`,
    '',
    '## Evidence Screenshots',
    ...screenPaths.map(p => `- [${path.basename(p)}](file:///c:/Users/garah/Downloads/stardell-electrical/${p})`),
    '',
    '## Research Rubric Scores (1–5)',
    '| Category | Score |',
    '|---|---|',
    `| Typographic authority | ${meta.scores[0]} / 5 |`,
    `| Composition and depth | ${meta.scores[1]} / 5 |`,
    `| Whitespace and rhythm | ${meta.scores[2]} / 5 |`,
    `| Colour restraint | ${meta.scores[3]} / 5 |`,
    `| Motion with purpose | ${meta.scores[4]} / 5 |`,
    `| Form and interaction craft | ${meta.scores[5]} / 5 |`,
    `| Mobile quality | ${meta.scores[6]} / 5 |`,
    `| Business fit for Stardell | ${meta.scores[7]} / 5 |`,
    ''
  ];
  const md = lines.join('\n');

  fs.writeFileSync(`design-research/sources/${slug}/notes.md`, md);
}
console.log('Generated notes.md for all verified sources.');
