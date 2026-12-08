import * as React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDownRight,
  ArrowRight,
  Check,
  ClipboardList,
  Clock3,
  Layers3,
  Phone,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { SiteLayout } from '@/components/layout/SiteLayout';
import { ResponsivePicture } from '@/components/ui/ResponsivePicture';
import { getServiceById, type ServiceId } from '@/data/services';
import { FAQ_ITEMS } from '@/data/faqs';
import { SITE_INFO } from '@/data/site';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { FinalEnquirySection } from '@/components/sections/CredibilityAndFaqSection';

interface ServiceDetailPageProps {
  serviceId: Extract<ServiceId, 'commercial' | 'residential'>;
}

interface ServicePageContent {
  eyebrow: string;
  introLabel: string;
  audienceTitle: string;
  audiences: { title: string; detail: string }[];
  scopeTitle: string;
  scopeIntro: string;
  scopeGroups: { title: string; detail: string }[];
  assessmentTitle: string;
  assessmentIntro: string;
  assessmentItems: string[];
  faqTitle: string;
  faqIds: string[];
  cta: string;
  imageCaption: string;
}

const SERVICE_CONTENT: Record<ServiceDetailPageProps['serviceId'], ServicePageContent> = {
  commercial: {
    eyebrow: 'Commercial & light industrial',
    introLabel: 'Built around business operations',
    audienceTitle: 'Electrical support for working environments',
    audiences: [
      { title: 'Offices', detail: 'Power distribution, practical lighting and accessible maintenance.' },
      { title: 'Retail & commercial', detail: 'Fit-out power, lighting and electrical support for tenanted spaces.' },
      { title: 'Workshops', detail: 'Three-phase circuits, equipment isolators and workshop distribution.' },
    ],
    scopeTitle: 'A clear view of the work',
    scopeIntro: 'Commercial requirements vary with the premises, existing supply and how the space operates. These are the core areas Stardell handles.',
    scopeGroups: [
      { title: 'Power distribution', detail: 'Office, retail and commercial fit-out distribution, circuit organisation, board expansion and clear circuit labelling.' },
      { title: 'Workshop & equipment power', detail: 'Three-phase supply circuits, equipment isolators and workshop distribution, subject to existing supply capacity and site assessment.' },
      { title: 'Lighting & electrical fit-outs', detail: 'Practical lighting and electrical installation for offices, shops, commercial tenancies and light-industrial spaces.' },
      { title: 'Maintenance & fault diagnostics', detail: 'Scheduled commercial electrical repairs, fault finding and preventative safety checks.' },
    ],
    assessmentTitle: 'What helps us assess the job',
    assessmentIntro: 'A few details help us understand the premises and arrange the right initial assessment.',
    assessmentItems: [
      'Premises type and suburb',
      'Whether the supply is single-phase or three-phase, if known',
      'A short description of the work or fault',
      'Operating hours or access windows that may affect the work',
      'Photographs of the distribution board or work area, if available',
    ],
    faqTitle: 'Commercial questions',
    faqIds: ['commercial-three-phase', 'res-and-comm', 'quote-info', 'service-areas'],
    cta: 'Request a site assessment',
    imageCaption: 'Commercial installations · Distribution · Maintenance',
  },
  residential: {
    eyebrow: 'Residential electrical',
    introLabel: 'Considered work inside and around the home',
    audienceTitle: 'Electrical work for the way homes are used',
    audiences: [
      { title: 'New builds & extensions', detail: 'Electrical installation planned for new rooms, additions and residential builds.' },
      { title: 'Renovations', detail: 'Partial or full rewiring, additional points and dedicated appliance circuits.' },
      { title: 'Everyday home upgrades', detail: 'Lighting, exterior power, security fittings and protection improvements.' },
    ],
    scopeTitle: 'From wiring to finishing details',
    scopeIntro: 'Whether the work involves one room or a larger renovation, the scope should be clear before installation begins.',
    scopeGroups: [
      { title: 'Wiring & rewiring', detail: 'New-build electrical installation and partial or full rewiring during renovations and alterations.' },
      { title: 'Plug points & dedicated circuits', detail: 'Additional wall sockets, isolators and dedicated circuits for stoves, ovens, geysers and kitchen appliances.' },
      { title: 'Indoor, outdoor & security lighting', detail: 'LED downlights, architectural fittings, garden illumination, motion sensors and weatherproof perimeter lighting.' },
      { title: 'Residential protection', detail: 'Earth-leakage protection, surge arrestors and orderly distribution-board organisation around household loads.' },
    ],
    assessmentTitle: 'What helps us scope a home project',
    assessmentIntro: 'Sharing a little context makes it easier to understand the work before arranging an assessment.',
    assessmentItems: [
      'Property type and suburb',
      'Rooms or exterior areas involved',
      'Approximate number of points, lights or appliances',
      'Whether existing wiring is staying or being replaced',
      'Any recent tripping or distribution-board concerns',
    ],
    faqTitle: 'Residential questions',
    faqIds: ['residential-circuits', 'quote-info', 'service-areas', 'res-and-comm'],
    cta: 'Request a residential quote',
    imageCaption: 'Home wiring · Lighting · Protection',
  },
} as const;

