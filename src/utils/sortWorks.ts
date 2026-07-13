import type { WorkProject } from '../types/work';

// 按精选状态和排序权重稳定输出作品列表，便于后续扩展筛选逻辑。
export function sortWorks(projects: WorkProject[]) {
  return [...projects].sort((a, b) => {
    if (a.featured !== b.featured) {
      return a.featured ? -1 : 1;
    }

    return a.sortOrder - b.sortOrder;
  });
}
