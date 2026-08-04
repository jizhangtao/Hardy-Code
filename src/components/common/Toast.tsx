import { createContext, ReactNode, useCallback, useContext, useMemo, useState } from 'react';

export type ToastType = 'success' | 'error' | 'info' | 'warning';

interface ToastItem {
  id: number;
  type: ToastType;
  message: string;
}

interface ToastContextValue {
  showToast: (message: string, type?: ToastType) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

const toneClass: Record<ToastType, string> = {
  success: 'border-lime/45 text-lime shadow-[0_0_34px_rgba(204,255,0,0.12)]',
  error: 'border-orange/50 text-orange shadow-[0_0_34px_rgba(255,122,26,0.12)]',
  info: 'border-white/18 text-mist-100',
  warning: 'border-orange/45 text-mist-100',
};

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const showToast = useCallback((message: string, type: ToastType = 'info') => {
    const id = Date.now() + Math.random();
    setToasts((items) => [...items.slice(-2), { id, message, type }]);

    window.setTimeout(() => {
      setToasts((items) => items.filter((item) => item.id !== id));
    }, 3600);
  }, []);

  const value = useMemo(() => ({ showToast }), [showToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        className="fixed right-4 top-20 z-[95] grid w-[calc(100vw-2rem)] max-w-sm gap-3 sm:right-6 sm:top-24"
        aria-live="polite"
        aria-atomic="true"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`toast-enter border bg-[#080808]/92 px-4 py-3 text-sm leading-6 backdrop-blur-xl ${toneClass[toast.type]}`}
          >
            {toast.message}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error('useToast 必须在 ToastProvider 内使用。');
  }

  return context;
}
