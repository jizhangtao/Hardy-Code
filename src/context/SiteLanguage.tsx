import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type SiteLanguage = 'zh' | 'en';
const LanguageContext = createContext<{ language: SiteLanguage; setLanguage: (value: SiteLanguage) => void } | null>(null);

export function SiteLanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<SiteLanguage>(() => {
    try { return window.localStorage.getItem('hardy.site-language') === 'en' ? 'en' : 'zh'; }
    catch { return 'zh'; }
  });
  useEffect(() => {
    try { window.localStorage.setItem('hardy.site-language', language); } catch { /* storage may be disabled */ }
    document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en';
    document.title = language === 'zh' ? 'Hello Hardy | 冀章涛 · UI/UX 与 AI 设计' : 'Hello Hardy | UI/UX & AI Design';
    document.querySelector('meta[name="description"]')?.setAttribute('content', language === 'zh'
      ? '冀章涛 Hardy 的个人网站，探索产品体验、品牌数字化与 AI 设计。'
      : 'Explore Hardy’s product experience, digital branding, and AI design work.');
  }, [language]);
  return <LanguageContext.Provider value={{ language, setLanguage }}>{children}</LanguageContext.Provider>;
}

export function useSiteLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('SiteLanguageProvider is required');
  return { ...context, t: (zh: string, en: string) => context.language === 'zh' ? zh : en };
}
