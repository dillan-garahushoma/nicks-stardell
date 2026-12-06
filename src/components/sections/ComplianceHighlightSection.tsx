import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ComplianceSchematic } from '@/components/interactions/ComplianceSchematic';
import { RevealOnScroll } from '@/components/interactions/RevealOnScroll';

export function ComplianceHighlightSection() {
  return (
    <section
      aria-labelledby="compliance-home-heading"
      className="dark-surface relative bg-navy text-limestone py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        <RevealOnScroll className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
          <div className="lg:col-span-5">
            <p className="font-sans text-xs font-medium uppercase tracking-[0.16em] text-gold">
              Compliance &amp; Protection
            </p>
            <h2
              id="compliance-home-heading"
              className="mt-2.5 font-display text-[clamp(1.85rem,3.1vw,2.7rem)] font-medium leading-[1.08] text-limestone"
            >
              Inspection, testing, earthing, and lightning protection.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-limestone/80">
              Whether preparing for a property sale or protecting equipment against electrical
              surges and lightning-related risks, safety relies on physical testing—not assumptions.
            </p>

            <dl className="mt-7 space-y-4 border-t border-white/15 pt-6 text-sm">
              <div>
                <dt className="font-display font-medium text-white">
                  Certificates of Compliance (CoC) enquiries
                </dt>
                <dd className="mt-1 text-limestone/70">
                  Pre-sale, property transfer, and landlord electrical inspections followed by clear
                  remedial guidance if issues are found.
                </dd>
              </div>
              <div>
                <dt className="font-display font-medium text-white">
                  Earth continuity &amp; insulation testing
                </dt>
                <dd className="mt-1 text-limestone/70">
                  Verification of earth-leakage tripping, protective bonding, and distribution board
                  safety before compliance documentation is progressed.
                </dd>
              </div>
              <div>
                <dt className="font-display font-medium text-white">
                  Earthing &amp; lightning protection
                </dt>
                <dd className="mt-1 text-limestone/70">
                  Installation, inspection, and certification of earthing and lightning protection
                  systems to help safeguard people, structures, and connected equipment.
                </dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/services/compliance"
                className="btn-tactile group inline-flex h-11 items-center gap-2 rounded-full bg-gold px-6 text-sm font-medium text-navy hover:bg-gold-hover"
              >
                <span>Compliance &amp; Protection</span>
                <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/quote?service=compliance"
                className="btn-tactile glass-pill inline-flex h-11 items-center gap-2 rounded-full px-6 text-sm font-medium"
              >
                <span>Book an Inspection</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ComplianceSchematic />
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
