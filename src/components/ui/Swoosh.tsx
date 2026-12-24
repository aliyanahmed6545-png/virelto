import { cn } from "@/lib/cn";

const box = "absolute inset-x-0 h-[clamp(60px,9vw,140px)] w-full overflow-visible";

/** The orange curve that closes a navy section. */
export function SwooshBottom() {
  return (
    <svg viewBox="0 0 1440 140" preserveAspectRatio="none" aria-hidden="true" className={cn(box, "-bottom-px")}>
      <path
        pathLength="1"
        d="M-20 122C420 138 980 110 1470 6"
        fill="none"
        stroke="#FF8A35"
        strokeWidth="30"
        strokeDasharray="1"
        className="animate-draw"
      />
      <path fill="#fff" d="M0 134C440 148 990 122 1440 26V140H0Z" />
    </svg>
  );
}

/** The orange curve that opens a navy section. `above` is the color of the section before it. */
export function SwooshTop({ above }: { above: string }) {
  return (
    <svg viewBox="0 0 1440 140" preserveAspectRatio="none" aria-hidden="true" className={cn(box, "-top-px")}>
      <path fill={above} d="M0 0H1440V14C990 28 440 118 0 104Z" />
      <path d="M-20 112C440 130 990 40 1470 20" fill="none" stroke="#FF8A35" strokeWidth="28" />
    </svg>
  );
}
