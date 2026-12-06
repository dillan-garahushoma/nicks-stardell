import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { SiteLayout } from '@/components/layout/SiteLayout';
import { SERVICE_FAMILIES, WORKSHOP_MEDIA } from '@/data/services';
import { SITE_INFO } from '@/data/site';
import { ResponsivePicture } from '@/components/ui/ResponsivePicture';
import { FinalEnquirySection } from '@/components/sections/CredibilityAndFaqSection';

export function AboutPage() {
  return (
    <SiteLayout
      title="About Stardell Electrical"
      description="Learn about Stardell Electrical's residential, commercial, maintenance, compliance, and brand-new solar & backup-power capabilities."
    >
      <section className="bg-limestone pt-32 pb-20 sm:pt-36 sm:pb-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
            <div className="lg:col-span-6">
              <p className="font-sans text-xs font-medium uppercase tracking-[0.16em] text-action">
                About Stardell Electrical
              </p>
              <h1 className="mt-3 font-display text-[clamp(2.25rem,4.4vw,3.85rem)] font-medium leading-[1.05] text-ink">
                Practical electrical contracting grounded in clean workmanship.
              </h1>
              <p className="mt-5 text-base sm:text-[1.0625rem] leading-relaxed text-ink-muted">
                Operating from {SITE_INFO.baseLocality}, Stardell Electrical works with homeowners,
                property buyers and sellers, landlords, and local commercial or light-industrial
                premises.
              </p>
              <p className="mt-4 text-base leading-relaxed text-ink-muted">
                Whether tracing an intermittent earth-leakage fault, rewiring a kitchen, inspecting
                circuits for compliance, or integrating brand-new solar and backup-power hardware,
                our focus stays on tidy installation, clear scope communication, and safe testing.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/services"
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-action px-7 text-sm font-medium text-limestone hover:bg-action-hover transition-colors"
                >
                  <span>Explore Services</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex h-12 items-center gap-2 rounded-full border border-hairline bg-white/80 px-6 text-sm font-medium text-ink hover:bg-white transition-colors"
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

      <section className="bg-stone py-20 sm:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-ink">
                Confirmed capabilities
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                We publish only what accurately reflects the services Stardell Electrical offers—no
                inflated statistics, invented awards, or placeholder portfolios.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {SERVICE_FAMILIES.map((service) => (
                <Link
                  key={service.id}
                  to={service.route}
                  className="group rounded-[1.5rem] border border-hairline bg-limestone/80 p-6 transition-colors hover:bg-white"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-lg font-medium text-ink group-hover:text-action transition-colors">
                      {service.title}
                    </h3>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-ink-muted group-hover:text-action"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{service.summary}</p>
                </Link>
              ))}
              <div className="rounded-[1.5rem] border border-action/25 bg-white p-6">
                <h3 className="font-display text-lg font-medium text-ink">
                  Solar Equipment Policy
                </h3>
                <p className="mt-2 flex items-start gap-2 text-sm leading-relaxed text-ink-muted">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-action" aria-hidden="true" />
                  <span>{SITE_INFO.solarPolicy}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FinalEnquirySection />
    </SiteLayout>
  );
}
