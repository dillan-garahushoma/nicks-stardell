import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import { HERO_MEDIA } from '@/data/services';
import { getConfirmedWhatsAppHref, SITE_INFO } from '@/data/site';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function HomeHero() {
  const whatsAppHref = getConfirmedWhatsAppHref();

  return (
    <section
      aria-label="Stardell Electrical Introduction"
      className="surface-dark relative min-h-[86svh] md:min-h-[100svh] overflow-hidden bg-navy text-surface-text flex flex-col justify-center pt-24 pb-20 sm:pt-28 sm:pb-24"
    >
      {/* Desktop Hardware Composition — dark slate left, warm-lit hardware right */}
      <div className="pointer-events-none absolute inset-0 hidden md:block">
        <picture className="block h-full w-full">
          <source type="image/png" srcSet={HERO_MEDIA.desktop.webp} sizes="100vw" />
          <img
            src={HERO_MEDIA.desktop.jpg}
            alt={HERO_MEDIA.desktop.alt}
            width={1600}
            height={900}
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            className="h-full w-full object-cover object-[68%_50%]"
          />
        </picture>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(96deg,rgb(var(--c-navy)/0.95)_0%,rgb(var(--c-navy)/0.84)_42%,rgb(var(--c-navy)/0.22)_72%,rgb(var(--c-navy)/0.08)_100%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-28 bg-[linear-gradient(to_top,rgb(var(--c-navy)/0.85),transparent)]"
        />
      </div>

      {/* Mobile Art-Directed Vertical Composition */}
      <div className="pointer-events-none absolute inset-0 md:hidden">
        <picture className="block h-full w-full">
          <source type="image/png" srcSet={HERO_MEDIA.mobile.webp} />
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
          className="absolute inset-0 bg-[linear-gradient(180deg,rgb(var(--c-navy)/0.96)_0%,rgb(var(--c-navy)/0.88)_48%,rgb(var(--c-navy)/0.28)_78%,rgb(var(--c-navy)/0.45)_100%)]"
        />
      </div>

      {/* Left Headline, One Line & Contact Actions */}
      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 sm:px-8">
        <div className="max-w-[34rem] lg:max-w-[37rem]">
          <h1 className="font-display text-[clamp(2rem,4.1vw,3.45rem)] font-bold leading-[1.08] text-paper">
            Electrical expertise for the places you live and work.
          </h1>

          <p className="mt-5 max-w-[31rem] text-[1.0625rem] leading-[1.55] text-muted-on-dark">
            Residential and commercial electrical installations, maintenance, compliance and
            backup-power services.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href={SITE_INFO.phoneHref}
              className={cn(
                buttonVariants({ variant: 'primary', size: 'lg' }),
                'tabular-nums'
              )}
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call {SITE_INFO.phoneDisplay}</span>
            </a>

            {whatsAppHref ? (
              <>
                <a
                  href={whatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonVariants({ variant: 'secondary', size: 'lg' })}
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
                <Link
                  to="/quote"
                  className={cn(
                    buttonVariants({ variant: 'quiet', size: 'lg' }),
                    'group'
                  )}
                >
                  <span>Request a Quotation</span>
                  <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
                </Link>
              </>
            ) : (
              <Link
                to="/quote"
                className={cn(
                  buttonVariants({ variant: 'secondary', size: 'lg' }),
                  'group'
                )}
              >
                <span>Request a Quotation</span>
                <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Organic curved bottom transition into Paper */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-px h-10 sm:h-14 overflow-hidden"
      >
        <svg
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          className="h-full w-full fill-paper"
        >
          <path d="M0,72 L0,36 C360,72 1080,0 1440,42 L1440,72 Z" />
        </svg>
      </div>
    </section>
  );
}
