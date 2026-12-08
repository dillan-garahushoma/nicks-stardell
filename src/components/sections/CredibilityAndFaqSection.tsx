import { Link } from 'react-router-dom';
import { ArrowRight, Mail, MessageCircle, Phone } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { FAQ_ITEMS } from '@/data/faqs';
import { getConfirmedWhatsAppHref, SITE_INFO } from '@/data/site';
import { RevealOnScroll } from '@/components/interactions/RevealOnScroll';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function CredibilityAndFaqSection() {
  const homeFaqs = FAQ_ITEMS.filter((item) => item.featuredOnHome);

  return (
    <section
      aria-labelledby="credibility-faq-heading"
      className="surface-light bg-surface text-surface-text py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        {/* Verified Business Context (Space and hairlines, no cards) */}
        <RevealOnScroll className="grid grid-cols-1 gap-10 border-b border-surface-divider pb-16 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <h2
              id="credibility-faq-heading"
              className="font-display text-[clamp(1.75rem,3vw,2.55rem)] font-bold leading-[1.1] text-navy"
            >
              Clear scope, direct contact, and plain-spoken standards.
            </h2>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 gap-8 sm:grid-cols-2">
            <div>
              <h3 className="font-display text-lg font-semibold text-navy">
                Residential &amp; commercial capability
              </h3>
              <p className="mt-2 text-[0.96875rem] leading-[1.55] text-muted-on-light">
                Operating from {SITE_INFO.baseLocality}, Stardell handles home wiring, lighting, DB
                board repairs, fault finding, compliance inspections, and commercial maintenance.
              </p>
            </div>
            <div>
              <h3 className="font-display text-lg font-semibold text-navy">
                Brand-new solar equipment policy
              </h3>
              <p className="mt-2 text-[0.96875rem] leading-[1.55] text-muted-on-light">
                {SITE_INFO.solarPolicy}
              </p>
            </div>
            <div>
              <h3 className="font-display text-lg font-semibold text-navy">
                Direct office communication
              </h3>
              <p className="mt-2 text-[0.96875rem] leading-[1.55] text-muted-on-light">
                Speak directly on{' '}
                <a
                  href={SITE_INFO.phoneHref}
                  className="font-semibold tabular-nums text-navy underline decoration-control-border-light underline-offset-4 hover:decoration-navy"
                >
                  {SITE_INFO.phoneDisplay}
                </a>{' '}
                or write to{' '}
                <a
                  href={SITE_INFO.emailHref}
                  className="font-semibold text-navy underline decoration-control-border-light underline-offset-4 hover:decoration-navy"
                >
                  {SITE_INFO.email}
                </a>
                .
              </p>
            </div>
            <div>
              <h3 className="font-display text-lg font-semibold text-navy">
                Written scope before work begins
              </h3>
              <p className="mt-2 text-[0.96875rem] leading-[1.55] text-muted-on-light">
                Inspections and testing precede compliance work, and installation scopes are quoted
                clearly before scheduling.
              </p>
            </div>
          </div>
        </RevealOnScroll>

        {/* Common Questions */}
        <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.55rem)] font-bold leading-[1.1] text-navy">
              Common questions
            </h2>
            <p className="mt-4 text-[1.0625rem] leading-[1.55] text-muted-on-light">
              Straightforward answers on quotations, compliance work, solar equipment requirements,
              and how to reach us for electrical faults.
            </p>
            <div className="mt-6">
              <Link
                to="/faqs"
                className={cn(buttonVariants({ variant: 'secondary', size: 'md' }), 'group')}
              >
                <span>View All FAQs</span>
                <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8">
            <Accordion
              type="single"
              collapsible
              defaultValue={homeFaqs[0]?.id}
              className="border-t border-surface-divider"
            >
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
  const whatsAppHref = getConfirmedWhatsAppHref();

  return (
    <section
      aria-labelledby="final-enquiry-heading"
      className="surface-stone bg-surface py-12 sm:py-16"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        <div className="surface-dark relative overflow-hidden rounded-[2rem] bg-navy px-7 py-9 text-surface-text shadow-elevated sm:px-11 sm:py-11">
          <div className="relative z-10 grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h2
                id="final-enquiry-heading"
                className="font-display text-2xl sm:text-[2.125rem] font-bold leading-[1.12] text-paper"
              >
                Let’s talk about the electrical work you need.
              </h2>
              <p className="mt-3 max-w-xl text-[1.0625rem] leading-[1.55] text-muted-on-dark">
                Call our office directly, or share your property scope in a few guided steps.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-wrap items-center gap-3 lg:justify-end">
              <a
                href={SITE_INFO.phoneHref}
                className={cn(
                  buttonVariants({ variant: 'primary', size: 'md' }),
                  'tabular-nums'
                )}
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call {SITE_INFO.phoneDisplay}</span>
              </a>

              {whatsAppHref ? (
                <>
                  <a
                    href={whatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonVariants({ variant: 'secondary', size: 'md' })}
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                  <Link
                    to="/quote"
                    className={cn(
                      buttonVariants({ variant: 'quiet', size: 'md' }),
                      'group'
                    )}
                  >
                    <span>Request a Quotation</span>
                    <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
                  </Link>
                </>
              ) : (
                <Link
                  to="/quote"
                  className={cn(
                    buttonVariants({ variant: 'secondary', size: 'md' }),
                    'group'
                  )}
                >
                  <span>Request a Quotation</span>
                  <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
                </Link>
              )}

              <a
                href={SITE_INFO.emailHref}
                className="inline-flex h-11 items-center gap-2 px-3 text-sm font-semibold text-paper underline decoration-control-border-dark underline-offset-4 hover:decoration-amber transition-colors"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{SITE_INFO.email}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
