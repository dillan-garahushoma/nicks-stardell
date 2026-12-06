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
      {/* Warm Editorial Residential Split Hero */}
      <section className="bg-limestone pt-32 pb-16 sm:pt-36 sm:pb-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
            <div className="lg:col-span-5">
              <p className="font-sans text-xs font-medium uppercase tracking-[0.16em] text-action">
                Residential Electrical
              </p>
              <h1 className="mt-3 font-display text-[clamp(2.2rem,4.3vw,3.75rem)] font-medium leading-[1.06] text-ink">
                {service.headline}
              </h1>
              <p className="mt-5 text-base sm:text-[1.0625rem] leading-relaxed text-ink-muted">
                {service.editorialIntro}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/quote?service=residential"
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-action px-7 text-sm font-medium text-limestone hover:bg-action-hover transition-colors"
                >
                  <span>Request Residential Quote</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={SITE_INFO.phoneHref}
                  className="inline-flex h-12 items-center gap-2 rounded-full border border-hairline bg-white/80 px-6 font-mono text-sm font-medium text-ink hover:bg-white transition-colors"
                >
                  <Phone className="h-4 w-4 text-action" aria-hidden="true" />
                  <span>{SITE_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-hidden mask-organic-a bg-stone shadow-studio aspect-[4/3]">
                <ResponsivePicture
                  asset={service.heroImage}
                  priority
                  sizes="(max-width: 1024px) 100vw, 56vw"
                  className="h-full w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hairline Scope Breakdown */}
      <section aria-labelledby="res-scope-heading" className="bg-stone py-20 sm:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2
                id="res-scope-heading"
                className="font-display text-2xl sm:text-3xl font-medium leading-tight text-ink"
              >
                What we handle inside and around the home
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                Whether updating a single room or planning wiring for an extension, every circuit is
                laid out neatly and safely.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-hairline border-t border-b border-hairline">
              {scopes.map((item) => (
                <div key={item.title} className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:gap-6">
                  <h3 className="sm:col-span-5 font-display text-lg font-medium text-ink">
                    {item.title}
                  </h3>
                  <p className="sm:col-span-7 text-[0.9375rem] leading-relaxed text-ink-muted">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What Helps Scope the Job + FAQs */}
      <section className="bg-limestone py-20 sm:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="rounded-[2rem] border border-hairline bg-white/75 p-7 sm:p-9">
                <h2 className="font-display text-2xl font-medium text-ink">
                  What helps scope a residential job
                </h2>
                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-ink-muted">
                  <li>Property type (free-standing house, townhouse, or apartment) and suburb.</li>
                  <li>Rooms or exterior areas involved, plus approximate number of points or lights.</li>
                  <li>Whether existing wiring is staying in place or being replaced.</li>
                  <li>Any recent tripping or capacity concerns on the distribution board.</li>
                </ul>
                <div className="mt-7">
                  <Link
                    to="/quote?service=residential"
                    className="inline-flex h-11 items-center gap-2 rounded-full bg-action px-6 text-sm font-medium text-limestone hover:bg-action-hover transition-colors"
                  >
                    <span>Start Residential Scope</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-ink">
                Residential questions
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
          </div>
        </div>
      </section>

      <FinalEnquirySection />
    </SiteLayout>
  );
}
