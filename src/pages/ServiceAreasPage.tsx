import { Link } from 'react-router-dom';
import { ArrowRight, Building2, MapPin, Phone, Wrench } from 'lucide-react';
import { SiteLayout } from '@/components/layout/SiteLayout';
import { SITE_INFO } from '@/data/site';
import { FinalEnquirySection } from '@/components/sections/CredibilityAndFaqSection';

const PROPERTY_TYPES = [
  { title: 'Residential properties', detail: 'Homes, renovations and residential installations.', icon: Building2 },
  { title: 'Commercial premises', detail: 'Offices, retail spaces and business facilities.', icon: Building2 },
  { title: 'Light-industrial sites', detail: 'Workshops, equipment circuits and maintenance enquiries.', icon: Wrench },
];

export function ServiceAreasPage() {
  return (
    <SiteLayout
      title="Service Areas | Stardell Electrical"
      description="Stardell Electrical operates from Queensburgh / Malvern in KwaZulu-Natal. Confirm coverage for your suburb by calling or submitting a quotation enquiry."
    >
      <section className="surface-light bg-surface">
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 gap-10 px-5 pb-14 pt-28 sm:px-8 sm:pb-16 sm:pt-32 lg:grid-cols-12 lg:items-center lg:gap-14">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-muted-on-light"><span className="h-px w-7 bg-amber" />Service area · KwaZulu-Natal</p>
            <h1 className="mt-4 max-w-[15ch] font-display text-[clamp(2rem,3.8vw,3.2rem)] font-bold leading-[1.04] tracking-[-0.03em] text-navy">Coverage is confirmed before we schedule.</h1>
            <p className="mt-5 max-w-2xl text-base leading-[1.65] text-muted-on-light">Tell us where the property is and what electrical work you need. We will confirm whether the location and schedule can be accommodated.</p>
            <Link to="/quote" className="btn-tactile group mt-7 inline-flex min-h-12 items-center gap-2 rounded-full bg-amber px-6 text-sm font-semibold text-navy hover:bg-amber-hover">Check availability <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" /></Link>
          </div>
          <aside className="relative overflow-hidden rounded-[1.5rem] bg-navy p-7 text-paper shadow-studio sm:p-9 lg:col-span-5">
            <div aria-hidden="true" className="absolute -right-16 -top-20 h-56 w-56 rounded-full border border-white/10" />
            <div className="relative">
              <div className="flex items-center gap-3 text-amber"><MapPin className="h-5 w-5" aria-hidden="true" /><span className="text-xs font-semibold uppercase tracking-[0.16em]">Operating base</span></div>
              <h2 className="mt-5 max-w-[16ch] font-display text-2xl font-semibold text-paper sm:text-3xl">{SITE_INFO.baseLocality}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-on-dark">A formal service radius and wider suburb list have not been verified. We confirm location and availability during enquiry.</p>
              <a href={SITE_INFO.phoneHref} className="mt-6 inline-flex min-h-11 items-center gap-2 border-t border-white/15 pt-4 text-sm font-semibold text-paper hover:text-amber"><Phone className="h-4 w-4" aria-hidden="true" />Call {SITE_INFO.phoneDisplay}</a>
            </div>
          </aside>
        </div>
      </section>

      <section className="surface-light bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <h2 className="font-display text-2xl font-semibold text-navy sm:text-3xl">Properties and customers served</h2>
          <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-3">
            {PROPERTY_TYPES.map(({ title, detail, icon: Icon }) => <article key={title} className="border-t border-surface-divider pt-5"><Icon className="h-5 w-5 text-navy" aria-hidden="true" /><h3 className="mt-4 font-display text-lg font-semibold text-navy">{title}</h3><p className="mt-2 text-sm leading-relaxed text-muted-on-light">{detail}</p></article>)}
          </div>
          <div className="mt-12 grid grid-cols-1 gap-8 border-t border-surface-divider pt-8 sm:grid-cols-2">
            <div><h2 className="font-display text-xl font-semibold text-navy">Confirm whether we can assist</h2><p className="mt-2 text-sm leading-relaxed text-muted-on-light">Tell us your suburb, property type, the work needed and whether the enquiry is urgent or planned.</p></div>
            <div className="flex flex-wrap items-start gap-3"><a href={SITE_INFO.phoneHref} className="btn-tactile inline-flex min-h-11 items-center gap-2 rounded-full border border-control-border-light px-5 text-sm font-semibold text-navy"><Phone className="h-4 w-4" />Call {SITE_INFO.phoneDisplay}</a><Link to="/contact" className="btn-tactile inline-flex min-h-11 items-center gap-2 rounded-full bg-amber px-5 text-sm font-semibold text-navy">Send an enquiry <ArrowRight className="h-4 w-4" /></Link></div>
          </div>
        </div>
      </section>

      <FinalEnquirySection />
    </SiteLayout>
  );
}
