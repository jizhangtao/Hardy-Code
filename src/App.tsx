import { AdminLoginPage } from './components/access/AdminLoginPage';
import { AdminPage } from './components/access/AdminPage';
import { ApplyPage } from './components/access/ApplyPage';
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

  if (pathname === '/apply') {
    return <ApplyPage />;
  }

  if (pathname === '/admin/login') {
    return <AdminLoginPage />;
  }

  if (pathname === '/admin') {
    return <AdminPage />;
  }

  return (
    <div className="page-noise min-h-screen overflow-x-hidden bg-ink-950 text-mist-100 selection:bg-lime/80 selection:text-ink-950">
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <WorksSection />
        <CapabilitiesSection />
        <ContactSection />
      </main>
    </div>
  );
}
