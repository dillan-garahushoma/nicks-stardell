import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';
import { HERO_MEDIA } from '@/data/services';
import { SITE_INFO } from '@/data/site';

export function HomeHero() {
  return (
    <section
      aria-label="Stardell Electrical Introduction"
      className="dark-surface relative min-h-[min(86svh,740px)] overflow-hidden bg-navy-deep text-limestone flex flex-col justify-between pt-24 pb-14 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20"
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
        <div className="max-w-[33rem] lg:max-w-[36rem]">
          <p className="font-sans text-xs font-medium uppercase tracking-[0.18em] text-signal-bright">
            Queensburgh &amp; KZN Electrical Contractors
          </p>
          <h1 className="mt-3 font-display text-[clamp(2.15rem,4.3vw,3.6rem)] font-medium leading-[1.06] tracking-[-0.025em] text-limestone">
            Electrical expertise for the places you live and work.
          </h1>

          <p className="mt-5 max-w-[30rem] text-sm sm:text-base leading-relaxed text-limestone/80">
            Residential and commercial electrical installations, maintenance, compliance and
            backup-power services.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              to="/services"
              className="inline-flex h-11 items-center gap-2.5 rounded-full bg-signal-bright px-6 text-sm font-medium text-navy hover:bg-signal-bright-hover shadow-elevated transition-colors"
            >
              <span>Explore Services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              to="/quote"
              className="glass-pill inline-flex h-11 items-center gap-2.5 rounded-full px-6 text-sm font-medium"
            >
              <span>Request a Quotation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 inline-flex flex-wrap items-center gap-x-4 gap-y-1.5 rounded-full bg-navy-deep/70 px-4 py-1.5 text-xs text-limestone/82 backdrop-blur-sm border border-white/10">
            <a
              href={SITE_INFO.phoneHref}
              className="inline-flex items-center gap-2 font-mono text-limestone hover:text-signal-bright transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-signal-bright" aria-hidden="true" />
              <span>{SITE_INFO.phoneDisplay}</span>
            </a>
            <span aria-hidden="true" className="hidden sm:inline text-limestone/30">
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
