import { useState } from 'react';
import type { CSSProperties } from 'react';
import { useAccessRequest } from '../components/access/AccessProvider';
import { ImageWithFallback } from '../components/common/ImageWithFallback';
import { WorkModal } from '../components/portfolio/WorkModal';
import { works } from '../data/works';
import type { WorkProject } from '../types/work';
import { sortWorks } from '../utils/sortWorks';

export function WorksSection() {
  const [selectedWork, setSelectedWork] = useState<WorkProject | null>(null);
  const { requestAccess } = useAccessRequest();
  const sortedWorks = sortWorks(works);
  const coverAngles = [-1.8, 1.15, -0.95, 1.65, -1.25];
  const coverShifts = [-12, 9, 13, -10, 7];

  const handleOpenWork = (work: WorkProject) => {
    if (work.accessRequired === false) {
      setSelectedWork(work);
      return;
    }

    requestAccess({
      triggerId: `work-${work.id}`,
      triggerLabel: `查看完整案例：${work.title}`,
      onApproved: () => setSelectedWork(work),
    });
  };

  return (
    <section id="works" className="work-editorial relative scroll-mt-20 overflow-x-clip bg-[#060606] text-mist-100">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_72%_12%,rgba(255,122,26,0.12),transparent_30rem),radial-gradient(ellipse_at_18%_52%,rgba(204,255,0,0.055),transparent_28rem),linear-gradient(180deg,#060606_0%,#0d0d0b_48%,#060606_100%)]" />
      <div className="pointer-events-none absolute inset-0 bg-surface-grid bg-[length:86px_86px] opacity-[0.05]" />

      <div className="relative mx-auto max-w-7xl px-5 py-28 sm:px-8 sm:py-40 lg:px-10">
        <div className="work-editorial-top reveal-up mb-20 sm:mb-28">
          <h2 className="work-editorial-title text-[clamp(3.9rem,8.6vw,8.8rem)] font-black uppercase leading-[0.82] tracking-[-0.055em] text-white">
            Selected Work
          </h2>
        </div>

        <div className="work-editorial-list grid gap-24 sm:gap-32 lg:gap-40">
          {sortedWorks.map((work, index) => {
            const coverAngle = coverAngles[index % coverAngles.length];
            const coverShift = coverShifts[index % coverShifts.length];

            return (
              <article
                key={work.id}
                data-work-index={index}
                className="work-editorial-item reveal-up relative grid min-h-[86vh] content-center gap-8 py-4 sm:gap-10"
                // transitionDelay 让滚动展陈保持逐项浮现，不影响键盘访问和点击。
                style={{
                  transitionDelay: `${Math.min(index, 4) * 90}ms`,
                  '--work-rotate': `${coverAngle}deg`,
                  '--work-shift': `${coverShift}px`,
                } as CSSProperties}
              >
                <h3 className="relative z-10 inline-block max-w-full whitespace-nowrap text-left text-[clamp(2rem,7vw,5.8rem)] font-black uppercase leading-none tracking-[-0.045em] text-white sm:text-[clamp(3rem,5.3vw,6rem)]">
                  {work.title}
                </h3>

                <div className="relative z-10 mx-auto w-full max-w-[1040px]">
                  <div
                    role="button"
                    tabIndex={0}
                    aria-label={`查看 ${work.title} 完整案例`}
                    data-analytics-id={`work-${work.id}`}
                    data-analytics-label={`查看作品：${work.title}`}
                    onClick={() => handleOpenWork(work)}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        handleOpenWork(work);
                      }
                    }}
                    className="work-editorial-media group relative aspect-video cursor-pointer overflow-hidden bg-black shadow-[0_28px_90px_rgba(0,0,0,0.42)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime"
                  >
                    <ImageWithFallback
                      src={work.coverImage}
                      alt={`${work.title} 项目封面`}
                      tone={work.visualTone}
                      label={work.category}
                      className="h-full transition duration-700 group-hover:scale-[1.045]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/24 via-transparent to-transparent opacity-40 transition duration-300 group-hover:opacity-20" />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
      {selectedWork && <WorkModal work={selectedWork} onClose={() => setSelectedWork(null)} />}
    </section>
  );
}
