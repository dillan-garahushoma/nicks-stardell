import { Link } from 'react-router-dom';
import { ArrowRight, Check, Phone } from 'lucide-react';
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

export function CommercialPage() {
  const service = getServiceById('commercial');
  const faqs = FAQ_ITEMS.filter(
    (f) => f.category === 'Commercial' || f.id === 'quote-info' || f.id === 'service-areas'
  );

  return (
    <SiteLayout
      title="Commercial & Light Industrial Electrical | Stardell Electrical"
      description="Commercial electrical installations, office and retail lighting, distribution boards, three-phase workshop circuits, and preventative maintenance."
      heroTone="dark"
    >
      <section className="surface-dark relative overflow-hidden bg-surface text-surface-text">
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 gap-8 px-5 pb-12 pt-28 sm:px-8 sm:pb-16 sm:pt-32 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-5">
            <p className="inline-flex items-center gap-3 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-muted-on-dark">
              <span className="h-px w-7 bg-amber" /> Commercial &amp; Light Industrial
            </p>
            <h1 className="mt-4 max-w-[13ch] font-display text-[clamp(2.15rem,4vw,3.5rem)] font-bold leading-[1.03] tracking-[-0.025em] text-paper">
              {service.headline}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-[1.7] text-muted-on-dark sm:text-lg">
              {service.editorialIntro}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link to="/quote?service=commercial" className="btn-tactile group inline-flex min-h-12 items-center gap-2 rounded-full bg-amber px-6 text-sm font-semibold text-navy hover:bg-amber-hover">
                <span>Request Site Assessment</span><ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
              </Link>
              <a href={SITE_INFO.phoneHref} className="btn-tactile inline-flex min-h-12 items-center gap-2 rounded-full border border-control-border-dark px-5 font-sans tabular-nums text-sm font-semibold text-paper hover:bg-navy-raised">
                <Phone className="h-4 w-4" aria-hidden="true" /><span>{SITE_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <figure className="relative isolate overflow-hidden rounded-[1.75rem] bg-navy-raised shadow-studio aspect-[5/4] sm:aspect-[16/11] lg:aspect-[5/4]">
              <ResponsivePicture asset={service.heroImage} priority sizes="(max-width: 1024px) 100vw, 58vw" className="absolute inset-0 h-full w-full" />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-navy/75 via-transparent to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-7">
                <span className="max-w-[22ch] font-display text-lg font-semibold leading-snug text-paper sm:text-xl">Power, lighting and distribution for working premises.</span>
                <span className="shrink-0 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-paper/75">Commercial</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Premises & Distribution Capabilities */}
      <section className="surface-light bg-surface py-20 sm:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-navy">
                Premises and work handled
              </h2>
              <p className="mt-4 text-[1.0625rem] leading-[1.55] text-muted-on-light">
                Practical electrical support tailored to shops, offices, commercial tenancies, and
                light-industrial workshops.
              </p>
              <ul className="mt-7 space-y-3 text-base text-navy">
                {service.capabilities.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-navy" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7 space-y-8">
              <div className="rounded-[2rem] border border-control-border-light bg-stone p-7 sm:p-9">
                <h3 className="font-display text-xl font-semibold text-navy">
                  Commercial scope &amp; assessment notes
                </h3>
                <p className="mt-3 text-base leading-[1.55] text-muted-on-light">
                  Commercial and light-industrial scopes frequently depend on existing supply
                  capacity, three-phase distribution layout, and operating access windows. When
                  submitting an enquiry, sharing your premises type, suburb, and whether supply is
                  single- or three-phase helps us arrange the right initial assessment.
                </p>
              </div>

              <div>
                <h2 className="font-display text-2xl font-semibold text-navy">
                  Commercial questions
                </h2>
                <Accordion type="single" collapsible className="mt-4 border-t border-surface-divider">
                  {faqs.map((faq) => (
                    <AccordionItem key={faq.id} value={faq.id}>
                      <AccordionTrigger>{faq.question}</AccordionTrigger>
                      <AccordionContent>{faq.answer}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="surface-stone bg-surface py-16 sm:py-20" aria-labelledby="commercial-process-heading">
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <h2 id="commercial-process-heading" className="font-display text-2xl font-semibold text-navy sm:text-3xl">From first enquiry to agreed scope</h2>
            <p className="mt-3 text-base leading-relaxed text-muted-on-light">Commercial requirements depend on the premises, supply and access. These details help shape the next step.</p>
          </div>
          <ol className="divide-y divide-surface-divider border-y border-surface-divider lg:col-span-8">
            {[
              ['Share the premises details', 'Tell us the site type, suburb, work required and any access constraints.'],
              ['Clarify the installation', 'Where known, include supply phase, equipment requirements and photographs of the distribution board.'],
              ['Assess and plan', 'A site assessment may be needed to confirm the existing installation and work scope.'],
              ['Agree the quotation', 'Review the proposed work and timing before installation or maintenance is scheduled.'],
            ].map(([title, detail], index) => <li key={title} className="grid grid-cols-[2rem_1fr] gap-4 py-5 sm:grid-cols-[3rem_1fr_1.4fr] sm:gap-6"><span className="font-sans text-sm font-semibold text-navy">0{index + 1}</span><h3 className="font-display text-lg font-semibold text-navy">{title}</h3><p className="col-start-2 text-sm leading-relaxed text-muted-on-light sm:col-start-auto">{detail}</p></li>)}
          </ol>
        </div>
      </section>

      <FinalEnquirySection />
    </SiteLayout>
  );
}
