"use client";

import { AlertTriangle, CheckCircle2, Info, X } from "lucide-react";
import { useDevBoard } from "@/components/providers/devboard-provider";

const TONE_STYLES = {
  success: {
    border: "border-emerald-500/25",
    icon: <CheckCircle2 className="h-4 w-4 text-emerald-400" />,
  },
  info: {
    border: "border-indigo-500/25",
    icon: <Info className="h-4 w-4 text-indigo-400" />,
  },
  warning: {
    border: "border-amber-500/25",
    icon: <AlertTriangle className="h-4 w-4 text-amber-400" />,
  },
} as const;

export function ToastContainer() {
  const { toasts, dismissToast } = useDevBoard();

  if (toasts.length === 0) {
    return null;
  }

  return (
    <div
      aria-live="polite"
      aria-atomic="false"
      className="fixed right-4 bottom-4 z-[60] flex w-full max-w-xs flex-col gap-2 sm:right-6 sm:bottom-6"
    >
      {toasts.map((toast) => {
        const style = TONE_STYLES[toast.tone];
        return (
          <div
            key={toast.id}
            role="status"
            className={`flex items-center gap-2.5 rounded-xl border ${style.border} bg-[#16161b]/95 px-3.5 py-2.5 text-xs font-medium text-zinc-100 shadow-lg shadow-black/40 backdrop-blur-md`}
          >
            <span className="shrink-0">{style.icon}</span>
            <span className="flex-1 truncate">{toast.message}</span>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="rounded p-0.5 text-zinc-500 transition-colors hover:text-zinc-200"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
