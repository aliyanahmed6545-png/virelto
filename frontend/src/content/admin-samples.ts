import type { MediaFile } from "@/types/admin";

// Files for the media screen. Module B7 replaces this list.
export const media: MediaFile[] = [
  { id: "hero", name: "hero-call-center.jpg", src: "/images/hero-call-center.jpg", alt: "Call center agents wearing headsets at a shared desk", size: "158 KB", usedOn: "Homepage" },
  { id: "logo", name: "virelto-logo.svg", src: "/logo/virelto-logo.svg", alt: "VIRELTO Telecom Solutions", size: "10 KB", usedOn: "Header" },
  { id: "mark", name: "virelto-mark.svg", src: "/logo/virelto-mark.svg", alt: "VIRELTO symbol", size: "2 KB", usedOn: "Chat window" },
];
