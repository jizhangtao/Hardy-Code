interface SkillCardProps {
  title: string;
  keyword: string;
  description: string;
  index: number;
}

export function SkillCard({ title, keyword, description, index }: SkillCardProps) {
  return (
    <article
      // transitionDelay 让能力列表随滚动逐条显现，增强页面节奏但保持性能轻量。
      style={{ transitionDelay: `${Math.min(index, 5) * 70}ms` }}
      className="reveal-card reveal-up group border-t border-white/[0.12] py-7 transition duration-300 hover:border-lime/70"
    >
      <div className="grid gap-4 md:grid-cols-[0.2fr_0.8fr_1.6fr_0.45fr] md:items-start">
        <p className="text-xs uppercase tracking-[0.24em] text-mist-400">
          {String(index + 1).padStart(2, '0')}
        </p>
        <h3 className="text-lg font-semibold text-white">{title}</h3>
        <p className="max-w-3xl text-sm leading-7 text-mist-300">{description}</p>
        <p className="justify-self-start rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-[0.18em] text-mist-400 transition group-hover:border-lime/60 group-hover:text-lime md:justify-self-end">
          {keyword}
        </p>
      </div>
    </article>
  );
}
