import { useEffect, useRef } from 'react';
import { useSiteLanguage } from '../../context/SiteLanguage';
import type { WorkProject } from '../../types/work';

interface WorkModalProps {
  work: WorkProject;
  onClose: () => void;
}

export function WorkModal({ work, onClose }: WorkModalProps) {
  const { t } = useSiteLanguage();
  const modalRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    modalRef.current?.querySelector<HTMLElement>('button')?.focus();
    // 弹窗打开时锁定页面滚动，避免作品页和背景页面同时滚动。
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
      if (event.key === 'Tab') {
        const focusable = Array.from(modalRef.current?.querySelectorAll<HTMLElement>('button, a[href]') || []).filter((item) => item.getClientRects().length > 0);
        const first = focusable[0], last = focusable[focusable.length - 1];
        if (first && last && event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (first && last && !event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previousFocus?.focus();
    };
  }, [onClose]);

  return (
    <div
      ref={modalRef}
      className="hh-case-modal fixed inset-0 z-[70] bg-black/82 p-3 backdrop-blur-xl sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="work-modal-title"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="mx-auto grid h-full max-w-7xl grid-rows-[auto_minmax(0,1fr)] overflow-hidden border border-white/[0.12] bg-[#080808] shadow-[0_30px_120px_rgba(0,0,0,0.65)] lg:grid-cols-[320px_1fr] lg:grid-rows-1">
        <aside className="flex max-h-[40dvh] min-h-0 flex-col overflow-y-auto border-b border-white/[0.10] p-5 lg:max-h-none lg:border-b-0 lg:border-r lg:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-lime">{t("作品案例", "Portfolio case")}</p>
              <h3 id="work-modal-title" className="mt-4 text-3xl font-black uppercase leading-none text-white">
                {work.title}
              </h3>
            </div>
            <button
              type="button"
              className="grid h-10 w-10 shrink-0 place-items-center border border-white/[0.16] text-xl leading-none text-mist-200 transition hover:border-lime/70 hover:text-lime"
              aria-label={t("关闭项目弹窗", "Close case study")}
              onClick={onClose}
            >
              ×
            </button>
          </div>

          <p className="mt-5 text-sm leading-7 text-mist-300">{work.summary}</p>

          <div className="mt-6 grid gap-3 border-y border-white/[0.10] py-5 text-xs text-mist-300">
            <div>
              <span className="text-white">{t("角色：", "Role: ")}</span>
              {work.role}
            </div>
            <div>
              <span className="text-white">{t("年份：", "Year: ")}</span>
              {work.year}
            </div>
            <div>
              <span className="text-white">{t("页数：", "Pages: ")}</span>
              {work.portfolioPages.length}
            </div>
          </div>

          <div className="mt-5 hidden min-h-0 overflow-y-auto pr-1 lg:block">
            <p className="mb-3 text-xs uppercase tracking-[0.22em] text-mist-500">{t("案例页面", "Case pages")}</p>
            <div className="grid gap-2">
              {work.portfolioPages.map((page) => (
                <a
                  key={page.pageNumber}
                  href={`#${work.id}-page-${page.pageNumber}`}
                  className="flex items-center justify-between gap-3 border border-white/[0.08] px-3 py-2 text-xs text-mist-300 transition hover:border-lime/50 hover:text-lime"
                >
                  <span className="truncate">{page.title}</span>
                  <span className="shrink-0 text-mist-500">P{page.pageNumber}</span>
                </a>
              ))}
            </div>
          </div>
        </aside>

        <div className="min-h-0 overflow-y-auto bg-[#050505] p-3 sm:p-5">
          <div className="grid gap-4">
            {work.portfolioPages.map((page, index) => (
              <figure
                key={page.image}
                id={`${work.id}-page-${page.pageNumber}`}
                className="overflow-hidden border border-white/[0.10] bg-black"
              >
                <img
                  src={page.image}
                  alt={`${work.title} - ${page.title}`}
                  className="block h-auto w-full"
                  loading={index < 2 ? 'eager' : 'lazy'}
                  decoding="async"
                />
                <figcaption className="flex items-center justify-between gap-4 border-t border-white/[0.08] px-4 py-3 text-xs text-mist-400">
                  <span>{page.title}</span>
                  <span>PDF P{page.pageNumber}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
