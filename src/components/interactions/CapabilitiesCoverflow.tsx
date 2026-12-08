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

/**
 * 3D Perspective Coverflow Carousel re-engineered for Stardell Confirmed Capabilities.
 * Supports mouse clicks on side cards, arrow buttons, keyboard ArrowLeft/ArrowRight,
 * and clean reduced-motion degradation.
 */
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

  const step = (delta: number) => {
    setActiveIndex((prev) => (prev + delta + total) % total);
  };

  const getRelativeOffset = (index: number) => {
    let diff = index - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <div
      ref={stageRef}
      className="capability-carousel relative select-none outline-none focus-visible:rounded-2xl focus-visible:ring-2 focus-visible:ring-[#F2A33A] focus-visible:ring-offset-4"
      role="region"
      aria-roledescription="carousel"
      aria-label="Confirmed electrical capabilities"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          step(1);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          step(-1);
        }
      }}
    >
      {/* 3D Perspective Stage */}
      <div
        className="relative mx-auto h-[460px] sm:h-[490px] w-full overflow-visible"
        style={{ perspective: '1250px' }}
      >
        {CAPABILITY_SLIDES.map((slide, idx) => {
          const offset = getRelativeOffset(idx);
          const abs = Math.abs(offset);
          const isCenter = offset === 0;
          const isVisible = abs <= 2;

          const translateX = offset * 62;
          const scale = isCenter ? 1 : abs === 1 ? 0.82 : 0.68;
          const rotateY = reducedMotion ? 0 : offset === 0 ? 0 : offset < 0 ? 18 : -18;
          const opacity = !isVisible ? 0 : isCenter ? 1 : abs === 1 ? 0.52 : 0.24;
          const zIndex = 30 - abs * 10;

          return (
            <article
              key={slide.id}
              aria-hidden={!isCenter}
              onClick={() => {
                if (!isCenter) setActiveIndex(idx);
              }}
              style={{
                zIndex,
                opacity,
                transform: `translate(-50%, -50%) translateX(${translateX}%) scale(${scale}) rotateY(${rotateY}deg)`,
                filter: isCenter ? 'none' : abs === 1 ? 'blur(1.5px)' : 'blur(3px)',
                pointerEvents: isVisible ? 'auto' : 'none',
                transition: reducedMotion
                  ? 'none'
                  : 'transform 460ms cubic-bezier(0.22, 1, 0.36, 1), opacity 380ms ease, filter 380ms ease',
              }}
              className={cn(
                'absolute left-1/2 top-1/2 w-[min(88vw,360px)] sm:w-[390px] rounded-[1.75rem] bg-white overflow-hidden',
                isCenter
                  ? 'shadow-studio'
                  : 'shadow-elevated cursor-pointer'
              )}
            >
              {/* Top Image Header */}
              <div className="relative h-40 w-full overflow-hidden bg-navy">
                {slide.image && (
                  <ResponsivePicture
                    asset={slide.image}
                    priority
                    sizes="390px"
                    className="h-full w-full"
                  />
                )}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(to_top,rgb(var(--c-navy)/0.85),rgb(var(--c-navy)/0.25),transparent)]"
                />
                <span className="absolute left-4 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-navy/90 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-paper">
                  {slide.isPolicy && <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />}
                  <span>{slide.subtitle}</span>
                </span>
              </div>

              {/* Card Body */}
              <div className="relative p-6">
                <h3 className="font-display text-xl font-semibold text-navy leading-snug">
                  {slide.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-on-light line-clamp-2">
                  {slide.summary}
                </p>

                <div className="my-4 h-px w-full bg-surface-divider" aria-hidden="true" />

                <ul className="space-y-2 text-xs sm:text-[13px] text-navy">
                  {slide.highlights.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-navy"
                        aria-hidden="true"
                      />
                      <span className="line-clamp-1">{pt}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5">
                  <Link
                    to={slide.route}
                    tabIndex={isCenter ? 0 : -1}
                    className="btn-tactile group inline-flex h-10 w-full items-center justify-center gap-2 rounded-full bg-amber px-5 text-xs sm:text-sm font-semibold text-navy hover:bg-amber-hover"
                  >
                    <span>{slide.ctaLabel}</span>
                    <ArrowRight className="btn-arrow h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}

        {/* Left / Right Floating Navigation Controls */}
        <button
          type="button"
          onClick={() => step(-1)}
          aria-label="Previous capability"
          className="capability-control group absolute left-0 sm:left-4 top-1/2 z-40 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full border border-transparent bg-transparent text-[#F2A33A] transition-[border-color,box-shadow] duration-300 hover:border-[#F2A33A] hover:shadow-[0_0_0_4px_rgba(242,163,58,0.12)] focus-visible:border-[#F2A33A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2A33A]"
        >
          <ChevronLeft className="h-5 w-5 transition-transform duration-200 group-hover:scale-125" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => step(1)}
          aria-label="Next capability"
          className="capability-control group absolute right-0 sm:right-4 top-1/2 z-40 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full border border-transparent bg-transparent text-[#F2A33A] transition-[border-color,box-shadow] duration-300 hover:border-[#F2A33A] hover:shadow-[0_0_0_4px_rgba(242,163,58,0.12)] focus-visible:border-[#F2A33A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2A33A]"
        >
          <ChevronRight className="h-5 w-5 transition-transform duration-200 group-hover:scale-125" aria-hidden="true" />
        </button>
      </div>

      {/* Indicator Dots */}
      <div className="mt-3 flex items-center justify-center gap-2">
        {CAPABILITY_SLIDES.map((slide, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Show ${slide.title}`}
              aria-current={active ? 'true' : 'false'}
              className={cn(
                'h-2.5 rounded-full transition-all duration-200',
                active ? 'w-7 bg-navy' : 'w-2.5 bg-control-border-light hover:bg-navy'
              )}
            />
          );
        })}
      </div>
    </div>
  );
}
