"use client";

import { createElement } from "react";
import { cn } from "@/lib/cn";
import { icons } from "@/lib/icons";

/** Choose one icon from lib/icons.ts. Works like radio buttons, so the arrow keys move the choice. */
export function IconPicker({ id, value, onChange }: { id: string; value: string; onChange: (name: string) => void }) {
  const names = Object.keys(icons);
  return (
    <div className="grid max-h-[232px] grid-cols-[repeat(auto-fill,minmax(48px,1fr))] gap-2 overflow-y-auto rounded-control border-2 border-line p-2.5">
      {names.map((name, i) => (
        <label
          key={name}
          title={name.replaceAll("-", " ")}
          className={cn(
            "grid h-12 cursor-pointer place-items-center rounded-[10px] has-focus-visible:outline-3 has-focus-visible:outline-orange",
            value === name ? "bg-deep text-white" : "bg-pale hover:bg-sky",
          )}
        >
          <input
            type="radio"
            id={i === 0 ? id : undefined}
            name={id}
            checked={value === name}
            onChange={() => onChange(name)}
            className="sr-only"
            aria-label={name.replaceAll("-", " ")}
          />
          {createElement(icons[name], { "aria-hidden": true, strokeWidth: 1.8 })}
        </label>
      ))}
    </div>
  );
}
