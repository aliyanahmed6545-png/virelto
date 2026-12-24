"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { SoundWave } from "@/components/ui/SoundWave";
import { cn } from "@/lib/cn";
import type { Product } from "@/types/content";
import { KeypadDetail } from "./KeypadDetail";
import { playTone } from "./key-tones";

export type KeypadProduct = Pick<
  Product,
  "slug" | "icon" | "name" | "key" | "description" | "points" | "goodFor" | "usedIn"
>;

const keyBase =
  "relative grid h-[84px] content-center justify-items-center gap-[3px] overflow-hidden rounded-card px-1 py-2 shadow-[0_5px_0_#0a1738] transition-[transform,background-color] duration-100 active:translate-y-1 max-[480px]:h-[76px]";

export function Keypad({ products }: { products: KeypadProduct[] }) {
  const router = useRouter();
  const phoneRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(products[0]);
  const [tones, setTones] = useState(false);
  const [hit, setHit] = useState({ key: "", count: 0 });

  const press = (key: string) => {
    if (tones) playTone(key);
    setHit((h) => ({ key, count: h.count + 1 }));
    const product = products.find((p) => p.key === key);
    if (product) setCurrent(product);
    else if (key === "#") router.push(`/request-demo?interest=${current.slug}`);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const button = phoneRef.current?.querySelector<HTMLButtonElement>(`[data-key="${CSS.escape(event.key)}"]`);
    if (!button) return;
    event.preventDefault();
    button.focus();
    press(event.key);
  };

  // The phone leans towards the mouse.
  const tilt = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = 0.5 - (event.clientY - box.top) / box.height;
    event.currentTarget.style.transform = `rotateY(${x * 10}deg) rotateX(${y * 8}deg)`;
  };

  const ripple = (key: string) =>
    hit.key === key && (
      <i key={hit.count} className="pointer-events-none absolute left-1/2 top-1/2 -m-2.5 size-5 animate-key-hit rounded-full bg-orange opacity-0" />
    );

  return (
    <div className="grid grid-cols-[minmax(0,400px)_minmax(0,1fr)] items-center gap-[clamp(28px,6vw,96px)] [perspective:1200px] max-[900px]:grid-cols-1">
      <div
        ref={phoneRef}
        onKeyDown={onKeyDown}
        onPointerMove={tilt}
        onPointerLeave={(event) => {
          event.currentTarget.style.transform = "";
        }}
        className="rounded-[34px] bg-[linear-gradient(160deg,#1b3370,#0b1530_60%)] p-5 text-white shadow-[0_40px_70px_-20px_#0b153088,inset_0_2px_0_#ffffff33] transition-transform duration-300 ease-out max-[900px]:order-2 max-[900px]:mx-auto max-[900px]:w-full max-[900px]:max-w-[420px] max-[480px]:p-3.5"
      >
        <div aria-hidden="true" className="mb-4 flex h-[74px] items-center gap-2.5 overflow-hidden rounded-card bg-sky px-[18px] font-bold text-navy">
          <b className="text-3xl font-extrabold">{current.key}</b>
          <span className="flex-1">{current.name}</span>
          <SoundWave />
        </div>
        <div role="group" aria-label="Product keypad" className="grid grid-cols-3 gap-2.5">
          {products.map((product) => (
            <button
              key={product.slug}
              type="button"
              data-key={product.key}
              aria-pressed={product === current}
              onClick={() => press(product.key)}
              className={cn(keyBase, product === current ? "bg-white text-deep" : "bg-navy-3 text-white hover:bg-[#2e509c]")}
            >
              <b className="text-[26px] font-extrabold leading-none">{product.key}</b>
              <span className="text-[13px] font-semibold leading-[1.15]">{product.name}</span>
              {ripple(product.key)}
            </button>
          ))}
          <button type="button" data-key="#" onClick={() => press("#")} className={cn(keyBase, "bg-orange text-navy hover:bg-orange-2")}>
            <b className="text-[26px] font-extrabold leading-none">#</b>
            <span className="text-[13px] font-semibold leading-[1.15]">Request a demo</span>
          </button>
        </div>
        <label className="-mb-2 ml-1 mt-3 flex min-h-11 items-center gap-2.5 text-sm">
          <input type="checkbox" checked={tones} onChange={(event) => setTones(event.target.checked)} className="size-5 accent-orange" />
          Play key tones
        </label>
      </div>
      <KeypadDetail product={current} animate={hit.count > 0} />
    </div>
  );
}
