import { lazy, Suspense, useCallback, useEffect, useRef, useState, type MouseEvent as ReactMouseEvent } from 'react';
import { useSiteLanguage } from '../../context/SiteLanguage';
import { editorialNav, editorialProjects, experiments, localizedWork, method, notes } from '../../data/editorialContent';
import { works } from '../../data/works';
import { profile } from '../../data/profile';
import type { WorkProject } from '../../types/work';
import { useAccessRequest } from '../access/AccessProvider';
import { BrandLoader } from '../common/BrandLoader';
import { ImageWithFallback } from '../common/ImageWithFallback';
import { WorkModal } from '../portfolio/WorkModal';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import './editorial-site.css';

const GridScan = lazy(() => import('./GridScan').then((module) => ({ default: module.GridScan })));

type Filter = 'all' | 'automotive' | 'product' | 'visual';
const filters: { id: Filter; zh: string; en: string }[] = [
  { id: 'all', zh: '全部', en: 'All' },
  { id: 'automotive', zh: '汽车数字化', en: 'Automotive' },
  { id: 'product', zh: '产品体验', en: 'Product' },
  { id: 'visual', zh: '视觉实验', en: 'Visual' },
];

function Mark({ className = '' }: { className?: string }) {
  return <span className={'hh-mark ' + className}>H<span>.</span></span>;
}

