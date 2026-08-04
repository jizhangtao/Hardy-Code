interface EmptyStateProps {
  title?: string;
  description?: string;
}

export function EmptyState({ title = '暂无内容', description = '内容整理中，请稍后查看。' }: EmptyStateProps) {
  return (
    <div className="border border-white/[0.10] bg-white/[0.035] p-6 text-center">
      <p className="text-base font-semibold text-white">{title}</p>
      <p className="mt-2 text-sm leading-6 text-mist-400">{description}</p>
    </div>
  );
}
