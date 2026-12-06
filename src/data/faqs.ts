export type FaqCategory =
  | 'Residential'
  | 'Commercial'
  | 'Maintenance & Faults'
  | 'Compliance'
  | 'Solar & Backup Power'
  | 'Quotations & Contact';

export interface FaqItem {
  id: string;
  category: FaqCategory;
  question: string;
  answer: string;
  featuredOnHome?: boolean;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'quote-info',
    category: 'Quotations & Contact',
    question: 'What information should I provide when requesting a quotation?',
    answer:
      'Share your suburb, the type of property (house, townhouse, office, retail space, or workshop), and a short description of what needs attention. Optional photographs of your distribution board or the area of work can also help clarify initial scope.',
    featuredOnHome: true,
  },
  {
    id: 'coc-work',
    category: 'Compliance',
    question: 'Do you assist with CoC-related work?',
    answer:
      'Yes. We assist homeowners, buyers, sellers, and landlords with electrical inspection enquiries, installation testing, any remedial repairs required to bring circuits into safe order, and CoC-related work.',
    featuredOnHome: true,
  },
  {
    id: 'service-areas',
    category: 'Quotations & Contact',
    question: 'What areas do you cover?',
    answer:
      'Stardell Electrical operates from the Queensburgh / Malvern area in KwaZulu-Natal. Because exact call-out boundaries vary by job scope, please share your suburb when calling 031 464 5099 or submitting a quotation request so we can confirm coverage.',
    featuredOnHome: true,
  },
  {
    id: 'pre-owned-solar',
    category: 'Solar & Backup Power',
    question: 'Do you install pre-owned solar equipment?',
    answer:
      'No. Stardell Electrical installs brand-new solar equipment only. Pre-owned and second-hand solar equipment is not installed.',
    featuredOnHome: true,
  },
  {
    id: 'res-and-comm',
    category: 'Commercial',
    question: 'Do you handle both residential and commercial work?',
    answer:
      'Yes. We handle residential electrical installations, upgrades, lighting, and repairs as well as commercial and light-industrial premises including offices, retail units, and workshops.',
    featuredOnHome: true,
  },
  {
    id: 'fault-contact',
    category: 'Maintenance & Faults',
    question: 'How can I contact you about an electrical fault?',
    answer:
      'Call 031 464 5099 directly or email info@stardell.co.za with your suburb and a summary of the symptom. Never open a distribution board or touch exposed wiring yourself.',
    featuredOnHome: true,
  },
  {
    id: 'db-tripping',
    category: 'Maintenance & Faults',
    question: 'What causes a distribution board or earth leakage unit to keep tripping?',
    answer:
      'Repeated tripping usually points to an earth-leakage fault, an overloaded circuit, moisture ingress on an exterior fitting, or a failing breaker or appliance. Switching off non-essential breakers and arranging diagnostic testing helps isolate the true cause safely.',
  },
  {
    id: 'residential-circuits',
    category: 'Residential',
    question: 'Can you add dedicated circuits for a stove, geyser, or new plug points?',
    answer:
      'Yes. Dedicated appliance circuits, additional wall sockets, isolators, and full or partial home rewiring are part of our core residential electrical work.',
  },
  {
    id: 'earthing-lightning',
    category: 'Compliance',
    question: 'Do you install and inspect earthing and lightning protection systems?',
    answer:
      'Yes. Compliance & Electrical Protection includes installation, inspection, and testing of earthing and lightning protection systems alongside distribution-board surge protection.',
  },
  {
    id: 'backup-planning',
    category: 'Solar & Backup Power',
    question: 'Can you help integrate an inverter or generator with my existing distribution board?',
    answer:
      'Yes. We handle electrical integration for inverters and generators—including essential-circuit splitting and changeover switching arrangements tailored to the property.',
  },
  {
    id: 'commercial-three-phase',
    category: 'Commercial',
    question: 'Do you assist with three-phase circuits and commercial lighting upgrades?',
    answer:
      'Yes. Commercial & Light Industrial work covers three-phase workshop power checks, equipment isolators, distribution maintenance, and office or retail lighting upgrades.',
  },
  {
    id: 'remedial-vs-inspection',
    category: 'Compliance',
    question: 'Are remedial repairs separate from an initial compliance inspection?',
    answer:
      'Yes. Physical inspection and testing determine whether an installation meets compliance requirements. If faults or non-compliant items are found, any required remedial work is quoted clearly before proceeding.',
  },
];

export const FAQ_CATEGORIES: FaqCategory[] = [
  'Residential',
  'Commercial',
  'Maintenance & Faults',
  'Compliance',
  'Solar & Backup Power',
  'Quotations & Contact',
];
