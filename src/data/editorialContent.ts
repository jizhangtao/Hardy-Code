import type { WorkProject } from '../types/work';
import type { SiteLanguage } from '../context/SiteLanguage';

type Localized = { zh: string; en: string };
export const copy = (zh: string, en: string): Localized => ({ zh, en });

export const editorialNav = [
  { id: 'works', label: copy('精选作品', 'Work') },
  { id: 'about', label: copy('关于我', 'About') },
  { id: 'experiments', label: copy('AI 实验室', 'Lab') },
  { id: 'thoughts', label: copy('设计思考', 'Notes') },
  { id: 'contact', label: copy('联系', 'Contact') },
];

type ProjectCopy = {
  title: Localized; category: Localized; description: Localized;
  group: 'automotive' | 'product' | 'visual'; pages: string[];
};

export const editorialProjects: Record<string, ProjectCopy> = {
  'audi-brand-digital': {
    title: copy('上汽奥迪 AUDI', 'SAIC AUDI'),
    category: copy('品牌数字体验 · 0–1', 'Digital brand experience · 0–1'),
    description: copy('从品牌定位到多端数字体验，探索科技、豪华与年轻化的统一表达。参与 App、Web 与小程序设计落地。', 'From brand positioning to a coherent multi-platform experience, bringing technology, luxury and youthful expression together across app, web and mini programs.'),
    group: 'automotive', pages: ['Brand positioning','Digital design principles','User research','Competitive analysis','Design principles','Discover','Community','Store'],
  },
  'svw-app-personal-center': {
    title: copy('上汽大众超级 App', 'SAIC Volkswagen Super App'),
    category: copy('产品体验 · 迭代优化', 'Product experience · Iteration'),
    description: copy('聚焦个人中心及核心功能的使用体验，通过竞品分析、信息重组与组件优化推动成熟产品迭代。', 'Improving the personal center and key journeys with competitive analysis, information architecture and component refinement.'),
    group: 'automotive', pages: ['Super App overview','Style and guidelines','Competitive analysis','Personal center redesign','Store showcase','Interface showcase'],
  },
  'svw-official-website': {
    title: copy('上汽大众官网', 'SAIC Volkswagen Website'),
    category: copy('品牌官网 · 生而电动', 'Brand website · Born Electric'),
    description: copy('围绕官网首页、车型展示与“生而电动”主题，建立具有品牌辨识度的视觉表达与互动体验。', 'Shaping the homepage, vehicle showcases and Born Electric experience through distinctive visual design and interaction.'),
    group: 'automotive', pages: ['UI kit','Homepage concepts','Vehicle concept I','Vehicle concept II','Homepage showcase','Born Electric theme','Design guidelines','Competitive analysis','Visual direction','Born Electric homepage','Secondary pages','Page showcase'],
  },
  'tokenhouse-wallet': {
    title: copy('TokenHouse / 硬件钱包', 'TokenHouse / Hardware Wallet'),
    category: copy('金融科技 · 产品设计', 'Fintech · Product design'),
    description: copy('围绕数字资产、钱包与账户场景完善移动端信息结构、界面规范和硬件钱包官网的视觉体验。', 'Refining information architecture, interface guidelines and hardware wallet web experiences across digital asset and account journeys.'),
    group: 'product', pages: ['Project introduction','Design guidelines','Home','Wallet','Personal center','Interface showcase','Transition pages','Hardware wallet home','Security','Hardware showcase'],
  },
  'ai-visual-motion': {
    title: copy('AI 视觉与动效', 'AI Visual & Motion'),
    category: copy('创意实验 · 视觉表达', 'Creative exploration · Visual expression'),
    description: copy('结合 AI 图像、视频、动效及三维元素，探索从静态设计到动态品牌叙事的表达方式。', 'Exploring the transition from static design to dynamic brand storytelling through AI imagery, video, motion and 3D elements.'),
    group: 'visual', pages: ['AI imagery','AI video','Motion and video','3D elements'],
  },
};

