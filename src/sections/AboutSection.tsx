import { ImageWithFallback } from '../components/common/ImageWithFallback';
import { SectionTitle } from '../components/common/SectionTitle';
import { profile } from '../data/profile';

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative scroll-mt-20 overflow-hidden border-b border-white/[0.08] pb-28 pt-20 sm:pb-40 sm:pt-24"
    >
      <div className="absolute right-[-4rem] top-20 text-8xl font-black uppercase leading-none text-white/[0.035] sm:text-[11rem] lg:text-[15rem]">
        Hardy
      </div>
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionTitle
          eyebrow="About Hardy"
          title="个人介绍"
          intro="从这里开始进入 Hardy 的个人 IP 内容：身份定位、项目经历、设计方法和后续作品展示都会围绕真实履历组织。"
        />

        <div className="reveal-up grid gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-end">
          <div>
            <p className="text-5xl font-black uppercase leading-[0.86] text-white sm:text-7xl lg:text-8xl">
              {profile.name}
              <span className="block text-mist-400">Hardy</span>
              <span className="block text-lime">UIUX / AI</span>
              <span className="block">Designer</span>
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {profile.cooperation.slice(0, 4).map((item) => (
                <span key={item} className="border border-white/[0.10] px-3 py-2 text-xs text-mist-300">
                  {item}
                </span>
              ))}
            </div>
          </div>
          <div className="border-y border-white/[0.10] py-7">
            <p className="text-lg leading-9 text-white">{profile.about.statement}</p>
            <p className="mt-5 text-sm leading-7 text-mist-400">{profile.currentFocus}</p>
          </div>
        </div>

        <div className="mt-12 grid gap-10 border-t border-white/[0.10] pt-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div className="reveal-up grid gap-5 lg:sticky lg:top-24">
            <div className="relative min-h-[420px] overflow-hidden border border-white/[0.10] bg-white/[0.03]">
              <div className="absolute left-6 top-6 z-10 rounded-full border border-lime/60 px-4 py-2 text-xs uppercase tracking-[0.22em] text-lime">
                {profile.experienceLabel}
              </div>
              <ImageWithFallback
                src={profile.about.portraitImage}
                alt={`${profile.name} 头像`}
                tone="silver"
                label={`${profile.name} / ${profile.nickname}`}
                className="h-full min-h-[420px]"
              />
            </div>
            <div className="grid grid-cols-3 border-y border-white/[0.10] py-5">
              {profile.stats.map((stat) => (
                <div key={stat.label} className="px-3 first:pl-0 last:pr-0">
                  <p className="text-4xl font-black text-white sm:text-5xl">{stat.value}</p>
                  <p className="mt-2 text-xs leading-5 text-mist-400">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="reveal-up grid gap-10">
            <div className="grid gap-5">
              {profile.about.paragraphs.map((paragraph) => (
                <p key={paragraph} className="max-w-3xl text-base leading-8 text-mist-300">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="grid gap-3 border-y border-white/[0.10] py-6">
              {profile.facts.map((fact) => (
                <p key={fact} className="text-sm leading-7 text-mist-300">
                  <span className="mr-3 text-lime">•</span>
                  {fact}
                </p>
              ))}
            </div>

            <div className="border border-white/[0.10] bg-white/[0.025] p-5 sm:p-6">
              <p className="text-xs uppercase tracking-[0.26em] text-lime">Experience</p>
              <div className="mt-5 grid gap-5">
                {profile.experiences.map((item, index) => (
                  <article
                    key={`${item.period}-${item.company}`}
                    // transitionDelay 让工作经历逐条从下向上显现，形成简历内容阅读节奏。
                    style={{ transitionDelay: `${index * 70}ms` }}
                    className="reveal-up border-t border-white/[0.08] pt-5"
                  >
                    <p className="text-xs uppercase tracking-[0.18em] text-mist-400">{item.period}</p>
                    <h3 className="mt-2 text-lg font-semibold text-white">
                      {item.company} / {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-mist-300">{item.description}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