function SiteNav() {
  const { language, setLanguage, t } = useSiteLanguage();
  const { status, openAccessModal } = useAccessRequest();
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const closeMenu = () => setMenu(false);
  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 28);
      const sections = editorialNav.map((item) => document.getElementById(item.id));
      const current = sections.reduce<string>((result, section) => section && section.getBoundingClientRect().top <= 160 ? section.id : result, '');
      setActive(current);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, []);
  useEffect(() => {
    if (!menu) return;
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') setMenu(false); };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [menu]);

  const accessLabel = status === 'pending' ? t('审核中', 'In review') : status === 'approved' ? t('访问权限', 'Access status') : t('申请访问', 'Request access');
  return (
    <header className={'hh-header' + (scrolled ? ' is-scrolled' : '')}>
      <div className="hh-header-inner">
        <a href="#home" className="hh-brand" aria-label={t('Hello Hardy 首页', 'Hello Hardy home')} onClick={closeMenu}><Mark /> <span>Hello Hardy</span></a>
        <nav className="hh-desktop-nav" aria-label={t('主导航', 'Main navigation')}>
          {editorialNav.map((item) => <a key={item.id} href={'#' + item.id} className={active === item.id ? 'is-active' : ''} aria-current={active === item.id ? 'location' : undefined}>{item.label[language]}</a>)}
        </nav>
        <div className="hh-nav-actions">
          <div className="hh-language" aria-label={t('语言', 'Language')}>
            <button type="button" aria-pressed={language === 'zh'} aria-label="中文" onClick={() => setLanguage('zh')}>中</button>
            <span aria-hidden="true">/</span>
            <button type="button" aria-pressed={language === 'en'} aria-label="English" onClick={() => setLanguage('en')}>EN</button>
          </div>
          <button className="hh-nav-access" type="button" data-analytics-id="header-apply" data-analytics-label="申请访问" onClick={() => { closeMenu(); openAccessModal({ triggerId: 'header-apply', triggerLabel: t('顶部导航', 'Navigation') }); }}>{accessLabel}</button>
          <button className="hh-menu-toggle" type="button" aria-expanded={menu} aria-controls="hh-mobile-nav" aria-label={menu ? t('关闭菜单', 'Close menu') : t('打开菜单', 'Open menu')} onClick={() => setMenu((value) => !value)}><span /><span /></button>
        </div>
      </div>
      {menu && <nav id="hh-mobile-nav" className="hh-mobile-nav" aria-label={t('移动端导航', 'Mobile navigation')}>
        {editorialNav.map((item) => <a key={item.id} href={'#' + item.id} onClick={closeMenu}>{item.label[language]}</a>)}
        <button type="button" className="hh-button hh-primary" onClick={() => { closeMenu(); openAccessModal({ triggerId: 'header-apply', triggerLabel: t('顶部导航', 'Navigation') }); }}>{accessLabel}</button>
      </nav>}
    </header>
  );
}

function Hero() {
  const { t } = useSiteLanguage();
  const { openAccessModal } = useAccessRequest();
  const reducedMotion = useReducedMotion();
  const hero = useRef<HTMLElement>(null);
  const move = (event: ReactMouseEvent<HTMLElement>) => {
    if (reducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    hero.current?.style.setProperty('--hh-x', (event.clientX - rect.left) + 'px');
    hero.current?.style.setProperty('--hh-y', (event.clientY - rect.top) + 'px');
  };
  return (
    <section id="home" ref={hero} className="hh-hero hh-dark" onMouseMove={move}>
      <div className="hh-hero-grid" aria-hidden="true" />
      {!reducedMotion && <div className="hh-gridscan" aria-hidden="true"><Suspense fallback={null}>
        <GridScan sensitivity={0.35} lineThickness={1} linesColor="#353535" gridScale={0.11} scanColor="#CCFF00" scanOpacity={0.18} enablePost={false} className="hero-gridscan" />
      </Suspense></div>}
      <div className="hh-hero-light" aria-hidden="true" />
      <div className="hh-shell hh-hero-inner">
        <div className="hh-hero-intro">
          <div className="hh-hero-title"><h1 aria-label="Hardy Portfolio"><span>Hardy</span><span>Portfolio<span className="hh-period">.</span></span></h1></div>
          <div className="hh-hero-description">
            <div><p className="hh-hero-role">{t('高级 UI/UX 设计师 · AI 创意探索者', 'Senior UI/UX Designer · AI Explorer')}</p><p className="hh-hero-copy">{t('以设计连接品牌、产品与 AI。让想法成为真实、清晰、可落地的体验。', 'Connecting brands, products and AI through design. Turning ideas into clear, genuine experiences that can be delivered.')}</p></div>
            <div className="hh-hero-actions">
              <a href="#works" className="hh-button hh-primary" data-analytics-id="hero-works" data-analytics-label="查看精选作品">{t('查看精选作品', 'Explore selected work')}</a>
              <button className="hh-button hh-outline" type="button" data-analytics-id="hero-apply" data-analytics-label="申请访问" onClick={() => openAccessModal({ triggerId: 'hero-apply', triggerLabel: t('首屏申请访问', 'Hero access request') })}>{t('申请完整作品', 'Request full portfolio')}</button>
            </div>
          </div>
        </div>
        <div className="hh-hero-bottom"><span>UI/UX · Branding · AI</span><a href="#works">{t('向下探索', 'Scroll to explore')} <span className="hh-scroll-line" aria-hidden="true" /></a><span>{t('上海，中国', 'Shanghai, China')}</span></div>
      </div>
    </section>
  );
}

function SectionHeading({ title, text, label }: { title: string; text?: string; label?: string }) {
  return <div className="hh-section-heading"><div>{label && <p className="hh-section-label">{label}</p>}<h2>{title}</h2></div>{text && <p>{text}</p>}</div>;
}

function WorkSection() {
  const { language, t } = useSiteLanguage();
  const { requestAccess } = useAccessRequest();
  const [filter, setFilter] = useState<Filter>('all');
  const [selected, setSelected] = useState<WorkProject | null>(null);
  const [checking, setChecking] = useState<string | null>(null);
  const close = useCallback(() => setSelected(null), []);
  const visible = [...works].sort((a, b) => a.sortOrder - b.sortOrder).filter((work) => filter === 'all' || editorialProjects[work.id]?.group === filter);
  const open = async (work: WorkProject) => {
    if (work.accessRequired === false) { setSelected(work); return; }
    setChecking(work.id);
    try {
      await requestAccess({ triggerId: 'work-' + work.id, triggerLabel: t('查看完整案例：', 'View full case: ') + (editorialProjects[work.id]?.title[language] || work.title), onApproved: () => setSelected(work) });
    } finally { setChecking(null); }
  };
  return (
    <section id="works" className="hh-section hh-light">
      <div className="hh-shell">
        <SectionHeading label={t('作品集', 'Portfolio')} title={t('精选作品', 'Selected Work')} text={t('以真实项目为起点，从品牌 0–1 到成熟产品迭代，持续探索设计的落地价值。', 'Real projects, from building brands from zero to evolving established products.')} />
        <div className="hh-work-toolbar">
          <div className="hh-filter" role="group" aria-label={t('筛选作品', 'Filter work')}>
            {filters.map((item) => <button key={item.id} type="button" aria-pressed={filter === item.id} onClick={() => setFilter(item.id)}>{item[language]}</button>)}
          </div>
          <span aria-live="polite">{visible.length} {t('个项目', 'projects')}</span>
        </div>
        <div className="hh-work-grid">
          {visible.map((work, index) => {
            const data = editorialProjects[work.id];
            const title = data?.title[language] || work.title;
            const category = data?.category[language] || work.category;
            return (
              <article key={work.id} className={'hh-work-card ' + (filter === 'all' && index === 0 ? 'hh-work-featured' : '')}>
                <button type="button" className="hh-work-image" aria-label={t('查看完整案例：', 'View full case: ') + title} onClick={() => void open(work)} disabled={checking !== null} data-analytics-id={'work-' + work.id} data-analytics-label={'查看作品：' + work.title}>
                  <ImageWithFallback src={work.coverImage} alt={title} label={category} tone={work.visualTone} />
                  <span className="hh-case-action">{checking === work.id ? t('正在检查权限…', 'Checking access…') : t('查看案例', 'View case')}</span>
                </button>
                <div className="hh-work-info"><div><p className="hh-work-category">{category}</p><h3>{title}</h3><p className="hh-work-description">{data?.description[language] || work.summary}</p></div><span className="hh-work-year">{work.year}</span></div>
              </article>
            );
          })}
        </div>
        <p className="hh-access-note">{t('公开展示为项目概览。完整案例通过访问申请查看。', 'Public previews are available here. Request access to view full case studies.')}</p>
      </div>
      {selected && <WorkModal work={localizedWork(selected, language)} onClose={close} />}
    </section>
  );
}

function About() {
  const { language, t } = useSiteLanguage();
  return (
    <section id="about" className="hh-section hh-about hh-light">
      <div className="hh-shell">
        <SectionHeading title={t('关于我', 'About me')} label="Hardy / 冀章涛" />
        <div className="hh-about-grid">
          <div className="hh-portrait hh-profile-signature" aria-label="Hello Hardy"><span className="hh-profile-name">Hello<br />Hardy<span>.</span></span><span className="hh-profile-caption">UI/UX · Branding · AI</span></div>
          <div className="hh-about-content">
            <h3>{t('让设计不止于好看，更能解决真实问题。', 'Design beyond aesthetics. Solve real problems.')}</h3>
            <p>{t('我是冀章涛（Hardy），高级 UI/UX 设计师，具备多端产品体验、品牌数字化和组件规范设计经验。参与过上汽奥迪、上汽大众、金融科技等项目的设计与研发交付。', 'I’m Hardy, a senior UI/UX designer with experience in multi-platform products, digital branding and component systems. My work spans SAIC AUDI, SAIC Volkswagen and fintech, from design to engineering delivery.')}</p>
            <p>{t('现在，我持续探索 AI Agent、设计工具与生成式视觉如何融入设计工作流，让设计师更高效地表达想法，同时保持对质量和体验的判断。', 'I’m exploring how AI agents, design tools and generative visuals can become part of the design workflow, improving expression without losing critical judgment or quality.')}</p>
            <div className="hh-about-facts"><div><strong>4+</strong><span>{t('年设计经验', 'Years of design')}</span></div><div><strong>0–1</strong><span>{t('品牌设计与落地', 'Brand building')}</span></div><div><strong>UI/UX</strong><span>{t('产品与视觉体验', 'Product & visual')}</span></div></div>
          </div>
        </div>
        <div id="capabilities" className="hh-method"><h3>{t('设计方法', 'How I work')}</h3><div>{method.map((item) => <article key={item.label.en}><h4>{item.label[language]}</h4><p>{item.body[language]}</p></article>)}</div></div>
        <details className="hh-experience"><summary>{t('工作经历', 'Work experience')}<span aria-hidden="true">+</span></summary>
          {profile.experiences.map((item, index) => <div className="hh-experience-row" key={item.period}><p>{index === 0 ? t('2022.10 – 至今', 'Oct 2022 – Present') : '2021.11 – 2022.10'}</p><div><h4>{language === 'zh' ? item.company : index === 0 ? 'Shanghai Taopu Consulting' : 'Shanghai Heizhibai Information Technology'}</h4><p>{t(item.title, 'UI/UX Designer')}</p><p>{language === 'zh' ? item.description : index === 0 ? 'SAIC Volkswagen and SAIC AUDI app, web and mini-program experience design, visual systems, implementation and design QA.' : 'TokenHouse mobile product design, visual guidelines, hardware wallet websites, motion and product iteration.'}</p></div></div>)}
        </details>
      </div>
    </section>
  );
}

function Experiments() {
  const { language, t } = useSiteLanguage();
  return <section id="experiments" className="hh-section hh-dark hh-lab">
    <div className="hh-shell">
      <SectionHeading title="AI Lab" label={t('实验室', 'Experiments')} text={t('在产品、工具与创意之间，不断尝试新的设计工作方式。', 'Exploring new ways of designing across products, tools and creative expression.')} />
      <div className="hh-lab-grid">{experiments.map((item, index) => <details className="hh-experiment" key={item.title.en}>
        <summary>
          <div className={'hh-lab-visual hh-lab-visual-' + index} aria-hidden="true"><span /><span /><span /><span /></div>
          <div className="hh-experiment-content"><p>{item.discipline}</p><h3>{item.title[language]}</h3><p>{item.body[language]}</p><span className="hh-expand">{t('了解探索方向', 'Explore the direction')} <b aria-hidden="true">+</b></span></div>
        </summary>
        <p className="hh-experiment-detail">{item.detail[language]}</p>
      </details>)}</div>
    </div>
  </section>;
}

function Thoughts() {
  const { language, t } = useSiteLanguage();
  return <section id="thoughts" className="hh-section hh-light hh-thoughts">
    <div className="hh-shell">
      <SectionHeading title={t('设计思考', 'Notes & thoughts')} text={t('围绕设计、AI 与产品体验的工作笔记。', 'Working notes on design, AI and product experience.')} />
      <div className="hh-notes">{notes.map((item) => <details key={item.title.en}><summary><span>{item.tag[language]}</span><h3>{item.title[language]}</h3><span className="hh-note-expand" aria-hidden="true">+</span></summary><p>{item.body[language]}</p></details>)}</div>
    </div>
  </section>;
}

function Contact() {
  const { t } = useSiteLanguage();
  const { requestAccess } = useAccessRequest();
  const [checking, setChecking] = useState(false);
  const requestResume = async () => {
    setChecking(true);
    try { await requestAccess({ triggerId: 'download-resume', triggerLabel: t('申请简历', 'Request résumé'), onApproved: () => { window.location.href = 'mailto:' + profile.email + '?subject=' + encodeURIComponent(t('Hello Hardy - 简历请求', 'Hello Hardy - Résumé request')); } }); }
    finally { setChecking(false); }
  };
  return <footer id="contact" className="hh-section hh-dark hh-contact">
    <div className="hh-shell">
      <p className="hh-section-label">{t('联系我', 'Contact')}</p>
      <h2>Let’s<br />connect<span>.</span></h2>
      <div className="hh-contact-content"><p>{t('期待与对产品设计、品牌数字化、AI 创意有共同热情的人交流与合作。', 'Open to conversations and collaborations in product design, digital branding and AI creativity.')}</p><a href={'mailto:' + profile.email} data-analytics-id="contact-email" data-analytics-label="联系我">{profile.email}</a></div>
      <button className="hh-button hh-outline" type="button" disabled={checking} onClick={() => void requestResume()} data-analytics-id="download-resume" data-analytics-label="申请简历">{checking ? t('处理中…', 'Checking…') : t('申请简历', 'Request résumé')}</button>
      <div className="hh-footer"><a href="#home" className="hh-brand"><Mark /> Hello Hardy</a><span>© {new Date().getFullYear()} Hardy</span><a href="#home">{t('返回顶部', 'Back to top')}</a></div>
    </div>
  </footer>;
}

export function EditorialSite() {
  const { t } = useSiteLanguage();
  return <div className="hh">
    <BrandLoader />
    <a className="hh-skip" href="#works">{t('跳转到内容', 'Skip to content')}</a>
    <SiteNav />
    <main><Hero /><WorkSection /><About /><Experiments /><Thoughts /></main>
    <Contact />
  </div>;
}
