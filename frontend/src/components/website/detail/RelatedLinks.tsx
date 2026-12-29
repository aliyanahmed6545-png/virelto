import Link from "next/link";
import { IconTile } from "@/components/ui/IconTile";
import type { CatalogLink } from "@/types/content";

export function RelatedLinks({ title, links }: { title: string; links: CatalogLink[] }) {
  if (!links.length) return null;
  return (
    <>
      <h2 className="mt-[clamp(48px,6vw,80px)] text-[28px]">{title}</h2>
      <ul className="mt-[22px] grid grid-cols-4 gap-3 max-[900px]:grid-cols-2 max-[480px]:grid-cols-1">
        {links.map((link) => (
          <li key={link.slug}>
            <Link href={link.href} className="tile-host flex h-full min-h-20 items-center gap-3.5 rounded-card bg-pale p-3.5 font-bold no-underline">
              <IconTile icon={link.icon} />
              {link.name}
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
