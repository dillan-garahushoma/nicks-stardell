import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { StardellLogo } from '@/components/brand/StardellLogo';
import { buttonVariants } from '@/components/ui/button';
import { PRIMARY_NAV, SITE_INFO } from '@/data/site';
import { SERVICE_FAMILIES } from '@/data/services';
import { cn } from '@/lib/utils';

export function SiteFooter() {
  return (
    <footer className="surface-dark relative border-t border-control-border-dark/70 bg-navy text-surface-text">
      <div className="mx-auto max-w-[1380px] px-5 pt-16 pb-24 sm:px-8 lg:pb-14">
        <div className="grid grid-cols-1 gap-12 border-b border-surface-divider pb-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              to="/"
              aria-label="Stardell Electrical — Home"
              className="inline-block rounded-full py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface-focus focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
            >
              <StardellLogo variant="light" emblemClassName="h-10 w-10" />
            </Link>
            <p className="mt-5 max-w-md text-base leading-[1.55] text-surface-muted">
              Residential and commercial electrical installations, maintenance and fault finding,
              compliance inspections, earthing, lightning protection, and brand-new solar and
              backup-power integration.
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-surface-muted">
              {SITE_INFO.solarPolicy}
            </p>
          </div>

          <div className="md:col-span-2">
            <h2 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-surface-muted">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-[0.9375rem]">
              <li>
                <Link
                  to="/"
                  className="text-surface-text transition-colors hover:text-amber"
                >
                  Home
                </Link>
              </li>
              {PRIMARY_NAV.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-surface-text transition-colors hover:text-amber"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/quote"
                  className="text-surface-text transition-colors hover:text-amber"
                >
                  Request a Quotation
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-surface-muted">
              Services
            </h2>
            <ul className="mt-4 space-y-2.5 text-[0.9375rem]">
              {SERVICE_FAMILIES.map((service) => (
                <li key={service.id}>
                  <Link
                    to={service.route}
                    className="text-surface-text transition-colors hover:text-amber"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h2 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-surface-muted">
              Contact
            </h2>
            <ul className="mt-4 space-y-3 text-[0.9375rem] text-surface-text">
              <li>
                <a
                  href={SITE_INFO.phoneHref}
                  className="inline-flex items-center gap-2 font-sans font-semibold tabular-nums text-surface-text transition-colors hover:text-amber"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0 text-surface-muted" aria-hidden="true" />
                  <span>{SITE_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_INFO.emailHref}
                  className="inline-flex items-center gap-2 break-all transition-colors hover:text-amber"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 text-surface-muted" aria-hidden="true" />
                  <span>{SITE_INFO.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2 text-surface-muted">
                <MapPin className="mt-1 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{SITE_INFO.baseLocality}</span>
              </li>
            </ul>
            <Link
              to="/quote"
              className={cn(buttonVariants({ variant: 'secondary', size: 'sm' }), 'mt-6')}
            >
              <span>Start Enquiry</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-7 text-sm text-surface-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {SITE_INFO.businessName}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link
              to="/privacy"
              className="text-surface-text transition-colors hover:text-amber"
            >
              Privacy &amp; Enquiry Notice
            </Link>
            <span>Representative visuals shown are illustrative and not completed project photos.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
