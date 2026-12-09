import { BrowserRouter, Navigate, Route, Routes, Link } from 'react-router-dom';
import { HomePage } from '@/pages/HomePage';
import { ServicesOverviewPage } from '@/pages/ServicesOverviewPage';
import { ResidentialPage } from '@/pages/services/ResidentialPage';
import { CommercialPage } from '@/pages/services/CommercialPage';
import { MaintenancePage } from '@/pages/services/MaintenancePage';
import { CompliancePage } from '@/pages/services/CompliancePage';
import { SolarBackupPage } from '@/pages/services/SolarBackupPage';
import { AboutPage } from '@/pages/AboutPage';
import { ServiceAreasPage } from '@/pages/ServiceAreasPage';
import { FaqsPage } from '@/pages/FaqsPage';
import { ContactPage } from '@/pages/ContactPage';
import { QuotePage } from '@/pages/QuotePage';
import { PrivacyPage } from '@/pages/PrivacyPage';
import { SiteLayout } from '@/components/layout/SiteLayout';

function NotFoundPage() {
  return (
    <SiteLayout
      title="Page Not Found | Stardell Electrical"
      description="The requested page could not be found."
    >
      <section className="surface-light bg-surface pt-36 pb-28">
        <div className="mx-auto max-w-2xl px-5 sm:px-8 text-center">
          <h1 className="font-display text-4xl font-bold text-navy">Page not found</h1>
          <p className="mt-4 text-[1.0625rem] text-muted-on-light">
            The page you requested may have moved. Explore our services or return to the homepage.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <Link
              to="/"
              className="btn-tactile inline-flex h-11 items-center rounded-full bg-amber px-6 text-sm font-semibold text-navy hover:bg-amber-hover"
            >
              Return Home
            </Link>
            <Link
              to="/services"
              className="btn-tactile inline-flex h-11 items-center rounded-full border border-control-border-light bg-white px-6 text-sm font-semibold text-navy hover:bg-stone"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<ServicesOverviewPage />} />
        <Route path="/services/residential" element={<ResidentialPage />} />
        <Route path="/services/commercial" element={<CommercialPage />} />
        <Route path="/services/maintenance" element={<MaintenancePage />} />
        <Route path="/services/compliance" element={<CompliancePage />} />
        <Route path="/services/solar-backup" element={<SolarBackupPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/service-areas" element={<ServiceAreasPage />} />
        <Route path="/faqs" element={<FaqsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/quote" element={<QuotePage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
