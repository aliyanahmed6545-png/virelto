import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  page: number;
  pages: number;
  total: number;
  onChange: (page: number) => void;
}

const step = "grid size-11 place-items-center rounded-[10px] bg-pale hover:bg-sky disabled:opacity-40";

export function Pagination({ page, pages, total, onChange }: PaginationProps) {
  return (
    <div className="mt-4 flex items-center justify-between gap-3 text-[15px] text-muted">
      <p role="status">{total === 1 ? "1 item" : `${total} items`}</p>
      {pages > 1 && (
        <nav aria-label="Pages" className="flex items-center gap-2 text-ink">
          <button type="button" aria-label="Previous page" disabled={page === 1} onClick={() => onChange(page - 1)} className={step}>
            <ChevronLeft aria-hidden="true" className="size-5" />
          </button>
          <span className="px-1">
            {page} of {pages}
          </span>
          <button type="button" aria-label="Next page" disabled={page === pages} onClick={() => onChange(page + 1)} className={step}>
            <ChevronRight aria-hidden="true" className="size-5" />
          </button>
        </nav>
      )}
    </div>
  );
}
