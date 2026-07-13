import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { ArrowIcon } from './ArrowIcon';

interface ButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost' | 'circle';
}

export function Button({ children, variant = 'primary', className = '', ...props }: ButtonProps) {
  const variantClass = {
    primary:
      'border border-lime/80 bg-lime text-ink-950 shadow-[0_0_40px_rgba(204,255,0,0.18)] hover:bg-white hover:border-white',
    secondary:
      'border border-white/20 bg-white/[0.03] text-mist-100 hover:border-lime/70 hover:text-lime',
    ghost: 'text-mist-200 hover:text-lime',
    circle:
      'h-24 w-24 rounded-full border border-white/18 bg-white/[0.03] text-center text-[11px] uppercase tracking-[0.16em] text-mist-200 hover:border-lime hover:text-lime',
  }[variant];

  return (
    <a
      className={`group inline-flex min-h-12 items-center justify-center gap-3 px-6 text-sm font-semibold transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime ${variantClass} ${className}`}
      {...props}
    >
      <span>{children}</span>
      {variant !== 'circle' && (
        <ArrowIcon className="h-4 w-4 transition duration-300 group-hover:translate-x-1" />
      )}
    </a>
  );
}
