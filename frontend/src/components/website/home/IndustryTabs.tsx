"use client";

import { UserRound } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { SoundWave } from "@/components/ui/SoundWave";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import type { Message } from "@/types/content";
import { Bubbles } from "../Bubbles";

interface IndustryTab {
  slug: string;
  name: string;
  callTitle: string;
  description: string;
  messages: Message[];
  product: string;
  productName: string;
}

/** "Debt collection" becomes "debt collection", but "BPO" stays as it is. */
const inText = (name: string) => (name === name.toUpperCase() ? name : name.toLowerCase());

export function IndustryTabs({ industries }: { industries: IndustryTab[] }) {
  const calm = useReducedMotion();
  const listRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [shown, setShown] = useState(industries[0].messages.length);
  const current = industries[index];
  const total = current.messages.length;

  // Messages appear one by one after a tab is chosen.
  useEffect(() => {
    if (shown >= total) return;
    const timer = setTimeout(() => setShown((n) => n + 1), 1100);
    return () => clearTimeout(timer);
  }, [shown, total, index]);

  const choose = (next: number, focus = false) => {
    setIndex(next);
    setShown(calm ? industries[next].messages.length : 1);
    const list = listRef.current;
    const tab = list?.children[next] as HTMLElement | undefined;
    if (focus) tab?.focus({ preventScroll: list!.scrollWidth > list!.clientWidth });
    if (list && tab && list.scrollWidth > list.clientWidth) {
      list.scrollTo({ left: tab.offsetLeft - list.offsetLeft - 40, behavior: calm ? "auto" : "smooth" });
    }
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const last = industries.length - 1;
    const next = {
      ArrowDown: index === last ? 0 : index + 1,
      ArrowRight: index === last ? 0 : index + 1,
      ArrowUp: index === 0 ? last : index - 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    choose(next, true);
  };

  return (
    <div className="grid grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-[clamp(24px,5vw,80px)] max-[900px]:grid-cols-1">
      <div
        ref={listRef}
        role="tablist"
        aria-label="Industries"
        onKeyDown={onKeyDown}
        className="grid content-start max-[900px]:-mx-[18px] max-[900px]:flex max-[900px]:gap-2 max-[900px]:overflow-x-auto max-[900px]:px-[18px] max-[900px]:py-1.5 max-[900px]:[scrollbar-width:none]"
      >
        {industries.map((item, i) => (
          <button
            key={item.slug}
            id={`industry-tab-${item.slug}`}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-controls="industry-panel"
            tabIndex={i === index ? 0 : -1}
            onClick={() => choose(i)}
            className={cn(
              "flex min-h-[54px] items-center justify-between border-b-2 px-1.5 text-left text-[clamp(20px,2vw,25px)] font-bold transition-[padding] duration-300 ease-brand hover:pl-3.5 focus-visible:outline-navy",
              "after:size-3 after:rounded-full after:bg-navy after:transition-transform after:duration-300 after:ease-brand",
              "max-[900px]:min-h-[46px] max-[900px]:shrink-0 max-[900px]:rounded-[10px] max-[900px]:border-0 max-[900px]:px-[18px] max-[900px]:text-base max-[900px]:after:hidden max-[900px]:hover:pl-[18px]",
              i === index
                ? "border-navy pl-3.5 max-[900px]:bg-navy max-[900px]:text-white"
                : "border-navy/20 after:scale-0 max-[900px]:bg-navy/11",
            )}
          >
            {item.name}
          </button>
        ))}
      </div>

      <div
        id="industry-panel"
        role="tabpanel"
        aria-labelledby={`industry-tab-${current.slug}`}
        className="sticky top-[110px] flex min-h-[500px] flex-col gap-3.5 self-start rounded-panel bg-white p-[clamp(18px,2.4vw,32px)] text-ink shadow-[0_30px_60px_-24px_#7a350088] max-[900px]:static max-[900px]:min-h-[540px]"
      >
        <div className="flex items-center gap-3.5 border-b-2 border-line pb-4">
          <span className="grid size-12 shrink-0 place-items-center rounded-full bg-deep text-white">
            <UserRound aria-hidden="true" strokeWidth={1.8} />
          </span>
          <div>
            <h3 className="text-base leading-relaxed">{current.callTitle}</h3>
            <small className="block text-sm text-muted">Sample call, {inText(current.name)}</small>
          </div>
          <SoundWave bars={6} className="ml-auto" />
        </div>
        <div aria-live="polite" className="flex-1">
          <Bubbles key={current.slug} messages={current.messages.slice(0, shown)} />
        </div>
        <p>
          {current.description}{" "}
          <Link href={`/industries/${current.slug}`} className="font-bold text-deep underline underline-offset-4">
            More for {inText(current.name)}
          </Link>
        </p>
        {current.productName && (
          <p className="text-[15px]">
            Suggested:{" "}
            <Link href={`/products/${current.product}`} className="inline-flex min-h-11 items-center px-1 font-bold text-deep underline underline-offset-4">
              {current.productName}
            </Link>
          </p>
        )}
      </div>
    </div>
  );
}
