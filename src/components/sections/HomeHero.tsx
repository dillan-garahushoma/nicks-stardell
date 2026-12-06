import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';
import { HERO_MEDIA } from '@/data/services';
import { SITE_INFO } from '@/data/site';

export function HomeHero() {
  return (
    <section
      aria-label="Stardell Electrical Introduction"
      className="dark-surface relative min-h-[min(92svh,860px)] overflow-hidden bg-navy-deep text-limestone flex flex-col justify-between pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24"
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
        {/* Directional negative-space scrim preserving full hardware clarity on the right */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(96deg,rgba(7,18,30,0.92)_0%,rgba(7,18,30,0.78)_38%,rgba(7,18,30,0.18)_70%,rgba(7,18,30,0.08)_100%)]"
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
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,18,30,0.92)_0%,rgba(7,18,30,0.82)_42%,rgba(7,18,30,0.18)_75%,rgba(7,18,30,0.35)_100%)]"
        />
      </div>

      {/* Editorial Negative-Space Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 sm:px-8 my-auto">
        <div className="max-w-[38rem] lg:max-w-[42rem]">
          <h1 className="font-display text-[clamp(2.45rem,5.4vw,4.5rem)] font-medium leading-[1.03] tracking-[-0.03em] text-limestone">
            Electrical expertise for the places you live and work.
          </h1>

          <p className="mt-6 max-w-[33rem] text-base sm:text-[1.09375rem] leading-relaxed text-limestone/82">
            Residential and commercial electrical installations, maintenance, compliance and
            backup-power services.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <Link
              to="/services"
              className="glass-pill-solid inline-flex h-12 items-center gap-3 rounded-full px-7 text-sm sm:text-[0.9375rem] font-medium"
            >
              <span>Explore Services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              to="/quote"
              className="glass-pill inline-flex h-12 items-center gap-3 rounded-full px-7 text-sm sm:text-[0.9375rem] font-medium"
            >
              <span>Request a Quotation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 inline-flex flex-wrap items-center gap-x-5 gap-y-2 rounded-full bg-navy-deep/65 px-4 py-2 text-xs sm:text-sm text-limestone/85 backdrop-blur-sm border border-white/10">
            <a
              href={SITE_INFO.phoneHref}
              className="inline-flex items-center gap-2 font-mono text-limestone hover:text-white transition-colors"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Direct office line: {SITE_INFO.phoneDisplay}</span>
            </a>
            <span aria-hidden="true" className="hidden sm:inline text-limestone/35">
              •
            </span>
            <span>{SITE_INFO.baseLocality}</span>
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
