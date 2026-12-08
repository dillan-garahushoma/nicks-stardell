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
      <section className="bg-limestone pt-24 pb-14 sm:pt-28 sm:pb-16">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
            <div className="lg:col-span-6">
              <p className="font-sans text-xs font-medium uppercase tracking-[0.16em] text-action">
                About Stardell Electrical
              </p>
              <h1 className="mt-2.5 font-display text-[clamp(1.95rem,3.4vw,2.9rem)] font-medium leading-[1.08] text-ink">
                Practical electrical contracting grounded in clean workmanship.
              </h1>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-ink-muted">
                Operating from {SITE_INFO.baseLocality}, Stardell Electrical works with homeowners,
                property buyers and sellers, landlords, and local commercial or light-industrial
                premises.
              </p>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-ink-muted">
                Whether tracing an intermittent earth-leakage fault, rewiring a kitchen, inspecting
                circuits for compliance, or integrating brand-new solar and backup-power hardware,
                our focus stays on tidy installation, clear scope communication, and safe testing.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/services"
                  className="btn-tactile group inline-flex h-11 items-center gap-2 rounded-full bg-action px-6 text-sm font-medium text-limestone hover:bg-action-hover"
                >
                  <span>Explore Services</span>
                  <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/contact"
                  className="btn-tactile inline-flex h-11 items-center gap-2 rounded-full border border-hairline bg-white px-6 text-sm font-medium text-ink hover:bg-stone/50"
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

      {/* Rebuilt Confirmed Capabilities Section with 21st.dev-inspired Coverflow Carousel */}
      <section className="bg-stone py-16 sm:py-20">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center mb-10">
            <p className="font-sans text-xs font-medium uppercase tracking-[0.16em] text-action">
              Verified Scope
            </p>
            <h2 className="mt-2 font-sans text-2xl sm:text-3xl font-semibold tracking-tight text-ink">
              Confirmed capabilities
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-ink-muted">
              We publish only what accurately reflects the services Stardell Electrical offers—no
              inflated statistics, invented awards, or placeholder portfolios.
            </p>
          </div>

          <CapabilitiesCoverflow />
        </div>
      </section>

      <FinalEnquirySection />
    </SiteLayout>
  );
}
