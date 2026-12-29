import { cn } from "@/lib/cn";
import type { SampleRow, Tone } from "@/types/content";

const dots: Record<Tone, string> = { good: "bg-good", attention: "bg-orange", stopped: "bg-[#d0342a]" };

function Rows({ rows }: { rows: SampleRow[] }) {
  return (
    <dl>
      {rows.map((row) => (
        <div key={row.label} className="flex min-h-[50px] items-center gap-3 rounded-control px-2.5 py-1.5 text-[15px] even:bg-pale">
          {row.tone && <i aria-hidden="true" className={cn("size-[11px] shrink-0 rounded-full", dots[row.tone])} />}
          <dt>{row.label}</dt>
          <dd className="ml-auto text-right font-bold">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}

const AGENTS: SampleRow[] = [
  { label: "Agent 1", value: "Talking, 2:14", tone: "good" },
  { label: "Agent 2", value: "Waiting, 0:06", tone: "attention" },
  { label: "Agent 3", value: "Talking, 5:40", tone: "good" },
  { label: "Agent 4", value: "On a break", tone: "stopped" },
  { label: "Agent 5", value: "Talking, 0:52", tone: "good" },
];

export function AgentBoard() {
  return <Rows rows={AGENTS} />;
}

export function NumberList({ rows }: { rows: SampleRow[] }) {
  return <Rows rows={rows} />;
}

export function RecordCard({ title, rows }: { title: string; rows: SampleRow[] }) {
  return (
    <>
      <p className="px-2.5 pb-2 pt-1 text-lg font-bold leading-tight">{title}</p>
      <Rows rows={rows} />
    </>
  );
}