const PROCESS = [
  { number: '01', title: 'Tell us what you need', detail: 'Share the property type, suburb and a short description of the work.' },
  { number: '02', title: 'Clarify the scope', detail: 'We confirm the relevant circuits, equipment, access and any useful photographs.' },
  { number: '03', title: 'Assess & quote', detail: 'Where site inspection or testing is needed, an assessment informs the written quotation.' },
  { number: '04', title: 'Schedule the work', detail: 'Once the scope is approved, work is arranged around the property and access requirements.' },
];

function Reveal({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      node.classList.add('is-visible');
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.classList.add('is-visible');
          observer.unobserve(node);
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -35px 0px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return <div ref={ref} className={`service-reveal ${className}`}>{children}</div>;
}

export function ServiceDetailPage({ serviceId }: ServiceDetailPageProps) {
  const service = getServiceById(serviceId);
  const content = SERVICE_CONTENT[serviceId];
  const faqs = FAQ_ITEMS.filter((faq) => content.faqIds.includes(faq.id));

  return (
    <SiteLayout
      title={`${service.title} | Stardell Electrical`}
      description={serviceId === 'commercial'
        ? 'Commercial electrical installations, office and retail lighting, distribution boards, three-phase workshop circuits, and preventative maintenance.'
        : 'Home wiring and rewiring, plug points, dedicated appliance circuits, indoor and exterior security lighting, and protection upgrades.'}
      heroTone="dark"
    >
      <section className="service-hero dark-surface relative overflow-hidden bg-navy text-limestone">
        <div className="pointer-events-none absolute -right-40 -top-52 h-[34rem] w-[34rem] rounded-full border border-white/[0.06]" />
        <div className="pointer-events-none absolute -right-20 -top-32 h-[25rem] w-[25rem] rounded-full border border-white/[0.06]" />
        <div className="relative mx-auto max-w-[1380px] px-5 pb-12 pt-28 sm:px-8 sm:pb-16 sm:pt-32">
          <div className="grid grid-cols-1 gap-9 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-5 service-hero-copy">
              <p className="flex items-center gap-3 font-mono text-[0.68rem] font-medium uppercase tracking-[0.18em] text-[#F2A33A]">
                <span className="h-px w-7 bg-[#F2A33A]" />
                {content.eyebrow}
              </p>
              <h1 className="mt-5 max-w-[14ch] font-display text-[clamp(2.35rem,4.4vw,4.25rem)] font-medium leading-[1.02] tracking-[-0.045em] text-limestone">
                {service.headline}
              </h1>
              <p className="mt-6 max-w-xl text-base leading-[1.75] text-limestone/75 sm:text-[1.075rem]">
                {service.editorialIntro}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to={`/quote?service=${serviceId}`} className="btn-tactile group inline-flex min-h-12 items-center gap-3 rounded-full bg-[#F2A33A] px-6 text-sm font-semibold text-[#101B27] hover:bg-[#ffb84f]">
                  {content.cta}
                  <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
                </Link>
                <a href={SITE_INFO.phoneHref} className="btn-tactile inline-flex min-h-12 items-center gap-2 rounded-full border border-white/25 px-5 text-sm font-medium text-limestone hover:bg-white/10">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  {SITE_INFO.phoneDisplay}
                </a>
              </div>
              <div className="mt-9 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/15 pt-5 text-xs text-limestone/60">
                <span className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-[#F2A33A]" /> Clear scope communication</span>
                <span className="inline-flex items-center gap-2"><Wrench className="h-4 w-4 text-[#F2A33A]" /> Practical electrical work</span>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="service-hero-image relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-navy-deep shadow-2xl">
                <ResponsivePicture asset={service.heroImage} priority sizes="(max-width: 1024px) 100vw, 58vw" className="aspect-[5/4] w-full sm:aspect-[16/11]" imgClassName="transition-transform duration-700 ease-out hover:scale-[1.025]" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07121E]/85 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 p-5 sm:p-7">
                  <div>
                    <p className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-[#F2A33A]">STARDELL / ELECTRICAL</p>
                    <p className="mt-1 text-sm font-medium text-white">{content.imageCaption}</p>
                  </div>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-white"><ArrowDownRight className="h-5 w-5" /></span>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between text-[0.65rem] font-mono uppercase tracking-[0.14em] text-limestone/45">
                <span>{content.introLabel}</span>
                <span>01 / 04</span>
              </div>
            </div>
          </div>
        </div>
        <div className="h-1 w-full bg-gradient-to-r from-[#F2A33A] via-[#F2A33A]/35 to-transparent" />
      </section>

      <section className="bg-limestone py-16 sm:py-20">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <Reveal className="max-w-3xl">
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-action">01 / Who we support</p>
            <h2 className="mt-3 font-display text-[clamp(1.9rem,3.2vw,2.8rem)] font-medium leading-[1.08] tracking-tight text-ink">{content.audienceTitle}</h2>
          </Reveal>
          <div className="mt-9 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-hairline bg-hairline sm:grid-cols-3">
            {content.audiences.map((item, index) => (
              <Reveal key={item.title} className="h-full">
                <article className="group h-full min-h-[170px] bg-white p-6 transition-colors duration-300 hover:bg-[#F9F4EA] sm:p-7">
                  <span className="font-mono text-xs text-action">0{index + 1}</span>
                  <h3 className="mt-5 font-display text-xl font-medium text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.detail}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-stone py-16 sm:py-20">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-4">
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-action">02 / Service scope</p>
              <h2 className="mt-3 font-display text-[clamp(1.9rem,3.2vw,2.8rem)] font-medium leading-[1.08] tracking-tight text-ink">{content.scopeTitle}</h2>
              <p className="mt-4 text-base leading-relaxed text-ink-muted">{content.scopeIntro}</p>
              <div className="mt-7 flex items-start gap-3 border-l-2 border-[#F2A33A] pl-4 text-sm leading-relaxed text-ink-muted">
                <Layers3 className="mt-0.5 h-5 w-5 shrink-0 text-action" />
                <span>Every project is scoped against the existing installation and the requirements of the property.</span>
              </div>
            </Reveal>
            <div className="lg:col-span-8 divide-y divide-[#CFCAC0] border-y border-[#CFCAC0]">
              {content.scopeGroups.map((item, index) => (
                <Reveal key={item.title}>
                  <article className="grid grid-cols-[42px_1fr] gap-4 py-6 sm:grid-cols-[54px_0.85fr_1.15fr] sm:gap-6 sm:py-7">
                    <span className="pt-1 font-mono text-xs text-action">0{index + 1}</span>
                    <h3 className="font-display text-lg font-medium text-ink sm:text-xl">{item.title}</h3>
                    <p className="text-sm leading-relaxed text-ink-muted sm:pt-1">{item.detail}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-limestone py-16 sm:py-20">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <div className="h-full rounded-[1.5rem] bg-navy p-7 text-limestone sm:p-9">
                <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-[#F2A33A]">03 / Before we visit</p>
                <h2 className="mt-3 font-display text-2xl font-medium leading-tight sm:text-3xl">{content.assessmentTitle}</h2>
                <p className="mt-3 text-sm leading-relaxed text-limestone/70">{content.assessmentIntro}</p>
                <ul className="mt-7 space-y-4">
                  {content.assessmentItems.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-limestone/85">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F2A33A]" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link to={`/quote?service=${serviceId}`} className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#F2A33A] hover:text-white">
                  Prepare an enquiry <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
            <Reveal className="lg:col-span-7">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F2A33A]/15 text-action"><ClipboardList className="h-5 w-5" /></div>
                <div>
                  <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-action">04 / How it works</p>
                  <h2 className="mt-2 font-display text-2xl font-medium text-ink sm:text-3xl">A straightforward process</h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">From the first conversation to an agreed scope of work.</p>
                </div>
              </div>
              <ol className="mt-8 grid grid-cols-1 gap-0 sm:grid-cols-2">
                {PROCESS.map((step) => (
                  <li key={step.number} className="border-t border-hairline py-5 pr-5">
                    <span className="font-mono text-xs text-action">{step.number}</span>
                    <h3 className="mt-2 font-display text-lg font-medium text-ink">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">{step.detail}</p>
                  </li>
                ))}
              </ol>
              <div className="mt-5 flex items-start gap-3 rounded-xl bg-stone p-4 text-xs leading-relaxed text-ink-muted">
                <Clock3 className="h-4 w-4 shrink-0 text-action" />
                Site visits, testing and scheduling depend on the nature of the work and access to the premises.
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-stone py-16 sm:py-20">
        <div className="mx-auto max-w-[1000px] px-5 sm:px-8">
          <Reveal>
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-action">05 / Helpful answers</p>
            <h2 className="mt-3 font-display text-[clamp(1.9rem,3.2vw,2.8rem)] font-medium tracking-tight text-ink">{content.faqTitle}</h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted">A few practical answers to help you understand the work and prepare an enquiry.</p>
            <Accordion type="single" collapsible className="mt-8 border-t border-hairline">
              {faqs.map((faq) => (
                <AccordionItem key={faq.id} value={faq.id}>
                  <AccordionTrigger>{faq.question}</AccordionTrigger>
                  <AccordionContent>{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </section>

      <FinalEnquirySection />
    </SiteLayout>
  );
}
