import type { ReactNode } from "react";
import Image from "next/image";
import { cn } from "@/lib/cn";
import { BLOG_DRAWINGS } from "@/types/content";

const covers: Record<(typeof BLOG_DRAWINGS)[number], ReactNode> = {
  routes: (
    <>
      <path fill="#1E5EF3" d="M0 0h360v210H0z" />
      <g fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round">
        <path d="M50 105h90M220 55C180 55 180 105 140 105s40 0 80 0M140 105c40 0 40 50 80 50" />
      </g>
      <circle cx="50" cy="105" r="20" fill="#FF8A35" />
      <circle cx="240" cy="55" r="18" fill="#fff" />
      <circle cx="240" cy="105" r="18" fill="#FF8A35" />
      <circle cx="240" cy="155" r="18" fill="#fff" />
    </>
  ),
  lists: (
    <>
      <path fill="#0B1530" d="M0 0h360v210H0z" />
      {[36, 79, 122, 165].map((y) => (
        <rect key={y} x="70" y={y} width="220" height="34" rx="10" fill={y === 79 ? "#FF8A35" : "#24407F"} />
      ))}
      <path d="M58 96h244" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
    </>
  ),
  "caller-id": (
    <>
      <path fill="#FF8A35" d="M0 0h360v210H0z" />
      <rect x="125" y="28" width="110" height="220" rx="20" fill="#0B1530" />
      <rect x="134" y="40" width="92" height="180" rx="12" fill="#CFE0FF" />
      <circle cx="180" cy="92" r="22" fill="#1546C4" />
      <path d="M155 132h50M163 146h34" stroke="#0B1530" strokeWidth="6" strokeLinecap="round" />
      <g fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round">
        <path d="M100 70a40 40 0 0 0 0 50M78 54a66 66 0 0 0 0 82M260 70a40 40 0 0 1 0 50M282 54a66 66 0 0 1 0 82" />
      </g>
    </>
  ),
};

interface ArticleCoverProps {
  /** The name of a drawing, or the address of an uploaded picture. */
  cover: string;
  alt?: string;
  /** True on the page of the article, where the picture is wide. */
  large?: boolean;
  className?: string;
}

export function ArticleCover({ cover, alt = "", large, className }: ArticleCoverProps) {
  const drawing = BLOG_DRAWINGS.find((name) => name === cover) ?? (cover ? null : BLOG_DRAWINGS[0]);
  if (!drawing) {
    return (
      <Image
        src={cover}
        alt={alt}
        width={720}
        height={420}
        sizes={large ? "(max-width: 860px) 100vw, 820px" : "(max-width: 860px) 100vw, 400px"}
        className={cn("aspect-[360/210] object-cover", className)}
      />
    );
  }
  return (
    <svg viewBox="0 0 360 210" aria-hidden="true" className={className}>
      {covers[drawing]}
    </svg>
  );
}
