interface ErrorStateProps {
  title?: string;
  description?: string;
}

export function ErrorState({ title = '操作失败', description = '请稍后重试。' }: ErrorStateProps) {
  return (
    <div className="border border-orange/45 bg-orange/[0.07] p-6 text-center">
      <p className="text-base font-semibold text-orange">{title}</p>
      <p className="mt-2 text-sm leading-6 text-mist-300">{description}</p>
    </div>
  );
}
