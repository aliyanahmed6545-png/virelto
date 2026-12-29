import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const tones = {
  blue: "bg-pale text-deep",
  orange: "bg-orange text-navy",
  green: "bg-[#dff3e7] text-[#0d5c33]",
  red: "bg-[#fde7e5] text-bad",
  grey: "bg-[#e9edf6] text-muted",
};

export type BadgeTone = keyof typeof tones;

export function Badge({ tone = "blue", children }: { tone?: BadgeTone; children: ReactNode }) {
  return (
    <span className={cn("inline-block whitespace-nowrap rounded-lg px-2.5 py-0.5 text-[13.5px] font-semibold", tones[tone])}>
      {children}
    </span>
  );
}