export function localizedWork(work: WorkProject, language: SiteLanguage): WorkProject {
  const details = editorialProjects[work.id];
  if (!details || language === 'zh') return work;
  return {
    ...work,
    title: details.title.en,
    summary: details.description.en,
    role: work.id === 'ai-visual-motion' ? 'Visual / AI Designer' : 'UI/UX Designer',
    portfolioPages: work.portfolioPages.map((page, index) => ({ ...page, title: details.pages[index] || page.title })),
  };
}

export const method = [
  { label: copy('理解问题', 'Understand'), body: copy('明确业务目标、用户路径与关键约束，找到真正需要解决的问题。', 'Identify business goals, user journeys and constraints before defining the problem.') },
  { label: copy('建立系统', 'Build systems'), body: copy('用视觉层级、组件规范与品牌语言形成可复用的体验。', 'Translate hierarchy, components and brand language into a reusable experience.') },
  { label: copy('验证落地', 'Deliver & verify'), body: copy('从交互原型到研发对接、测试走查和上线验收，关注最终体验。', 'Connect interaction prototypes, engineering handoff, QA and release validation.') },
];

export const experiments = [
  { label: '01', title: copy('AI × 设计系统', 'AI × Design Systems'), body: copy('探索 AI Agent 与 Figma 协同，连接基础组件、规范与界面创作。', 'Exploring AI agents and Figma as a bridge between components, guidelines and interface creation.'), discipline: 'Figma / Agent', detail: copy('关键问题：如何让 AI 遵循已有设计系统，而不是每次从零生成？重点是设计语义、组件复用与结果验证。', 'The question: how can AI work within an existing design system rather than starting from scratch? The focus is design semantics, component reuse and verification.') },
  { label: '02', title: copy('AI × 产品原型', 'AI × Product Prototyping'), body: copy('研究从多张 UI 到交互叙事的工作流，面向更高效的原型表达。', 'Investigating workflows that turn multiple UI screens into interaction narratives.'), discipline: 'Workflow / Prototype', detail: copy('重点是页面关系、状态、弹层和路径的可控表达，以及生成后的二次修改闭环。', 'The focus is controllable screen relationships, states, overlays and journeys, followed by an editable result.') },
  { label: '03', title: copy('AI × 视觉叙事', 'AI × Visual Storytelling'), body: copy('把生成式影像、动态视觉和设计审美结合，探索新的创意表达。', 'Combining generative imagery, motion and visual design to explore new creative expression.'), discipline: 'Image / Video / Motion', detail: copy('关注画面真实感、镜头连续性与视觉一致性，不把生成结果本身当作设计终点。', 'Attention goes to realism, shot continuity and visual consistency; the generated output is not the end of the design process.') },
];

export const notes = [
  { title: copy('AI 时代，设计师真正值得积累的是什么？', 'What should designers build in the AI era?'), tag: copy('AI 与职业能力', 'AI & practice'), body: copy('工具的使用门槛持续降低，真正拉开差距的，是定义问题、建立判断标准、组织工作流，以及对最终结果负责的能力。与其追逐每一次新工具，不如沉淀可复用的方法。', 'As tools become easier to use, the differentiators are defining problems, establishing judgment criteria, orchestrating workflows and taking responsibility for outcomes. Reusable methods matter more than chasing every new tool.') },
  { title: copy('设计系统不只是组件库', 'A design system is more than a component library'), tag: copy('设计方法', 'Design methods'), body: copy('组件只是表层。设计系统还需要解决一致性、扩展性与协作效率：从原则、命名、状态到研发验证，最终让设计决策可以迁移到更多真实场景。', 'Components are only the surface. A system must solve consistency, scalability and collaboration, from principles and naming to states and engineering validation, so decisions transfer to real contexts.') },
  { title: copy('从生成结果走向完整体验', 'From generated outputs to complete experiences'), tag: copy('产品观察', 'Product observations'), body: copy('生成速度并不等于产品体验的提升。更值得探索的是输入的结构化、过程的可控性、结果的可编辑性与完整的状态闭环。', 'Faster generation alone does not improve a product experience. Structured inputs, controllable processes, editable outputs and complete state feedback are the important opportunities.') },
];
