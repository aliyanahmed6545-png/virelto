"use client";

import { ArrowRight, X } from "lucide-react";
import { motion, MotionConfig } from "motion/react";
import { useEffect, useRef, useState, type SubmitEvent } from "react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Input } from "@/components/ui/Fields";
import { submitRequest } from "@/lib/actions/submit-request";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { ChatOptions } from "./ChatOptions";
import { read, run, startState, type ChatData, type Option, type Reply, type SaveStep } from "./engine";

interface Line {
  id: number;
  mine: boolean;
  text: string;
}

interface ChatWindowProps {
  data: ChatData;
  open: boolean;
  onClose: () => void;
}

export default function ChatWindow({ data, open, onClose }: ChatWindowProps) {
  const calm = useReducedMotion();
  const [first] = useState<Reply>(() => run({ type: "menu", text: data.texts.hello }, startState, data));
  const [state, setState] = useState(first.state);
  const [lines, setLines] = useState<Line[]>([{ id: 0, mine: false, text: first.text }]);
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState("");
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const openedAt = useRef(0);

  useEffect(() => {
    openedAt.current = Date.now();
    return () => clearTimeout(timer.current);
  }, []);

  useEffect(() => {
    if (open && window.matchMedia("(hover: hover)").matches) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [lines, typing]);

  /** Saves a finished request. The visitor reads "we have it" only when the server says so. */
  const save = async ({ request, saved, failed }: SaveStep): Promise<Reply> => {
    try {
      const result = await submitRequest({
        request: { kind: "chat", data: request },
        page: window.location.pathname,
        trap: "",
        filledInMs: Date.now() - openedAt.current,
      });
      return result === "saved" ? saved : failed;
    } catch {
      return failed;
    }
  };

  const answer = async (mine: string, next: Reply | SaveStep) => {
    setLines((all) => [...all, { id: all.length, mine: true, text: mine }]);
    setState((now) => ({ ...now, options: [] }));
    setTyping(true);
    const reply = "request" in next ? await save(next) : next;
    setState({ ...reply.state, options: [] });
    timer.current = setTimeout(
      () => {
        setTyping(false);
        setState(reply.state);
        setLines((all) => [...all, { id: all.length, mine: false, text: reply.text }]);
      },
      calm ? 0 : Math.min(1100, 350 + reply.text.length * 6),
    );
  };

  const choose = (option: Option) => {
    if (!option.action) return;
    answer(option.label, run(option.action, state, data));
    inputRef.current?.focus({ preventScroll: true });
  };

  const send = (event: SubmitEvent) => {
    event.preventDefault();
    const text = draft.trim();
    if (!text || typing) return;
    setDraft("");
    answer(text, read(text, state, data));
  };

  return (
    <MotionConfig reducedMotion="user">
      <motion.section
        id="chat-window"
        role="dialog"
        aria-label="VIRELTO assistant"
        inert={!open}
        initial={{ opacity: 0, scale: 0.85, y: 20 }}
        animate={open ? { opacity: 1, scale: 1, y: 0, visibility: "visible" } : { opacity: 0, scale: 0.85, y: 20, transitionEnd: { visibility: "hidden" } }}
        transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
        className="fixed bottom-[88px] right-[18px] z-50 flex h-[min(590px,calc(100dvh-110px))] w-[min(384px,calc(100vw-24px))] origin-bottom-right flex-col overflow-hidden rounded-3xl bg-white shadow-[0_30px_80px_#0b153066] max-[480px]:inset-0 max-[480px]:h-dvh max-[480px]:w-full max-[480px]:rounded-none"
      >
        <div className="flex items-center gap-3 bg-deep px-4 py-3.5 text-white">
          <BrandLogo src={data.logo} name="" shape="mark" className="h-[38px] w-[46px] rounded-[10px] bg-white p-1" />
          <div>
            <b>VIRELTO assistant</b>
            <small className="block text-[13.5px]">Automated replies</small>
          </div>
          <button type="button" aria-label="Close chat" onClick={onClose} className="ml-auto grid size-11 place-items-center rounded-[10px] bg-white/13 hover:bg-white/25">
            <X aria-hidden="true" className="size-5" />
          </button>
        </div>

        <div ref={logRef} className="flex flex-1 flex-col gap-[9px] overflow-auto bg-pale p-4">
          <div role="log" aria-live="polite" className="flex flex-col gap-[9px]">
            {lines.map((line) => (
              <p
                key={line.id}
                className={cn(
                  "max-w-[86%] animate-bubble whitespace-pre-line px-3.5 py-2.5 text-[15px] leading-normal [overflow-wrap:anywhere]",
                  line.mine ? "self-end rounded-[16px_16px_4px_16px] bg-deep text-white" : "self-start rounded-[16px_16px_16px_4px] bg-white",
                )}
              >
                <span className="sr-only">{line.mine ? "You: " : "Assistant: "}</span>
                {line.text}
              </p>
            ))}
          </div>
          {typing ? (
            <div aria-hidden="true" className="flex w-[58px] gap-[5px] rounded-[16px_16px_16px_4px] bg-white px-3.5 py-4">
              {[0, 1, 2].map((i) => (
                <i key={i} className="size-[7px] animate-typing rounded-full bg-deep" style={{ animationDelay: `${i * 0.15}s` }} />
              ))}
            </div>
          ) : (
            <ChatOptions options={state.options} onChoose={choose} onLeave={onClose} />
          )}
        </div>

        <form onSubmit={send} className="flex gap-2 p-3">
          <Input
            ref={inputRef}
            aria-label="Your message"
            placeholder="Type a message"
            autoComplete="off"
            maxLength={500}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
          />
          <button type="submit" aria-label="Send" className="grid w-[50px] shrink-0 place-items-center rounded-[11px] bg-orange text-navy hover:bg-orange-2">
            <ArrowRight aria-hidden="true" className="size-[22px]" />
          </button>
        </form>
      </motion.section>
    </MotionConfig>
  );
}
