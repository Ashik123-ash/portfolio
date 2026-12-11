import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';

const ToastContext = createContext(() => {});

// eslint-disable-next-line react-refresh/only-export-components
export function useToast() {
  return useContext(ToastContext);
}

const iconMap = {
  success: CheckCircle2,
  error: AlertCircle,
  info: Info,
};

const toneMap = {
  success: 'text-emerald-300 border-emerald-400/25',
  error: 'text-rose-300 border-rose-400/25',
  info: 'text-blue-300 border-blue-400/25',
};

export default function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);
  const timerRef = useRef(null);

  const dismiss = useCallback(() => {
    window.clearTimeout(timerRef.current);
    setToast(null);
  }, []);

  const notify = useCallback((message, type = 'info') => {
    window.clearTimeout(timerRef.current);
    setToast({ id: Date.now(), message, type });
    timerRef.current = window.setTimeout(() => setToast(null), 5200);
  }, []);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const Icon = toast ? iconMap[toast.type] || Info : Info;

  return (
    <ToastContext.Provider value={notify}>
      {children}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="pointer-events-none fixed inset-x-4 bottom-5 z-[90] flex justify-center sm:inset-x-auto sm:right-6 sm:justify-end"
      >
        {toast && (
          <div
            key={toast.id}
            className={`toast-enter pointer-events-auto flex w-full max-w-md items-start gap-3 rounded-2xl border bg-[#0a1020]/95 p-4 text-sm text-slate-200 shadow-2xl backdrop-blur-xl ${
              toneMap[toast.type] || toneMap.info
            }`}
            role="status"
          >
            <Icon className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <p className="flex-1 leading-relaxed">{toast.message}</p>
            <button
              type="button"
              onClick={dismiss}
              className="-m-1 rounded-lg p-1 text-slate-500 transition-colors hover:text-white"
              aria-label="Dismiss notification"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </ToastContext.Provider>
  );
}
