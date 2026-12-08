import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Phone } from 'lucide-react';
import { SiteLayout } from '@/components/layout/SiteLayout';
import { SITE_INFO } from '@/data/site';
import { FinalEnquirySection } from '@/components/sections/CredibilityAndFaqSection';

export function ServiceAreasPage() {
  return (
    <SiteLayout
      title="Service Areas | Stardell Electrical"
      description="Stardell Electrical operates from Queensburgh / Malvern in KwaZulu-Natal. Confirm coverage for your suburb by calling or submitting a quotation enquiry."
    >
      <section className="bg-limestone pt-24 pb-14 sm:pt-28 sm:pb-16">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="font-sans text-xs font-medium uppercase tracking-[0.16em] text-action">
                Operating Location &amp; Coverage
              </p>
              <h1 className="mt-2.5 font-display text-[clamp(1.95rem,3.4vw,2.9rem)] font-medium leading-[1.08] text-ink">
                Based in Queensburgh / Malvern, serving residential and commercial clients.
              </h1>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-ink-muted">
                Rather than publishing an unverified list of distant suburbs or promising blanket
                coverage without checking schedules, we confirm call-out availability directly
                based on your suburb and the scope of electrical work needed.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={SITE_INFO.phoneHref}
                  className="btn-tactile inline-flex h-11 items-center gap-2 rounded-full bg-action px-6 font-mono text-sm font-medium text-limestone hover:bg-action-hover"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Confirm by Phone: {SITE_INFO.phoneDisplay}</span>
                </a>
                <Link
                  to="/quote"
                  className="btn-tactile group inline-flex h-11 items-center gap-2 rounded-full border border-hairline bg-white/80 px-6 text-sm font-medium text-ink hover:bg-white"
                >
                  <span>Check via Quote Flow</span>
                  <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="dark-surface rounded-[2.25rem] bg-navy p-8 sm:p-11 text-limestone shadow-studio">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-limestone/80" aria-hidden="true" />
                  <div>
                    <h2 className="font-display text-2xl font-medium text-white">
                      {SITE_INFO.baseLocality}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-limestone/75">
                      Exact workshop street details and formal operating-area radius are kept
                      explicitly under client confirmation so published location information remains
                      accurate.
                    </p>
                  </div>
                </div>

                <div className="mt-8 border-t border-white/15 pt-6 space-y-3 text-sm text-limestone/80">
                  <p className="font-display font-medium text-white">
                    When checking availability for your property, let us know:
                  </p>
                  <ul className="space-y-2 text-limestone/75">
                    <li>• Your suburb or commercial area</li>
                    <li>• Whether the property is residential, retail, office, or workshop</li>
                    <li>• Whether you need urgent fault finding, a CoC inspection, or planned installation</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FinalEnquirySection />
    </SiteLayout>
  );
}
