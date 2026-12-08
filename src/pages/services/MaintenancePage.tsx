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
      <section className="bg-limestone pt-24 pb-12 sm:pt-28 sm:pb-16">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-6">
              <p className="font-sans text-xs font-medium uppercase tracking-[0.16em] text-action">
                Maintenance &amp; Fault Finding
              </p>
              <h1 className="mt-2.5 font-display text-[clamp(1.95rem,3.4vw,2.9rem)] font-medium leading-[1.08] text-ink">
                {service.headline}
              </h1>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-ink-muted">
                {service.editorialIntro}
              </p>

              {/* Safety First Callout */}
              <div className="mt-5 flex items-start gap-3.5 rounded-2xl border border-hairline bg-white/80 p-4 text-sm text-ink">
                <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-action" aria-hidden="true" />
                <div>
                  <p className="font-medium">Safety guidance</p>
                  <p className="mt-1 text-ink-muted">{SITE_INFO.safetyNote}</p>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={SITE_INFO.phoneHref}
                  className="btn-tactile inline-flex h-11 items-center gap-2.5 rounded-full bg-action px-6 font-mono text-sm font-medium text-limestone hover:bg-action-hover"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call {SITE_INFO.phoneDisplay}</span>
                </a>
                <Link
                  to="/quote?service=maintenance"
                  className="btn-tactile group inline-flex h-11 items-center gap-2 rounded-full border border-hairline bg-white/80 px-6 text-sm font-medium text-ink hover:bg-white"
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
      <section className="dark-surface bg-navy py-20 text-limestone sm:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <h2 className="font-display text-2xl sm:text-3xl font-medium">
                Common electrical symptoms
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-limestone/75">
                Select what you are noticing to see how diagnostics and repairs are approached.
              </p>

              <div className="mt-7 divide-y divide-white/15 border-t border-b border-white/15">
                {SYMPTOMS.map((item) => {
                  const active = item.id === activeSymptom;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveSymptom(item.id)}
                      className={cn(
                        'flex w-full items-center justify-between gap-4 py-4 px-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-limestone',
                        active ? 'text-white' : 'text-limestone/60 hover:text-limestone'
                      )}
                    >
                      <span className="font-display text-base sm:text-lg font-medium">
                        {item.label}
                      </span>
                      <AlertTriangle
                        className={cn(
                          'h-4 w-4 shrink-0',
                          active ? 'text-limestone' : 'text-limestone/30'
                        )}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-[2rem] border border-white/15 bg-navy-deep/80 p-8 sm:p-10">
                <p className="font-sans text-xs uppercase tracking-[0.16em] text-limestone/70">
                  Diagnostic approach
                </p>
                <h3 className="mt-3 font-display text-2xl sm:text-3xl font-medium text-white">
                  {currentSymptom.label}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-limestone/80">
                  {currentSymptom.detail}
                </p>
                <div className="mt-7 border-t border-white/15 pt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={SITE_INFO.phoneHref}
                    className="btn-tactile glass-pill-solid inline-flex h-11 items-center gap-2 rounded-full px-6 font-mono text-sm font-medium"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>{SITE_INFO.phoneDisplay}</span>
                  </a>
                  <span className="text-xs text-limestone/70">{SITE_INFO.hoursPendingNote}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Maintenance FAQs */}
      <section className="bg-limestone py-20 sm:py-24">
        <div className="mx-auto max-w-[1000px] px-5 sm:px-8">
          <h2 className="font-display text-2xl sm:text-3xl font-medium text-ink">
            Maintenance &amp; fault-finding questions
          </h2>
          <Accordion type="single" collapsible className="mt-6 border-t border-hairline">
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
