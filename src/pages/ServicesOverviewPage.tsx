import * as React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { SiteLayout } from '@/components/layout/SiteLayout';
import { SERVICE_FAMILIES, type ServiceId } from '@/data/services';
import { SITE_INFO } from '@/data/site';
import {
  ServiceMorphShowcase,
  type ServiceHighlight,
} from '@/components/interactions/ServiceMorphShowcase';
import { FinalEnquirySection } from '@/components/sections/CredibilityAndFaqSection';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function ServicesOverviewPage() {
  const [selectedId, setSelectedId] = React.useState<ServiceId>('residential');
  const navigate = useNavigate();
  const activeService =
    SERVICE_FAMILIES.find((service) => service.id === selectedId) ?? SERVICE_FAMILIES[0];

  const showcaseHighlights: ServiceHighlight[] = React.useMemo(
    () => [
      ...activeService.scopeHighlights.map((item) => ({ value: item, label: 'Core scope' })),
      { value: activeService.shortTitle, label: 'Discipline', restOnly: true },
    ],
    [activeService]
  );

  return (
    <SiteLayout
      title="Electrical Services | Stardell Electrical"
      description="Explore Stardell Electrical's five core disciplines: Residential, Commercial & Light Industrial, Maintenance & Fault Finding, Compliance & Electrical Protection, and Solar & Backup Power."
    >
      {/* Compact Editorial Hero + Immediate Interactive Morph Stage */}
      <section className="surface-light bg-surface pt-24 pb-10 sm:pt-28 sm:pb-12">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-muted-on-light">
              Service Capabilities
            </p>
            <h1 className="mt-2 font-display text-[clamp(1.95rem,3.3vw,2.85rem)] font-bold leading-[1.08] text-navy">
              Five electrical disciplines built around how properties actually run.
            </h1>
            <p className="mt-3 max-w-2xl text-[1.0625rem] leading-[1.55] text-muted-on-light">
              Select any discipline below, then hover, focus, or tap the visual stage to inspect
              service scope and project scenes.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Morphing Stage (Adapted ReadingMorphCard) */}
      <section aria-label="Interactive Service Explorer" className="surface-stone bg-surface py-10 sm:py-14">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-5">
              <div
                role="tablist"
                aria-label="Service disciplines"
                className="flex flex-col divide-y divide-surface-divider border-t border-b border-surface-divider"
              >
                {SERVICE_FAMILIES.map((service) => {
                  const selected = service.id === selectedId;
                  return (
                    <button
                      key={service.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setSelectedId(service.id)}
                      className={cn(
                        'flex items-center justify-between gap-4 py-3.5 px-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface-focus',
                        selected ? 'text-navy' : 'text-muted-on-light hover:text-navy'
                      )}
                    >
                      <span
                        className={cn(
                          'font-display text-base sm:text-lg transition-colors',
                          selected ? 'font-bold text-navy' : 'font-semibold'
                        )}
                      >
                        {service.title}
                      </span>
                      <span
                        className={cn(
                          'h-2.5 w-2.5 rounded-full transition-colors',
                          selected ? 'bg-navy' : 'bg-control-border-light'
                        )}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to={activeService.route}
                  className={cn(buttonVariants({ variant: 'primary', size: 'md' }), 'group')}
                >
                  <span>Open {activeService.shortTitle} Page</span>
                  <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to={`/quote?service=${activeService.directQuotePreset}`}
                  className={buttonVariants({ variant: 'secondary', size: 'md' })}
                >
                  <span>Request Quote</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 flex justify-center">
              <ServiceMorphShowcase
                title={activeService.title}
                subtitle={activeService.headline}
                description={activeService.editorialIntro}
                highlights={showcaseHighlights}
                scenes={activeService.galleryScenes}
                actionLabel={`View ${activeService.shortTitle}`}
                onAction={() => navigate(activeService.route)}
                width="100%"
                height="clamp(430px, 56vh, 510px)"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Complete Architectural Service Directory (Hairline Editorial Rows, No Card Grid) */}
      <section aria-labelledby="directory-heading" className="surface-light bg-surface py-14 sm:py-20">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <h2
              id="directory-heading"
              className="font-display text-[clamp(1.9rem,3.4vw,2.9rem)] font-bold leading-[1.1] text-navy"
            >
              Scope across every service area
            </h2>
            <p className="mt-3 text-[1.0625rem] text-muted-on-light">
              Review what each service covers and navigate directly to detailed guidance for your
              property.
            </p>
          </div>

          <div className="mt-12 divide-y divide-surface-divider border-t border-b border-surface-divider">
            {SERVICE_FAMILIES.map((service) => (
              <article
                key={service.id}
                className="grid grid-cols-1 gap-6 py-10 lg:grid-cols-12 lg:items-start lg:gap-10"
              >
                <div className="lg:col-span-4">
                  <h3 className="font-display text-2xl font-semibold text-navy">{service.title}</h3>
                  <p className="mt-2 text-[0.96875rem] leading-[1.55] text-muted-on-light">{service.summary}</p>
                  {service.id === 'solar-backup' && (
                    <p className="mt-3 border-l-2 border-navy pl-3 text-sm font-semibold text-navy">
                      {SITE_INFO.solarPolicy}
                    </p>
                  )}
                </div>

                <ul className="lg:col-span-5 space-y-2.5 text-[0.96875rem] text-navy">
                  {service.capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2.5">
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-navy"
                        aria-hidden="true"
                      />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>

                <div className="lg:col-span-3 flex flex-wrap lg:justify-end gap-2.5">
                  <Link
                    to={service.route}
                    className={cn(buttonVariants({ variant: 'primary', size: 'sm' }), 'group')}
                  >
                    <span>Explore Service</span>
                    <ArrowRight className="btn-arrow h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    to={`/quote?service=${service.directQuotePreset}`}
                    className={buttonVariants({ variant: 'secondary', size: 'sm' })}
                  >
                    <span>Quote</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FinalEnquirySection />
    </SiteLayout>
  );
}
