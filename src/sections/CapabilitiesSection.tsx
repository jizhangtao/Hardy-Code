import { SkillCard } from '../components/cards/SkillCard';
import { SectionTitle } from '../components/common/SectionTitle';
import { capabilityGroups, skillTags } from '../data/skills';

export function CapabilitiesSection() {
  return (
    <section id="capabilities" className="relative scroll-mt-20 overflow-hidden py-28 sm:py-40">
      <div className="absolute right-[-4rem] top-12 text-8xl font-black uppercase leading-none text-white/[0.035] sm:text-[11rem] lg:text-[15rem]">
        Method
      </div>
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionTitle
          eyebrow="Capabilities"
          title="能力方法"
          intro="用设计方法处理真实业务问题，用视觉系统承接长期表达，让产品、品牌、AI 工具和研发交付形成稳定链路。"
        />

        <div className="border-b border-white/[0.12]">
          {capabilityGroups.map((item, index) => (
            <SkillCard key={item.title} {...item} index={index} />
          ))}
        </div>

        <div className="reveal-up mt-10 flex flex-wrap gap-3">
          {skillTags.map((tag) => (
            <span key={tag} className="rounded-full border border-white/[0.10] bg-white/[0.03] px-4 py-2 text-sm text-mist-300">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
