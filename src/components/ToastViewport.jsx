import { CheckCircle2, AlertCircle, X } from 'lucide-react';
import { useToast } from '../context/ToastContext';

export default function ToastViewport() {
  const { toasts, dismissToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed bottom-5 left-1/2 z-50 flex w-[92%] max-w-sm -translate-x-1/2 flex-col gap-2.5 sm:left-auto sm:right-6 sm:translate-x-0"
    >
      {toasts.map((toast) => {
        const isError = toast.type === 'error';
        return (
          <div
            key={toast.id}
            role="status"
            className="pointer-events-auto flex items-center gap-3 rounded-2xl border border-charcoal/10 bg-charcoal px-4 py-3 text-sm font-medium text-white shadow-card-hover animate-fade-up"
          >
            {isError ? (
              <AlertCircle className="h-5 w-5 shrink-0 text-brand-red" />
            ) : (
              <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
            )}
            <span className="flex-1">{toast.message}</span>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="rounded-full p-1 text-white/60 transition hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}

