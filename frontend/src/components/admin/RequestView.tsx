import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Field, Select } from "@/components/ui/Fields";
import { formatDate } from "@/lib/format-date";
import { REQUEST_STATUSES, type AdminRequest, type RequestStatus } from "@/types/admin";
import { StatusBadge } from "./StatusBadge";

interface RequestViewProps {
  request: AdminRequest;
  backLabel: string;
  onBack: () => void;
  onDelete: () => void;
  onStatus: (status: RequestStatus) => void;
}

export function RequestView({ request, backLabel, onBack, onDelete, onStatus }: RequestViewProps) {
  const details = [
    ["Email", request.email],
    ["Phone", request.phone],
    ["Company", request.company],
    ["Country", request.country],
    [request.kind === "demo" ? "Interested in" : "Subject", request.topic],
    ["Best time", request.time],
    ["Sent from", request.source],
    ["Date", formatDate(request.date, true)],
  ].filter((row): row is [string, string] => Boolean(row[1]));

  return (
    <div className="max-w-[820px]">
      <button type="button" onClick={onBack} className="mb-2 flex min-h-11 items-center gap-2 font-semibold text-deep hover:underline">
        <ArrowLeft aria-hidden="true" className="size-5" /> Back to {backLabel}
      </button>
      <div className="mb-6 flex flex-wrap items-center gap-4">
        <h1 className="text-[clamp(28px,3vw,36px)]">{request.name}</h1>
        <StatusBadge status={request.status} />
      </div>
      <section className="rounded-card bg-pale p-5">
        <h2 className="text-base tracking-normal">Message</h2>
        <p className="mt-1 whitespace-pre-line text-lg">{request.message}</p>
      </section>
      <dl className="my-6 grid grid-cols-2 gap-x-8 max-[640px]:grid-cols-1">
        {details.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-4 border-b border-line py-3">
            <dt className="text-muted">{label}</dt>
            <dd className="text-right font-semibold [overflow-wrap:anywhere]">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <Field id="request-status" label="Status" className="w-full max-w-[260px]">
          <Select id="request-status" value={request.status} onChange={(event) => onStatus(event.target.value as RequestStatus)}>
            {REQUEST_STATUSES.map((status) => (
              <option key={status}>{status}</option>
            ))}
          </Select>
        </Field>
        <Button variant="outline" className="text-bad" onClick={onDelete}>
          Delete request
        </Button>
      </div>
    </div>
  );
}
