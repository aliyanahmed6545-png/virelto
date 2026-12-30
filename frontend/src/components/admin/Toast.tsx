"use client";

import { CircleCheck, TriangleAlert } from "lucide-react";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";

type ToastKind = "good" | "bad";

const ToastContext = createContext<(message: string, kind?: ToastKind) => void>(() => {});

/** Call the returned function to show a short message at the bottom of the screen. */
export const useToast = () => useContext(ToastContext);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [message, setMessage] = useState("");
  const [kind, setKind] = useState<ToastKind>("good");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const show = useCallback((text: string, how: ToastKind = "good") => {
    clearTimeout(timer.current);
    setMessage(text);
    setKind(how);
    // A problem stays longer, so there is time to read it.
    timer.current = setTimeout(() => setMessage(""), how === "bad" ? 12_000 : 5000);
  }, []);
  const Icon = kind === "bad" ? TriangleAlert : CircleCheck;

  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <ToastContext value={show}>
      {children}
      <div role="status" className="pointer-events-none fixed inset-x-4 bottom-5 z-50 flex justify-center">
        {message && (
          <p className="flex animate-item-in items-center gap-3 rounded-control bg-navy px-5 py-3 font-semibold text-white shadow-float">
            <Icon aria-hidden="true" className="size-5 shrink-0 text-orange" />
            {message}
          </p>
        )}
      </div>
    </ToastContext>
  );
}
