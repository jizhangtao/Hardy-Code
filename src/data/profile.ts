// profile 负责管理个人信息、首屏文案、经历、联系渠道和图片路径。
export const profile = {
  name: '冀章涛',
  nickname: 'Hardy',
  logoText: 'H.',
  identity: '视觉设计师 / AI 设计师 / 品牌设计师 / UIUX Designer',
  currentFocus: '多端产品体验设计、品牌视觉表达、AI 辅助设计与视觉内容生成',
  experienceLabel: '4 年 5 个月 UIUX 设计经验',
  email: 'a754663400@163.com',
  location: '上海，中国',
  hero: {
    headline: '以视觉设计连接品牌、产品与 AI 时代的体验表达。',
    description:
      '我是 Hardy，一名拥有 4 年 5 个月项目落地经验的 UIUX / 视觉设计师。长期参与 App、Web、小程序、品牌数字化与多端体验设计，擅长从需求理解、视觉风格探索、界面设计、设计规范输出到研发交付，推动设计方案高质量落地。',
    primaryCta: '查看精选作品',
    secondaryCta: '联系我',
    keywords: [
      'Visual Designer',
      'AI Designer',
      'Brand Designer',
      'UIUX Designer',
      'Multi-platform Experience',
      'Design System',
    ],
    backgroundImage: '/images/hero/hero-bg.jpg',
  },
  about: {
    title: '关于我',
    // statement 用于承接参考图的大字号作品集宣言。
    statement:
      '我关注设计落地与视觉表达，把产品目标、用户路径、品牌气质和 AI 生产力整合成可交付的体验系统。',
    paragraphs: [
      '我是一名关注设计落地与视觉表达的 UIUX / 视觉设计师，具备多个项目从需求理解、界面设计、设计规范输出、研发对接到上线交付的完整经验。',
      '我擅长从产品目标、用户路径和业务场景出发，完成界面体验优化、视觉风格设定、品牌数字化表达和多端设计落地。过往项目覆盖上汽大众、上汽奥迪、TokenHouse、硬件钱包官网、动效视频、AI 视觉内容等方向。',
      '同时，我持续关注 AI 在设计流程中的应用，包括灵感发散、风格验证、个性化视觉生成、AI 视频与设计提效，希望将传统 UIUX 设计能力与 AI 视觉生产能力结合，形成更高效、更有表现力的设计工作流。',
    ],
    portraitImage: '/images/avatar/avatar.jpg',
  },
  // 数据概览用于 About 区域，强调真实项目经验与交付能力。
  stats: [
    { value: '4Y+', label: 'UIUX 设计经验' },
    { value: '5+', label: '重点作品方向' },
    { value: '6', label: '完整交付能力' },
  ],
  facts: [
    '覆盖 App / Web / 小程序 / 官网 / 移动端 / 多端界面',
    '参与汽车品牌、区块链金融、硬件钱包、AI 视觉、动效视频等项目',
    '具备需求理解、视觉设计、设计规范、组件维护、研发对接、上线验收经验',
    '熟悉产品、设计、研发协作流程',
    '持续探索 AI 在视觉设计与内容生成中的应用',
  ],
  // 工作经历用于 About 模块，保持数据化管理，后续可扩展为时间线组件。
  experiences: [
    {
      period: '2022.10 - 至今',
      company: '上海桃扑咨询有限公司',
      title: 'UIUX 设计师',
      description:
        '主要负责上汽大众和上汽奥迪的 App、Web、小程序各端项目 UXUI 迭代。参与上汽大众超级 App 个人中心改版与官网首页 UI 改版，提升体验与品牌一致性。协助维护和优化项目组件库，完善组件样式、视觉规范及复用逻辑，提升设计一致性与团队协作效率。负责上汽奥迪 AUDI 品牌项目设计，配合产品完成需求理解、体验路径梳理与视觉风格探索，输出符合品牌定位的落地设计方案。负责走查验收及开发沟通，保障项目按时高质量上线。',
    },
    {
      period: '2021.11 - 2022.10',
      company: '上海市黑之白信息科技有限公司',
      title: 'UIUX 设计师',
      description:
        '主要负责 TokenHouse 项目移动端迭代优化，提出设计想法并完善设计规范。参与产品需求评审与交互方案讨论，协助把控产品整体视觉风格与体验方向。跟踪设计效果、测试走查，梳理问题并与开发对接，提出视觉交互优化方案。参与硬件钱包官网及动效设计、iTask 客户端设计、Hotdao 建模配图设计、CS 项目提案及视觉体验优化。',
    },
  ],
  cooperation: [
    '产品 UIUX 设计',
    '品牌视觉设计',
    'AI 视觉内容生成',
    '官网 / App / 小程序设计',
    '作品集与个人品牌视觉',
    '动效视频与视觉展示',
  ],
  contacts: [{ label: 'Email', value: 'a754663400@163.com', href: 'mailto:a754663400@163.com' }],
};
