import { AdminLoginPage } from './components/access/AdminLoginPage';
import { AdminPage } from './components/access/AdminPage';
import { ApplyPage } from './components/access/ApplyPage';
import { AccessProvider } from './components/access/AccessProvider';
import { BrandLoader } from './components/common/BrandLoader';
import { ToastProvider } from './components/common/Toast';
import { Header } from './components/layout/Header';
import { AboutSection } from './sections/AboutSection';
import { CapabilitiesSection } from './sections/CapabilitiesSection';
import { ContactSection } from './sections/ContactSection';
import { HeroSection } from './sections/HeroSection';
import { WorksSection } from './sections/WorksSection';
import { useAnalytics } from './hooks/useAnalytics';
import { useScrollReveal } from './hooks/useScrollReveal';

export default function App() {
  useScrollReveal();
  useAnalytics();
  const pathname = window.location.pathname;
  const isStandaloneRoute = ['/apply', '/admin/login', '/admin'].includes(pathname);

  return (
    <ToastProvider>
      <AccessProvider>
        {pathname === '/apply' && <ApplyPage />}
        {pathname === '/admin/login' && <AdminLoginPage />}
        {pathname === '/admin' && <AdminPage />}
        {!isStandaloneRoute && (
          <div className="page-noise min-h-screen overflow-x-hidden bg-ink-950 text-mist-100 selection:bg-lime/80 selection:text-ink-950">
            <BrandLoader />
            <Header />
            <main>
              <HeroSection />
              <AboutSection />
              <WorksSection />
              <CapabilitiesSection />
              <ContactSection />
            </main>
          </div>
        )}
      </AccessProvider>
    </ToastProvider>
  );
}
