import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { SiteLayout } from '@/components/layout/SiteLayout';
import { getServiceById } from '@/data/services';
import { FAQ_ITEMS } from '@/data/faqs';
import { ComplianceSchematic } from '@/components/interactions/ComplianceSchematic';
import { Timeline, type TimelineItem } from '@/components/ui/timeline';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { FinalEnquirySection } from '@/components/sections/CredibilityAndFaqSection';

export function CompliancePage() {
  const service = getServiceById('compliance');
  const faqs = FAQ_ITEMS.filter(
    (f) => f.category === 'Compliance' || f.id === 'quote-info'
  );

  const inspectionFlow: TimelineItem[] = [
    {
      id: 'coc-enquiry',
      title: 'Inspection enquiry',
      description:
        'Share property type, suburb, and whether the inspection is for a sale, transfer, landlord, or insurance review.',
      status: 'completed',
    },
    {
      id: 'physical-testing',
      title: 'Physical inspection & testing',
      description:
        'Earth continuity, insulation resistance, polarity, and earth-leakage protection are checked on site.',
      status: 'active',
    },
    {
      id: 'remedial-quote',
      title: 'Remedial scope (if required)',
      description:
        'If non-compliant items are found, necessary remedial work is clearly explained and quoted before proceeding.',
      status: 'default',
    },
    {
      id: 'documentation',
      title: 'Compliance completion',
      description:
        'Relevant documentation follows completion of inspection, testing, and any required remedial repairs.',
      status: 'default',
    },
  ];

  return (
    <SiteLayout
      title="Compliance & Electrical Protection | Stardell Electrical"
      description="Electrical Certificates of Compliance (CoC) enquiries, safety testing, remedial repairs, earthing systems, and lightning protection."
      heroTone="dark"
    >
      {/* Technical Documentation Dark Hero */}
      <section className="surface-dark bg-surface pt-24 pb-14 text-surface-text sm:pt-28 sm:pb-16">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-muted-on-dark">
                Compliance &amp; Electrical Protection
              </p>
              <h1 className="mt-2.5 font-display text-[clamp(1.95rem,3.4vw,2.9rem)] font-bold leading-[1.08] text-paper">
                {service.headline}
              </h1>
              <p className="mt-4 text-[1.0625rem] leading-[1.55] text-muted-on-dark">
                {service.editorialIntro}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/quote?service=compliance"
                  className="btn-tactile group inline-flex h-11 items-center gap-2 rounded-full bg-amber px-6 text-sm font-semibold text-navy hover:bg-amber-hover"
                >
                  <span>Enquire About CoC or Protection</span>
                  <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ComplianceSchematic />
            </div>
          </div>
        </div>
      </section>

      {/* Process & Preparation */}
      <section className="surface-light bg-surface py-20 sm:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-navy">
                How a compliance inspection progresses
              </h2>
              <p className="mt-3 text-base leading-[1.55] text-muted-on-light">
                Understanding the difference between testing, remedial repairs, and compliance
                handover avoids surprises during property transfers.
              </p>
              <div className="mt-8 rounded-[2rem] border border-control-border-light bg-white p-6 sm:p-8">
                <Timeline items={inspectionFlow} surface="light" variant="default" />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-8">
              <div className="rounded-[2rem] border border-control-border-light bg-stone p-7 sm:p-9">
                <h2 className="font-display text-2xl font-semibold text-navy">
                  Earthing &amp; lightning protection
                </h2>
                <p className="mt-3 text-base leading-[1.55] text-muted-on-light">
                  Alongside CoC inspections, Stardell handles earthing and lightning protection
                  system installation, testing, and inspection to help safeguard buildings,
                  equipment, and occupants.
                </p>
                <ul className="mt-5 space-y-2.5 text-base text-navy">
                  {service.capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2.5">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-navy" aria-hidden="true" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[2rem] border border-control-border-light bg-white p-7 sm:p-9">
                <h2 className="font-display text-xl font-semibold text-navy">
                  What to prepare before booking
                </h2>
                <ul className="mt-4 space-y-2.5 text-base text-muted-on-light">
                  <li>Property type, suburb, and transfer or insurance deadline if applicable.</li>
                  <li>Clear access to all distribution boards, geyser isolators, and outbuildings.</li>
                  <li>Any prior inspection notes or list of known faulty points.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Compliance FAQs */}
      <section className="surface-stone bg-surface py-20 sm:py-24">
        <div className="mx-auto max-w-[1000px] px-5 sm:px-8">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-navy">
            Compliance &amp; protection questions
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
