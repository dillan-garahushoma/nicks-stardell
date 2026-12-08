import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { getServiceById } from '@/data/services';
import { ResponsivePicture } from '@/components/ui/ResponsivePicture';
import { RevealOnScroll } from '@/components/interactions/RevealOnScroll';

export function ContextSpreadSection() {
  const residential = getServiceById('residential');
  const commercial = getServiceById('commercial');

  return (
    <section
      aria-labelledby="environments-heading"
      className="bg-limestone py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2
            id="environments-heading"
            className="font-display text-[clamp(1.85rem,3.1vw,2.75rem)] font-medium leading-[1.08] text-ink"
          >
            Built for lived-in homes and working commercial spaces.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-muted">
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
            <p className="font-sans text-xs font-medium uppercase tracking-[0.16em] text-action">
              In the home
            </p>
            <h3 className="mt-3 font-display text-2xl sm:text-3xl font-medium leading-tight text-ink">
              {residential.headline}
            </h3>
            <p className="mt-4 text-[0.96875rem] leading-relaxed text-ink-muted">
              {residential.editorialIntro}
            </p>
            <ul className="mt-5 space-y-2 border-t border-hairline pt-5 text-sm text-ink/90">
              <li>Houses, townhouses, and residential alterations</li>
              <li>Dedicated stove, geyser, and kitchen appliance circuits</li>
              <li>Recessed LED, architectural, and perimeter security lighting</li>
            </ul>
            <div className="mt-7">
              <Link
                to={residential.route}
                className="btn-tactile group inline-flex h-11 items-center gap-2 rounded-full bg-action px-6 text-sm font-medium text-limestone hover:bg-action-hover"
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
            <p className="font-sans text-xs font-medium uppercase tracking-[0.16em] text-action">
              In business &amp; light industry
            </p>
            <h3 className="mt-3 font-display text-2xl sm:text-3xl font-medium leading-tight text-ink">
              {commercial.headline}
            </h3>
            <p className="mt-4 text-[0.96875rem] leading-relaxed text-ink-muted">
              {commercial.editorialIntro}
            </p>
            <ul className="mt-5 space-y-2 border-t border-hairline pt-5 text-sm text-ink/90">
              <li>Retail shops, offices, and commercial premises</li>
              <li>Three-phase workshop circuits and rotary isolators</li>
              <li>Clean galvanized conduit runs and routine maintenance</li>
            </ul>
            <div className="mt-7">
              <Link
                to={commercial.route}
                className="btn-tactile group inline-flex h-11 items-center gap-2 rounded-full border border-hairline bg-white/80 px-6 text-sm font-medium text-ink hover:bg-white"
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
