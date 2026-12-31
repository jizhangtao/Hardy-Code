import { AdminLoginPage } from './components/access/AdminLoginPage';
import { AdminPage } from './components/access/AdminPage';
import { ApplyPage } from './components/access/ApplyPage';
import { AccessProvider } from './components/access/AccessProvider';
import { ToastProvider } from './components/common/Toast';
import { EditorialSite } from './components/experience/EditorialSite';
import { SiteLanguageProvider } from './context/SiteLanguage';
import { useAnalytics } from './hooks/useAnalytics';
import { useScrollReveal } from './hooks/useScrollReveal';

export default function App() {
  useScrollReveal();
  useAnalytics();
  const pathname = window.location.pathname;
  const isStandaloneRoute = ['/apply', '/admin/login', '/admin'].includes(pathname);

  return (
    <SiteLanguageProvider>
      <ToastProvider>
        <AccessProvider>
          {pathname === '/apply' && <ApplyPage />}
          {pathname === '/admin/login' && <AdminLoginPage />}
          {pathname === '/admin' && <AdminPage />}
          {!isStandaloneRoute && <EditorialSite />}
        </AccessProvider>
      </ToastProvider>
    </SiteLanguageProvider>
  );
}
