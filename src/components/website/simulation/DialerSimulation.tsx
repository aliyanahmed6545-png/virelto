"use client";

import { Minus, Plus } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { drawSimulation } from "./draw";
import { MODES, Simulation, type DialerMode, type Stats } from "./engine";

const softButton = "rounded-[10px] bg-white/12 text-white transition-colors hover:bg-white/22";

export default function DialerSimulation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const calm = useReducedMotion();
  const [mode, setMode] = useState<DialerMode>("predictive");
  const [agents, setAgents] = useState(4);
  const [stats, setStats] = useState<Stats>({ dialed: 0, talks: 0, busy: 0 });

  // A new mode or team size starts a new simulation.
  useEffect(() => {
    const canvas = canvasRef.current;
    const g = canvas?.getContext("2d");
    if (!canvas || !g) return;

    const sim = new Simulation(mode, agents, window.innerWidth < 600 ? 7 : 9);
    const font = getComputedStyle(document.body).fontFamily;
    let width = 0;
    let height = 0;
    let visible = false;
    let frame = 0;
    let last = 0;
    let shown = "";

    const paint = () => {
      drawSimulation(g, sim, width, height, font);
      const next = sim.stats;
      const key = `${next.dialed}/${next.talks}/${next.busy}`;
      if (key !== shown) {
        shown = key;
        setStats(next);
      }
    };
    const loop = (now: number) => {
      sim.step(Math.min(0.05, (now - last) / 1000));
      last = now;
      paint();
      frame = requestAnimationFrame(loop);
    };
    // Runs only while the canvas is on screen and the tab is open.
    const update = () => {
      cancelAnimationFrame(frame);
      if (!calm && visible && !document.hidden) {
        last = performance.now();
        frame = requestAnimationFrame(loop);
      }
    };

    // Move ahead a few seconds, so the first picture already has calls in it.
    for (let i = 0; i < (calm ? 260 : 60); i++) sim.step(0.04);

    const resize = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      g.setTransform(ratio, 0, 0, ratio, 0, 0);
      paint();
    });
    const watch = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    resize.observe(canvas);
    watch.observe(canvas);
    document.addEventListener("visibilitychange", update);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      watch.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, [mode, agents, calm]);

  const numbers = [
    { value: stats.dialed, label: "calls dialed" },
    { value: stats.talks, label: "conversations" },
    { value: `${stats.busy}%`, label: "agents talking" },
  ];

  return (
    <>
      <div>
        <div role="group" aria-label="Dialer type" className="flex flex-wrap gap-1.5 max-[760px]:grid max-[760px]:grid-cols-2">
          {MODES.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={mode === item.id}
              onClick={() => setMode(item.id)}
              className={cn(
                "min-h-11 rounded-[10px] px-4 text-[15px] font-semibold transition-colors",
                mode === item.id ? "bg-white text-deep" : "bg-white/12 text-white hover:bg-white/22",
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
        <p aria-live="polite" className="mb-1.5 mt-[18px] min-h-[4.8em] min-[761px]:max-[1000px]:min-h-[3.2em]">
          {MODES.find((item) => item.id === mode)?.text}
        </p>
        <div className="mb-[22px] flex items-center gap-2 text-[15px] font-semibold">
          Agents
          <button type="button" aria-label="Fewer agents" disabled={agents === 1} onClick={() => setAgents(agents - 1)} className={cn(softButton, "grid size-11 place-items-center disabled:opacity-50")}>
            <Minus aria-hidden="true" className="size-5" />
          </button>
          <output className="w-[1.2em] text-center">{agents}</output>
          <button type="button" aria-label="More agents" disabled={agents === 6} onClick={() => setAgents(agents + 1)} className={cn(softButton, "grid size-11 place-items-center disabled:opacity-50")}>
            <Plus aria-hidden="true" className="size-5" />
          </button>
        </div>
        <dl className="flex gap-6">
          {numbers.map((item) => (
            <div key={item.label} className="flex flex-col-reverse justify-end">
              <dt className="text-[13.5px]">{item.label}</dt>
              <dd className="text-[28px] font-extrabold leading-[1.1] tabular-nums">{item.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-[13.5px] text-on-navy">Simulation with made-up numbers.</p>
      </div>
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Animated simulation: the dialer calls phone numbers on the left and connects answered calls to agents on the right"
        className="block h-[440px] w-full max-[760px]:h-[360px] min-[1001px]:col-start-2 min-[1001px]:row-span-2 min-[1001px]:row-start-1"
      />
    </>
  );
}
