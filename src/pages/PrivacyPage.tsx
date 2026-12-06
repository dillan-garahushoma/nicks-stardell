import { Link } from 'react-router-dom';
import { SiteLayout } from '@/components/layout/SiteLayout';
import { SITE_INFO } from '@/data/site';

export function PrivacyPage() {
  return (
    <SiteLayout
      title="Privacy & Enquiry Notice | Stardell Electrical"
      description="How enquiry details, optional attachments, and unverified business placeholders are handled on the Stardell Electrical website."
    >
      <section className="bg-limestone pt-32 pb-24 sm:pt-36">
        <div className="mx-auto max-w-[820px] px-5 sm:px-8 space-y-6">
          <p className="font-sans text-xs font-medium uppercase tracking-[0.16em] text-action">
            Privacy &amp; Enquiry Notice
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-medium text-ink">
            Enquiry handling &amp; information notice
          </h1>
          <p className="text-base leading-relaxed text-ink-muted">
            Contact details and optional photographs submitted through Stardell Electrical enquiry
            forms are intended solely for assessing electrical work scope and responding to your
            request.
          </p>
          <p className="text-base leading-relaxed text-ink-muted">
            Until a live receiving endpoint is configured in production, online form submissions
            validate locally without transmitting data externally, and visitors are shown direct
            telephone ({SITE_INFO.phoneDisplay}) and email ({SITE_INFO.email}) routes.
          </p>
          <p className="text-base leading-relaxed text-ink-muted">
            Visual scenes marked as illustrative or awaiting photography represent service categories
            only and are not presented as completed Stardell Electrical project records.
          </p>
          <div className="pt-4">
            <Link
              to="/"
              className="inline-flex h-11 items-center rounded-full border border-hairline bg-white px-6 text-sm font-medium text-ink hover:bg-stone/60"
            >
              Return Home
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
