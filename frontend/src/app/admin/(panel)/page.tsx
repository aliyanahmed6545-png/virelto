import type { Metadata } from "next";
import Link from "next/link";
import { ActivityList } from "@/components/admin/ActivityList";
import { RequestsChart } from "@/components/admin/RequestsChart";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { IconTile } from "@/components/ui/IconTile";
import { requireAdmin } from "@/lib/auth/session";
import { cn } from "@/lib/cn";
import { getOverview, getSectionRecords } from "@/lib/data/admin";
import { officeDateTime } from "@/lib/office-time";
import { REQUEST_NAMES, type AdminRequest, type RequestKind } from "@/types/admin";

export const metadata: Metadata = { title: "Dashboard" };

/** Ten bars stay wide enough to touch on a phone. */
const DAYS = 10;

function RecentList({ kind, items }: { kind: RequestKind; items: AdminRequest[] }) {
  const { path, many } = REQUEST_NAMES[kind];
  return (
    <section className="rounded-card border border-line p-5">
      <div className="mb-2 flex items-center justify-between">
        <h2 className="text-xl tracking-normal">Recent {many}</h2>
        <Link href={`/admin/${path}`} className="flex min-h-11 items-center font-semibold text-deep underline underline-offset-4">
          See all
        </Link>
      </div>
      {items.length === 0 && <p className="text-muted">None yet.</p>}
      <ul>
        {items.map((item) => (
          <li key={item.id} className="border-t border-line">
            <Link href={`/admin/${path}/${item.id}`} className="flex min-h-11 items-center gap-3 py-2.5 no-underline hover:text-deep">
              <span className="min-w-0 flex-1 [overflow-wrap:anywhere]">
                <span className="block font-semibold">{item.topic || item.name}</span>
                <span className="text-sm text-muted">
                  {item.name}, {officeDateTime(item.date)}
                </span>
              </span>
              <StatusBadge status={item.status} />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default async function DashboardPage() {
  await requireAdmin();
  const [{ inquiry, demo, activity, perDay }, products, articles] = await Promise.all([
    getOverview(DAYS),
    getSectionRecords("products"),
    getSectionRecords("blog"),
  ]);
  const waiting = inquiry.waiting + demo.waiting;
  const totals = [
    { label: "Waiting for a reply", value: waiting, icon: "call-recordings", href: `/admin/${demo.waiting ? "demo-requests" : "inquiries"}?status=New`, alert: waiting > 0 },
    { label: "Demo requests", value: demo.total, icon: "vc-dialer", href: "/admin/demo-requests" },
    { label: "Inquiries", value: inquiry.total, icon: "contact", href: "/admin/inquiries" },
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
        <RequestsChart days={perDay} />
      </section>
      <div className="grid grid-cols-2 gap-5 max-[800px]:grid-cols-1">
        <RecentList kind="demo" items={demo.newest} />
        <RecentList kind="inquiry" items={inquiry.newest} />
      </div>
      <section className="mt-5 rounded-card border border-line p-5">
        <h2 className="mb-2 text-xl tracking-normal">Latest changes to requests</h2>
        <ActivityList lines={activity} />
      </section>
    </>
  );
}
