import { useEffect } from 'react';
import { trackClickEvent, trackPageView } from '../api/supabaseEvents';

function getClickLabel(element: Element) {
  const explicitLabel = element.getAttribute('data-analytics-label') || element.getAttribute('aria-label');
  const textLabel = element.textContent?.replace(/\s+/g, ' ').trim();

  return explicitLabel || textLabel?.slice(0, 80) || element.tagName.toLowerCase();
}

export function useAnalytics() {
  useEffect(() => {
    if (window.location.pathname.startsWith('/admin')) {
      return;
    }

    const path = `${window.location.pathname}${window.location.hash}`;
    void trackPageView(path).catch(() => undefined);
  }, []);

  useEffect(() => {
    if (window.location.pathname.startsWith('/admin')) {
      return;
    }

    const handleClick = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target.closest('a,button,[role="button"]') : null;

      if (!target) {
        return;
      }

      // 点击统计只记录交互目标，不记录表单输入内容。
      const label = getClickLabel(target);
      const targetId =
        target.getAttribute('data-analytics-id') || target.id || target.getAttribute('href') || target.getAttribute('aria-label') || undefined;
      void trackClickEvent({
        eventName: 'ui_click',
        targetId,
        targetLabel: label,
      }).catch(() => undefined);
    };

    window.addEventListener('click', handleClick, { capture: true });

    return () => window.removeEventListener('click', handleClick, { capture: true });
  }, []);
}
