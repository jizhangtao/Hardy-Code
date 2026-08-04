import { AccessRequiredButton } from '../components/access/AccessRequiredButton';
import { Button } from '../components/common/Button';
import { Footer } from '../components/layout/Footer';
import { profile } from '../data/profile';

export function ContactSection() {
  return (
    <footer id="contact" className="relative scroll-mt-20 overflow-hidden border-t border-white/[0.08] bg-[#070707]">
      <div className="absolute inset-0 bg-surface-grid bg-[length:70px_70px] opacity-[0.10]" />
      <div className="absolute bottom-[-20rem] left-1/2 h-[38rem] w-[38rem] -translate-x-1/2 rounded-full bg-gradient-to-t from-orange via-lime to-transparent opacity-85 blur-sm" />

      <div className="relative mx-auto max-w-7xl px-5 py-28 sm:px-8 sm:py-40 lg:px-10">
        <div className="reveal-up mx-auto max-w-4xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-lime">Contact</p>
          <h2 className="mt-6 text-5xl font-black uppercase leading-[0.88] text-white sm:text-7xl lg:text-8xl">
            让设计从界面开始，但不止于界面。
          </h2>
          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-mist-300">
            如果你正在寻找一位能够同时理解产品体验、视觉表达、品牌调性和 AI 设计效率的设计师，欢迎联系我。我们可以一起把想法转化为更清晰、更高级、更有落地价值的视觉体验。
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href={`mailto:${profile.email}`} data-analytics-id="contact-email" data-analytics-label="联系我">
              联系 Hardy
            </Button>
            <AccessRequiredButton
              variant="secondary"
              triggerId="download-resume"
              triggerLabel="下载简历"
              data-analytics-id="download-resume"
              data-analytics-label="下载简历"
            >
              下载简历
            </AccessRequiredButton>
          </div>
        </div>

        <div className="reveal-up mt-16 grid gap-8 rounded-[28px] border border-white/[0.10] bg-black/35 p-6 backdrop-blur sm:p-8 lg:grid-cols-[1fr_0.8fr]">
          <div>
            <p className="text-sm text-mist-400">合作方向</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {profile.cooperation.map((item) => (
                <span key={item} className="rounded-full border border-white/[0.10] px-3 py-1.5 text-sm text-mist-200">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="grid gap-3">
            {profile.contacts.map((contact, index) => (
              <a
                key={contact.label}
                href={contact.href}
                // transitionDelay 控制联系入口逐条显现，保持收尾区域的层次感。
                style={{ transitionDelay: `${index * 70}ms` }}
                className="reveal-up flex justify-between gap-6 border-b border-white/[0.08] py-3 text-sm text-mist-300 transition hover:text-lime"
              >
                <span>{contact.label}</span>
                <span>{contact.value}</span>
              </a>
            ))}
          </div>
        </div>

        <Footer />
      </div>
    </footer>
  );
}
