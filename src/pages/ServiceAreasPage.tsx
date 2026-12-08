import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Check, MapPin, Phone, ShieldCheck, Wrench } from 'lucide-react';
import { SiteLayout } from '@/components/layout/SiteLayout';
import { SITE_INFO } from '@/data/site';
import { FinalEnquirySection } from '@/components/sections/CredibilityAndFaqSection';

const PROPERTY_TYPES = [
  { title: 'Residential properties', detail: 'Homes, townhouses, renovations and residential installations.', icon: Building2 },
  { title: 'Commercial premises', detail: 'Offices, retail spaces, tenancies and business facilities.', icon: ShieldCheck },
  { title: 'Light-industrial sites', detail: 'Workshops, equipment circuits and practical maintenance requirements.', icon: Wrench },
];

const CHECKLIST = [
  'Your suburb or business area',
  'The type of property and access arrangements',
  'A short description of the electrical work',
  'Whether the request is urgent, planned or inspection-related',
];

export function ServiceAreasPage() {
  return (
    <SiteLayout
      title="Service Areas | Stardell Electrical"
      description="Stardell Electrical operates from Queensburgh / Malvern, KwaZulu-Natal. Contact the team to confirm availability for your suburb and electrical requirements."
    >
      <section className="relative overflow-hidden bg-navy text-limestone">
        <div aria-hidden="true" className="pointer-events-none absolute -right-28 -top-40 h-[34rem] w-[34rem] rounded-full border border-white/[0.07]" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-20 h-[22rem] w-[22rem] rounded-full border border-white/[0.07]" />
        <div className="relative mx-auto grid max-w-[1380px] grid-cols-1 gap-12 px-5 pb-16 pt-28 sm:px-8 sm:pb-20 sm:pt-36 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="flex items-center gap-3 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-[#F2A33A]">
              <span className="h-px w-7 bg-[#F2A33A]" /> Operating area / KwaZulu-Natal
            </p>
            <h1 className="mt-5 max-w-[15ch] font-display text-[clamp(2.5rem,5vw,4.7rem)] font-medium leading-[1.02] tracking-[-0.045em]">
              Local electrical support. Coverage confirmed case by case.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-limestone/70 sm:text-lg">
              Stardell Electrical operates from {SITE_INFO.baseLocality}. Tell us where the property is and what work is required; we will confirm whether the location and schedule can be accommodated.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/quote" className="btn-tactile group inline-flex min-h-12 items-center gap-3 rounded-full bg-[#F2A33A] px-6 text-sm font-semibold text-navy hover:bg-[#ffb84f]">
                Check service availability <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
              </Link>
              <a href={SITE_INFO.phoneHref} className="btn-tactile inline-flex min-h-12 items-center gap-2 rounded-full border border-white/25 px-5 text-sm font-medium text-limestone hover:border-[#F2A33A] hover:text-[#F2A33A]">
                <Phone className="h-4 w-4" aria-hidden="true" /> {SITE_INFO.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-[1.6rem] bg-[#14283A] p-7 sm:p-9">
              <div className="flex items-center gap-3 text-[#F2A33A]">
                <MapPin className="h-5 w-5" aria-hidden="true" />
                <span className="font-mono text-[0.65rem] uppercase tracking-[0.16em]">Operating base</span>
              </div>
              <h2 className="mt-5 font-display text-2xl font-medium text-white sm:text-3xl">{SITE_INFO.baseLocality}</h2>
              <p className="mt-3 text-sm leading-relaxed text-limestone/65">
                This is the confirmed operating locality. A formal service radius and additional suburb list have not been verified, so coverage is checked before an appointment is agreed.
              </p>
              <div className="mt-7 flex items-center gap-2 border-t border-white/10 pt-5 text-xs text-limestone/60">
                <span className="h-2 w-2 rounded-full bg-[#F2A33A]" />
                Location and availability confirmed during enquiry
              </div>
            </div>
          </div>
        </div>
        <div className="h-px bg-gradient-to-r from-[#F2A33A] via-[#F2A33A]/40 to-transparent" />
      </section>

      <section className="bg-limestone py-16 sm:py-20">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-action">01 / Property types</p>
            <h2 className="mt-3 font-display text-3xl font-medium leading-tight text-ink sm:text-4xl">Work across different property needs.</h2>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">The nature of the premises helps determine the right scope, access requirements and assessment.</p>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
            {PROPERTY_TYPES.map(({ title, detail, icon: Icon }, index) => (
              <article key={title} className="group min-h-[220px] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(7,18,30,0.08)]">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-action">0{index + 1}</span>
                  <Icon className="h-5 w-5 text-action" aria-hidden="true" />
                </div>
                <h3 className="mt-8 font-display text-xl font-medium text-ink">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-stone py-16 sm:py-20">
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-action">02 / Confirming coverage</p>
            <h2 className="mt-3 font-display text-3xl font-medium leading-tight text-ink sm:text-4xl">A quick check before we schedule.</h2>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">Coverage depends on the property location, type of work and scheduling. Sharing these details helps us give you a useful answer.</p>
            <Link to="/quote" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-action hover:text-ink">
              Start a service enquiry <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="lg:col-span-7">
            <ol className="divide-y divide-[#D7D2C8] border-y border-[#D7D2C8]">
              {CHECKLIST.map((item, index) => (
                <li key={item} className="flex items-start gap-4 py-5">
                  <span className="font-mono text-xs text-action">0{index + 1}</span>
                  <span className="text-sm leading-relaxed text-ink">{item}</span>
                  <Check className="ml-auto h-4 w-4 shrink-0 text-action" aria-hidden="true" />
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <FinalEnquirySection />
    </SiteLayout>
  );
}
