import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SiteLayout } from '@/components/layout/SiteLayout';
import { WORKSHOP_MEDIA } from '@/data/services';
import { SITE_INFO } from '@/data/site';
import { ResponsivePicture } from '@/components/ui/ResponsivePicture';
import { CapabilitiesCoverflow } from '@/components/interactions/CapabilitiesCoverflow';
import { FinalEnquirySection } from '@/components/sections/CredibilityAndFaqSection';

export function AboutPage() {
  return (
    <SiteLayout
      title="About Stardell Electrical"
      description="Learn about Stardell Electrical's residential, commercial, maintenance, compliance, and brand-new solar & backup-power capabilities."
    >
      <section className="surface-light bg-surface pb-12 pt-28 sm:pb-16 sm:pt-32">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="mb-7 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-muted-on-light"><span className="h-px w-7 bg-amber" />About Stardell Electrical</p>
              <h1 className="mt-4 max-w-[17ch] font-display text-[clamp(2.2rem,4.5vw,3.8rem)] font-bold leading-[1.02] tracking-[-0.03em] text-navy">
                Practical electrical work, clearly planned and carefully finished.
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base leading-[1.65] text-muted-on-light">
                Operating from {SITE_INFO.baseLocality}, Stardell works with homeowners, property buyers and sellers, landlords, and local commercial or light-industrial premises.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link to="/services" className="btn-tactile group inline-flex min-h-11 items-center gap-2 rounded-full bg-amber px-6 text-sm font-semibold text-navy hover:bg-amber-hover"><span>Explore Services</span><ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" /></Link>
                <Link to="/contact" className="btn-tactile inline-flex min-h-11 items-center gap-2 rounded-full border border-control-border-light bg-white px-6 text-sm font-semibold text-navy hover:bg-stone">Contact Stardell</Link>
              </div>
            </div>
          </div>
          <figure className="relative isolate overflow-hidden rounded-[1.75rem] bg-navy shadow-studio aspect-[16/8] sm:aspect-[21/8]">
            <ResponsivePicture asset={WORKSHOP_MEDIA} priority sizes="(max-width: 1024px) 100vw, 92vw" className="absolute inset-0 h-full w-full" />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent" />
            <figcaption className="absolute inset-x-0 bottom-0 flex flex-col justify-end gap-2 p-5 sm:flex-row sm:items-end sm:justify-between sm:p-7">
              <span className="max-w-2xl font-display text-lg font-semibold leading-snug text-paper sm:text-xl">Tidy installation, clear scope communication and safe testing.</span>
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-paper/80">How we work</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section aria-labelledby="about-capabilities-heading" className="surface-stone bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="mb-10 grid grid-cols-1 gap-4 border-b border-surface-divider pb-7 sm:grid-cols-[1fr_1.2fr] sm:items-end">
            <div>
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-muted-on-light">Our work</p>
              <h2 id="about-capabilities-heading" className="mt-2 font-display text-2xl font-semibold tracking-tight text-navy sm:text-3xl">Confirmed capabilities</h2>
            </div>
            <p className="max-w-xl text-base leading-relaxed text-muted-on-light">
              Explore the residential, commercial, maintenance, compliance and solar-backup work Stardell offers.
            </p>
          </div>

          <CapabilitiesCoverflow />
        </div>
      </section>

      <FinalEnquirySection />
    </SiteLayout>
  );
}
