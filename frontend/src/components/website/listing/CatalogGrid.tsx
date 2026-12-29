"use client";

import { Search } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { Input } from "@/components/ui/Fields";
import { IconTile } from "@/components/ui/IconTile";
import { cn } from "@/lib/cn";

export interface CatalogCard {
  slug: string;
  icon: string;
  name: string;
  description: string;
  href: string;
  group?: string;
}

/** Icon cards. The search box and filters appear only when there are more than ten items. */
export function CatalogGrid({ items, noun }: { items: CatalogCard[]; noun: string }) {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("All");
  const groups = [...new Set(items.flatMap((item) => item.group ?? []))];
  const words = query.trim().toLowerCase();
  const shown = items.filter(
    (item) =>
      (group === "All" || item.group === group) &&
      `${item.name} ${item.description}`.toLowerCase().includes(words),
  );

  return (
    <>
      {items.length > 10 && (
        <div className="mb-8 flex flex-wrap items-center gap-3">
          <label className="relative w-full max-w-[360px]">
            <span className="sr-only">Search {noun}</span>
            <Search aria-hidden="true" className="absolute left-3.5 top-1/2 size-5 -translate-y-1/2 text-muted" />
            <Input type="search" placeholder={`Search ${noun}`} value={query} onChange={(e) => setQuery(e.target.value)} className="pl-11!" />
          </label>
          {groups.length > 0 && (
            <div role="group" aria-label="Filter by group" className="flex flex-wrap gap-2">
              {["All", ...groups].map((name) => (
                <button
                  key={name}
                  type="button"
                  aria-pressed={group === name}
                  onClick={() => setGroup(name)}
                  className={cn(
                    "min-h-11 rounded-[10px] px-[18px] font-semibold transition-colors",
                    group === name ? "bg-deep text-white" : "bg-pale hover:bg-sky",
                  )}
                >
                  {name}
                </button>
              ))}
            </div>
          )}
          <p role="status" className="text-[15px] text-muted">
            {shown.length} of {items.length} shown
          </p>
        </div>
      )}
      {shown.length === 0 ? (
        <EmptyState icon="recording-portal" title="Nothing found" text={`No ${noun} match your search.`}>
          <Button
            variant="outline"
            onClick={() => {
              setQuery("");
              setGroup("All");
            }}
          >
            Clear search
          </Button>
        </EmptyState>
      ) : (
        <ul className="grid grid-cols-3 gap-4 max-[900px]:grid-cols-2 max-[600px]:grid-cols-1">
          {shown.map((item) => (
            <li key={item.slug}>
              <Link
                href={item.href}
                className="tile-host flex h-full flex-col gap-3 rounded-[20px] bg-pale p-6 no-underline transition-transform duration-[240ms] ease-brand hover:-translate-y-1"
              >
                <IconTile icon={item.icon} size="md" className="mb-1" />
                <h2 className="text-xl font-bold leading-tight tracking-normal">{item.name}</h2>
                <p className="text-muted">{item.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
