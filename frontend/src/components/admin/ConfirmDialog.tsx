"use client";

import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/Button";

interface ConfirmDialogProps {
  title: string;
  text: string;
  /** Extra line for something the admin may not expect. */
  warning?: string;
  confirmLabel: string;
  /** True while the answer is being carried out. */
  busy?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

/** Asks before something is deleted. Show it only while the question is open. */
export function ConfirmDialog({ title, text, warning, confirmLabel, busy, onConfirm, onCancel }: ConfirmDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby="confirm-title"
      onCancel={(event) => {
        event.preventDefault();
        if (!busy) onCancel();
      }}
      className="m-auto w-[min(440px,calc(100vw-32px))] rounded-panel p-7 text-ink shadow-panel backdrop:bg-navy/60"
    >
      <h2 id="confirm-title" className="text-2xl">{title}</h2>
      <p className="mt-3 text-muted">{text}</p>
      {warning && <p className="mt-3 rounded-control bg-[#fff0e4] p-3.5 font-semibold text-navy">{warning}</p>}
      <div className="mt-6 flex flex-wrap justify-end gap-3">
        <Button variant="outline" onClick={onCancel} disabled={busy} autoFocus>
          Cancel
        </Button>
        <Button variant="danger" onClick={onConfirm} disabled={busy}>
          {confirmLabel}
        </Button>
      </div>
    </dialog>
  );
}
