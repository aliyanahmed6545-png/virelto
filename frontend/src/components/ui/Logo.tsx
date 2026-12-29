import { useId, type CSSProperties } from "react";
import { LETTERS, SOLUTIONS, TELECOM } from "./logo-paths";

const SWOOSH =
  "M137 362C100 392 72 425 82 444C95 470 165 452 230 415C320 368 420 300 487 257C400 292 300 330 225 378C165 412 118 432 108 414C103 400 120 380 137 362Z";
const NEEDLE =
  "M1221 425L1283 351Q1290 343 1299 340L1391 282L1311 364Q1304 371 1296 374Z";
const ARCS = [
  "M449 222A58 58 0 0 1 504.1 262",
  "M449 199A81 81 0 0 1 528 262",
  "M449 172A108 108 0 0 1 555.5 262",
];

const COLORS = {
  color: { v: ["#0C6BE0", "#071F5C"], text: ["#0D3687", "#061542"], small: "#0A1F57", accent: "#F96A00" },
  white: { v: ["#7FB0FF", "#2F74FF"], text: ["#fff", "#fff"], small: "#fff", accent: "#FF9A3D" },
};

interface LogoProps {
  tone?: "color" | "white";
  /** "mark" is the V symbol without the words. */
  shape?: "full" | "mark";
  animated?: boolean;
  className?: string;
}

export function Logo({ tone = "color", shape = "full", animated = false, className }: LogoProps) {
  // A unique id for each copy, so gradients and masks never clash on one page.
  const id = useId();
  const c = COLORS[tone];
  const full = shape === "full";
  const cls = (name: string) => (animated ? name : undefined);
  const delay = (s: number) => (animated ? ({ "--d": `${s}s` } as CSSProperties) : undefined);
  const url = (name: string) => `url(#${id}${name})`;

  return (
    <svg
      viewBox={full ? "70 155 1332 360" : "70 155 505 365"}
      role="img"
      aria-label="VIRELTO Telecom Solutions"
      className={className}
    >
      <defs>
        <linearGradient id={`${id}v`} x1=".85" y1="0" x2=".45" y2="1">
          <stop stopColor={c.v[0]} />
          <stop offset=".6" stopColor={c.v[1]} />
        </linearGradient>
        <linearGradient id={`${id}w`} gradientUnits="userSpaceOnUse" x1="0" y1="296" x2="0" y2="425">
          <stop stopColor={c.text[0]} />
          <stop offset="1" stopColor={c.text[1]} />
        </linearGradient>
        <linearGradient id={`${id}s`}>
          <stop stopColor="#FF5208" />
          <stop offset="1" stopColor="#FFA21F" />
        </linearGradient>
        <mask id={`${id}k`} maskUnits="userSpaceOnUse" x="60" y="140" width="520" height="400">
          <path fill="#fff" d="M60 140h520v400H60z" />
          <path d={SWOOSH} stroke="#000" strokeWidth="16" />
        </mask>
        <mask id={`${id}m`} maskUnits="userSpaceOnUse" x="60" y="140" width="520" height="400">
          <path
            className={cls("logo-swoosh")}
            pathLength="1"
            d="M140 358C98 392 84 426 98 438C120 456 180 428 230 398C310 350 410 295 492 254"
            fill="none"
            stroke="#fff"
            strokeWidth="80"
          />
        </mask>
        <mask id={`${id}n`} maskUnits="userSpaceOnUse" x="1200" y="270" width="210" height="170">
          <path fill="#fff" d="M1200 270h210v170h-210z" />
          <path d={NEEDLE} stroke="#000" strokeWidth="13" />
        </mask>
      </defs>

      <g mask={url("k")}>
        <path
          className={cls("logo-v")}
          fill={url("v")}
          d="M120 256H226Q242 256 250 270L302 354Q308 364 303 374L285 415L373 264Q383 247 402 247H473L326 487Q297 524 268 487Z"
        />
      </g>
      <g mask={url("m")}>
        <path fill={url("s")} d={SWOOSH} />
      </g>
      {ARCS.map((d, i) => (
        <path
          key={d}
          className={cls("logo-arc")}
          style={delay(1.05 + i * 0.13)}
          d={d}
          fill="none"
          stroke={url("s")}
          strokeWidth="15"
        />
      ))}

      {full && (
        <>
          <path className={cls("logo-divider")} d="M494 297h5v206h-5z" fill={c.small} />
          {LETTERS.map((d, i) => (
            <path
              key={d}
              className={cls("logo-letter")}
              style={delay(0.75 + i * 0.07)}
              fill={url("w")}
              d={d}
            />
          ))}
          <g mask={url("n")}>
            <ellipse
              className={cls("logo-o")}
              pathLength="1"
              cx="1297"
              cy="361"
              rx="57"
              ry="50"
              fill="none"
              stroke={url("w")}
              strokeWidth="30"
            />
          </g>
          <path className={cls("logo-needle")} fill={url("s")} d={NEEDLE} />
          <path className={cls("logo-text")} style={delay(1.5)} fill={c.small} d={TELECOM} />
          <path className={cls("logo-text")} style={delay(1.65)} fill={c.accent} d={SOLUTIONS} />
        </>
      )}
    </svg>
  );
}
