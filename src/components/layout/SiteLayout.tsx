import * as React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SITE_INFO } from '@/data/site';

interface SiteLayoutProps {
  title: string;
  description: string;
  heroTone?: 'dark' | 'light';
  children: React.ReactNode;
}

export function SiteLayout({
  title,
  description,
  heroTone = 'light',
  children,
}: SiteLayoutProps) {
  const { pathname } = useLocation();

  React.useEffect(() => {
    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', description);
    }
  }, [title, description]);

  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-limestone text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-action focus:px-5 focus:py-2.5 focus:text-sm focus:font-medium focus:text-limestone"
      >
        Skip to content
      </a>

      <SiteHeader heroTone={heroTone} />

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <SiteFooter />

      {/* Mobile Sticky Action Bar — Verified Phone & Guided Quote only */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-hairline/90 bg-limestone/95 px-4 py-2.5 backdrop-blur-md lg:hidden">
        <div className="mx-auto flex max-w-md items-center gap-2.5">
          <a
            href={SITE_INFO.phoneHref}
            className="btn-tactile inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full border border-hairline bg-white px-4 font-mono text-xs font-medium text-ink"
          >
            <Phone className="h-3.5 w-3.5 text-action" aria-hidden="true" />
            <span>{SITE_INFO.phoneDisplay}</span>
          </a>
          <Link
            to="/quote"
            className="btn-tactile group inline-flex h-11 flex-[1.2] items-center justify-center gap-2 rounded-full bg-action px-4 text-xs font-medium text-limestone hover:bg-action-hover"
          >
            <span>Request Quote</span>
            <ArrowRight className="btn-arrow h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
