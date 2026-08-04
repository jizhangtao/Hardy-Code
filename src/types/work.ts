// 作品分类用于后续筛选、详情页路由和内容统计。
export type WorkCategory =
  | '汽车品牌数字体验'
  | 'App / 移动端设计'
  | 'Web / 官网设计'
  | '金融科技产品设计'
  | 'AI 视觉与动效设计';

export interface WorkPortfolioPage {
  // pageNumber 对应原始 PDF 页码，便于后续回源核对和替换图片。
  pageNumber: number;
  // image 是公开展示用的压缩页面图，统一放在 public/images/portfolio。
  image: string;
  // title 用于弹窗页码导航和图片 alt，不直接从图片内 OCR。
  title: string;
}

export interface WorkProject {
  // 唯一标识用于排序、详情页路由和 React 列表 key。
  id: string;
  // slug 用于后续详情页路由和权限保护，不直接依赖中文标题。
  slug?: string;
  // 作品标题展示在作品卡首屏位置。
  title: string;
  category: WorkCategory;
  year: string;
  // role 描述你在项目中的职责，不等同于岗位名称。
  role: string;
  // keywords 用于作品卡和后续筛选，表达项目业务语境。
  keywords: string[];
  summary: string;
  // shortDescription / publicHighlights 是公开概览字段，未授权用户可以浏览。
  shortDescription?: string;
  publicHighlights?: string[];
  // goals 用于展示项目目标，后续详情页可继续扩展为完整案例结构。
  goals: string[];
  highlights: string[];
  tools: string[];
  tags: string[];
  // 图片路径统一写 public 下的绝对路径，例如 /images/works/project-01/cover.jpg。
  coverImage: string;
  cover?: string;
  detailImages: string[];
  // portfolioPages 绑定从作品集 PDF 导出的真实案例页面。
  portfolioPages: WorkPortfolioPage[];
  featured: boolean;
  // 数字越小越靠前，方便后续不改数组位置也能调排序。
  sortOrder: number;
  order?: number;
  projectUrl?: string;
  // accessRequired 标记该作品的完整详情是否需要通过申请访问。
  accessRequired?: boolean;
  fullOverview?: string;
  challenge?: string;
  process?: string;
  solution?: string;
  outcome?: string;
  gallery?: string[];
  sensitiveImages?: string[];
  downloadableFiles?: string[];
  // 占位视觉色调用于图片缺失时生成高级暗色视觉。
  visualTone: 'lime' | 'amber' | 'violet' | 'cyan' | 'silver';
}
