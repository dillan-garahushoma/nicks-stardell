import { Link } from 'react-router-dom';
import { ArrowRight, Mail, Phone } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { FAQ_ITEMS } from '@/data/faqs';
import { SITE_INFO } from '@/data/site';
import { RevealOnScroll } from '@/components/interactions/RevealOnScroll';

export function CredibilityAndFaqSection() {
  const homeFaqs = FAQ_ITEMS.filter((item) => item.featuredOnHome);

  return (
    <section
      aria-labelledby="credibility-faq-heading"
      className="bg-limestone py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        {/* Verified Business Context (No invented trust claims or numbers) */}
        <RevealOnScroll className="grid grid-cols-1 gap-10 border-b border-hairline pb-16 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="font-sans text-xs font-medium uppercase tracking-[0.16em] text-action">
              Operating Context
            </p>
            <h2
              id="credibility-faq-heading"
              className="mt-3 font-display text-[clamp(1.9rem,3.2vw,2.75rem)] font-medium leading-[1.1] text-ink"
            >
              Clear scope, direct contact, and plain-spoken standards.
            </h2>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 gap-8 sm:grid-cols-2">
            <div>
              <h3 className="font-display text-lg font-medium text-ink">
                Residential &amp; commercial capability
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Operating from {SITE_INFO.baseLocality}, Stardell handles home wiring, lighting, DB
                board repairs, fault finding, compliance inspections, and commercial maintenance.
              </p>
            </div>
            <div>
              <h3 className="font-display text-lg font-medium text-ink">
                Brand-new solar equipment policy
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {SITE_INFO.solarPolicy}
              </p>
            </div>
            <div>
              <h3 className="font-display text-lg font-medium text-ink">
                Direct office communication
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Speak directly on{' '}
                <a
                  href={SITE_INFO.phoneHref}
                  className="font-mono font-medium text-ink underline decoration-hairline underline-offset-4 hover:decoration-action"
                >
                  {SITE_INFO.phoneDisplay}
                </a>{' '}
                or write to{' '}
                <a
                  href={SITE_INFO.emailHref}
                  className="font-medium text-ink underline decoration-hairline underline-offset-4 hover:decoration-action"
                >
                  {SITE_INFO.email}
                </a>
                .
              </p>
            </div>
            <div>
              <h3 className="font-display text-lg font-medium text-ink">
                Written scope before work begins
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Inspections and testing precede compliance work, and installation scopes are quoted
                clearly before scheduling.
              </p>
            </div>
          </div>
        </RevealOnScroll>

        {/* Common Questions */}
        <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <h2 className="font-display text-[clamp(1.9rem,3.2vw,2.75rem)] font-medium leading-[1.1] text-ink">
              Common questions
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              Straightforward answers on quotations, compliance work, solar equipment requirements,
              and how to reach us for electrical faults.
            </p>
            <div className="mt-6">
              <Link
                to="/faqs"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-hairline bg-white/80 px-6 text-sm font-medium text-ink hover:bg-white transition-colors"
              >
                <span>View All FAQs</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8">
            <Accordion type="single" collapsible defaultValue={homeFaqs[0]?.id} className="border-t border-hairline">
              {homeFaqs.map((faq) => (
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
  );
}

export function FinalEnquirySection() {
  return (
    <section
      aria-labelledby="final-enquiry-heading"
      className="bg-stone py-12 sm:py-16"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        <div className="dark-surface relative overflow-hidden rounded-[2rem] bg-navy px-7 py-9 text-limestone shadow-elevated sm:px-11 sm:py-11">
          <div className="relative z-10 grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="font-sans text-xs font-medium uppercase tracking-[0.16em] text-signal-bright">
                Ready when you are
              </p>
              <h2
                id="final-enquiry-heading"
                className="mt-2 font-display text-2xl sm:text-[2.125rem] font-medium leading-[1.12] text-limestone"
              >
                Let’s talk about the electrical work you need.
              </h2>
              <p className="mt-2.5 max-w-xl text-sm sm:text-[0.9375rem] leading-relaxed text-limestone/75">
                Start an online scope request in a few guided steps, or reach our office directly.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-wrap items-center gap-3 lg:justify-end">
              <Link
                to="/quote"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-signal-bright px-6 text-sm font-medium text-navy hover:bg-signal-bright-hover transition-colors"
              >
                <span>Request a Quotation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <a
                href={SITE_INFO.phoneHref}
                className="glass-pill inline-flex h-11 items-center gap-2 rounded-full px-5 font-mono text-xs sm:text-sm font-medium"
              >
                <Phone className="h-3.5 w-3.5 text-signal-bright" aria-hidden="true" />
                <span>{SITE_INFO.phoneDisplay}</span>
              </a>

              <a
                href={SITE_INFO.emailHref}
                className="inline-flex h-11 items-center gap-2 rounded-full px-4 text-xs sm:text-sm font-medium text-limestone/82 hover:text-white transition-colors"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{SITE_INFO.email}</span>
              </a>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border border-white/10"
          />
        </div>
      </div>
    </section>
  );
}
