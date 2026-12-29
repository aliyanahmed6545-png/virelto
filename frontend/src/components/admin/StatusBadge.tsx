import { Badge, type BadgeTone } from "@/components/ui/Badge";
import type { RequestStatus } from "@/types/admin";

// Orange only for "New", because it needs attention.
const tones: Record<RequestStatus, BadgeTone> = {
  New: "orange",
  "In progress": "blue",
  Contacted: "blue",
  Completed: "green",
  Rejected: "grey",
};

export function StatusBadge({ status }: { status: RequestStatus }) {
  return <Badge tone={tones[status]}>{status}</Badge>;
}
