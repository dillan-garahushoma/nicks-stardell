import * as React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';
import { SERVICE_FAMILIES, type ServiceId } from '@/data/services';
import { SITE_INFO } from '@/data/site';
import { ResponsivePicture } from '@/components/ui/ResponsivePicture';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const INTENT_ORDER: ServiceId[] = [
  'maintenance',
  'residential',
  'compliance',
  'solar-backup',
  'commercial',
];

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
      className="surface-light bg-surface py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="lg:col-span-7">
            <div className="max-w-2xl">
              <h2
                id="starting-point-heading"
                className="font-display text-[clamp(1.75rem,3vw,2.55rem)] font-bold leading-[1.1] text-navy"
              >
                What brings you here today?
              </h2>
              <p className="mt-3 text-[1.0625rem] leading-[1.55] text-muted-on-light">
                Choose the situation closest to your property need to see how Stardell approaches
                the work and the quickest next step.
              </p>
            </div>

            <div
              role="radiogroup"
              aria-label="Select your electrical situation"
              className="mt-7 divide-y divide-surface-divider border-t border-b border-surface-divider"
            >
              {orderedServices.map((service) => {
                const active = service.id === selectedId;
                return (
                  <button
                    key={service.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setSelectedId(service.id)}
                    className={cn(
                      'group relative flex w-full items-center justify-between gap-4 py-4 pl-5 pr-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface-focus focus-visible:ring-inset',
                      active ? 'bg-stone/50 text-navy' : 'text-muted-on-light hover:text-navy'
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        'absolute left-0 top-2 bottom-2 w-1 rounded-full transition-colors',
                        active ? 'bg-navy' : 'bg-transparent'
                      )}
                    />

                    <span className="flex items-center gap-3.5 min-w-0">
                      <span
                        aria-hidden="true"
                        className={cn(
                          'flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 transition-colors',
                          active
                            ? 'border-navy bg-navy'
                            : 'border-control-border-light bg-white group-hover:border-navy'
                        )}
                      >
                        {active && <span className="h-1.5 w-1.5 rounded-full bg-paper" />}
                      </span>
                      <span
                        className={cn(
                          'font-sans text-[1.0625rem] leading-snug transition-colors',
                          active ? 'font-semibold text-navy' : 'font-normal'
                        )}
                      >
                        {service.customerIntent}
                      </span>
                    </span>

                    <ArrowRight
                      aria-hidden="true"
                      className={cn(
                        'h-4 w-4 shrink-0 transition-transform duration-200',
                        active
                          ? 'translate-x-0 text-navy'
                          : '-translate-x-1 text-muted-on-light group-hover:translate-x-0 group-hover:text-navy'
                      )}
                    />
                  </button>
                );
              })}
            </div>

            <div className="mt-6 max-w-2xl" aria-live="polite">
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-muted-on-light">
                {activeService.title}
              </p>
              <h3 className="mt-1.5 font-display text-xl font-semibold leading-tight text-navy sm:text-2xl">
                {activeService.headline}
              </h3>
              <p className="mt-2.5 text-[1.0625rem] leading-[1.55] text-muted-on-light">
                {activeService.intentSubtext}
              </p>

              {activeService.id === 'solar-backup' && (
                <p className="mt-3 border-l-2 border-navy pl-3 text-sm font-semibold text-navy">
                  {SITE_INFO.solarPolicy}
                </p>
              )}

              <div className="mt-5 flex flex-wrap items-center gap-3">
                {activeService.id === 'maintenance' ? (
                  <>
                    <a
                      href={SITE_INFO.phoneHref}
                      className={cn(
                        buttonVariants({ variant: 'secondary', size: 'md' }),
                        'tabular-nums'
                      )}
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      <span>Call {SITE_INFO.phoneDisplay}</span>
                    </a>
                    <Link
                      to={activeService.route}
                      className={cn(buttonVariants({ variant: 'quiet', size: 'md' }), 'group')}
                    >
                      <span>Maintenance &amp; Fault Finding</span>
                      <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
                    </Link>
                  </>
                ) : (
                  <>
                    <Link
                      to={activeService.route}
                      className={cn(buttonVariants({ variant: 'secondary', size: 'md' }), 'group')}
                    >
                      <span>Explore {activeService.shortTitle}</span>
                      <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Link
                      to={`/quote?service=${activeService.directQuotePreset}`}
                      className={buttonVariants({ variant: 'quiet', size: 'md' })}
                    >
                      <span>Scope a Quotation</span>
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 lg:justify-self-end">
            <div className="mx-auto aspect-[5/4] max-h-[min(60vh,34rem)] w-full max-w-[34rem] overflow-hidden bg-stone shadow-studio mask-organic-a">
              <ResponsivePicture
                asset={activeService.heroImage}
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="h-full w-full"
                imgClassName="transition-opacity duration-300"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
