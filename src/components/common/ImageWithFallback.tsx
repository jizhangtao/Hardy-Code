import { useState } from 'react';

type VisualTone = 'lime' | 'amber' | 'violet' | 'cyan' | 'silver';

interface ImageWithFallbackProps {
  src?: string;
  alt: string;
  tone?: VisualTone;
  label?: string;
  className?: string;
}

const toneClass: Record<VisualTone, string> = {
  lime: 'from-lime/30 via-white/8 to-transparent',
  amber: 'from-orange/35 via-white/8 to-transparent',
  violet: 'from-accent-violet/30 via-white/8 to-transparent',
  cyan: 'from-accent-cyan/24 via-white/8 to-transparent',
  silver: 'from-mist-100/22 via-white/8 to-transparent',
};

export function ImageWithFallback({
  src,
  alt,
  tone = 'lime',
  label,
  className = '',
}: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);
  const shouldShowFallback = !src || hasError;

  if (!shouldShowFallback) {
    return (
      <img
        src={src}
        alt={alt}
        className={`block h-full w-full object-cover ${className}`}
        loading="lazy"
        decoding="async"
        onError={() => setHasError(true)}
      />
    );
  }

  return (
    <div className={`relative isolate overflow-hidden bg-[#111] ${className}`} aria-label={alt}>
      <div className={`absolute inset-0 bg-gradient-to-br ${toneClass[tone]}`} />
      <div className="absolute inset-0 bg-surface-grid bg-[length:38px_38px] opacity-[0.18]" />
      <div className="orbital-lines absolute left-1/2 top-1/2 h-[150%] w-[150%] -translate-x-1/2 -translate-y-1/2 opacity-40" />
      <div className="absolute left-[12%] top-[16%] h-px w-[74%] rotate-[-18deg] bg-white/24" />
      <div className="absolute right-7 top-7 h-16 w-16 rounded-full border border-white/18" />
      <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-6 text-[11px] uppercase tracking-[0.22em] text-white/58">
        <span>{label ?? alt}</span>
        <span>Hardy</span>
      </div>
    </div>
  );
}
