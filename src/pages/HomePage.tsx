import { SiteLayout } from '@/components/layout/SiteLayout';
import { HomeHero } from '@/components/sections/HomeHero';
import { CustomerIntentSection } from '@/components/sections/CustomerIntentSection';
import { ServiceScrollShowcase } from '@/components/sections/ServiceScrollShowcase';
import { ContextSpreadSection } from '@/components/sections/ContextSpreadSection';
import { ComplianceHighlightSection } from '@/components/sections/ComplianceHighlightSection';
import { ProcessSection } from '@/components/sections/ProcessSection';
import {
  CredibilityAndFaqSection,
  FinalEnquirySection,
} from '@/components/sections/CredibilityAndFaqSection';

export function HomePage() {
  return (
    <SiteLayout
      title="Stardell Electrical | Electrical Expertise for Homes & Businesses"
      description="Residential and commercial electrical installations, maintenance and fault finding, compliance inspections, earthing, lightning protection, and brand-new solar and backup-power integration."
      heroTone="dark"
    >
      <HomeHero />
      <CustomerIntentSection />
      <ServiceScrollShowcase />
      <ContextSpreadSection />
      <ComplianceHighlightSection />
      <ProcessSection />
      <CredibilityAndFaqSection />
      <FinalEnquirySection />
    </SiteLayout>
  );
}
