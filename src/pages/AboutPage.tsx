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
      <section className="surface-light bg-surface py-16 pt-28 sm:py-20 sm:pt-32">
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-muted-on-light"><span className="h-px w-7 bg-amber" />About Stardell Electrical</p>
            <h1 className="mt-4 max-w-[13ch] font-display text-[clamp(2.1rem,3.7vw,3.25rem)] font-bold leading-[1.04] tracking-[-0.025em] text-navy">
              Practical electrical work, thoughtfully finished.
            </h1>
            <p className="mt-5 text-base leading-[1.7] text-muted-on-light">
              Based in {SITE_INFO.baseLocality}, Stardell works with homeowners, property buyers and sellers, landlords, and local commercial or light-industrial premises.
            </p>
            <p className="mt-3 text-base leading-[1.7] text-muted-on-light">
              From fault finding and rewiring to compliance inspections and new solar installations, the focus stays on clear scope, tidy work and safe testing.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/services" className="btn-tactile group inline-flex min-h-11 items-center gap-2 rounded-full bg-amber px-6 text-sm font-semibold text-navy hover:bg-amber-hover"><span>Explore Services</span><ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" /></Link>
              <Link to="/contact" className="btn-tactile inline-flex min-h-11 items-center gap-2 rounded-full border border-control-border-light bg-white px-6 text-sm font-semibold text-navy hover:bg-stone">Contact Stardell</Link>
            </div>
          </div>
          <div className="lg:col-span-7">
            <figure className="relative isolate overflow-hidden rounded-[1.5rem] bg-navy shadow-studio aspect-[4/3] max-h-[470px]">
              <ResponsivePicture asset={WORKSHOP_MEDIA} priority sizes="(max-width: 1024px) 100vw, 58vw" className="absolute inset-0 h-full w-full" />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-navy/75 via-transparent to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 p-5 text-sm font-semibold text-paper sm:p-6">Tidy installation. Clear scope. Safe testing.</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section aria-labelledby="about-capabilities-heading" className="surface-stone bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="mb-10 grid grid-cols-1 gap-4 border-b border-[#ccc] pb-7 sm:grid-cols-[1fr_1.2fr] sm:items-end">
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
