import { useEffect, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

type LoaderState = 'loading' | 'ready' | 'hidden';

const sessionKey = 'hardy.brand-loader.seen';

export function BrandLoader() {
  const [state, setState] = useState<LoaderState>('loading');
  const isReducedMotion = useReducedMotion();

  useEffect(() => {
    const hasSeenLoader = window.sessionStorage.getItem(sessionKey) === 'true';
    const readyDelay = hasSeenLoader || isReducedMotion ? 260 : 1550;
    const hiddenDelay = hasSeenLoader || isReducedMotion ? 520 : 2050;

    const readyTimer = window.setTimeout(() => setState('ready'), readyDelay);
    const hiddenTimer = window.setTimeout(() => {
      window.sessionStorage.setItem(sessionKey, 'true');
      setState('hidden');
    }, hiddenDelay);
    const safetyTimer = window.setTimeout(() => setState('hidden'), 3000);

    return () => {
      window.clearTimeout(readyTimer);
      window.clearTimeout(hiddenTimer);
      window.clearTimeout(safetyTimer);
    };
  }, [isReducedMotion]);

  if (state === 'hidden') {
    return null;
  }

  return (
    <div
      className={`brand-loader fixed inset-0 z-[100] grid place-items-center bg-[#050505] transition-opacity duration-500 ${
        state === 'ready' ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
      role="status"
      aria-label="Hardy Portfolio 正在进入"
    >
      <div className="relative grid w-[min(76vw,480px)] gap-6 text-center">
        <h1 className="text-[clamp(2.8rem,7vw,5.8rem)] font-black uppercase leading-[0.86] tracking-[-0.055em] text-white">
          Hardy Portfolio
        </h1>
        <div className="h-px overflow-hidden bg-white/[0.14]">
          <div className="brand-loader__progress h-full bg-gradient-to-r from-orange via-lime to-white" />
        </div>
      </div>
    </div>
  );
}
