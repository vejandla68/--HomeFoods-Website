import React from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

export function ToastNotification() {
  const { toast, openDrawer, dismissToast } = useCart();

  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 left-1/2 -translate-x-1/2 sm:left-6 sm:translate-x-0 sm:bottom-6 z-40 w-[calc(100%-2rem)] max-w-sm rounded-2xl bg-forest-950 border border-gold-400/40 px-4 py-3 text-cream-50 shadow-elevated flex items-center gap-3 animate-fade-up"
    >
      <CheckCircle2 className="h-5 w-5 shrink-0 text-gold-300" aria-hidden="true" />
      <p className="flex-1 text-xs leading-snug text-cream-100">{toast.message}</p>
      <button
        type="button"
        onClick={() => {
          dismissToast();
          openDrawer();
        }}
        className="shrink-0 rounded-full bg-gold-400 px-3 py-1 text-[11px] font-semibold text-forest-950 hover:bg-gold-300 transition-colors"
      >
        View
      </button>
      <button
        type="button"
        onClick={dismissToast}
        aria-label="Dismiss notification"
        className="shrink-0 text-cream-200/70 hover:text-cream-50"
      >
        <X className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}
