import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';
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

export function ResidentialPage() {
  const service = getServiceById('residential');
  const faqs = FAQ_ITEMS.filter(
    (f) => f.category === 'Residential' || f.id === 'quote-info' || f.id === 'res-and-comm'
  );

  const scopes = [
    {
      title: 'Wiring & home rewiring',
      detail:
        'Complete electrical installation for new residential builds as well as partial or full rewiring during renovations and alterations.',
    },
    {
      title: 'Plug points & dedicated circuits',
      detail:
        'Additional wall sockets, isolators, and properly rated dedicated circuits for stoves, ovens, geysers, and kitchen appliances.',
    },
    {
      title: 'Indoor, outdoor & security lighting',
      detail:
        'Recessed LED downlights, warm architectural fittings, garden illumination, motion sensors, and weatherproof perimeter floodlights.',
    },
    {
      title: 'Residential protection upgrades',
      detail:
        'Earth-leakage protection, residential surge arrestors, and neat distribution board organisation around household loads.',
    },
  ];

  return (
    <SiteLayout
      title="Residential Electrical | Stardell Electrical"
      description="Home wiring and rewiring, plug points, dedicated appliance circuits, indoor and exterior security lighting, and protection upgrades."
    >
      <section className="surface-light bg-surface">
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 gap-8 px-5 pb-14 pt-28 sm:px-8 sm:pb-16 sm:pt-32 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-5">
            <p className="inline-flex items-center gap-3 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-muted-on-light">
              <span className="h-px w-7 bg-amber" /> Residential Electrical
            </p>
            <h1 className="mt-4 max-w-[13ch] font-display text-[clamp(2.15rem,4vw,3.5rem)] font-bold leading-[1.03] tracking-[-0.025em] text-navy">
              {service.headline}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-[1.7] text-muted-on-light sm:text-lg">
              {service.editorialIntro}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/quote?service=residential" className="btn-tactile group inline-flex min-h-12 items-center gap-2 rounded-full bg-amber px-6 text-sm font-semibold text-navy hover:bg-amber-hover">
                <span>Request Residential Quote</span><ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
              </Link>
              <a href={SITE_INFO.phoneHref} className="btn-tactile inline-flex min-h-12 items-center gap-2 rounded-full border border-control-border-light bg-white px-5 font-sans tabular-nums text-sm font-semibold text-navy hover:bg-stone">
                <Phone className="h-4 w-4" aria-hidden="true" /><span>{SITE_INFO.phoneDisplay}</span>
              </a>
            </div>
            <p className="mt-6 border-t border-surface-divider pt-4 text-xs font-semibold uppercase tracking-[0.12em] text-muted-on-light">Homes · Renovations · Extensions</p>
          </div>

          <div className="lg:col-span-7">
            <figure className="relative isolate overflow-hidden rounded-[1.75rem] bg-stone shadow-studio aspect-[5/4] sm:aspect-[16/11] lg:aspect-[5/4]">
              <ResponsivePicture asset={service.heroImage} priority sizes="(max-width: 1024px) 100vw, 58vw" className="absolute inset-0 h-full w-full" />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-navy/75 via-transparent to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-7">
                <span className="max-w-[22ch] font-display text-lg font-semibold leading-snug text-paper sm:text-xl">Thoughtful electrical work for the way a home is used.</span>
                <span className="shrink-0 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-paper/85">Residential</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Hairline Scope Breakdown */}
      <section aria-labelledby="res-scope-heading" className="surface-stone bg-surface py-20 sm:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2
                id="res-scope-heading"
                className="font-display text-2xl sm:text-3xl font-semibold leading-tight text-navy"
              >
                What we handle inside and around the home
              </h2>
              <p className="mt-4 text-base leading-[1.55] text-muted-on-light">
                Whether updating a single room or planning wiring for an extension, every circuit is
                laid out neatly and safely.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-surface-divider border-t border-b border-surface-divider">
              {scopes.map((item) => (
                <div key={item.title} className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:gap-6">
                  <h3 className="sm:col-span-5 font-display text-lg font-semibold text-navy">
                    {item.title}
                  </h3>
                  <p className="sm:col-span-7 text-base leading-[1.55] text-muted-on-light">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What Helps Scope the Job + FAQs */}
      <section className="surface-light bg-surface py-20 sm:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="rounded-[2rem] border border-control-border-light bg-white p-7 sm:p-9">
                <h2 className="font-display text-2xl font-semibold text-navy">
                  What helps scope a residential job
                </h2>
                <ul className="mt-5 space-y-3 text-base leading-relaxed text-muted-on-light">
                  <li>Property type (free-standing house, townhouse, or apartment) and suburb.</li>
                  <li>Rooms or exterior areas involved, plus approximate number of points or lights.</li>
                  <li>Whether existing wiring is staying in place or being replaced.</li>
                  <li>Any recent tripping or capacity concerns on the distribution board.</li>
                </ul>
                <div className="mt-7">
                  <Link
                    to="/quote?service=residential"
                    className="btn-tactile inline-flex h-11 items-center gap-2 rounded-full bg-amber px-6 text-sm font-semibold text-navy hover:bg-amber-hover"
                  >
                    <span>Start Residential Scope</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-navy">
                Residential questions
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
          </div>
        </div>
      </section>

      <section className="surface-stone bg-surface py-16 sm:py-20" aria-labelledby="residential-process-heading">
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <h2 id="residential-process-heading" className="font-display text-2xl font-semibold text-navy sm:text-3xl">A clear plan for work at home</h2>
            <p className="mt-3 text-base leading-relaxed text-muted-on-light">A few practical details help us understand the rooms, circuits and changes involved.</p>
          </div>
          <ol className="divide-y divide-surface-divider border-y border-surface-divider lg:col-span-8">
            {[
              ['Describe the home project', 'Share the property type, suburb, rooms involved and the work you have in mind.'],
              ['Identify affected circuits', 'Note appliances, lighting or sockets involved and any recent tripping concerns.'],
              ['Clarify the scope', 'Photos of the work area or distribution board can help with an initial review.'],
              ['Review the quote', 'Discuss the proposed work and access before agreeing a time for installation.'],
            ].map(([title, detail], index) => <li key={title} className="grid grid-cols-[2rem_1fr] gap-4 py-5 sm:grid-cols-[3rem_1fr_1.4fr] sm:gap-6"><span className="font-sans text-sm font-semibold text-navy">0{index + 1}</span><h3 className="font-display text-lg font-semibold text-navy">{title}</h3><p className="col-start-2 text-sm leading-relaxed text-muted-on-light sm:col-start-auto">{detail}</p></li>)}
          </ol>
        </div>
      </section>

      <FinalEnquirySection />
    </SiteLayout>
  );
}
