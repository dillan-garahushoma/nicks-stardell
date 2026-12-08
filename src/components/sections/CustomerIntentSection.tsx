import * as React from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  Building2,
  Home,
  Phone,
  ShieldCheck,
  SunMedium,
} from 'lucide-react';
import { SERVICE_FAMILIES, type ServiceId } from '@/data/services';
import { SITE_INFO } from '@/data/site';
import { ResponsivePicture } from '@/components/ui/ResponsivePicture';
import { cn } from '@/lib/utils';

const INTENT_ORDER: ServiceId[] = [
  'maintenance',
  'residential',
  'compliance',
  'solar-backup',
  'commercial',
];

const INTENT_ICONS: Record<ServiceId, React.ComponentType<{ className?: string }>> = {
  maintenance: AlertTriangle,
  residential: Home,
  compliance: ShieldCheck,
  'solar-backup': SunMedium,
  commercial: Building2,
};

export function CustomerIntentSection() {
  const orderedServices = React.useMemo(
    () =>
      INTENT_ORDER.map(
        (id) => SERVICE_FAMILIES.find((service) => service.id === id) ?? SERVICE_FAMILIES[0]
      ),
    []
  );

  const [selectedId, setSelectedId] = React.useState<ServiceId>('maintenance');
  const activeService =
    orderedServices.find((item) => item.id === selectedId) ?? orderedServices[0];

  return (
    <section
      aria-labelledby="starting-point-heading"
      className="bg-limestone py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
          {/* Interactive Situation Selector */}
          <div className="lg:col-span-6">
            <h2
              id="starting-point-heading"
              className="font-display text-[clamp(1.85rem,3.1vw,2.65rem)] font-medium leading-[1.08] text-ink"
            >
              What brings you here today?
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-muted">
              Choose the situation closest to your property need to see how Stardell approaches the
              work and the quickest next step.
            </p>

            <div
              role="radiogroup"
              aria-label="Select your electrical situation"
              className="mt-8 divide-y divide-hairline border-t border-b border-hairline"
            >
              {orderedServices.map((service) => {
                const Icon = INTENT_ICONS[service.id];
                const active = service.id === selectedId;
                return (
                  <button
                    key={service.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setSelectedId(service.id)}
                    className={cn(
                      'group flex w-full items-center justify-between gap-4 py-4 sm:py-5 px-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action',
                      active ? 'text-ink' : 'text-ink-muted hover:text-ink'
                    )}
                  >
                    <span className="flex items-center gap-4 min-w-0">
                      <span
                        className={cn(
                          'flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors',
                          active
                            ? 'border-action bg-action text-limestone'
                            : 'border-hairline bg-white/60 text-ink-muted group-hover:border-ink/40'
                        )}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span
                          className={cn(
                            'block font-display text-base sm:text-[1.0625rem] leading-snug transition-colors',
                            active ? 'font-medium text-ink' : 'font-normal'
                          )}
                        >
                          {service.customerIntent}
                        </span>
                      </span>
                    </span>

                    <ArrowRight
                      aria-hidden="true"
                      className={cn(
                        'h-4 w-4 shrink-0 transition-transform duration-200',
                        active
                          ? 'translate-x-0 text-action'
                          : '-translate-x-1 text-ink-muted/40 group-hover:translate-x-0 group-hover:text-ink'
                      )}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Responsive Contextual Visual & Guidance Panel */}
          <div className="lg:col-span-6">
            <div className="relative" aria-live="polite">
              <div className="overflow-hidden mask-organic-a bg-stone shadow-studio aspect-[4/3]">
                <ResponsivePicture
                  asset={activeService.heroImage}
                  priority
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="h-full w-full"
                  imgClassName="transition-opacity duration-300"
                />
              </div>

              <div className="mt-6 lg:pl-1">
                <p className="font-sans text-xs font-medium uppercase tracking-[0.16em] text-action">
                  {activeService.title}
                </p>
                <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-medium leading-tight text-ink">
                  {activeService.headline}
                </h3>
                <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-ink-muted">
                  {activeService.intentSubtext}
                </p>

                {activeService.id === 'solar-backup' && (
                  <p className="mt-3.5 border-l-2 border-action pl-3.5 text-sm font-medium text-ink">
                    {SITE_INFO.solarPolicy}
                  </p>
                )}

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  {activeService.id === 'maintenance' ? (
                    <>
                      <a
                        href={SITE_INFO.phoneHref}
                        className="btn-tactile inline-flex h-11 items-center gap-2.5 rounded-full bg-action px-6 text-sm font-medium text-limestone hover:bg-action-hover"
                      >
                        <Phone className="h-4 w-4" aria-hidden="true" />
                        <span>Call {SITE_INFO.phoneDisplay}</span>
                      </a>
                      <Link
                        to={activeService.route}
                        className="btn-tactile group inline-flex h-11 items-center gap-2 rounded-full border border-hairline bg-white/80 px-6 text-sm font-medium text-ink hover:bg-white"
                      >
                        <span>Maintenance &amp; Fault Finding</span>
                        <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
                      </Link>
                    </>
                  ) : (
                    <>
                      <Link
                        to={activeService.route}
                        className="btn-tactile group inline-flex h-11 items-center gap-2 rounded-full bg-action px-6 text-sm font-medium text-limestone hover:bg-action-hover"
                      >
                        <span>Explore {activeService.shortTitle}</span>
                        <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
                      </Link>
                      <Link
                        to={`/quote?service=${activeService.directQuotePreset}`}
                        className="btn-tactile inline-flex h-11 items-center gap-2 rounded-full border border-hairline bg-white/80 px-6 text-sm font-medium text-ink hover:bg-white"
                      >
                        <span>Scope a Quotation</span>
                      </Link>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
