import * as React from 'react';
import { SiteLayout } from '@/components/layout/SiteLayout';
import { FAQ_CATEGORIES, FAQ_ITEMS, type FaqCategory } from '@/data/faqs';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { FinalEnquirySection } from '@/components/sections/CredibilityAndFaqSection';
import { cn } from '@/lib/utils';

export function FaqsPage() {
  const [selectedCategory, setSelectedCategory] = React.useState<'All' | FaqCategory>('All');

  const visibleFaqs =
    selectedCategory === 'All'
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <SiteLayout
      title="Frequently Asked Questions | Stardell Electrical"
      description="Answers to common questions about residential wiring, commercial work, fault finding, CoC compliance, brand-new solar installations, and requesting quotations."
    >
      <section className="surface-light bg-surface pt-24 pb-16 sm:pt-28 sm:pb-20">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-muted-on-light">
              Frequently Asked Questions
            </p>
            <h1 className="mt-2.5 font-display text-[clamp(1.95rem,3.4vw,2.9rem)] font-bold leading-[1.08] text-navy">
              Straightforward answers before you book.
            </h1>
            <p className="mt-3 text-[1.0625rem] leading-[1.55] text-muted-on-light">
              Browse by electrical topic to see how Stardell approaches installations, compliance,
              fault diagnostics, and solar backup work.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter FAQs by category"
            className="mt-7 flex flex-wrap gap-2"
          >
            {(['All', ...FAQ_CATEGORIES] as const).map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={cn(
                    'btn-tactile rounded-full border px-4 py-2 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface-focus',
                    active
                      ? 'border-navy bg-navy text-paper'
                      : 'border-control-border-light bg-white text-navy hover:bg-stone'
                  )}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="mt-10 border-t border-surface-divider">
            <Accordion type="single" collapsible defaultValue={visibleFaqs[0]?.id}>
              {visibleFaqs.map((faq) => (
                <AccordionItem key={faq.id} value={faq.id}>
                  <AccordionTrigger>{faq.question}</AccordionTrigger>
                  <AccordionContent>{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      <FinalEnquirySection />
    </SiteLayout>
  );
}
