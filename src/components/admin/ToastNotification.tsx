import { useState, useEffect } from "react";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";
import { cn } from "@/lib/utils";

export type ToastType = "success" | "error" | "info";

export type ToastMessage = {
  id: string;
  type: ToastType;
  message: string;
};

let toastListeners = new Set<(toasts: ToastMessage[]) => void>();
let toastsStore: ToastMessage[] = [];

export function showToast(message: string, type: ToastType = "success") {
  const id = Math.random().toString(36).substring(2, 9);
  const newToast: ToastMessage = { id, type, message };
  toastsStore = [newToast, ...toastsStore.slice(0, 4)];
  toastListeners.forEach((l) => l(toastsStore));

  setTimeout(() => {
    removeToast(id);
  }, 4000);
}

export function removeToast(id: string) {
  toastsStore = toastsStore.filter((t) => t.id !== id);
  toastListeners.forEach((l) => l(toastsStore));
}

export function ToastContainer() {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    const listener = (newToasts: ToastMessage[]) => setToasts([...newToasts]);
    toastListeners.add(listener);
    return () => {
      toastListeners.delete(listener);
    };
  }, []);

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={cn(
            "pointer-events-auto flex items-center justify-between gap-3 rounded-xl border p-4 shadow-xl backdrop-blur-md transition-all duration-300 animate-in fade-in slide-in-from-bottom-4",
            t.type === "success" && "border-emerald-500/40 bg-emerald-950/90 text-emerald-100",
            t.type === "error" && "border-rose-500/40 bg-rose-950/90 text-rose-100",
            t.type === "info" && "border-amber-500/40 bg-amber-950/90 text-amber-100"
          )}
        >
          <div className="flex items-center gap-3">
            {t.type === "success" && <CheckCircle2 className="size-5 shrink-0 text-emerald-400" />}
            {t.type === "error" && <AlertCircle className="size-5 shrink-0 text-rose-400" />}
            {t.type === "info" && <Info className="size-5 shrink-0 text-amber-400" />}
            <span className="text-sm font-medium">{t.message}</span>
          </div>
          <button
            onClick={() => removeToast(t.id)}
            className="rounded-lg p-1 text-ivory/60 hover:bg-white/10 hover:text-ivory transition-colors"
          >
            <X className="size-4" />
          </button>
        </div>
      ))}
    </div>
  );
}
