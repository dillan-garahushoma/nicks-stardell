import * as React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, ChevronLeft, ChevronRight, ShieldCheck } from 'lucide-react';
import { SERVICE_FAMILIES } from '@/data/services';
import { SITE_INFO } from '@/data/site';
import { ResponsivePicture } from '@/components/ui/ResponsivePicture';
import { cn } from '@/lib/utils';

interface CapabilitySlide {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  highlights: string[];
  route: string;
  ctaLabel: string;
  image?: (typeof SERVICE_FAMILIES)[number]['heroImage'];
  isPolicy?: boolean;
}

const CAPABILITY_SLIDES: CapabilitySlide[] = [
  ...SERVICE_FAMILIES.map((service) => ({
    id: service.id,
    title: service.title,
    subtitle: service.shortTitle,
    summary: service.summary,
    highlights: service.capabilities.slice(0, 3),
    route: service.route,
    ctaLabel: `Explore ${service.shortTitle}`,
    image: service.heroImage,
  })),
  {
    id: 'solar-policy',
    title: 'Brand-New Solar Policy',
    subtitle: 'Equipment Standard',
    summary: SITE_INFO.solarPolicy,
    highlights: [
      'Brand-new solar PV hardware installations only',
      'Pre-owned and second-hand solar panels are never installed',
      'Clean inverter, battery & changeover integration',
    ],
    route: '/services/solar-backup',
    ctaLabel: 'Review Solar Policy',
    image: SERVICE_FAMILIES.find((s) => s.id === 'solar-backup')?.galleryScenes[1],
    isPolicy: true,
  },
];

export function CapabilitiesCoverflow() {
  const [activeIndex, setActiveIndex] = React.useState(2);
  const [reducedMotion, setReducedMotion] = React.useState(false);
  const total = CAPABILITY_SLIDES.length;
  const stageRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const step = (delta: number) => setActiveIndex((prev) => (prev + delta + total) % total);
  const getRelativeOffset = (index: number) => {
    let diff = index - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <div
      ref={stageRef}
      className="capability-carousel relative select-none"
      role="region"
      aria-roledescription="carousel"
      aria-label="Confirmed electrical capabilities"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
      }}
    >
      <div className="capability-stage relative mx-auto h-[570px] w-full overflow-hidden sm:h-[600px]" style={{ perspective: '1500px' }}>
        {CAPABILITY_SLIDES.map((slide, idx) => {
          const offset = getRelativeOffset(idx);
          const abs = Math.abs(offset);
          const isCenter = offset === 0;
          const isVisible = abs <= 2;
          const translateX = offset * 73;
          const scale = isCenter ? 1 : abs === 1 ? 0.82 : 0.68;
          const rotateY = reducedMotion ? 0 : offset === 0 ? 0 : offset < 0 ? 13 : -13;
          const opacity = !isVisible ? 0 : isCenter ? 1 : abs === 1 ? 0.58 : 0.2;
          const blur = isCenter ? 0 : abs === 1 ? 1.5 : 3.5;

          return (
            <article
              key={slide.id}
              aria-hidden={!isCenter}
              onClick={() => { if (!isCenter) setActiveIndex(idx); }}
              onKeyDown={(e) => {
                if (!isCenter && (e.key === 'Enter' || e.key === ' ')) {
                  e.preventDefault();
                  setActiveIndex(idx);
                }
              }}
              role={!isCenter ? 'button' : undefined}
              tabIndex={!isCenter && isVisible ? 0 : -1}
              aria-label={!isCenter ? `View ${slide.title}` : undefined}
              style={{
                zIndex: isCenter ? 30 : 20 - abs,
                opacity,
                filter: `blur(${blur}px)`,
                pointerEvents: isVisible ? 'auto' : 'none',
                transform: `translate(-50%, -50%) translateX(${translateX}%) scale(${scale}) rotateY(${rotateY}deg)`,
                transition: reducedMotion
                  ? 'opacity 160ms linear'
                  : 'transform 620ms cubic-bezier(0.22, 1, 0.36, 1), opacity 520ms ease, filter 520ms ease',
              }}
              className={cn(
                'absolute left-1/2 top-1/2 w-[min(84vw,390px)] sm:w-[410px] overflow-hidden rounded-[1.65rem] bg-white',
                isCenter ? 'capability-card-active shadow-[0_28px_90px_rgba(7,18,30,0.18)]' : 'cursor-pointer shadow-[0_18px_60px_rgba(7,18,30,0.10)]'
              )}
            >
              <div className="relative h-44 w-full overflow-hidden bg-navy sm:h-48">
                {slide.image && (
                  <ResponsivePicture asset={slide.image} priority={isCenter} sizes="410px" className="h-full w-full" />
                )}
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-navy-deep/85 via-navy-deep/15 to-transparent" />
                <span className="absolute bottom-4 left-5 inline-flex items-center gap-1.5 rounded-full bg-navy-deep/75 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-limestone backdrop-blur-sm">
                  {slide.isPolicy && <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />}
                  {slide.subtitle}
                </span>
                {isCenter && <span className="absolute right-5 top-5 rounded-full bg-[#F2A33A] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-navy">In focus</span>}
              </div>

              <div className="relative p-6 sm:p-7">
                <h3 className="font-display text-[1.35rem] font-semibold leading-snug text-ink">{slide.title}</h3>
                <p className="mt-2.5 min-h-[3.25rem] text-sm leading-relaxed text-ink-muted line-clamp-2">{slide.summary}</p>
                <div className="my-5 h-px w-full bg-[#E8E5DF]" aria-hidden="true" />
                <ul className="space-y-2.5 text-[13px] leading-snug text-ink/90">
                  {slide.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-action" aria-hidden="true" />
                      <span className="line-clamp-1">{point}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <Link
                    to={slide.route}
                    tabIndex={isCenter ? 0 : -1}
                    className="group inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-transparent px-5 text-sm font-semibold text-ink ring-1 ring-inset ring-[#D9D5CC] transition-all duration-300 hover:text-[#9A5B08] hover:ring-[#F2A33A] hover:shadow-[0_0_0_3px_rgba(242,163,58,0.13),0_0_24px_rgba(242,163,58,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2A33A]"
                  >
                    {slide.ctaLabel}
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}

        <button
          type="button"
          onClick={() => step(-1)}
          aria-label="Previous capability"
          className="capability-nav-button absolute left-1 top-1/2 z-40 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-transparent text-ink transition-all duration-300 hover:text-[#9A5B08] focus-visible:outline-none sm:left-5"
        >
          <ChevronLeft className="h-6 w-6" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => step(1)}
          aria-label="Next capability"
          className="capability-nav-button absolute right-1 top-1/2 z-40 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-transparent text-ink transition-all duration-300 hover:text-[#9A5B08] focus-visible:outline-none sm:right-5"
        >
          <ChevronRight className="h-6 w-6" aria-hidden="true" />
        </button>
      </div>

      <div className="mt-1 flex items-center justify-center gap-2.5" aria-label="Choose a capability">
        {CAPABILITY_SLIDES.map((slide, idx) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            aria-label={`Show ${slide.title}`}
            aria-current={idx === activeIndex ? 'true' : undefined}
            className={cn(
              'h-1.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2A33A] focus-visible:ring-offset-4',
              idx === activeIndex ? 'w-8 bg-[#F2A33A]' : 'w-1.5 bg-ink/20 hover:bg-ink/45'
            )}
          />
        ))}
      </div>
      <p className="mt-4 text-center text-xs text-ink-muted">Select a capability to bring it into focus</p>
    </div>
  );
}
