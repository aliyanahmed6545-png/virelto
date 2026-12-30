import type { ReactNode } from "react";
import { IconTile } from "@/components/ui/IconTile";

/** A blinking orange dot. */
function Dot({ cx, cy, r = 2.4, order = 0 }: { cx: number; cy: number; r?: number; order?: number }) {
  return (
    <circle cx={cx} cy={cy} r={r} stroke="none" className="animate-blink fill-orange" style={{ animationDelay: `${order * 0.4}s` }} />
  );
}

const pictures: Record<string, ReactNode> = {
  "voip-routes": (
    <>
      <circle cx="24" cy="24" r="19" />
      <path d="M5 24h38M8 14h32M8 34h32" />
      <ellipse className="origin-[24px_24px] animate-spin-globe" cx="24" cy="24" rx="9" ry="19" />
    </>
  ),
  "vc-dialer": (
    <>
      <path d="M8 28v-5a16 16 0 0 1 32 0v5M40 34v2a6 6 0 0 1-6 6h-6" />
      <rect x="4" y="26" width="9" height="13" rx="4" />
      <rect x="35" y="26" width="9" height="13" rx="4" />
      <Dot cx={25} cy={42} r={3.5} />
    </>
  ),
  "sip-trunking": (
    <>
      {[6, 19, 32].map((y, i) => (
        <g key={y}>
          <rect x="6" y={y} width="36" height="10" rx="3" />
          <Dot cx={13} cy={y + 5} order={i} />
        </g>
      ))}
    </>
  ),
  "cloud-telephony": (
    <>
      <path d="M14 39a10 10 0 0 1-1-20 12 12 0 0 1 23-1 10.5 10.5 0 0 1-1 21z" />
      <path
        stroke="none"
        className="origin-[24px_24px] animate-ring fill-orange"
        d="M18.5 20.5c.8-.8 2-.7 2.7.2l1.3 1.8c.5.7.4 1.6-.2 2.2l-.6.6c.9 1.7 2.2 3 3.9 3.9l.6-.6c.6-.6 1.5-.7 2.2-.2l1.8 1.3c.9.7 1 1.9.2 2.7-1.3 1.3-3.2 1.7-4.9 1-3.3-1.3-6.7-4.7-8-8-.7-1.7-.3-3.6 1-4.9z"
      />
    </>
  ),
  "ivr-system": (
    <>
      <rect x="10" y="4" width="28" height="40" rx="6" />
      <path d="M17 12h14" />
      {[17, 24, 31].map((x, i) => (
        <Dot key={x} cx={x} cy={21} r={2.6} order={i} />
      ))}
      <path d="M17 29h.01M24 29h.01M31 29h.01M17 36h.01M24 36h.01M31 36h.01" strokeWidth="4" />
    </>
  ),
};

/** The large animated icon of a solution. A new solution without a drawing gets its icon tile. */
export function SolutionPicture({ slug, icon }: { slug: string; icon: string }) {
  const picture = pictures[slug];
  if (!picture) return <IconTile icon={icon} size="md" className="mb-3.5 max-[1000px]:row-span-2" />;
  return (
    <svg
      viewBox="0 0 48 48"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="mb-3.5 size-16 text-deep max-[1000px]:row-span-2 max-[1000px]:mb-0"
    >
      {picture}
    </svg>
  );
}
