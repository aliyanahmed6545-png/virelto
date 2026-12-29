"use client";

import { ArrowDown, ArrowUp, ChevronsUpDown, Search } from "lucide-react";
import { useState, type ReactNode } from "react";
import { EmptyState } from "@/components/ui/EmptyState";
import { Input, Select } from "@/components/ui/Fields";
import { Skeleton } from "@/components/ui/Skeleton";
import { cn } from "@/lib/cn";
import { Pagination } from "./Pagination";

export interface Column<T> {
  key: string;
  header: string;
  cell: (row: T) => ReactNode;
  /** Used for sorting. */
  value: (row: T) => string | number;
  hideOnPhone?: boolean;
}

interface DataTableProps<T> {
  label: string;
  rows: T[];
  columns: Column<T>[];
  /** The text the search box looks in. */
  searchText: (row: T) => string;
  filter?: { label: string; options: readonly string[]; value: (row: T) => string };
  actions: (row: T) => ReactNode;
  icon: string;
  emptyTitle: string;
  loading?: boolean;
}

const PAGE_SIZE = 8;

export function DataTable<T extends { id: string }>(props: DataTableProps<T>) {
  const { label, rows, columns, searchText, filter, actions, icon, emptyTitle, loading } = props;
  const [query, setQuery] = useState("");
  const [choice, setChoice] = useState("All");
  const [sort, setSort] = useState<{ key: string; down: boolean } | null>(null);
  const [page, setPage] = useState(1);

  const words = query.trim().toLowerCase();
  const found = rows.filter(
    (row) =>
      searchText(row).toLowerCase().includes(words) &&
      (!filter || choice === "All" || filter.value(row) === choice),
  );
  const column = columns.find((item) => item.key === sort?.key);
  if (column && sort) {
    found.sort((a, b) => {
      const order = String(column.value(a)).localeCompare(String(column.value(b)), "en", { numeric: true });
      return sort.down ? -order : order;
    });
  }
  const pages = Math.max(1, Math.ceil(found.length / PAGE_SIZE));
  const current = Math.min(page, pages);
  const shown = found.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  if (loading) {
    return (
      <div role="status" className="grid gap-2.5">
        <span className="sr-only">Loading {label}</span>
        {Array.from({ length: 6 }, (_, i) => (
          <Skeleton key={i} className="h-14" />
        ))}
      </div>
    );
  }

  return (
    <>
      <div className="mb-4 flex flex-wrap gap-3">
        <label className="relative w-full max-w-[340px]">
          <span className="sr-only">Search {label}</span>
          <Search aria-hidden="true" className="absolute left-3.5 top-1/2 size-5 -translate-y-1/2 text-muted" />
          <Input
            type="search"
            placeholder="Search"
            className="pl-11!"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setPage(1);
            }}
          />
        </label>
        {filter && (
          <label className="flex items-center gap-2 font-semibold">
            {filter.label}
            <Select
              className="w-auto!"
              value={choice}
              onChange={(event) => {
                setChoice(event.target.value);
                setPage(1);
              }}
            >
              {["All", ...filter.options].map((option) => (
                <option key={option}>{option}</option>
              ))}
            </Select>
          </label>
        )}
      </div>

      {shown.length === 0 ? (
        <EmptyState
          icon={icon}
          title={rows.length ? "Nothing found" : emptyTitle}
          text={rows.length ? "Try another word or filter." : "New items will be listed here."}
        />
      ) : (
        <div className="overflow-x-auto rounded-card border border-line">
          <table className="w-full border-collapse text-left text-[15px]">
            <caption className="sr-only">{label}</caption>
            <thead className="bg-pale">
              <tr>
                {columns.map((item) => {
                  const active = sort?.key === item.key;
                  const Arrow = !active ? ChevronsUpDown : sort.down ? ArrowDown : ArrowUp;
                  return (
                    <th
                      key={item.key}
                      scope="col"
                      aria-sort={active ? (sort.down ? "descending" : "ascending") : undefined}
                      className={cn("px-2", item.hideOnPhone && "max-[760px]:hidden")}
                    >
                      <button
                        type="button"
                        onClick={() => setSort({ key: item.key, down: active ? !sort.down : false })}
                        className="flex min-h-11 items-center gap-1.5 whitespace-nowrap px-2 font-bold hover:text-deep"
                      >
                        {item.header}
                        <Arrow aria-hidden="true" className="size-4" />
                      </button>
                    </th>
                  );
                })}
                <th scope="col" className="px-4">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {shown.map((row) => (
                <tr key={row.id} className="border-t border-line hover:bg-[#f6f9ff]">
                  {columns.map((item) => (
                    <td key={item.key} className={cn("max-w-[340px] px-4 py-2", item.hideOnPhone && "max-[760px]:hidden")}>
                      {item.cell(row)}
                    </td>
                  ))}
                  <td className="px-3 py-1.5">
                    <div className="flex justify-end gap-1">{actions(row)}</div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <Pagination page={current} pages={pages} total={found.length} onChange={setPage} />
    </>
  );
}
