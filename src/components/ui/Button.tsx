import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "orange" | "outline" | "blue" | "danger";

const base =
  "inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-control px-6 font-bold no-underline transition-[transform,background-color] duration-[240ms] ease-brand active:scale-[.97] disabled:opacity-60 [&_svg]:size-[18px] [&_svg]:shrink-0 [&_svg]:transition-transform [&_svg]:duration-[240ms] hover:[&_svg]:translate-x-1";

const variants: Record<Variant, string> = {
  orange: "bg-orange text-navy hover:-translate-y-0.5 hover:bg-orange-2",
  outline: "shadow-[inset_0_0_0_2px_currentColor] hover:bg-current/10",
  blue: "bg-deep text-white hover:-translate-y-0.5 hover:bg-blue",
  danger: "bg-bad text-white hover:-translate-y-0.5",
};

export function buttonClass(variant: Variant = "orange", className?: string) {
  return cn(base, variants[variant], className);
}

interface ButtonProps extends ComponentProps<"button"> {
  variant?: Variant;
}

export function Button({ variant, className, type = "button", ...rest }: ButtonProps) {
  return <button type={type} className={buttonClass(variant, className)} {...rest} />;
}

interface ButtonLinkProps {
  href: string;
  variant?: Variant;
  className?: string;
  children: ReactNode;
}

/** Looks like a button, goes to a page. Links to other sites open in a new tab. */
export function ButtonLink({ href, variant, className, children }: ButtonLinkProps) {
  const cls = buttonClass(variant, className);
  if (href.startsWith("http")) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
