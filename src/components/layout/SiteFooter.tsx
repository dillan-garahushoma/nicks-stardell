import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { StardellLogo } from '@/components/brand/StardellLogo';
import { PRIMARY_NAV, SITE_INFO } from '@/data/site';
import { SERVICE_FAMILIES } from '@/data/services';

export function SiteFooter() {
  return (
    <footer className="dark-surface relative bg-navy text-limestone">
      <div className="mx-auto max-w-[1380px] px-5 pt-16 pb-24 sm:px-8 lg:pb-14">
        <div className="grid grid-cols-1 gap-12 border-b border-white/12 pb-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link to="/" aria-label="Stardell Electrical — Home" className="inline-block">
              <StardellLogo variant="light" emblemClassName="h-10 w-10" />
            </Link>
            <p className="mt-5 max-w-md text-[0.9375rem] leading-relaxed text-limestone/75">
              Residential and commercial electrical installations, maintenance and fault finding,
              compliance inspections, earthing, lightning protection, and brand-new solar and
              backup-power integration.
            </p>
            <p className="mt-4 max-w-md text-xs leading-relaxed text-limestone/60">
              {SITE_INFO.solarPolicy}
            </p>
          </div>

          <div className="md:col-span-2">
            <h2 className="font-display text-sm font-medium uppercase tracking-[0.14em] text-limestone/60">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-limestone/85 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              {PRIMARY_NAV.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="text-limestone/85 hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/quote" className="text-limestone/85 hover:text-white transition-colors">
                  Request a Quotation
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-display text-sm font-medium uppercase tracking-[0.14em] text-limestone/60">
              Services
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICE_FAMILIES.map((service) => (
                <li key={service.id}>
                  <Link
                    to={service.route}
                    className="text-limestone/85 hover:text-white transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h2 className="font-display text-sm font-medium uppercase tracking-[0.14em] text-limestone/60">
              Contact
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-limestone/85">
              <li>
                <a
                  href={SITE_INFO.phoneHref}
                  className="inline-flex items-center gap-2 font-mono text-[0.8125rem] hover:text-white transition-colors"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0 text-limestone/60" aria-hidden="true" />
                  <span>{SITE_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_INFO.emailHref}
                  className="inline-flex items-center gap-2 break-all hover:text-white transition-colors"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 text-limestone/60" aria-hidden="true" />
                  <span>{SITE_INFO.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2 text-limestone/70">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-limestone/60" aria-hidden="true" />
                <span>{SITE_INFO.baseLocality}</span>
              </li>
            </ul>
            <Link
              to="/quote"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-medium text-limestone hover:bg-white/20 transition-colors"
            >
              <span>Start Enquiry</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-7 text-xs text-limestone/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {SITE_INFO.businessName}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/privacy" className="hover:text-limestone transition-colors">
              Privacy &amp; Enquiry Notice
            </Link>
            <span>Representative visuals shown are illustrative and not completed project photos.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
