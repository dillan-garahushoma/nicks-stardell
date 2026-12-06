import * as React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SERVICE_FAMILIES, type ServiceId } from '@/data/services';
import { ResponsivePicture } from '@/components/ui/ResponsivePicture';
import { cn } from '@/lib/utils';

export function ServiceScrollShowcase() {
  const [activeId, setActiveId] = React.useState<ServiceId>('residential');
  const itemRefs = React.useRef<Record<string, HTMLElement | null>>({});

  React.useEffect(() => {
    const elements = Object.values(itemRefs.current).filter(Boolean) as HTMLElement[];
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries.filter((entry) => entry.isIntersecting);
        if (visibleEntries.length === 0) return;
        const center = window.innerHeight * 0.45;
        visibleEntries.sort(
          (a, b) =>
            Math.abs(a.boundingClientRect.top + a.boundingClientRect.height / 2 - center) -
            Math.abs(b.boundingClientRect.top + b.boundingClientRect.height / 2 - center)
        );
        const topId = visibleEntries[0].target.getAttribute('data-service-id') as ServiceId | null;
        if (topId) setActiveId(topId);
      },
      {
        rootMargin: '-25% 0px -35% 0px',
        threshold: [0.15, 0.4, 0.7],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const activeService =
    SERVICE_FAMILIES.find((service) => service.id === activeId) ?? SERVICE_FAMILIES[0];

  return (
    <section
      aria-labelledby="services-showcase-heading"
      className="dark-surface relative bg-navy text-limestone py-20 sm:py-24"
    >
      {/* Top Organic Transition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-px h-10 sm:h-16 overflow-hidden"
      >
        <svg viewBox="0 0 1440 72" preserveAspectRatio="none" className="h-full w-full fill-limestone">
          <path d="M0,0 L1440,0 L1440,28 C1060,74 420,-8 0,44 Z" />
        </svg>
      </div>

      <div className="mx-auto max-w-[1380px] px-5 pt-4 sm:px-8">
        {/* Clean Editorial Header */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between pb-10 border-b border-white/15">
          <div className="max-w-2xl">
            <p className="font-sans text-xs font-medium uppercase tracking-[0.18em] text-gold">
              Core Disciplines
            </p>
            <h2
              id="services-showcase-heading"
              className="mt-2.5 font-display text-[clamp(1.9rem,3.1vw,2.75rem)] font-medium leading-[1.1] text-limestone"
            >
              Five electrical disciplines, treated with equal care.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-limestone/75">
              From residential circuits and commercial distribution to fault diagnostics, CoC
              protection, and brand-new solar or backup integration.
            </p>
          </div>
          <Link
            to="/services"
            className="btn-tactile glass-pill group inline-flex h-11 shrink-0 items-center gap-2 rounded-full px-6 text-sm font-medium self-start sm:self-auto"
          >
            <span>Explore All Services</span>
            <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Desktop Scroll-Linked Narrative + Sticky Stage */}
        <div className="mt-10 hidden lg:grid lg:grid-cols-12 lg:gap-12 lg:items-start">
          <div className="lg:col-span-5 space-y-3">
            {SERVICE_FAMILIES.map((service) => {
              const isActive = service.id === activeId;
              return (
                <article
                  key={service.id}
                  ref={(el) => {
                    itemRefs.current[service.id] = el;
                  }}
                  data-service-id={service.id}
                  onMouseEnter={() => setActiveId(service.id)}
                  className={cn(
                    'rounded-2xl border p-6 transition-all duration-300',
                    isActive
                      ? 'border-gold/50 bg-white/5 shadow-elevated'
                      : 'border-white/10 bg-transparent hover:border-white/20'
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setActiveId(service.id)}
                    className="w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-lg"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <h3
                        className={cn(
                          'font-sans text-xl font-semibold tracking-tight transition-colors duration-200',
                          isActive ? 'text-white' : 'text-limestone/60 hover:text-limestone/90'
                        )}
                      >
                        {service.title}
                      </h3>
                      <span
                        aria-hidden="true"
                        className={cn(
                          'h-2 w-2 rounded-full transition-colors',
                          isActive ? 'bg-gold' : 'bg-white/20'
                        )}
                      />
                    </div>
                    <p
                      className={cn(
                        'mt-2.5 text-sm leading-relaxed transition-colors duration-200',
                        isActive ? 'text-limestone/80' : 'text-limestone/50'
                      )}
                    >
                      {service.summary}
                    </p>
                  </button>

                  {isActive && (
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                      <div className="flex flex-wrap gap-1.5">
                        {service.scopeHighlights.map((highlight) => (
                          <span
                            key={highlight}
                            className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs text-limestone/90"
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>
                      <Link
                        to={service.route}
                        className="btn-tactile group inline-flex h-9 items-center gap-1.5 rounded-full bg-gold px-4 text-xs font-medium text-navy hover:bg-gold-hover"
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
            <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-navy-deep shadow-studio aspect-[4/3]">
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
                    className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-navy-deep/20 to-transparent"
                  />
                </div>
              ))}

              {/* Glass caption overlay at bottom of sticky stage */}
              <div className="absolute inset-x-5 bottom-5 z-20 flex flex-col gap-4 rounded-2xl border border-white/15 bg-navy-deep/90 p-5 backdrop-blur-md sm:flex-row sm:items-center sm:justify-between">
                <div className="max-w-md">
                  <p className="font-sans text-lg font-semibold text-white">
                    {activeService.title}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-limestone/80">
                    {activeService.guidanceNote}
                  </p>
                </div>
                <Link
                  to={activeService.route}
                  className="btn-tactile group inline-flex h-10 shrink-0 items-center gap-2 rounded-full bg-gold px-5 text-sm font-medium text-navy hover:bg-gold-hover"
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
            <article key={service.id} className="border-b border-white/15 pb-9 last:border-b-0">
              <div className="overflow-hidden rounded-3xl border border-white/15 aspect-[4/3] bg-navy-deep">
                <ResponsivePicture
                  asset={service.heroImage}
                  priority
                  sizes="100vw"
                  className="h-full w-full"
                />
              </div>
              <h3 className="mt-5 font-sans text-xl font-semibold text-white">
                {service.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-limestone/80">
                {service.summary}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {service.scopeHighlights.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs text-limestone/90"
                  >
                    {item}
                  </span>
                ))}
              </div>
              <div className="mt-5">
                <Link
                  to={service.route}
                  className="btn-tactile group inline-flex h-10 items-center gap-2 rounded-full bg-gold px-5 text-sm font-medium text-navy hover:bg-gold-hover"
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
        <svg viewBox="0 0 1440 72" preserveAspectRatio="none" className="h-full w-full fill-limestone">
          <path d="M0,72 L0,28 C420,76 1060,-8 1440,38 L1440,72 Z" />
        </svg>
      </div>
    </section>
  );
}
