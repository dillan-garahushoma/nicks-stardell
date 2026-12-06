export type ServiceId =
  | 'residential'
  | 'commercial'
  | 'maintenance'
  | 'compliance'
  | 'solar-backup';

export interface ImageAsset {
  webp: string;
  webpMd?: string;
  jpg: string;
  alt: string;
  isPlaceholder?: boolean;
}

export interface ServiceFamily {
  id: ServiceId;
  slug: string;
  route: string;
  title: string;
  shortTitle: string;
  headline: string;
  summary: string;
  editorialIntro: string;
  customerIntent: string;
  intentSubtext: string;
  heroImage: ImageAsset;
  galleryScenes: ImageAsset[];
  capabilities: string[];
  scopeHighlights: string[];
  guidanceNote: string;
  directQuotePreset: ServiceId;
}

export const HERO_MEDIA = {
  desktop: {
    webp: '/images/hero-hardware-desktop.webp',
    webpMd: '/images/hero-hardware-desktop-md.webp',
    jpg: '/images/hero-hardware-desktop.jpg',
    alt: 'Studio architectural composition of a modern hybrid solar inverter, modular backup battery, and flush electrical distribution enclosure mounted on a dark slate wall',
  },
  mobile: {
    webp: '/images/hero-hardware-mobile.webp',
    jpg: '/images/hero-hardware-mobile.jpg',
    alt: 'Vertical studio composition of a wall-mounted inverter, modular backup battery, and steel distribution enclosure on dark navy slate',
  },
} as const;

export const WORKSHOP_MEDIA: ImageAsset = {
  webp: '/images/craftsmanship-workshop.webp',
  webpMd: '/images/craftsmanship-workshop-md.webp',
  jpg: '/images/craftsmanship-workshop.jpg',
  alt: 'Architectural technical placeholder for electrical workmanship and field inspection photography',
  isPlaceholder: true,
};

