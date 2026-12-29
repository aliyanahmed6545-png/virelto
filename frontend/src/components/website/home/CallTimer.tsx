"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "@/lib/use-reduced-motion";

const two = (n: number) => String(n).padStart(2, "0");

/** The running clock on the "Call connected" card. */
export function CallTimer() {
  const calm = useReducedMotion();
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (calm) return;
    const timer = setInterval(() => setSeconds((s) => (s + 1) % 600), 1000);
    return () => clearInterval(timer);
  }, [calm]);

  return (
    <small className="text-sm tabular-nums text-muted">
      {two(Math.floor(seconds / 60))}:{two(seconds % 60)}
    </small>
  );
}
