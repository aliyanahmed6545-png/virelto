import { Download } from "lucide-react";
import Link from "next/link";
import { buttonClass } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { getRequests } from "@/lib/data/admin";
import { officeDateTime } from "@/lib/office-time";
import { filterQuery } from "@/lib/validation/request-filter";
import { REQUEST_NAMES, type RequestKind } from "@/types/admin";
import { Pagination } from "./Pagination";
import { RequestFilters } from "./RequestFilters";
import { StatusBadge } from "./StatusBadge";

interface RequestsListProps {
  kind: RequestKind;
  searchParams: Record<string, string | string[] | undefined>;
}

/** The list of inquiries or demo requests. Each page of the list comes from the server. */
export async function RequestsList({ kind, searchParams }: RequestsListProps) {
  const { filter, items, total, page, pages } = await getRequests(kind, searchParams);
  const { title, icon, many, path } = REQUEST_NAMES[kind];
  const base = `/admin/${path}`;
  const everything = filterQuery({ ...filter, page: 1 }) === "";

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-[clamp(28px,3vw,36px)]">{title}</h1>
        {total > 0 && (
          // A normal link: the browser downloads the file, and nothing is loaded before the click.
          <a href={`/admin/export/${kind}${filterQuery({ ...filter, page: 1 })}`} download className={buttonClass("outline", "text-deep")}>
            <Download aria-hidden="true" /> Export to CSV
          </a>
        )}
      </div>
      <RequestFilters path={base} filter={filter} />

      {items.length === 0 ? (
        <EmptyState
          icon={icon}
          title={everything ? `No ${many} yet` : "Nothing found"}
          text={everything ? "New ones from the website appear here." : "Try other words or dates, or clear the search."}
        />
      ) : (
        <div className="overflow-x-auto rounded-card border border-line">
          <table className="w-full border-collapse text-left text-[15px]">
            <caption className="sr-only">{title}, newest first</caption>
            <thead className="bg-pale">
              <tr className="[&>th]:h-11 [&>th]:px-4">
                <th scope="col">From</th>
                <th scope="col" className="max-[760px]:hidden">About</th>
                <th scope="col" className="max-[760px]:hidden">Date</th>
                <th scope="col">Status</th>
                <th scope="col"><span className="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id} className="border-t border-line hover:bg-[#f6f9ff] [&>td]:px-4 [&>td]:py-2">
                  <td className="max-w-[260px] [overflow-wrap:anywhere]">
                    <span className="block font-semibold">{item.name}</span>
                    <span className="text-sm text-muted">{item.company}</span>
                  </td>
                  <td className="max-w-[300px] [overflow-wrap:anywhere] max-[760px]:hidden">{item.topic}</td>
                  <td className="whitespace-nowrap max-[760px]:hidden">{officeDateTime(item.date)}</td>
                  <td><StatusBadge status={item.status} /></td>
                  <td className="text-right">
                    <Link
                      href={`${base}/${item.id}`}
                      aria-label={`Open the request from ${item.name}`}
                      className="inline-flex min-h-11 items-center rounded-[10px] px-3 font-semibold text-deep hover:bg-pale"
                    >
                      Open
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <Pagination page={page} pages={pages} total={total} href={(to) => base + filterQuery({ ...filter, page: to })} />
    </>
  );
}
