import { lazy, Suspense } from 'react';
import { AccessRequiredButton } from '../components/access/AccessRequiredButton';
import { Button } from '../components/common/Button';
import { profile } from '../data/profile';

const GridScan = lazy(() =>
  import('../components/experience/GridScan').then((module) => ({
    default: module.GridScan,
  })),
);

export function HeroSection() {
  // 重复关键词用于首屏通栏无缝横向滚动。
  const marqueeKeywords = [
    ...profile.hero.keywords,
    ...profile.hero.keywords,
    ...profile.hero.keywords,
    ...profile.hero.keywords,
  ];

  return (
    <section
      id="home"
      className="relative isolate min-h-[132vh] scroll-mt-20 border-b border-white/[0.08]"
    >
      <div className="sticky top-0 min-h-screen overflow-hidden pt-16">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_46%,rgba(255,122,26,0.18),transparent_30%),radial-gradient(circle_at_25%_20%,rgba(255,211,106,0.06),transparent_22%),linear-gradient(140deg,#050505_0%,#0e0d0c_52%,#050505_100%)]" />
        <div className="absolute inset-0 bg-surface-grid bg-[length:78px_78px] opacity-[0.055]" />
        <div className="absolute inset-0 z-[1] opacity-85">
          <Suspense fallback={null}>
            <GridScan
              sensitivity={0.55}
              lineThickness={1}
              linesColor="#2F293A"
              gridScale={0.1}
              scanColor="#84CC16"
              scanOpacity={0.4}
              enablePost
              bloomIntensity={0.6}
              chromaticAberration={0.002}
              noiseIntensity={0.01}
              className="hero-gridscan"
            />
          </Suspense>
        </div>
        <div className="hero-light-field pointer-events-none absolute inset-0 z-[2]" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-48 bg-gradient-to-t from-ink-950 to-transparent" />

        <div className="relative z-10 mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-7xl flex-col justify-center px-5 pb-28 pt-14 sm:px-8 sm:pt-16 lg:px-10">
          <div className="grid flex-1 gap-10 lg:grid-cols-[1fr_0.72fr] lg:items-center">
            <div className="max-w-[64rem]">
              <h1
                className="hero-title text-6xl font-black uppercase leading-[0.82] text-white sm:text-8xl lg:text-[8.5rem] xl:text-[9.5rem]"
                aria-label="Hardy Portfolio"
              >
                <span className="block">Hardy</span>
                <span className="block">Portfolio</span>
              </h1>

              <div className="mt-8 grid max-w-4xl gap-6 border-y border-white/[0.10] py-6 text-sm text-mist-300 md:grid-cols-[0.8fr_1.2fr] md:items-center">
                <p className="text-base font-semibold text-white">Hardy 的作品集</p>
                <p className="leading-7">{profile.hero.headline}</p>
              </div>
            </div>

            <aside className="max-w-sm justify-self-start border-l border-white/[0.12] pl-5 lg:justify-self-end">
              <p className="text-xs uppercase tracking-[0.28em] text-orange">Visual / Product / Motion</p>
              <h2 className="mt-5 text-3xl font-black uppercase leading-none text-white">{profile.nickname}</h2>
              <p className="mt-5 text-sm leading-7 text-mist-300">{profile.identity}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col">
                <AccessRequiredButton
                  triggerId="hero-apply"
                  triggerLabel="首屏申请访问"
                  data-analytics-id="hero-apply"
                  data-analytics-label="申请访问"
                >
                  申请访问
                </AccessRequiredButton>
                <Button href="#works" variant="secondary" data-analytics-id="hero-works" data-analytics-label="查看精选作品">
                  {profile.hero.primaryCta}
                </Button>
              </div>
            </aside>
          </div>

        </div>

        <div className="hero-marquee-band absolute inset-x-0 bottom-5 z-10 overflow-hidden border-y border-white/[0.12] py-4 sm:bottom-6">
          <div className="hero-marquee flex w-max gap-10 text-xs uppercase tracking-[0.32em] text-mist-300">
            {marqueeKeywords.map((keyword, index) => (
              <span key={`${keyword}-${index}`} className="flex items-center gap-10 whitespace-nowrap">
                {keyword}
                <span className="h-1.5 w-1.5 rounded-full bg-orange shadow-[0_0_18px_rgba(255,122,26,0.75)]" />
              </span>
            ))}
          </div>
        </div>

        <a
          href="#about"
          className="absolute bottom-24 left-1/2 z-10 hidden -translate-x-1/2 text-xs uppercase tracking-[0.24em] text-mist-400 transition hover:text-white md:block"
        >
          Scroll to reveal
        </a>
      </div>
    </section>
  );
}
