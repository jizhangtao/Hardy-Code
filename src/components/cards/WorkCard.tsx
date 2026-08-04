import { ArrowIcon } from '../common/ArrowIcon';
import { ImageWithFallback } from '../common/ImageWithFallback';
import type { WorkProject } from '../../types/work';
import { useAccessRequest } from '../access/AccessProvider';

interface WorkCardProps {
  work: WorkProject;
  index: number;
  size?: 'wide' | 'tall' | 'compact';
  onOpen: () => void;
}

export function WorkCard({ work, index, size = 'compact', onOpen }: WorkCardProps) {
  const { requestAccess, status } = useAccessRequest();
  // size 控制作品流的错落节奏，避免在 section 内写死重复布局。
  const layoutClass = {
    wide: 'lg:col-span-8',
    tall: 'lg:col-span-4 lg:translate-y-12',
    compact: 'lg:col-span-6',
  }[size];
  const mediaClass = size === 'tall' ? 'aspect-[0.84/1]' : 'aspect-[1.18/1] sm:aspect-[1.52/1]';
  const handleOpenRequest = () => {
    if (work.accessRequired === false) {
      onOpen();
      return;
    }

    requestAccess({
      triggerId: `work-${work.id}`,
      triggerLabel: `查看完整案例：${work.title}`,
      onApproved: onOpen,
    });
  };

  return (
    <article
      role="button"
      tabIndex={0}
      aria-label={`查看 ${work.title} 项目详情`}
      data-analytics-id={`work-${work.id}`}
      data-analytics-label={`查看作品：${work.title}`}
      onClick={handleOpenRequest}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          handleOpenRequest();
        }
      }}
      // transitionDelay 控制作品卡进入视口时的错峰出现节奏，不影响点击和键盘访问。
      style={{ transitionDelay: `${Math.min(index, 4) * 80}ms` }}
      className={`reveal-card reveal-up group relative overflow-hidden border border-white/[0.10] bg-white/[0.035] transition duration-300 hover:border-lime/45 hover:bg-white/[0.055] ${
        layoutClass
      } cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime`}
    >
      <div className={`relative overflow-hidden border-b border-white/[0.08] ${mediaClass}`}>
        <ImageWithFallback
          src={work.coverImage}
          alt={`${work.title} 项目封面`}
          tone={work.visualTone}
          label={work.category}
          className="h-full transition duration-700 group-hover:scale-[1.035]"
        />
        <div className="absolute left-4 top-4 border border-white/15 bg-black/40 px-3 py-1 text-xs uppercase tracking-[0.2em] text-white/75 backdrop-blur">
          {String(index + 1).padStart(2, '0')}
        </div>
        <div className="absolute right-4 top-4 max-w-[70%] truncate border border-lime/50 bg-black/40 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-lime backdrop-blur">
          {work.keywords[0]}
        </div>
      </div>

      <div className="p-5 sm:p-6 lg:p-7">
        <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.16em] text-lime">
          <span>{work.category}</span>
          <span className="h-px w-7 bg-lime/50" />
          <span>{work.year}</span>
        </div>

        <h3 className="mt-4 text-balance break-words text-3xl font-black uppercase leading-[0.96] text-white sm:text-4xl">
          {work.title}
        </h3>

        <p className="mt-5 text-sm leading-7 text-mist-300">{work.summary}</p>

        <div className="mt-6 flex items-center justify-between border-y border-white/[0.08] py-4 text-xs text-mist-300">
          <span>{work.role}</span>
          <span>{work.portfolioPages.length} PDF Pages</span>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {work.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="border border-white/[0.10] px-3 py-1 text-xs text-mist-300">
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-6 inline-flex items-center gap-3 text-sm font-semibold text-mist-200 transition group-hover:text-lime">
          <span>{status === 'pending' && work.accessRequired !== false ? '已提交申请，等待审核' : '查看完整案例'}</span>
          <ArrowIcon className="h-4 w-4 transition duration-300 group-hover:translate-x-1" />
        </div>
      </div>
    </article>
  );
}
