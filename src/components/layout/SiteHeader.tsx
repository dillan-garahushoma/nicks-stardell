import * as React from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, Menu, Phone, X } from 'lucide-react';
import { StardellLogo } from '@/components/brand/StardellLogo';
import { PRIMARY_NAV, SITE_INFO } from '@/data/site';
import { SERVICE_FAMILIES } from '@/data/services';
import { cn } from '@/lib/utils';

interface SiteHeaderProps {
  heroTone?: 'dark' | 'light';
}

export function SiteHeader({ heroTone = 'light' }: SiteHeaderProps) {
  const [scrolled, setScrolled] = React.useState(false);
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const location = useLocation();

  React.useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  React.useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  const overDarkHero = heroTone === 'dark' && !scrolled && !drawerOpen;

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-colors duration-300',
        overDarkHero
          ? 'bg-transparent text-limestone'
          : 'border-b border-hairline/80 bg-limestone/92 text-ink backdrop-blur-md'
      )}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-[1380px] items-center justify-between gap-4 px-5 sm:px-8">
        <Link
          to="/"
          aria-label="Stardell Electrical — Home"
          className="rounded-full py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action"
        >
          <StardellLogo
            variant={overDarkHero ? 'light' : 'dark'}
            emblemClassName="h-8 w-8 sm:h-9 sm:w-9"
          />
        </Link>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          {PRIMARY_NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  'relative text-sm font-medium transition-colors py-1',
                  overDarkHero
                    ? isActive
                      ? 'text-signal-bright'
                      : 'text-limestone/82 hover:text-white'
                    : isActive
                      ? 'text-signal'
                      : 'text-ink/80 hover:text-ink'
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <a
            href={SITE_INFO.phoneHref}
            className={cn(
              'inline-flex items-center gap-2 whitespace-nowrap font-mono text-[0.8125rem] font-medium transition-colors rounded-full px-3 py-2',
              overDarkHero
                ? 'text-limestone/85 hover:text-white hover:bg-white/10'
                : 'text-ink/85 hover:text-action hover:bg-stone/70'
            )}
          >
            <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{SITE_INFO.phoneDisplay}</span>
          </a>

          <Link
            to="/quote"
            className={cn(
              'inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium whitespace-nowrap transition-all duration-200',
              overDarkHero
                ? 'bg-signal-bright text-navy hover:bg-signal-bright-hover shadow-elevated'
                : 'bg-signal text-white hover:bg-signal-hover shadow-elevated'
            )}
          >
            <span>Request a Quotation</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={SITE_INFO.phoneHref}
            aria-label={`Call ${SITE_INFO.phoneDisplay}`}
            className={cn(
              'inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors',
              overDarkHero
                ? 'border-white/25 bg-white/10 text-limestone'
                : 'border-hairline bg-white/75 text-ink'
            )}
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setDrawerOpen((v) => !v)}
            className={cn(
              'inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors',
              overDarkHero
                ? 'border-white/25 bg-white/10 text-limestone'
                : 'border-hairline bg-white/75 text-ink'
            )}
          >
            {drawerOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {drawerOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-hairline bg-limestone text-ink max-h-[calc(100svh-4.5rem)] overflow-y-auto px-5 py-6 shadow-studio"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            <Link
              to="/"
              className="rounded-2xl px-3 py-3 font-display text-xl font-medium text-ink hover:bg-stone/70"
            >
              Home
            </Link>
            {PRIMARY_NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="rounded-2xl px-3 py-3 font-display text-xl font-medium text-ink hover:bg-stone/70"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-5 border-t border-hairline pt-5">
            <p className="px-3 text-xs font-medium uppercase tracking-[0.14em] text-ink-muted">
              Service Families
            </p>
            <div className="mt-2 flex flex-col gap-1">
              {SERVICE_FAMILIES.map((service) => (
                <Link
                  key={service.id}
                  to={service.route}
                  className="rounded-xl px-3 py-2.5 text-sm font-medium text-ink/90 hover:bg-stone/70"
                >
                  {service.title}
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 border-t border-hairline pt-6">
            <Link
              to="/quote"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-signal px-6 text-sm font-medium text-white"
            >
              <span>Request a Quotation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={SITE_INFO.phoneHref}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-hairline bg-white px-6 font-mono text-sm font-medium text-ink"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call {SITE_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
