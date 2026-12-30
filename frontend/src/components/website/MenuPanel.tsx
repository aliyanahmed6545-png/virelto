"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useRef, type PointerEvent } from "react";
import { IconTile } from "@/components/ui/IconTile";
import { cn } from "@/lib/cn";
import type { MenuGroup } from "@/types/content";

interface MenuPanelProps {
  group: MenuGroup;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onNavigate: () => void;
}

/** One menu group: its button and the large panel. On phones the panel opens in place. */
export function MenuPanel({ group, open, onOpenChange, onNavigate }: MenuPanelProps) {
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const openedByHover = useRef(0);
  const panelId = `menu-panel-${group.title}`;

  const hover = (event: PointerEvent, next: boolean) => {
    if (event.pointerType !== "mouse" || !window.matchMedia("(min-width: 1141px)").matches) return;
    clearTimeout(timer.current);
    timer.current = setTimeout(
      () => {
        if (next) openedByHover.current = performance.now();
        onOpenChange(next);
      },
      next ? 90 : 220,
    );
  };

  return (
    <div
      className="max-[1140px]:border-b max-[1140px]:border-line"
      onPointerEnter={(event) => hover(event, true)}
      onPointerLeave={(event) => hover(event, false)}
    >
      <button
        id={`menu-button-${group.title}`}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => {
          clearTimeout(timer.current);
          // A click just after the hover opened the panel should not close it.
          if (open && performance.now() - openedByHover.current < 500) return;
          onOpenChange(!open);
        }}
        className="flex min-h-11 items-center gap-[5px] rounded-lg px-[11px] text-[15px] whitespace-nowrap min-[1141px]:max-[1240px]:px-[7px] min-[1141px]:max-[1240px]:text-[14.5px] font-semibold hover:bg-pale hover:text-deep max-[1140px]:min-h-[54px] max-[1140px]:w-full max-[1140px]:justify-between max-[1140px]:text-xl"
      >
        {group.title}
        <ChevronDown aria-hidden="true" className={cn("size-[15px] transition-transform duration-200", open && "rotate-180")} />
      </button>

      <div
        id={panelId}
        className={cn(
          "min-[1141px]:absolute min-[1141px]:inset-x-[max(3vw,16px)] min-[1141px]:top-[78px] min-[1141px]:rounded-b-panel min-[1141px]:bg-white min-[1141px]:px-[26px] min-[1141px]:pb-[26px] min-[1141px]:pt-[22px] min-[1141px]:shadow-menu min-[1141px]:transition-[opacity,transform,visibility] min-[1141px]:duration-[240ms] min-[1141px]:ease-brand",
          "max-[1140px]:pb-3 max-[1140px]:pt-1",
          !open && "max-[1140px]:hidden min-[1141px]:invisible min-[1141px]:-translate-y-2.5 min-[1141px]:opacity-0",
        )}
      >
        <div className="mb-3.5 flex items-center gap-[18px] border-b-2 border-line pb-[18px] max-[1140px]:hidden">
          <IconTile icon={group.icon} size="md" orange />
          <div>
            <p className="text-2xl font-extrabold leading-tight">{group.title}</p>
            <p className="text-[15px] text-muted">{group.text}</p>
          </div>
          {group.href && (
            <Link
              href={group.href}
              onClick={onNavigate}
              className="ml-auto flex min-h-11 items-center px-2 font-bold text-deep underline underline-offset-4"
            >
              See all {group.title.toLowerCase()}
            </Link>
          )}
        </div>
        <ul
          className={cn(
            "grid gap-x-[18px] gap-y-1 max-[1140px]:grid-cols-2 max-[480px]:grid-cols-1",
            group.wide ? "grid-cols-4" : "grid-cols-3",
          )}
        >
          {group.items.map((item, i) => (
            <li key={item.slug} className={cn(open && "animate-item-in")} style={{ animationDelay: `${i * 18}ms` }}>
              <Link
                href={item.href}
                onClick={onNavigate}
                className="tile-host flex min-h-[62px] items-center gap-3.5 rounded-[14px] px-2.5 py-1.5 font-semibold no-underline hover:bg-pale hover:text-deep"
              >
                <IconTile icon={item.icon} />
                {item.name}
              </Link>
            </li>
          ))}
          {group.href && (
            <li className="min-[1141px]:hidden">
              <Link href={group.href} onClick={onNavigate} className="flex min-h-[62px] items-center px-2.5 font-bold text-deep underline underline-offset-4">
                See all {group.title.toLowerCase()}
              </Link>
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}
