"use client";

import Link from "next/link";
import { createElement, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";
import { getIcon } from "@/lib/icons";
import type { Feature, FeatureGroup } from "@/types/content";

const GROUPS: ("All" | FeatureGroup)[] = ["All", "Dialing", "Agents", "Records", "Compliance"];

type Card = Pick<Feature, "slug" | "icon" | "name" | "description" | "group">;

export function FeaturesGrid({ features }: { features: Card[] }) {
  const [group, setGroup] = useState<(typeof GROUPS)[number]>("All");

  return (
    <>
      <div role="group" aria-label="Feature groups" className="mb-[30px] flex flex-wrap gap-2">
        {GROUPS.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={group === name}
            onClick={() => setGroup(name)}
            className={cn(
              "min-h-11 rounded-[10px] px-[18px] font-semibold transition-colors",
              group === name ? "bg-orange text-navy" : "bg-[#1e3265] text-white hover:bg-[#2b4587]",
            )}
          >
            {name}
          </button>
        ))}
      </div>
      <Reveal>
        <ul className="grid grid-cols-4 gap-2.5 max-[1000px]:grid-cols-2 max-[560px]:grid-cols-1">
          {features.map((item) => (
            <li
              key={item.slug}
              className={cn(
                "group rounded-2xl bg-navy-2 transition-[opacity,background-color,transform] duration-[350ms] ease-brand",
                group !== "All" && item.group !== group
                  ? "scale-[.97] opacity-[.28] max-[560px]:hidden"
                  : "hover:-translate-y-1 hover:bg-[#1b3473]",
              )}
            >
              <Link
                href={`/features/${item.slug}`}
                className="block h-full rounded-2xl p-5 no-underline max-[560px]:grid max-[560px]:grid-cols-[30px_1fr] max-[560px]:gap-x-4 max-[560px]:p-4"
              >
                {createElement(getIcon(item.icon), {
                  "aria-hidden": true,
                  strokeWidth: 1.8,
                  className:
                    "mb-3 size-[30px] text-orange transition-transform duration-[400ms] ease-brand group-hover:-rotate-6 group-hover:scale-[1.2] max-[560px]:row-span-2 max-[560px]:mt-0.5 max-[560px]:mb-0",
                })}
                <h3>{item.name}</h3>
                <p className="mt-1 text-[15px] leading-normal text-on-navy">{item.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Reveal>
    </>
  );
}
