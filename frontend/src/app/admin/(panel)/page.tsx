import type { Metadata } from "next";
import Link from "next/link";
import { RequestsChart } from "@/components/admin/RequestsChart";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { IconTile } from "@/components/ui/IconTile";
import { cn } from "@/lib/cn";
import { getRequests, getSectionRecords } from "@/lib/data/admin";
import { formatDate } from "@/lib/format-date";
import type { AdminRequest } from "@/types/admin";
import { requireAdmin } from "@/lib/auth/session";

export const metadata: Metadata = { title: "Dashboard" };

/** Ten bars stay wide enough to touch on a phone. */
const DAYS = 10;

/** Counts requests for the days that end on the newest request. */
function perDay(requests: AdminRequest[]) {
  const newest = requests.map((item) => item.date).sort().at(-1);
  if (!newest) return [];
  const end = Date.parse(`${newest}T00:00:00Z`);
  return Array.from({ length: DAYS }, (_, i) => {
    const date = new Date(end - (DAYS - 1 - i) * 86_400_000).toISOString().slice(0, 10);
    return { label: formatDate(date), count: requests.filter((item) => item.date === date).length };
  });
}

function RecentList({ title, href, items }: { title: string; href: string; items: AdminRequest[] }) {
  return (
    <section className="rounded-card border border-line p-5">
      <div className="mb-2 flex items-center justify-between">
        <h2 className="text-xl tracking-normal">{title}</h2>
        <Link href={href} className="flex min-h-11 items-center font-semibold text-deep underline underline-offset-4">
          See all
        </Link>
      </div>
      <ul>
        {items.slice(0, 5).map((item) => (
          <li key={item.id} className="flex items-center gap-3 border-t border-line py-2.5">
            <div className="min-w-0 flex-1">
              <p className="font-semibold">{item.topic}</p>
              <p className="text-sm text-muted">
                {item.name}, {formatDate(item.date)}
              </p>
            </div>
            <StatusBadge status={item.status} />
          </li>
        ))}
      </ul>
    </section>
  );
}

export default async function DashboardPage() {
  await requireAdmin();
  const [requests, products, articles] = await Promise.all([
    getRequests(),
    getSectionRecords("products"),
    getSectionRecords("blog"),
  ]);
  const inquiries = requests.filter((item) => item.kind === "inquiry");
  const demos = requests.filter((item) => item.kind === "demo");
  const waiting = requests.filter((item) => item.status === "New").length;
  const totals = [
    { label: "Waiting for a reply", value: waiting, icon: "call-recordings", href: "/admin/demo-requests", alert: waiting > 0 },
    { label: "Demo requests", value: demos.length, icon: "vc-dialer", href: "/admin/demo-requests" },
    { label: "Inquiries", value: inquiries.length, icon: "contact", href: "/admin/inquiries" },
    { label: "Products", value: products.length, icon: "products", href: "/admin/products" },
    { label: "Articles", value: articles.length, icon: "blog", href: "/admin/blog" },
  ];

  return (
    <>
      <h1 className="mb-6 text-[clamp(28px,3vw,36px)]">Dashboard</h1>
      <ul className="grid grid-cols-[repeat(auto-fit,minmax(190px,1fr))] gap-4">
        {totals.map((item) => (
          <li key={item.label}>
            <Link
              href={item.href}
              className={cn("flex h-full items-center gap-4 rounded-card border-2 p-4 no-underline hover:bg-pale", item.alert ? "border-orange" : "border-line")}
            >
              <IconTile icon={item.icon} orange={item.alert} />
              <span>
                <b className="block text-[28px] font-extrabold leading-none">{item.value}</b>
                <span className="text-sm text-muted">{item.label}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <section className="my-5 rounded-card border border-line p-5">
        <h2 className="text-xl tracking-normal">Requests by day</h2>
        <p className="mb-7 text-sm text-muted">Inquiries and demo requests together, last {DAYS} days</p>
        <RequestsChart days={perDay(requests)} />
      </section>
      <div className="grid grid-cols-2 gap-5 max-[800px]:grid-cols-1">
        <RecentList title="Recent demo requests" href="/admin/demo-requests" items={demos} />
        <RecentList title="Recent inquiries" href="/admin/inquiries" items={inquiries} />
      </div>
    </>
  );
}
