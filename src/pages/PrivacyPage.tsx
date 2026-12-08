import { Link } from 'react-router-dom';
import { SiteLayout } from '@/components/layout/SiteLayout';
import { SITE_INFO } from '@/data/site';

export function PrivacyPage() {
  return (
    <SiteLayout
      title="Privacy & Enquiry Notice | Stardell Electrical"
      description="How enquiry details, optional attachments, and unverified business placeholders are handled on the Stardell Electrical website."
    >
      <section className="surface-light bg-surface pt-32 pb-24 sm:pt-36">
        <div className="mx-auto max-w-[820px] px-5 sm:px-8 space-y-6">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-muted-on-light">
            Privacy &amp; Enquiry Notice
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-navy">
            Enquiry handling &amp; information notice
          </h1>
          <p className="text-[1.0625rem] leading-[1.55] text-muted-on-light">
            Contact details and optional photographs submitted through Stardell Electrical enquiry
            forms are intended solely for assessing electrical work scope and responding to your
            request.
          </p>
          <p className="text-[1.0625rem] leading-[1.55] text-muted-on-light">
            Until a live receiving endpoint is configured in production, online form submissions
            validate locally without transmitting data externally, and visitors are shown direct
            telephone (<span className="tabular-nums">{SITE_INFO.phoneDisplay}</span>) and email ({SITE_INFO.email}) routes.
          </p>
          <p className="text-[1.0625rem] leading-[1.55] text-muted-on-light">
            The Contact page embeds a map from OpenStreetMap. Loading the map connects your
            browser to OpenStreetMap, which may process technical request data such as your IP
            address. See the{' '}
            <a
              href="https://osmfoundation.org/wiki/Privacy_Policy"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-navy transition-colors hover:text-muted-on-light"
            >
              OpenStreetMap privacy policy
            </a>
            .
          </p>
          <p className="text-[1.0625rem] leading-[1.55] text-muted-on-light">
            Visual scenes marked as illustrative or awaiting photography represent service categories
            only and are not presented as completed Stardell Electrical project records.
          </p>
          <div className="pt-4">
            <Link
              to="/"
              className="btn-tactile inline-flex h-11 items-center rounded-full border border-control-border-light bg-white px-6 text-sm font-semibold text-navy hover:bg-stone"
            >
              Return Home
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
