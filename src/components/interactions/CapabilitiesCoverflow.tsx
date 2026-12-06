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
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [reducedMotion, setReducedMotion] = React.useState(false);
  const total = CAPABILITY_SLIDES.length;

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
      className="relative select-none"
      role="region"
      aria-roledescription="carousel"
      aria-label="Confirmed electrical capabilities"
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
        className="relative mx-auto h-[460px] sm:h-[490px] w-full overflow-hidden"
        style={{ perspective: '1250px' }}
      >
        {CAPABILITY_SLIDES.map((slide, idx) => {
          const offset = getRelativeOffset(idx);
          const abs = Math.abs(offset);
          const isCenter = offset === 0;
          const isVisible = abs <= 2;

          const translateX = offset * 56; // % shift
          const scale = isCenter ? 1 : abs === 1 ? 0.86 : 0.74;
          const rotateY = reducedMotion ? 0 : offset === 0 ? 0 : offset < 0 ? 18 : -18;
          const opacity = !isVisible ? 0 : isCenter ? 1 : abs === 1 ? 0.72 : 0.38;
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
                transition: reducedMotion
                  ? 'opacity 180ms linear'
                  : 'transform 460ms cubic-bezier(0.22, 1, 0.36, 1), opacity 380ms ease',
              }}
              className={cn(
                'absolute left-1/2 top-1/2 w-[min(90vw,360px)] sm:w-[390px] rounded-[1.75rem] border bg-white overflow-hidden',
                isCenter
                  ? 'border-gold shadow-[0_28px_64px_-22px_rgba(11,27,43,0.28),0_0_0_1px_rgba(240,180,24,0.35)]'
                  : 'border-hairline shadow-elevated cursor-pointer'
              )}
            >
              {/* Soft warm gold glow inside focused card */}
              {isCenter && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-14 -bottom-14 h-44 w-44 rounded-full bg-gold/20 blur-2xl"
                />
              )}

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
                  className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 via-navy-deep/20 to-transparent"
                />
                <span className="absolute left-4 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-navy-deep/80 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.12em] text-gold backdrop-blur-sm">
                  {slide.isPolicy && <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />}
                  <span>{slide.subtitle}</span>
                </span>
              </div>

              {/* Card Body */}
              <div className="relative p-6">
                <h3 className="font-sans text-xl font-semibold text-ink leading-snug">
                  {slide.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted line-clamp-2">
                  {slide.summary}
                </p>

                <div className="my-4 h-px w-full bg-gold/40" aria-hidden="true" />

                <ul className="space-y-2 text-xs sm:text-[13px] text-ink/90">
                  {slide.highlights.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-text"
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
                    className="btn-tactile group inline-flex h-10 w-full items-center justify-center gap-2 rounded-full bg-gold px-5 text-xs sm:text-sm font-semibold text-navy hover:bg-gold-hover"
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
          className="btn-tactile absolute left-2 sm:left-4 top-1/2 z-40 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-hairline bg-white/95 text-ink shadow-elevated hover:border-gold hover:bg-white"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => step(1)}
          aria-label="Next capability"
          className="btn-tactile absolute right-2 sm:right-4 top-1/2 z-40 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-hairline bg-white/95 text-ink shadow-elevated hover:border-gold hover:bg-white"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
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
                active ? 'w-7 bg-gold' : 'w-2.5 bg-hairline hover:bg-ink/40'
              )}
            />
          );
        })}
      </div>
    </div>
  );
}
