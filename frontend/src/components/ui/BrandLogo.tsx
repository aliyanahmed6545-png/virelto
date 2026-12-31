import Image from "next/image";
import { cn } from "@/lib/cn";
import { Logo } from "./Logo";

interface BrandLogoProps {
  /** Address of the logo from the settings. Empty shows the drawn VIRELTO logo. */
  src: string;
  name: string;
  tone?: "color" | "white";
  shape?: "full" | "mark";
  animated?: boolean;
  className?: string;
}

/** The logo of the public website. */
export function BrandLogo({ src, name, className, tone, ...drawing }: BrandLogoProps) {
  if (!src) return <Logo tone={tone} className={className} {...drawing} />;
  const picture = <Image src={src} alt={name} width={480} height={160} className={cn("max-w-[240px] object-contain", className)} />;
  // An uploaded logo has its own colors, so on navy it stands on a white card.
  return tone === "white" ? <span className="mb-4 block w-fit rounded-control bg-white p-3 [&_img]:mb-0">{picture}</span> : picture;
}
