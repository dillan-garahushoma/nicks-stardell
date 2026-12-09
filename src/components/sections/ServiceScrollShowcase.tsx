import * as React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SERVICE_FAMILIES, type ServiceId } from '@/data/services';
import { ResponsivePicture } from '@/components/ui/ResponsivePicture';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function ServiceScrollShowcase() {
  const [activeId, setActiveId] = React.useState<ServiceId>('residential');
  const itemRefs = React.useRef<Record<string, HTMLElement | null>>({});

  React.useEffect(() => {
    const syncActiveOnScroll = () => {
      const elements = Object.values(itemRefs.current).filter(Boolean) as HTMLElement[];
      if (elements.length === 0) return;

      const focalY = window.innerHeight * 0.48;
      let bestId: ServiceId | null = null;
      let bestDist = Infinity;

      for (const el of elements) {
        if (el.getClientRects().length === 0) continue;
        const rect = el.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight) continue;
        const center = rect.top + rect.height / 2;
        const dist = Math.abs(center - focalY);
        if (dist < bestDist) {
          bestDist = dist;
          bestId = el.getAttribute('data-service-id') as ServiceId | null;
        }
      }

      if (bestId) setActiveId(bestId);
    };

    syncActiveOnScroll();
    window.addEventListener('scroll', syncActiveOnScroll, { passive: true });
    window.addEventListener('resize', syncActiveOnScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', syncActiveOnScroll);
      window.removeEventListener('resize', syncActiveOnScroll);
    };
  }, []);

  const activeService =
    SERVICE_FAMILIES.find((service) => service.id === activeId) ?? SERVICE_FAMILIES[0];

  return (
    <section
      aria-labelledby="services-showcase-heading"
      className="surface-dark relative bg-surface text-surface-text py-20 sm:py-24"
    >
      {/* Top Organic Transition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-px h-10 sm:h-16 overflow-hidden"
      >
        <svg viewBox="0 0 1440 72" preserveAspectRatio="none" className="h-full w-full fill-paper">
          <path d="M0,0 L1440,0 L1440,28 C1060,74 420,-8 0,44 Z" />
        </svg>
      </div>

      <div className="mx-auto max-w-[1380px] px-5 pt-4 sm:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between pb-10 border-b border-surface-divider">
          <div className="max-w-2xl">
            <h2
              id="services-showcase-heading"
              className="font-display text-[clamp(1.8rem,3.1vw,2.65rem)] font-bold leading-[1.1] text-paper"
            >
              Five electrical disciplines, treated with equal care.
            </h2>
            <p className="mt-3 text-[1.0625rem] leading-[1.55] text-muted-on-dark">
              From residential circuits and commercial distribution to fault diagnostics, CoC
              protection, and brand-new solar or backup integration.
            </p>
          </div>
          <Link
            to="/services"
            className={cn(
              buttonVariants({ variant: 'secondary', size: 'md' }),
              'group shrink-0 self-start sm:self-auto'
            )}
          >
            <span>Explore All Services</span>
            <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Desktop Scroll-Linked Narrative + Sticky Stage */}
        <div className="mt-10 hidden lg:grid lg:grid-cols-12 lg:gap-12 lg:items-start">
          <div className="lg:col-span-5 space-y-4">
            {SERVICE_FAMILIES.map((service) => {
              const isActive = service.id === activeId;
              return (
                <article
                  key={service.id}
                  ref={(el) => {
                    itemRefs.current[service.id] = el;
                  }}
                  data-service-id={service.id}
                  data-active={isActive}
                  onMouseEnter={() => setActiveId(service.id)}
                  className={cn(
                    'service-scroll-card rounded-2xl border p-6 transition-all duration-300 ease-out motion-reduce:transition-none',
                    isActive
                      ? 'border-control-border-dark border-l-4 border-l-amber bg-navy-raised shadow-studio'
                      : 'border-control-border-dark/50 bg-transparent hover:border-control-border-dark'
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setActiveId(service.id)}
                    className="w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface-focus rounded-lg"
                  >
                    <h3
                      className={cn(
                        'font-display text-xl font-semibold tracking-tight transition-colors',
                        isActive ? 'text-paper' : 'text-muted-on-dark'
                      )}
                    >
                      {service.title}
                    </h3>
                    <p
                      className={cn(
                        'mt-2.5 text-[0.96875rem] leading-[1.55] transition-colors',
                        isActive ? 'text-paper' : 'text-muted-on-dark'
                      )}
                    >
                      {service.summary}
                    </p>
                  </button>

                  {isActive && (
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-surface-divider pt-4">
                      <p className="text-sm font-semibold text-muted-on-dark">
                        {service.scopeHighlights.join(' · ')}
                      </p>
                      <Link
                        to={service.route}
                        className={cn(
                          buttonVariants({ variant: 'secondary', size: 'sm' }),
                          'group'
                        )}
                      >
                        <span>Explore</span>
                        <ArrowRight className="btn-arrow h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          <div className="lg:col-span-7 lg:sticky lg:top-24">
            <div className="relative overflow-hidden rounded-[2rem] border border-control-border-dark bg-navy-raised shadow-studio aspect-[16/11] max-h-[calc(100vh-7.5rem)] w-full">
              {SERVICE_FAMILIES.map((service) => (
                <div
                  key={service.id}
                  aria-hidden={service.id !== activeService.id}
                  className={cn(
                    'absolute inset-0 transition-opacity duration-500',
                    service.id === activeService.id
                      ? 'opacity-100 z-10'
                      : 'opacity-0 z-0 pointer-events-none'
                  )}
                >
                  <ResponsivePicture
                    asset={service.heroImage}
                    priority
                    sizes="55vw"
                    className="h-full w-full"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[linear-gradient(to_top,rgb(var(--c-navy)/0.88),rgb(var(--c-navy)/0.2),transparent)]"
                  />
                </div>
              ))}

              {/* Restored frosted dark glass caption overlay over the image */}
              <div className="glass-caption-dark absolute inset-x-5 bottom-5 z-20 flex flex-col gap-4 rounded-2xl p-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="max-w-md">
                  <p className="font-display text-lg font-semibold text-paper">
                    {activeService.title}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-on-dark">
                    {activeService.guidanceNote}
                  </p>
                </div>
                <Link
                  to={activeService.route}
                  className={cn(
                    buttonVariants({ variant: 'primary', size: 'md' }),
                    'group shrink-0'
                  )}
                >
                  <span>Open Page</span>
                  <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Natural Editorial Sequence */}
        <div className="mt-10 space-y-10 lg:hidden">
          {SERVICE_FAMILIES.map((service) => (
            <article key={service.id} className="border-b border-surface-divider pb-9 last:border-b-0">
              <div className="overflow-hidden rounded-3xl border border-control-border-dark aspect-[4/3] bg-navy-raised">
                <ResponsivePicture
                  asset={service.heroImage}
                  priority
                  sizes="100vw"
                  className="h-full w-full"
                />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-paper">
                {service.title}
              </h3>
              <p className="mt-2 text-base leading-[1.55] text-muted-on-dark">
                {service.summary}
              </p>
              <p className="mt-3 text-sm font-semibold text-muted-on-dark">
                {service.scopeHighlights.join(' · ')}
              </p>
              <div className="mt-5">
                <Link
                  to={service.route}
                  className={cn(
                    buttonVariants({ variant: 'secondary', size: 'md' }),
                    'group'
                  )}
                >
                  <span>Explore {service.shortTitle}</span>
                  <ArrowRight className="btn-arrow h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Bottom Organic Transition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-px h-10 sm:h-16 overflow-hidden"
      >
        <svg viewBox="0 0 1440 72" preserveAspectRatio="none" className="h-full w-full fill-paper">
          <path d="M0,72 L0,28 C420,76 1060,-8 1440,38 L1440,72 Z" />
        </svg>
      </div>
    </section>
  );
}
