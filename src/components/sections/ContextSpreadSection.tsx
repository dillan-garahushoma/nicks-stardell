import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { getServiceById } from '@/data/services';
import { ResponsivePicture } from '@/components/ui/ResponsivePicture';
import { RevealOnScroll } from '@/components/interactions/RevealOnScroll';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function ContextSpreadSection() {
  const residential = getServiceById('residential');
  const commercial = getServiceById('commercial');

  return (
    <section
      aria-labelledby="environments-heading"
      className="surface-light bg-surface py-16 sm:py-22"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2
            id="environments-heading"
            className="font-display text-[clamp(1.75rem,3vw,2.65rem)] font-bold leading-[1.1] text-navy"
          >
            Built for lived-in homes and working commercial spaces.
          </h2>
          <p className="mt-4 text-[1.0625rem] leading-[1.55] text-muted-on-light">
            Residential properties and business premises carry different loads, switching schedules,
            and layout constraints. Each environment is planned accordingly.
          </p>
        </div>

        {/* Asymmetric Residential Spread */}
        <RevealOnScroll className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-14">
          <div className="lg:col-span-7">
            <div className="overflow-hidden mask-organic-a bg-stone shadow-studio aspect-[4/3]">
              <ResponsivePicture
                asset={residential.heroImage}
                priority
                sizes="(max-width: 1024px) 100vw, 56vw"
                className="h-full w-full"
              />
            </div>
          </div>

          <div className="lg:col-span-5">
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-muted-on-light">
              In the home
            </p>
            <h3 className="mt-2.5 font-display text-2xl sm:text-3xl font-semibold leading-tight text-navy">
              {residential.headline}
            </h3>
            <p className="mt-4 text-[1.0625rem] leading-[1.55] text-muted-on-light">
              {residential.editorialIntro}
            </p>
            <ul className="mt-5 space-y-2 border-t border-surface-divider pt-5 text-base text-navy">
              <li>Houses, townhouses, and residential alterations</li>
              <li>Dedicated stove, geyser, and kitchen appliance circuits</li>
              <li>Recessed LED, architectural, and perimeter security lighting</li>
            </ul>
            <div className="mt-7">
              <Link
                to={residential.route}
                className={cn(buttonVariants({ variant: 'secondary', size: 'md' }), 'group')}
              >
                <span>Residential Electrical</span>
                <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </RevealOnScroll>

        {/* Offset Commercial & Light-Industrial Spread */}
        <RevealOnScroll className="mt-20 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-14">
          <div className="order-2 lg:order-1 lg:col-span-5 lg:pl-4">
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-muted-on-light">
              In business &amp; light industry
            </p>
            <h3 className="mt-2.5 font-display text-2xl sm:text-3xl font-semibold leading-tight text-navy">
              {commercial.headline}
            </h3>
            <p className="mt-4 text-[1.0625rem] leading-[1.55] text-muted-on-light">
              {commercial.editorialIntro}
            </p>
            <ul className="mt-5 space-y-2 border-t border-surface-divider pt-5 text-base text-navy">
              <li>Retail shops, offices, and commercial premises</li>
              <li>Three-phase workshop circuits and rotary isolators</li>
              <li>Clean galvanized conduit runs and routine maintenance</li>
            </ul>
            <div className="mt-7">
              <Link
                to={commercial.route}
                className={cn(buttonVariants({ variant: 'secondary', size: 'md' }), 'group')}
              >
                <span>Commercial &amp; Light Industrial</span>
                <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-7">
            <div className="overflow-hidden mask-organic-b bg-stone shadow-studio aspect-[4/3]">
              <ResponsivePicture
                asset={commercial.heroImage}
                priority
                sizes="(max-width: 1024px) 100vw, 56vw"
                className="h-full w-full"
              />
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
