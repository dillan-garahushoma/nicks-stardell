import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Check, Info } from 'lucide-react';
import { SiteLayout } from '@/components/layout/SiteLayout';
import { getServiceById } from '@/data/services';
import { FAQ_ITEMS } from '@/data/faqs';
import { SITE_INFO } from '@/data/site';
import { ServiceMorphShowcase } from '@/components/interactions/ServiceMorphShowcase';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { FinalEnquirySection } from '@/components/sections/CredibilityAndFaqSection';

export function SolarBackupPage() {
  const service = getServiceById('solar-backup');
  const navigate = useNavigate();
  const faqs = FAQ_ITEMS.filter(
    (f) => f.category === 'Solar & Backup Power' || f.id === 'quote-info'
  );

  return (
    <SiteLayout
      title="Solar & Backup Power | Stardell Electrical"
      description="Brand-new solar equipment installations, inverter integration, and generator changeover systems for residential and commercial properties."
    >
      {/* Hardware Studio Showcase Header */}
      <section className="surface-light bg-surface pt-24 pb-12 sm:pt-28 sm:pb-16">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-5">
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-muted-on-light">
                Solar &amp; Backup Power
              </p>
              <h1 className="mt-2.5 font-display text-[clamp(1.95rem,3.4vw,2.9rem)] font-bold leading-[1.08] text-navy">
                {service.headline}
              </h1>
              <p className="mt-4 text-[1.0625rem] leading-[1.55] text-muted-on-light">
                {service.editorialIntro}
              </p>

              {/* Mandatory Brand-New Solar Policy Notice */}
              <div className="mt-5 flex items-start gap-3.5 rounded-2xl border border-control-border-light bg-white p-4 sm:p-5 text-sm text-navy shadow-sm">
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-navy" aria-hidden="true" />
                <div>
                  <p className="font-display font-semibold text-navy">
                    New solar equipment policy
                  </p>
                  <p className="mt-1 leading-relaxed text-muted-on-light">{SITE_INFO.solarPolicy}</p>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/quote?service=solar-backup"
                  className="btn-tactile group inline-flex h-11 items-center gap-2 rounded-full bg-amber px-6 text-sm font-semibold text-navy hover:bg-amber-hover"
                >
                  <span>Scope Backup Power</span>
                  <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 flex justify-center">
              <ServiceMorphShowcase
                title="Solar & Backup Integration"
                subtitle="Brand-new solar hardware, inverters & changeover"
                description={service.editorialIntro}
                highlights={[
                  { value: 'New Solar Only', label: 'Equipment policy' },
                  { value: 'Inverter', label: 'DB integration' },
                  { value: 'Generator', label: 'Changeover' },
                  { value: 'Essential Loads', label: 'Circuit split', restOnly: true },
                ]}
                scenes={service.galleryScenes}
                actionLabel="Scope Backup Quote"
                onAction={() => navigate('/quote?service=solar-backup')}
                width="100%"
                height="clamp(430px, 55vh, 500px)"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Distinct Systems Breakdown */}
      <section className="surface-stone bg-surface py-20 sm:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-navy">
              How solar, inverter, and generator work differ
            </h2>
            <p className="mt-3 text-[1.0625rem] leading-[1.55] text-muted-on-light">
              Requirements vary by property roof layout, existing DB board capacity, and which
              circuits need backup power.
            </p>
          </div>

          <div className="mt-10 divide-y divide-surface-divider border-t border-b border-surface-divider">
            <div className="grid grid-cols-1 gap-4 py-7 lg:grid-cols-12">
              <h3 className="lg:col-span-4 font-display text-xl font-semibold text-navy">
                New solar equipment installation
              </h3>
              <p className="lg:col-span-8 text-[1.0625rem] leading-[1.55] text-muted-on-light">
                Installation and electrical integration of brand-new solar panels and associated
                protection components. Pre-owned or second-hand solar equipment is not installed.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-4 py-7 lg:grid-cols-12">
              <h3 className="lg:col-span-4 font-display text-xl font-semibold text-navy">
                Inverter &amp; battery integration
              </h3>
              <p className="lg:col-span-8 text-[1.0625rem] leading-[1.55] text-muted-on-light">
                Electrical connection of inverter systems into your distribution board with clean
                essential-circuit splitting and protective isolation suited to site conditions.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-4 py-7 lg:grid-cols-12">
              <h3 className="lg:col-span-4 font-display text-xl font-semibold text-navy">
                Generator electrical integration
              </h3>
              <p className="lg:col-span-8 text-[1.0625rem] leading-[1.55] text-muted-on-light">
                Generator electrical connections and changeover switching arrangements configured for
                residential or business backup requirements.
              </p>
            </div>
          </div>

          <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 text-base text-navy">
            {service.capabilities.map((cap) => (
              <li key={cap} className="flex items-start gap-2.5">
                <Check className="mt-1 h-4 w-4 shrink-0 text-navy" aria-hidden="true" />
                <span>{cap}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Solar FAQs */}
      <section className="surface-light bg-surface py-20 sm:py-24">
        <div className="mx-auto max-w-[1000px] px-5 sm:px-8">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-navy">
            Solar &amp; backup-power questions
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
