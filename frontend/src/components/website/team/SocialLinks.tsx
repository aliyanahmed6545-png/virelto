import type { ReactNode } from "react";
import type { TeamMember } from "@/types/content";

// Lucide has no brand icons, so these three are drawn here in the same line style.
const drawings: Record<"whatsapp" | "instagram" | "facebook", ReactNode> = {
  whatsapp: (
    <>
      <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
      <path d="M9.6 8.2 8.4 9.3c.3 3.4 2.9 6 6.3 6.3l1.1-1.2-2-1.5-1 .7a5 5 0 0 1-2.4-2.4l.7-1z" />
    </>
  ),
  instagram: (
    <>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.5 6.5h.01" />
    </>
  ),
  facebook: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
};

/** The links of one person. A link that is empty is not shown. */
export function SocialLinks({ member }: { member: TeamMember }) {
  const links = [
    { key: "whatsapp" as const, label: "WhatsApp", href: member.whatsapp && `https://wa.me/${member.whatsapp}` },
    { key: "instagram" as const, label: "Instagram", href: member.instagram },
    { key: "facebook" as const, label: "Facebook", href: member.facebook },
  ].filter((link) => link.href);

  if (links.length === 0) return <p className="text-[15px] text-on-navy">Links to be added</p>;

  return (
    <ul className="grid gap-2">
      {links.map((link) => (
        <li key={link.key}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${member.name} on ${link.label}, opens in a new tab`}
            className="flex min-h-11 items-center gap-3 rounded-control bg-navy-2 px-3.5 font-semibold no-underline transition-colors hover:bg-orange hover:text-navy"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className="size-[22px] fill-none stroke-current" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
              {drawings[link.key]}
            </svg>
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
