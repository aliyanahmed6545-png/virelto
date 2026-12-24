import { cn } from "@/lib/cn";

interface SoundWaveProps {
  bars?: number;
  /** Stretch the bars over the full width. */
  fill?: boolean;
  className?: string;
}

/** Moving sound bars. Decoration only. */
export function SoundWave({ bars = 5, fill, className }: SoundWaveProps) {
  return (
    <div aria-hidden="true" className={cn("flex h-[30px] items-center gap-[3px]", className)}>
      {Array.from({ length: bars }, (_, i) => (
        <i
          key={i}
          className={cn("h-full animate-wave rounded-xs bg-deep", fill ? "flex-1" : "w-1")}
          style={{ animationDelay: `${fill ? ((i * 37) % 100) / 100 : i * 0.15}s` }}
        />
      ))}
    </div>
  );
}