export const SERVICE_FAMILIES: ServiceFamily[] = [
  {
    id: 'residential',
    slug: 'residential',
    route: '/services/residential',
    title: 'Residential Electrical',
    shortTitle: 'Residential',
    headline: 'Electrical work planned around the way your home is used.',
    summary:
      'New-build wiring, full or partial rewiring, additional plug points, dedicated appliance circuits, and indoor or exterior security lighting.',
    editorialIntro:
      'From everyday socket additions and stove or geyser circuits to complete home rewires and twilight architectural lighting, residential work should leave every wall neat, every breaker clearly labelled, and every circuit protected.',
    customerIntent: 'I need electrical work at my property',
    intentSubtext:
      'Wiring, rewiring, additional plug points, dedicated appliance circuits, or indoor and security lighting.',
    heroImage: {
      webp: '/images/service-residential.webp',
      webpMd: '/images/service-residential-md.webp',
      jpg: '/images/service-residential.jpg',
      alt: 'Contemporary South African residential interior at dusk featuring recessed LED lighting and a brushed-metal wall switch plate',
    },
    galleryScenes: [
      {
        webp: '/images/service-residential.webp',
        webpMd: '/images/service-residential-md.webp',
        jpg: '/images/service-residential.jpg',
        alt: 'Residential lighting and switch plate installation in warm limestone living space',
      },
      {
        webp: '/images/hero-hardware-desktop.webp',
        webpMd: '/images/hero-hardware-desktop-md.webp',
        jpg: '/images/hero-hardware-desktop.jpg',
        alt: 'Modern home distribution enclosure and backup hardware integration',
      },
      {
        webp: '/images/service-maintenance.webp',
        webpMd: '/images/service-maintenance-md.webp',
        jpg: '/images/service-maintenance.jpg',
        alt: 'Residential distribution board breaker testing placeholder',
        isPlaceholder: true,
      },
    ],
    capabilities: [
      'New-build home wiring and full or partial property rewiring',
      'Additional wall sockets, isolators, and dedicated stove or geyser circuits',
      'Indoor LED downlights, architectural lighting, and day-night security floodlights',
      'Weatherproof exterior power points and residential surge or earth-leakage upgrades',
    ],
    scopeHighlights: ['Houses & Townhouses', 'Wiring & Lighting', 'Dedicated Circuits'],
    guidanceNote:
      'Knowing whether the work involves a renovation, new room, or specific circuit makes it easier to advise on scope.',
    directQuotePreset: 'residential',
  },
  {
    id: 'commercial',
    slug: 'commercial',
    route: '/services/commercial',
    title: 'Commercial & Light Industrial',
    shortTitle: 'Commercial',
    headline: 'Electrical infrastructure that fits the demands of your premises.',
    summary:
      'Business premises installations, distribution upgrades, three-phase workshop circuits, office and retail lighting, and preventative maintenance.',
    editorialIntro:
      'Shops, offices, and light-industrial workshops rely on orderly power distribution, well-lit workspaces, and practical maintenance access. We approach commercial work with clear circuit documentation and minimal disruption.',
    customerIntent: 'My business needs electrical work or maintenance',
    intentSubtext:
      'Office, retail, or workshop installations, distribution upgrades, three-phase circuits, or routine maintenance.',
    heroImage: {
      webp: '/images/service-commercial.webp',
      webpMd: '/images/service-commercial-md.webp',
      jpg: '/images/service-commercial.jpg',
      alt: 'Modern commercial workshop interior with galvanized steel conduit runs, rotary isolator, distribution board, and linear LED bay lighting',
    },
    galleryScenes: [
      {
        webp: '/images/service-commercial.webp',
        webpMd: '/images/service-commercial-md.webp',
        jpg: '/images/service-commercial.jpg',
        alt: 'Commercial distribution panel with laser-straight galvanized conduit and isolator',
      },
      {
        webp: '/images/craftsmanship-workshop.webp',
        webpMd: '/images/craftsmanship-workshop-md.webp',
        jpg: '/images/craftsmanship-workshop.jpg',
        alt: 'Workshop installation and earthing inspection placeholder',
        isPlaceholder: true,
      },
      {
        webp: '/images/service-compliance.webp',
        webpMd: '/images/service-compliance-md.webp',
        jpg: '/images/service-compliance.jpg',
        alt: 'Commercial compliance testing and earthing verification placeholder',
        isPlaceholder: true,
      },
    ],
    capabilities: [
      'Office, retail, and commercial fit-out power distribution and lighting',
      'Three-phase supply circuits, equipment isolators, and workshop distribution',
      'Distribution board expansion, circuit labelling, and preventative safety checks',
      'Scheduled commercial electrical repairs and fault diagnostics',
    ],
    scopeHighlights: ['Retail & Offices', 'Three-Phase Power', 'Preventative Care'],
    guidanceNote:
      'Commercial scopes are confirmed after reviewing your premises type, supply arrangement, and operational hours.',
    directQuotePreset: 'commercial',
  },
  {
    id: 'maintenance',
    slug: 'maintenance',
    route: '/services/maintenance',
    title: 'Maintenance & Fault Finding',
    shortTitle: 'Maintenance',
    headline: 'When something keeps tripping, start with the cause.',
    summary:
      'Systematic fault diagnostics, tripping earth-leakage and circuit-breaker tracing, DB board repairs and upgrades, and damaged outlet replacement.',
    editorialIntro:
      'Intermittent tripping, partial power loss, or warm switches are symptoms of an underlying fault. Instead of guesswork, we trace circuits methodically, repair damaged connections, and bring ageing boards back into safe order.',
    customerIntent: 'Something is wrong with my electrical system',
    intentSubtext:
      'Tripping earth leakage, partial power loss, overheating plugs, or a distribution board needing repair.',
    heroImage: {
      webp: '/images/service-maintenance.webp',
      webpMd: '/images/service-maintenance-md.webp',
      jpg: '/images/service-maintenance.jpg',
      alt: 'Architectural technical placeholder for electrical diagnostic multimeter and DIN-rail circuit breaker inspection',
      isPlaceholder: true,
    },
    galleryScenes: [
      {
        webp: '/images/service-maintenance.webp',
        webpMd: '/images/service-maintenance-md.webp',
        jpg: '/images/service-maintenance.jpg',
        alt: 'Diagnostic multimeter probe and circuit breaker inspection placeholder',
        isPlaceholder: true,
      },
      {
        webp: '/images/hero-hardware-desktop.webp',
        webpMd: '/images/hero-hardware-desktop-md.webp',
        jpg: '/images/hero-hardware-desktop.jpg',
        alt: 'Modern distribution board enclosure and protective switchgear',
      },
    ],
    capabilities: [
      'Earth-leakage and nuisance circuit-breaker tripping diagnostics',
      'Short-circuit, open-neutral, and partial power loss tracing',
      'Distribution board upgrades, DIN-rail replacements, and circuit labelling',
      'Geyser element or thermostat circuit checks and faulty switch or isolator replacement',
    ],
    scopeHighlights: ['Fault Diagnostics', 'DB Board Upgrades', 'Safe Repairs'],
    guidanceNote:
      'For active faults, calling 031 464 5099 directly is the fastest way to discuss what is happening.',
    directQuotePreset: 'maintenance',
  },
  {
    id: 'compliance',
    slug: 'compliance',
    route: '/services/compliance',
    title: 'Compliance & Electrical Protection',
    shortTitle: 'Compliance',
    headline: 'Know what your property’s electrical inspection needs to cover.',
    summary:
      'Electrical Certificates of Compliance (CoC) inspections, installation testing, remedial repairs, earthing systems, and lightning protection.',
    editorialIntro:
      'Whether preparing for a property transfer, satisfying an insurance requirement, or protecting a building against lightning and surge events, compliant electrical protection begins with thorough physical testing.',
    customerIntent: 'I need an inspection or CoC',
    intentSubtext:
      'Electrical Certificate of Compliance enquiries, property transfer testing, remedial work, or earthing and lightning protection.',
    heroImage: {
      webp: '/images/service-compliance.webp',
      webpMd: '/images/service-compliance-md.webp',
      jpg: '/images/service-compliance.jpg',
      alt: 'Architectural technical placeholder for electrical compliance testing, copper earthing, and surge protection',
      isPlaceholder: true,
    },
    galleryScenes: [
      {
        webp: '/images/service-compliance.webp',
        webpMd: '/images/service-compliance-md.webp',
        jpg: '/images/service-compliance.jpg',
        alt: 'Compliance testing, earthing conductor, and surge arrestor schematic placeholder',
        isPlaceholder: true,
      },
      {
        webp: '/images/craftsmanship-workshop.webp',
        webpMd: '/images/craftsmanship-workshop-md.webp',
        jpg: '/images/craftsmanship-workshop.jpg',
        alt: 'Copper earth connection and field testing placeholder',
        isPlaceholder: true,
      },
    ],
    capabilities: [
      'Pre-sale, property transfer, and landlord CoC inspection enquiries',
      'Earth continuity, insulation resistance, and earth-leakage testing',
      'Remedial electrical work required to address identified non-compliance',
      'Earthing system and lightning protection installation, inspection, and certification',
    ],
    scopeHighlights: ['CoC Inspections', 'Earthing Systems', 'Lightning Protection'],
    guidanceNote:
      'Any compliance documentation follows physical inspection, electrical testing, and completion of required remedial work.',
    directQuotePreset: 'compliance',
  },
  {
    id: 'solar-backup',
    slug: 'solar-backup',
    route: '/services/solar-backup',
    title: 'Solar & Backup Power',
    shortTitle: 'Solar & Backup',
    headline: 'Plan backup power around the property—not a package on a shelf.',
    summary:
      'Brand-new solar equipment installations, inverter and battery integration, generator changeover systems, and essential-circuit splitting.',
    editorialIntro:
      'Reliable backup power depends on how cleanly the inverter, battery, or generator integrates with your distribution board and essential loads. Stardell installs brand-new solar equipment only—never pre-owned or second-hand solar hardware.',
    customerIntent: 'I am considering solar or backup power',
    intentSubtext:
      'Brand-new solar installations, inverter and battery integration, or generator changeover setups.',
    heroImage: {
      webp: '/images/service-solar-inverter.webp',
      webpMd: '/images/service-solar-inverter-md.webp',
      jpg: '/images/service-solar-inverter.jpg',
      alt: 'Architectural technical placeholder for brand-new wall-mounted hybrid solar inverter, lithium battery, and isolator conduit',
      isPlaceholder: true,
    },
    galleryScenes: [
      {
        webp: '/images/service-solar-inverter.webp',
        webpMd: '/images/service-solar-inverter-md.webp',
        jpg: '/images/service-solar-inverter.jpg',
        alt: 'Brand-new wall-mounted inverter and battery hardware placeholder',
        isPlaceholder: true,
      },
      {
        webp: '/images/service-solar-rooftop.webp',
        webpMd: '/images/service-solar-rooftop-md.webp',
        jpg: '/images/service-solar-rooftop.jpg',
        alt: 'Flush-mounted rooftop solar array architectural placeholder',
        isPlaceholder: true,
      },
      {
        webp: '/images/hero-hardware-desktop.webp',
        webpMd: '/images/hero-hardware-desktop-md.webp',
        jpg: '/images/hero-hardware-desktop.jpg',
        alt: 'Integrated inverter, battery, and distribution enclosure studio view',
      },
    ],
    capabilities: [
      'Brand-new solar PV equipment installation for residential and business properties',
      'Inverter and battery backup installation and distribution integration',
      'Generator electrical integration and changeover switching arrangements',
      'Essential-circuit splitting, earthing, and surge protection integration',
    ],
    scopeHighlights: ['New Solar Only', 'Inverter Integration', 'Generator Changeover'],
    guidanceNote:
      'Mandatory policy: Stardell installs brand-new solar equipment only and does not install pre-owned or second-hand solar equipment.',
    directQuotePreset: 'solar-backup',
  },
];

export function getServiceById(id: ServiceId): ServiceFamily {
  return SERVICE_FAMILIES.find((s) => s.id === id) ?? SERVICE_FAMILIES[0];
}
