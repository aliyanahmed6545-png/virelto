import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

/** A small text button inside a table row. */
export function ActionButton({ danger, className, ...rest }: ComponentProps<"button"> & { danger?: boolean }) {
  return (
    <button
      type="button"
      className={cn(
        "min-h-11 rounded-[10px] px-3 font-semibold disabled:opacity-40",
        danger ? "text-bad hover:bg-[#fde7e5]" : "text-deep hover:bg-pale",
        className,
      )}
      {...rest}
    />
  );
}
