import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

interface PaginationProps {
  page: number;
  pages: number;
  total: number;
  /** For a list that is already on the screen. */
  onChange?: (page: number) => void;
  /** For a list where every page comes from the server. */
  href?: (page: number) => string;
}

const step = "grid size-11 place-items-center rounded-[10px] bg-pale hover:bg-sky disabled:opacity-40";

export function Pagination({ page, pages, total, onChange, href }: PaginationProps) {
  const arrow = (to: number, label: string, icon: ReactNode) => {
    const end = to < 1 || to > pages;
    if (href && !end) return <Link href={href(to)} aria-label={label} className={step}>{icon}</Link>;
    return <button type="button" aria-label={label} disabled={end} onClick={onChange && (() => onChange(to))} className={step}>{icon}</button>;
  };

  return (
    <div className="mt-4 flex items-center justify-between gap-3 text-[15px] text-muted">
      <p role="status">{total === 1 ? "1 item" : `${total} items`}</p>
      {pages > 1 && (
        <nav aria-label="Pages" className="flex items-center gap-2 text-ink">
          {arrow(page - 1, "Previous page", <ChevronLeft aria-hidden="true" className="size-5" />)}
          <span className="px-1">
            {page} of {pages}
          </span>
          {arrow(page + 1, "Next page", <ChevronRight aria-hidden="true" className="size-5" />)}
        </nav>
      )}
    </div>
  );
}
