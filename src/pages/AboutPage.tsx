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
      <section className="surface-light bg-surface pt-24 pb-14 sm:pt-28 sm:pb-16">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
            <div className="lg:col-span-6">
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-muted-on-light">
                About Stardell Electrical
              </p>
              <h1 className="mt-2.5 font-display text-[clamp(1.95rem,3.4vw,2.9rem)] font-bold leading-[1.08] text-navy">
                Practical electrical contracting grounded in clean workmanship.
              </h1>
              <p className="mt-4 text-[1.0625rem] leading-[1.55] text-muted-on-light">
                Operating from {SITE_INFO.baseLocality}, Stardell Electrical works with homeowners,
                property buyers and sellers, landlords, and local commercial or light-industrial
                premises.
              </p>
              <p className="mt-3 text-[1.0625rem] leading-[1.55] text-muted-on-light">
                Whether tracing an intermittent earth-leakage fault, rewiring a kitchen, inspecting
                circuits for compliance, or integrating brand-new solar and backup-power hardware,
                our focus stays on tidy installation, clear scope communication, and safe testing.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/services"
                  className="btn-tactile group inline-flex h-11 items-center gap-2 rounded-full bg-amber px-6 text-sm font-semibold text-navy hover:bg-amber-hover"
                >
                  <span>Explore Services</span>
                  <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/contact"
                  className="btn-tactile inline-flex h-11 items-center gap-2 rounded-full border border-control-border-light bg-white px-6 text-sm font-semibold text-navy hover:bg-stone"
                >
                  <span>Contact Stardell</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden mask-organic-a bg-stone shadow-studio aspect-[4/3]">
                <ResponsivePicture
                  asset={WORKSHOP_MEDIA}
                  priority
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="h-full w-full"
                />
              </div>
            </div>
          </div>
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
