import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/Badge";
import { getRequest } from "@/lib/data/admin";
import { officeDateTime } from "@/lib/office-time";
import { REQUEST_NAMES, type RequestKind } from "@/types/admin";
import { ActivityList } from "./ActivityList";
import { RequestControls } from "./RequestControls";
import { RequestReply } from "./RequestReply";
import { StatusBadge } from "./StatusBadge";

/** Everything about one inquiry or demo request. */
export async function RequestView({ kind, id }: { kind: RequestKind; id: string }) {
  const found = await getRequest(kind, id);
  if (!found) notFound();
  const { request, activity } = found;
  const { path, many } = REQUEST_NAMES[kind];

  const details = [
    ["Email", request.email],
    ["Phone", request.phone],
    ["Company", request.company],
    ["Country", request.country],
    [kind === "demo" ? "Interested in" : "Subject", request.topic],
    ["Best time", request.time],
    ["Sent from", [request.source, request.page].filter(Boolean).join(", page ")],
    ["Date", officeDateTime(request.date)],
  ].filter(([, value]) => value);

  return (
    <div className="max-w-[820px]">
      <Link href={`/admin/${path}`} className="mb-2 flex min-h-11 w-fit items-center gap-2 font-semibold text-deep hover:underline">
        <ArrowLeft aria-hidden="true" className="size-5" /> Back to {many}
      </Link>
      <div className="mb-6 flex flex-wrap items-center gap-4">
        <h1 className="text-[clamp(28px,3vw,36px)] [overflow-wrap:anywhere]">{request.name}</h1>
        <StatusBadge status={request.status} />
        {request.archived && <Badge tone="grey">Archived</Badge>}
      </div>
      <section className="mb-5 rounded-card bg-pale p-5">
        <h2 className="text-base tracking-normal">Message</h2>
        <p className="mt-1 whitespace-pre-line text-lg [overflow-wrap:anywhere]">{request.message || "No message."}</p>
      </section>
      <RequestReply request={request} />
      <dl className="my-6 grid grid-cols-2 gap-x-8 max-[640px]:grid-cols-1">
        {details.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-4 border-b border-line py-3">
            <dt className="shrink-0 text-muted">{label}</dt>
            <dd className="text-right font-semibold [overflow-wrap:anywhere]">{value}</dd>
          </div>
        ))}
      </dl>
      <RequestControls request={request} />
      <section className="mt-8">
        <h2 className="mb-2 text-xl tracking-normal">Changes</h2>
        <ActivityList lines={activity} />
      </section>
    </div>
  );
}
