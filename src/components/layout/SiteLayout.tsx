import * as React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { buttonVariants } from '@/components/ui/button';
import { getConfirmedWhatsAppHref, SITE_INFO } from '@/data/site';
import { cn } from '@/lib/utils';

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
  const [fieldFocused, setFieldFocused] = React.useState(false);
  const whatsAppHref = getConfirmedWhatsAppHref();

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

  React.useEffect(() => {
    const isEditableField = (el: Element | null) => {
      if (!el) return false;
      const tag = el.tagName;
      if (tag === 'TEXTAREA' || tag === 'SELECT') return true;
      if (tag === 'INPUT') {
        const type = (el as HTMLInputElement).type;
        return type !== 'checkbox' && type !== 'radio' && type !== 'file' && type !== 'submit' && type !== 'button';
      }
      return false;
    };

    const onFocusIn = () => {
      setFieldFocused(isEditableField(document.activeElement));
    };
    const onFocusOut = () => {
      window.requestAnimationFrame(() => {
        setFieldFocused(isEditableField(document.activeElement));
      });
    };

    document.addEventListener('focusin', onFocusIn);
    document.addEventListener('focusout', onFocusOut);
    return () => {
      document.removeEventListener('focusin', onFocusIn);
      document.removeEventListener('focusout', onFocusOut);
    };
  }, []);

  return (
    <div className="surface-light min-h-screen flex flex-col bg-surface text-surface-text">
      <a
        href="#main-content"
        className={cn(
          buttonVariants({ variant: 'primary', size: 'md' }),
          'sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60]'
        )}
      >
        Skip to content
      </a>

      <SiteHeader heroTone={heroTone} />

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <SiteFooter />

      {/* Mobile Sticky Action Bar — hides when a form field is focused so it never obscures inputs */}
      {!fieldFocused && (
        <div className="surface-light fixed inset-x-0 bottom-0 z-40 border-t border-control-border-light bg-paper/95 px-4 py-2.5 backdrop-blur-md lg:hidden">
          <div className="mx-auto flex max-w-md items-center gap-2.5">
            <a
              href={SITE_INFO.phoneHref}
              className={cn(
                buttonVariants({ variant: 'primary', size: 'md' }),
                'flex-1 px-3 text-sm tabular-nums'
              )}
            >
              <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{SITE_INFO.phoneDisplay}</span>
            </a>

            {whatsAppHref ? (
              <a
                href={whatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: 'secondary', size: 'md' }),
                  'flex-1 px-3 text-sm bg-white'
                )}
              >
                <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            ) : (
              <Link
                to="/quote"
                className={cn(
                  buttonVariants({ variant: 'secondary', size: 'md' }),
                  'group flex-[1.1] px-3 text-sm bg-white'
                )}
              >
                <span>Request Quote</span>
                <ArrowRight className="btn-arrow h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
