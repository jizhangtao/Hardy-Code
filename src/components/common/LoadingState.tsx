interface LoadingStateProps {
  label?: string;
}

export function LoadingState({ label = '加载中...' }: LoadingStateProps) {
  return (
    <div className="grid min-h-32 place-items-center border border-white/[0.10] bg-white/[0.035] p-6 text-sm text-mist-300">
      <span className="inline-flex items-center gap-3">
        <span className="h-2 w-2 animate-pulse rounded-full bg-lime shadow-[0_0_18px_rgba(204,255,0,0.65)]" />
        {label}
      </span>
    </div>
  );
}
