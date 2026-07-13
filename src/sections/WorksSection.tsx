import { useState } from 'react';
import { WorkCard } from '../components/cards/WorkCard';
import { SectionTitle } from '../components/common/SectionTitle';
import { WorkModal } from '../components/portfolio/WorkModal';
import { works } from '../data/works';
import type { WorkProject } from '../types/work';
import { sortWorks } from '../utils/sortWorks';

export function WorksSection() {
  const [selectedWork, setSelectedWork] = useState<WorkProject | null>(null);
  const sortedWorks = sortWorks(works);
  const layoutPattern = ['wide', 'tall', 'compact', 'compact', 'wide'] as const;
  const portfolioPageCount = sortedWorks.reduce((total, work) => total + work.portfolioPages.length, 0);

  return (
    <section id="works" className="relative scroll-mt-20 overflow-hidden pb-28 pt-20 sm:py-40">
      <div className="absolute left-[-4rem] top-24 text-8xl font-black uppercase leading-none text-white/[0.035] sm:text-[12rem] lg:text-[17rem]">
        Creative
      </div>
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionTitle
          eyebrow="Selected cases"
          title="精选作品"
          intro="精选作品已接入原作品集 PDF 页面。点击任意项目卡片，可在弹窗中查看对应项目的真实案例页与设计说明。"
        />
        <div className="reveal-up mb-8 grid gap-4 border-y border-white/[0.10] py-6 text-xs uppercase tracking-[0.18em] text-mist-400 sm:mb-12 sm:grid-cols-[1fr_1fr_1fr]">
          <span>{sortedWorks.length} Projects</span>
          <span>{portfolioPageCount} PDF Pages</span>
          <span>Click card to preview</span>
        </div>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {sortedWorks.map((work, index) => (
            <WorkCard
              key={work.id}
              work={work}
              index={index}
              size={layoutPattern[index % layoutPattern.length]}
              onOpen={() => setSelectedWork(work)}
            />
          ))}
        </div>
      </div>
      {selectedWork && <WorkModal work={selectedWork} onClose={() => setSelectedWork(null)} />}
    </section>
  );
}
