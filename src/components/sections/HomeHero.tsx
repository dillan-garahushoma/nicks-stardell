import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { HERO_MEDIA } from '@/data/services';

export function HomeHero() {
  return (
    <section
      aria-label="Stardell Electrical Introduction"
      className="dark-surface relative min-h-[min(86svh,740px)] overflow-hidden bg-navy-deep text-limestone flex flex-col justify-center pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      {/* Desktop Studio Product Campaign Composition */}
      <div className="pointer-events-none absolute inset-0 hidden md:block">
        <picture className="block h-full w-full">
          <source
            type="image/webp"
            srcSet={`${HERO_MEDIA.desktop.webpMd} 960w, ${HERO_MEDIA.desktop.webp} 1600w`}
            sizes="100vw"
          />
          <img
            src={HERO_MEDIA.desktop.jpg}
            alt={HERO_MEDIA.desktop.alt}
            width={1600}
            height={900}
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            className="h-full w-full object-cover object-[72%_50%]"
          />
        </picture>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(96deg,rgba(7,18,30,0.92)_0%,rgba(7,18,30,0.78)_40%,rgba(7,18,30,0.18)_72%,rgba(7,18,30,0.08)_100%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-navy-deep/80 to-transparent"
        />
      </div>

      {/* Mobile Art-Directed Vertical Composition */}
      <div className="pointer-events-none absolute inset-0 md:hidden">
        <picture className="block h-full w-full">
          <source type="image/webp" srcSet={HERO_MEDIA.mobile.webp} />
          <img
            src={HERO_MEDIA.mobile.jpg}
            alt={HERO_MEDIA.mobile.alt}
            width={900}
            height={1200}
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            className="h-full w-full object-cover object-bottom"
          />
        </picture>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,18,30,0.92)_0%,rgba(7,18,30,0.8)_44%,rgba(7,18,30,0.2)_76%,rgba(7,18,30,0.35)_100%)]"
        />
      </div>

      {/* Clean Editorial Negative-Space Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 sm:px-8">
        <div className="max-w-[34rem] lg:max-w-[38rem]">
          <h1 className="font-display text-[clamp(2.2rem,4.2vw,3.55rem)] font-medium leading-[1.06] text-limestone">
            Electrical expertise for the places you live and work.
          </h1>

          <p className="mt-5 max-w-[31rem] text-base sm:text-[1.0625rem] leading-relaxed text-limestone/80">
            Residential and commercial electrical installations, maintenance, compliance and
            backup-power services.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              to="/services"
              className="btn-tactile group inline-flex h-12 items-center gap-2.5 rounded-full bg-gold px-7 text-sm font-medium text-navy hover:bg-gold-hover shadow-[0_12px_30px_-10px_rgba(240,180,24,0.55)]"
            >
              <span>Explore Services</span>
              <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              to="/quote"
              className="btn-tactile glass-pill group inline-flex h-12 items-center gap-2.5 rounded-full px-7 text-sm font-medium"
            >
              <span>Request a Quotation</span>
              <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* Organic curved bottom transition into Warm Limestone */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-px h-10 sm:h-14 overflow-hidden"
      >
        <svg
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          className="h-full w-full fill-limestone"
        >
          <path d="M0,72 L0,36 C360,72 1080,0 1440,42 L1440,72 Z" />
        </svg>
      </div>
    </section>
  );
}
