import * as React from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, Menu, MessageCircle, X } from 'lucide-react';
import { StardellLogo } from '@/components/brand/StardellLogo';
import { buttonVariants } from '@/components/ui/button';
import { getConfirmedWhatsAppHref, PRIMARY_NAV } from '@/data/site';
import { SERVICE_FAMILIES } from '@/data/services';
import { cn } from '@/lib/utils';

interface SiteHeaderProps {
  heroTone?: 'dark' | 'light';
}

const HEADER_NAV = [{ label: 'Home', to: '/' }, ...PRIMARY_NAV];

export function SiteHeader({ heroTone = 'light' }: SiteHeaderProps) {
  const [scrolled, setScrolled] = React.useState(false);
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const location = useLocation();
  const whatsAppHref = getConfirmedWhatsAppHref();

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
        'fixed inset-x-0 top-0 z-50 glass-navigation transition-colors duration-200',
        overDarkHero
          ? 'surface-dark text-surface-text'
          : 'surface-light text-surface-text'
      )}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-[1380px] items-center justify-between gap-4 px-5 sm:gap-6 sm:px-8">
        <Link
          to="/"
          aria-label="Stardell Electrical — Home"
          className="shrink-0 rounded-sm py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface-focus focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
        >
          <StardellLogo
            variant={overDarkHero ? 'light' : 'dark'}
            className="w-[min(10rem,46vw)] sm:w-48"
          />
        </Link>

        <nav aria-label="Primary navigation" className="ml-auto hidden items-center gap-7 lg:flex">
          {HEADER_NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                cn(
                  'relative py-1.5 text-[0.9375rem] transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface-focus focus-visible:ring-offset-4 focus-visible:ring-offset-surface',
                  isActive
                    ? 'font-semibold text-surface-text'
                    : 'font-normal text-surface-muted hover:text-surface-text'
                )
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className={cn(
                        'absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full',
                        overDarkHero ? 'bg-amber' : 'bg-navy'
                      )}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setDrawerOpen((v) => !v)}
            className={cn(
              'inline-flex h-11 w-11 items-center justify-center rounded-full bg-transparent text-surface-text transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface-focus focus-visible:ring-offset-2 focus-visible:ring-offset-surface',
              overDarkHero ? 'hover:bg-white/10' : 'hover:bg-stone'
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
          className="surface-light max-h-[calc(100svh-4.5rem)] overflow-y-auto bg-paper px-5 py-6 text-navy shadow-studio lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {HEADER_NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  cn(
                    'rounded-lg px-3 py-3 font-display text-lg font-semibold transition-colors',
                    isActive ? 'bg-stone text-navy' : 'text-navy hover:bg-stone'
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-5 pt-2">
            <p className="px-3 text-sm font-semibold text-muted-on-light">Services</p>
            <div className="mt-2 flex flex-col gap-1">
              {SERVICE_FAMILIES.map((service) => (
                <Link
                  key={service.id}
                  to={service.route}
                  className="rounded-xl px-3 py-2.5 text-base font-semibold text-navy hover:bg-stone"
                >
                  {service.title}
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 pt-2">
            {whatsAppHref && (
              <a
                href={whatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: 'secondary', size: 'md' }),
                  'w-full'
                )}
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            )}

            <Link
              to="/quote"
              className={cn(
                buttonVariants({
                  variant: whatsAppHref ? 'quiet' : 'secondary',
                  size: 'md',
                }),
                'group w-full'
              )}
            >
              <span>Request a Quotation</span>
              <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
