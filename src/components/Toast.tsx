import { CheckCircle2 } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 right-6 z-50 flex max-w-sm items-center gap-3 rounded-xl border border-slate-700 bg-slate-900 px-5 py-3.5 text-sm font-medium text-white shadow-xl"
    >
      <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
}
