export interface NavLinkItem {
  label: string;
  to: string;
  description?: string;
}

export const SITE_INFO = {
  businessName: 'Stardell Electrical',
  tagline: 'Electrical expertise for the places you live and work.',
  phoneDisplay: '031 464 5099',
  phoneHref: 'tel:0314645099',
  whatsAppNumber: '',
  email: 'info@stardell.co.za',
  emailHref: 'mailto:info@stardell.co.za',
  baseLocality: 'Queensburgh / Malvern, KwaZulu-Natal',
  /** Canonical street unit, postcode, operating hours, and WhatsApp Business status remain pending client confirmation. */
  verificationFlags: {
    streetAddressConfirmed: false,
    operatingHoursConfirmed: false,
    whatsAppConfirmed: false,
    credentialsConfirmed: false,
    serviceRadiusConfirmed: false,
  },
  hoursPendingNote: 'Operating hours pending confirmation — call 031 464 5099 during weekday business hours.',
  solarPolicy:
    'Stardell Electrical installs brand-new solar equipment only. Pre-owned or second-hand solar equipment is not installed.',
  safetyNote:
    'Never open a distribution board or work on live electrical wiring yourself. Switch off the affected circuit only if safe to do so and contact a qualified electrician.',
} as const;

/**
 * Returns a clean wa.me URL only when a dedicated WhatsApp Business number is
 * both configured and confirmed. Never assumes the landline supports WhatsApp.
 */
export function getConfirmedWhatsAppHref(): string | null {
  const digits = SITE_INFO.whatsAppNumber.replace(/[^\d]/g, '');
  if (!digits || !SITE_INFO.verificationFlags.whatsAppConfirmed) {
    return null;
  }
  return `https://wa.me/${digits}`;
}

export const PRIMARY_NAV: NavLinkItem[] = [
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'Service Areas', to: '/service-areas' },
  { label: 'FAQs', to: '/faqs' },
  { label: 'Contact', to: '/contact' },
];

export const PROCESS_STAGES = [
  {
    id: 'enquiry',
    title: 'Initial enquiry',
    description:
      'Call us directly for faults or share your property location and electrical scope through our guided quotation flow.',
  },
  {
    id: 'clarify',
    title: 'Clarifying the requirement',
    description:
      'We confirm the type of property, relevant circuits or equipment, and any supporting photographs or inspection context.',
  },
  {
    id: 'assessment',
    title: 'Assessment and quotation',
    description:
      'Where site inspection or testing is needed, we arrange an assessment and prepare a clear written quotation.',
  },
  {
    id: 'scheduling',
    title: 'Agreement and scheduling',
    description:
      'Once you review and approve the written scope, work is scheduled around your home or business access requirements.',
  },
  {
    id: 'handover',
    title: 'Completion and relevant handover',
    description:
      'Completed circuits are tested, labelled cleanly, and accompanied by any applicable inspection or compliance documentation.',
  },
] as const;
