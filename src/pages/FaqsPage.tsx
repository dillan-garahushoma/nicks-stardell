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
      <section className="bg-limestone pt-32 pb-24 sm:pt-36">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="font-sans text-xs font-medium uppercase tracking-[0.16em] text-action">
              Frequently Asked Questions
            </p>
            <h1 className="mt-3 font-display text-[clamp(2.25rem,4.4vw,3.85rem)] font-medium leading-[1.05] text-ink">
              Straightforward answers before you book.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              Browse by electrical topic to see how Stardell approaches installations, compliance,
              fault diagnostics, and solar backup work.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter FAQs by category"
            className="mt-9 flex flex-wrap gap-2"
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
                    'rounded-full border px-4 py-2 text-xs sm:text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action',
                    active
                      ? 'border-action bg-action text-limestone'
                      : 'border-hairline bg-white/80 text-ink hover:bg-white'
                  )}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="mt-10 border-t border-hairline">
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
