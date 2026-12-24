import Link from "next/link";
import { cn } from "@/lib/cn";

interface BreadcrumbProps {
  trail?: { name: string; href: string }[];
  current: string;
  className?: string;
}

/** "Home / Products / Power Dialer", for navy page headers. */
export function Breadcrumb({ trail = [], current, className }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className={cn("text-[15px] text-on-navy", className)}>
      <ol className="flex flex-wrap items-center gap-x-2">
        {[{ name: "Home", href: "/" }, ...trail].map((step) => (
          <li key={step.href} className="flex items-center gap-2">
            <Link href={step.href} className="flex min-h-11 items-center underline underline-offset-4 hover:text-white">
              {step.name}
            </Link>
            <span aria-hidden="true">/</span>
          </li>
        ))}
        <li aria-current="page">{current}</li>
      </ol>
    </nav>
  );
}
