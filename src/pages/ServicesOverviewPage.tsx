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
      {/* Editorial Header */}
      <section className="bg-limestone pt-32 pb-16 sm:pt-36 sm:pb-20">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="font-sans text-xs font-medium uppercase tracking-[0.16em] text-action">
                Service Capabilities
              </p>
              <h1 className="mt-3 font-display text-[clamp(2.35rem,4.8vw,4.15rem)] font-medium leading-[1.04] text-ink">
                Five electrical disciplines built around how properties actually run.
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-base leading-relaxed text-ink-muted">
                From everyday residential wiring and nuisance fault diagnostics to three-phase
                business maintenance, CoC compliance, and brand-new solar integration.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Morphing Stage (Adapted ReadingMorphCard) */}
      <section aria-label="Interactive Service Explorer" className="bg-stone py-16 sm:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
            <div className="lg:col-span-5">
              <h2 className="font-display text-2xl sm:text-3xl font-medium leading-tight text-ink">
                Select a discipline to inspect its scope and visual scenes.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                Hover, focus, or tap the stage to switch between full-bleed atmospheric view and
                detailed inspection mode with scene controls.
              </p>

              <div
                role="tablist"
                aria-label="Service disciplines"
                className="mt-7 flex flex-col divide-y divide-hairline border-t border-b border-hairline"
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
                        'flex items-center justify-between gap-4 py-4 px-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action',
                        selected ? 'text-ink' : 'text-ink-muted hover:text-ink'
                      )}
                    >
                      <span
                        className={cn(
                          'font-display text-lg sm:text-xl transition-colors',
                          selected ? 'font-medium text-action' : 'font-normal'
                        )}
                      >
                        {service.title}
                      </span>
                      <span
                        className={cn(
                          'h-2.5 w-2.5 rounded-full transition-colors',
                          selected ? 'bg-action' : 'bg-hairline'
                        )}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to={activeService.route}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-action px-6 text-sm font-medium text-limestone hover:bg-action-hover transition-colors"
                >
                  <span>Open {activeService.shortTitle} Page</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to={`/quote?service=${activeService.directQuotePreset}`}
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-hairline bg-limestone px-6 text-sm font-medium text-ink hover:bg-white transition-colors"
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
                height="clamp(470px, 60vh, 550px)"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Complete Architectural Service Directory (Hairline Editorial Rows, No Card Grid) */}
      <section aria-labelledby="directory-heading" className="bg-limestone py-20 sm:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <h2
              id="directory-heading"
              className="font-display text-[clamp(1.9rem,3.4vw,2.9rem)] font-medium leading-[1.1] text-ink"
            >
              Scope across every service area
            </h2>
            <p className="mt-3 text-base text-ink-muted">
              Review what each service covers and navigate directly to detailed guidance for your
              property.
            </p>
          </div>

          <div className="mt-12 divide-y divide-hairline border-t border-b border-hairline">
            {SERVICE_FAMILIES.map((service) => (
              <article
                key={service.id}
                className="grid grid-cols-1 gap-6 py-10 lg:grid-cols-12 lg:items-start lg:gap-10"
              >
                <div className="lg:col-span-4">
                  <h3 className="font-display text-2xl font-medium text-ink">{service.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{service.summary}</p>
                  {service.id === 'solar-backup' && (
                    <p className="mt-3 border-l-2 border-action pl-3 text-xs font-medium text-ink">
                      {SITE_INFO.solarPolicy}
                    </p>
                  )}
                </div>

                <ul className="lg:col-span-5 space-y-2.5 text-sm text-ink/90">
                  {service.capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-action"
                        aria-hidden="true"
                      />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>

                <div className="lg:col-span-3 flex flex-wrap lg:justify-end gap-2.5">
                  <Link
                    to={service.route}
                    className="inline-flex h-10 items-center gap-2 rounded-full bg-action px-5 text-xs sm:text-sm font-medium text-limestone hover:bg-action-hover transition-colors"
                  >
                    <span>Explore Service</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    to={`/quote?service=${service.directQuotePreset}`}
                    className="inline-flex h-10 items-center rounded-full border border-hairline bg-white/75 px-5 text-xs sm:text-sm font-medium text-ink hover:bg-white transition-colors"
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
