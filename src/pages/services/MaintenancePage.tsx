import * as React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowRight, Phone, ShieldAlert } from 'lucide-react';
import { SiteLayout } from '@/components/layout/SiteLayout';
import { getServiceById } from '@/data/services';
import { FAQ_ITEMS } from '@/data/faqs';
import { SITE_INFO } from '@/data/site';
import { ResponsivePicture } from '@/components/ui/ResponsivePicture';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { FinalEnquirySection } from '@/components/sections/CredibilityAndFaqSection';
import { cn } from '@/lib/utils';

const SYMPTOMS = [
  {
    id: 'tripping',
    label: 'Earth leakage or breaker keeps tripping',
    detail:
      'Repeated tripping points to a ground fault, moisture ingress, overloaded circuit, or failing appliance or breaker. Diagnostic testing isolates the circuit safely.',
  },
  {
    id: 'partial-outage',
    label: 'Part of the property has lost power',
    detail:
      'Open-neutral faults, loose terminal connections, or damaged sub-circuits can drop power to specific rooms while other circuits remain live.',
  },
  {
    id: 'overheating',
    label: 'Warm socket, switch, or burning smell',
    detail:
      'Switch off the affected circuit at the distribution board only if safe to do so, keep appliances unplugged, and contact our office to inspect damaged accessories or cabling.',
  },
  {
    id: 'db-upgrade',
    label: 'Ageing or unlabelled distribution board',
    detail:
      'We inspect, repair, and upgrade residential and commercial distribution boards with DIN-rail breakers, surge protection, and clear circuit labelling.',
  },
];

export function MaintenancePage() {
  const service = getServiceById('maintenance');
  const [activeSymptom, setActiveSymptom] = React.useState(SYMPTOMS[0].id);
  const currentSymptom = SYMPTOMS.find((s) => s.id === activeSymptom) ?? SYMPTOMS[0];
  const faqs = FAQ_ITEMS.filter(
    (f) => f.category === 'Maintenance & Faults' || f.id === 'quote-info'
  );

  return (
    <SiteLayout
      title="Maintenance & Fault Finding | Stardell Electrical"
      description="Electrical fault finding, tripping circuit diagnosis, distribution board upgrades and repairs, and safe component replacements."
    >
      {/* Direct Problem-Resolution Header */}
      <section className="surface-light bg-surface pt-24 pb-12 sm:pt-28 sm:pb-16">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-6">
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-muted-on-light">
                Maintenance &amp; Fault Finding
              </p>
              <h1 className="mt-2.5 font-display text-[clamp(1.95rem,3.4vw,2.9rem)] font-bold leading-[1.08] text-navy">
                {service.headline}
              </h1>
              <p className="mt-4 text-[1.0625rem] leading-[1.55] text-muted-on-light">
                {service.editorialIntro}
              </p>

              {/* Safety First Callout */}
              <div className="mt-5 flex items-start gap-3.5 rounded-2xl border border-control-border-light bg-white p-4 text-sm text-navy">
                <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-navy" aria-hidden="true" />
                <div>
                  <p className="font-semibold">Safety guidance</p>
                  <p className="mt-1 text-muted-on-light">{SITE_INFO.safetyNote}</p>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={SITE_INFO.phoneHref}
                  className="btn-tactile inline-flex h-11 items-center gap-2.5 rounded-full bg-amber px-6 font-sans tabular-nums text-sm font-semibold text-navy hover:bg-amber-hover"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call {SITE_INFO.phoneDisplay}</span>
                </a>
                <Link
                  to="/quote?service=maintenance"
                  className="btn-tactile group inline-flex h-11 items-center gap-2 rounded-full border border-control-border-light bg-white px-6 text-sm font-semibold text-navy hover:bg-stone"
                >
                  <span>Log a Fault Enquiry</span>
                  <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden mask-organic-b bg-navy shadow-studio aspect-[4/3]">
                <ResponsivePicture
                  asset={service.heroImage}
                  priority
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="h-full w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Symptom Recognition */}
      <section className="surface-dark bg-surface py-20 text-surface-text sm:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-paper">
                Common electrical symptoms
              </h2>
              <p className="mt-3 text-base leading-[1.55] text-muted-on-dark">
                Select what you are noticing to see how diagnostics and repairs are approached.
              </p>

              <div className="mt-7 divide-y divide-surface-divider border-t border-b border-surface-divider">
                {SYMPTOMS.map((item) => {
                  const active = item.id === activeSymptom;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveSymptom(item.id)}
                      className={cn(
                        'flex w-full items-center justify-between gap-4 py-4 px-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface-focus',
                        active ? 'text-paper font-semibold' : 'text-muted-on-dark hover:text-paper'
                      )}
                    >
                      <span className="font-display text-base sm:text-lg">
                        {item.label}
                      </span>
                      <AlertTriangle
                        className={cn(
                          'h-4 w-4 shrink-0',
                          active ? 'text-amber' : 'text-control-border-dark'
                        )}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-[2rem] border border-control-border-dark bg-navy-raised p-8 sm:p-10">
                <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-muted-on-dark">
                  Diagnostic approach
                </p>
                <h3 className="mt-3 font-display text-2xl sm:text-3xl font-semibold text-paper">
                  {currentSymptom.label}
                </h3>
                <p className="mt-4 text-[1.0625rem] leading-[1.55] text-muted-on-dark">
                  {currentSymptom.detail}
                </p>
                <div className="mt-7 border-t border-surface-divider pt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={SITE_INFO.phoneHref}
                    className="btn-tactile inline-flex h-11 items-center gap-2 rounded-full bg-amber px-6 font-sans tabular-nums text-sm font-semibold text-navy hover:bg-amber-hover"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>{SITE_INFO.phoneDisplay}</span>
                  </a>
                  <span className="text-sm text-muted-on-dark">{SITE_INFO.hoursPendingNote}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Maintenance FAQs */}
      <section className="surface-light bg-surface py-20 sm:py-24">
        <div className="mx-auto max-w-[1000px] px-5 sm:px-8">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-navy">
            Maintenance &amp; fault-finding questions
          </h2>
          <Accordion type="single" collapsible className="mt-6 border-t border-surface-divider">
            {faqs.map((faq) => (
              <AccordionItem key={faq.id} value={faq.id}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <FinalEnquirySection />
    </SiteLayout>
  );
}
