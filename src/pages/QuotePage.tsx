import { SiteLayout } from '@/components/layout/SiteLayout';
import { QuotationWizard } from '@/components/forms/QuotationWizard';

export function QuotePage() {
  return (
    <SiteLayout
      title="Request a Quotation | Stardell Electrical"
      description="Guide Stardell Electrical through your property type, suburb, electrical scope, and contact preferences in a clear interactive quotation flow."
    >
      <section className="surface-light bg-surface pt-24 pb-16 sm:pt-28 sm:pb-20">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="max-w-2xl mb-8">
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-muted-on-light">
              Guided Quotation Flow
            </p>
            <h1 className="mt-2 font-display text-[clamp(1.9rem,3.3vw,2.75rem)] font-bold leading-[1.08] text-navy">
              Tell us about the work you need.
            </h1>
            <p className="mt-3 text-[1.0625rem] leading-[1.55] text-muted-on-light">
              Select the service area below and follow the guided prompts so we receive the right
              context from the start.
            </p>
          </div>

          <QuotationWizard />
        </div>
      </section>
    </SiteLayout>
  );
}
