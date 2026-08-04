import { useEffect, useState } from 'react';
import { useAccessRequest } from '../access/AccessProvider';
import { navigationItems } from '../../data/navigation';
import { profile } from '../../data/profile';

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const { openAccessModal } = useAccessRequest();
  const resolveHref = (href: string) => (href.startsWith('#') ? `/${href}` : href);
  const handleApply = () => {
    setIsOpen(false);
    openAccessModal({
      triggerId: 'header-apply',
      triggerLabel: '顶部导航申请访问',
    });
  };

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    // 移动端用户滚动页面时自动收起导航，避免菜单遮挡内容区。
    const closeOnScroll = () => setIsOpen(false);
    window.addEventListener('scroll', closeOnScroll, { passive: true });

    return () => window.removeEventListener('scroll', closeOnScroll);
  }, [isOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.08] bg-[#070707]/82 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <a
          href="/"
          className="font-display text-2xl italic tracking-wide text-white transition hover:text-lime"
          aria-label="返回首页"
        >
          {profile.logoText}
        </a>

        <nav className="hidden items-center gap-9 md:flex" aria-label="主导航">
          {navigationItems.map((item) => (
            <a
              key={item.href}
              href={resolveHref(item.href)}
              className="text-xs font-semibold uppercase tracking-[0.18em] text-mist-300 transition hover:text-lime"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="hidden rounded-full border border-white/14 px-4 py-2 text-xs uppercase tracking-[0.18em] text-mist-200 transition hover:border-lime/70 hover:text-lime md:inline-flex"
          data-analytics-id="header-apply"
          data-analytics-label="申请访问"
          onClick={handleApply}
        >
          Apply
        </button>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center border border-white/16 text-mist-100 md:hidden"
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          aria-label="打开导航"
          onClick={() => setIsOpen((value) => !value)}
        >
          <span className="relative h-3.5 w-5">
            <span className={`absolute left-0 top-0 h-px w-full bg-current transition ${isOpen ? 'translate-y-[7px] rotate-45' : ''}`} />
            <span className={`absolute left-0 top-[7px] h-px w-full bg-current transition ${isOpen ? 'opacity-0' : ''}`} />
            <span className={`absolute left-0 top-[14px] h-px w-full bg-current transition ${isOpen ? '-translate-y-[7px] -rotate-45' : ''}`} />
          </span>
        </button>
      </div>

      {isOpen && (
        <nav
          id="mobile-navigation"
          className="border-t border-white/[0.08] bg-[#070707] px-5 py-4 md:hidden"
          aria-label="移动端导航"
        >
          <div className="mx-auto grid max-w-7xl gap-2">
            {navigationItems.map((item) => (
              <a
                key={item.href}
                href={resolveHref(item.href)}
                className="border border-white/[0.08] px-4 py-3 text-sm text-mist-200 transition hover:border-lime/60 hover:text-lime"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              className="border border-lime/40 px-4 py-3 text-sm text-lime transition hover:border-lime hover:bg-lime hover:text-ink-950"
              onClick={handleApply}
            >
              申请访问
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
