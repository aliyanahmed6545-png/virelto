"use client";

import { useEffect, useRef } from "react";

/** The orange line under the header that grows while the visitor scrolls. */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = () => {
      const page = document.documentElement;
      const total = Math.max(1, page.scrollHeight - window.innerHeight);
      if (ref.current) ref.current.style.transform = `scaleX(${Math.min(1, page.scrollTop / total)})`;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      style={{ transform: "scaleX(0)" }}
      className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-linear-to-r from-[#ff5208] to-[#ffa21f]"
    />
  );
}
