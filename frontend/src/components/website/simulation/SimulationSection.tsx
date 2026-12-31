"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { SwooshBottom } from "@/components/ui/Swoosh";

function Placeholder() {
  return <div aria-hidden="true" className="min-h-[760px] min-[761px]:min-h-[700px] min-[1001px]:min-h-[380px]" />;
}

const DialerSimulation = dynamic(() => import("./DialerSimulation"), {
  ssr: false,
  loading: Placeholder,
});

/** Downloads the simulation only when the visitor gets close to it. */
export function SimulationSection({ title }: { title: string }) {
  const ref = useRef<HTMLElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="relative overflow-clip bg-navy px-[max(4vw,18px)] pb-[clamp(110px,13vw,200px)] pt-[clamp(28px,4vw,56px)] text-white">
      <div className="mx-auto grid max-w-[1320px] grid-cols-[minmax(0,4fr)_minmax(0,8fr)] items-start gap-x-[clamp(24px,4vw,64px)] gap-y-[22px] max-[1000px]:grid-cols-1 min-[1001px]:grid-rows-[auto_1fr]">
        <h2 className="text-[clamp(28px,3.2vw,42px)]">{title}</h2>
        {near ? <DialerSimulation /> : <Placeholder />}
      </div>
      <SwooshBottom />
    </section>
  );
}
