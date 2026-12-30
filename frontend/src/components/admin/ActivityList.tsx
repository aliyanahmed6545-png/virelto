import { officeDateTime } from "@/lib/office-time";
import type { ActivityLine } from "@/types/admin";

/** Who changed what, and when. Newest first. */
export function ActivityList({ lines }: { lines: ActivityLine[] }) {
  if (!lines.length) return <p className="text-muted">No changes yet.</p>;
  return (
    <ul>
      {lines.map((line) => (
        <li key={line.id} className="border-t border-line py-2.5">
          <p className="font-semibold">{line.what}</p>
          <p className="text-sm text-muted">
            {line.by}, {officeDateTime(line.at)}
          </p>
        </li>
      ))}
    </ul>
  );
}
