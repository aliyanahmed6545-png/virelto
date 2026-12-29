import { cn } from "@/lib/cn";
import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  title: string;
  text?: string;
  /** Color of the smaller text, for dark or orange sections. */
  textClass?: string;
}

export function SectionHeading({ title, text, textClass = "text-muted" }: SectionHeadingProps) {
  return (
    <Reveal className="mb-[clamp(28px,4vw,52px)] grid max-w-[680px] gap-3.5">
      <h2>{title}</h2>
      {text && <p className={cn("max-w-[58ch] text-[17px]", textClass)}>{text}</p>}
    </Reveal>
  );
}
