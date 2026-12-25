"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

interface Day {
  /** For example "24 Dec". */
  label: string;
  count: number;
}

/** One bar for each day. Point at a bar, or tab to it, to see its number. */
export function RequestsChart({ days }: { days: Day[] }) {
  const [active, setActive] = useState<number | null>(null);
  const top = Math.max(2, ...days.map((day) => day.count));
  const lines = top <= 5 ? Array.from({ length: top + 1 }, (_, i) => i) : [0, Math.round(top / 2), top];

  return (
    <figure>
      <div className="relative ml-6 h-[220px]">
        {lines.map((line) => (
          <div key={line} aria-hidden="true" className="absolute inset-x-0 border-t border-line" style={{ bottom: `${(line / top) * 100}%` }}>
            <span className="absolute -left-6 -top-2.5 text-[13px] tabular-nums text-muted">{line}</span>
          </div>
        ))}
        <ul className="absolute inset-0 flex">
          {days.map((day, i) => (
            <li key={day.label} className="relative flex-1">
              <button
                type="button"
                aria-label={`${day.label}: ${day.count} ${day.count === 1 ? "request" : "requests"}`}
                onPointerEnter={() => setActive(i)}
                onPointerLeave={() => setActive(null)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
                className="flex size-full items-end justify-center px-px"
              >
                <span
                  className={cn("block w-full max-w-7 rounded-t-[4px] transition-colors", active === i ? "bg-deep" : "bg-blue")}
                  style={{ height: `${(day.count / top) * 100}%` }}
                />
              </button>
              {active === i && (
                <span
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute z-10 whitespace-nowrap rounded-lg bg-navy px-3 py-1.5 text-sm text-white",
                    i < 2 ? "left-0" : i > days.length - 3 ? "right-0" : "left-1/2 -translate-x-1/2",
                  )}
                  style={{ bottom: `calc(${(day.count / top) * 100}% + 8px)` }}
                >
                  <b>{day.count}</b> on {day.label}
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
      <div aria-hidden="true" className="ml-6 mt-2 flex text-[13px] text-muted">
        {days.map((day, i) => (
          <span key={day.label} className="flex-1 whitespace-nowrap text-center">
            {(days.length - 1 - i) % 4 === 0 ? day.label : ""}
          </span>
        ))}
      </div>
      <details className="mt-4">
        <summary className="flex min-h-11 w-fit cursor-pointer items-center font-semibold text-deep">Show as a table</summary>
        <table className="w-full max-w-[320px] text-left text-[15px]">
          <thead>
            <tr>
              <th scope="col" className="py-1">Day</th>
              <th scope="col" className="py-1 text-right">Requests</th>
            </tr>
          </thead>
          <tbody>
            {days.map((day) => (
              <tr key={day.label} className="border-t border-line">
                <td className="py-1">{day.label}</td>
                <td className="py-1 text-right tabular-nums">{day.count}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  );
}
