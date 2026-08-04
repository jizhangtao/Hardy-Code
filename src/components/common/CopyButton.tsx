import { useState } from 'react';
import { useToast } from '../../hooks/useToast';

interface CopyButtonProps {
  value: string;
  label?: string;
}

export function CopyButton({ value, label = '复制' }: CopyButtonProps) {
  const [isCopying, setIsCopying] = useState(false);
  const { showToast } = useToast();

  const handleCopy = async () => {
    setIsCopying(true);

    try {
      await navigator.clipboard.writeText(value);
      showToast('复制成功。', 'success');
    } catch {
      showToast('复制失败，请手动复制。', 'error');
    } finally {
      setIsCopying(false);
    }
  };

  return (
    <button
      type="button"
      disabled={isCopying}
      className="min-h-11 border border-white/[0.14] px-4 text-xs font-semibold uppercase tracking-[0.18em] text-mist-200 transition hover:border-lime/60 hover:text-lime disabled:cursor-not-allowed disabled:opacity-60"
      onClick={handleCopy}
    >
      {isCopying ? '复制中...' : label}
    </button>
  );
}
