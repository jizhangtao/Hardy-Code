import { ButtonHTMLAttributes, ReactNode, useState } from 'react';
import { ArrowIcon } from '../common/ArrowIcon';
import { useAccessRequest } from './AccessProvider';

interface AccessRequiredButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  triggerId: string;
  triggerLabel: string;
  children: ReactNode;
  onAllowed?: () => void;
  variant?: 'primary' | 'secondary' | 'inline';
  unavailable?: boolean;
}

export function AccessRequiredButton({
  triggerId,
  triggerLabel,
  children,
  onAllowed,
  variant = 'primary',
  unavailable = false,
  className = '',
  disabled,
  ...props
}: AccessRequiredButtonProps) {
  const [isChecking, setIsChecking] = useState(false);
  const { requestAccess, status } = useAccessRequest();

  const variantClass = {
    primary:
      'border-lime/80 bg-lime text-ink-950 shadow-[0_0_40px_rgba(204,255,0,0.18)] hover:border-white hover:bg-white',
    secondary: 'border-white/20 bg-white/[0.03] text-mist-100 hover:border-lime/70 hover:text-lime',
    inline: 'border-transparent bg-transparent px-0 text-mist-200 hover:text-lime',
  }[variant];

  const handleClick = async () => {
    if (unavailable) {
      await requestAccess({ triggerId, triggerLabel });
      return;
    }

    setIsChecking(true);
    await requestAccess({ triggerId, triggerLabel, onApproved: onAllowed });
    setIsChecking(false);
  };

  const label = status === 'pending' ? '已提交申请，等待审核' : children;

  return (
    <button
      type="button"
      disabled={disabled || isChecking}
      className={`group inline-flex min-h-12 items-center justify-center gap-3 border px-6 text-sm font-semibold transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime disabled:cursor-not-allowed disabled:opacity-60 ${variantClass} ${className}`}
      onClick={handleClick}
      {...props}
    >
      <span>{isChecking ? '处理中...' : label}</span>
      {variant !== 'inline' && (
        <ArrowIcon className="h-4 w-4 transition duration-300 group-hover:translate-x-1" />
      )}
    </button>
  );
}
