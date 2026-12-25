"use client";

import { Headset, MessageCircle } from "lucide-react";
import dynamic from "next/dynamic";
import { useCallback, useRef, useState } from "react";
import { WHATSAPP_HELLO, whatsappUrl } from "@/lib/whatsapp";
import type { ChatData } from "./chat/engine";

// The chat is downloaded the first time a visitor opens it.
const ChatWindow = dynamic(() => import("./chat/ChatWindow"), { ssr: false });

const round =
  "relative flex size-[58px] items-center justify-center rounded-card text-white shadow-float transition-transform duration-[240ms] ease-brand hover:-translate-y-[3px] hover:scale-105 max-[480px]:size-[52px]";

export function FloatingButtons(data: ChatData) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [started, setStarted] = useState(false);
  const [open, setOpen] = useState(false);

  const close = useCallback(() => {
    setOpen(false);
    buttonRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <>
      <aside aria-label="Quick contact" className="fixed bottom-[18px] right-[18px] z-20 grid justify-items-end gap-3 max-[480px]:bottom-3 max-[480px]:right-3 max-[480px]:grid-flow-col">
        <a
          href={whatsappUrl(data.whatsapp, WHATSAPP_HELLO)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          title="Chat on WhatsApp"
          className={`${round} bg-[#0e7a3e]`}
        >
          <MessageCircle aria-hidden="true" strokeWidth={1.8} className="size-7" />
        </a>
        <button
          ref={buttonRef}
          type="button"
          aria-label="Open the VIRELTO assistant"
          aria-expanded={open}
          onClick={() => {
            setStarted(true);
            setOpen((now) => !now);
          }}
          className={`${round} bg-deep before:pointer-events-none before:absolute before:inset-0 before:animate-pulse-ring before:rounded-card before:shadow-[0_0_0_3px_var(--color-orange)]`}
        >
          <Headset aria-hidden="true" strokeWidth={1.8} className="size-7" />
        </button>
      </aside>
      {started && <ChatWindow data={data} open={open} onClose={close} />}
    </>
  );
}
