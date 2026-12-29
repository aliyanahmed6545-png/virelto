import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s | VIRELTO admin" },
  robots: { index: false, follow: false },
};

/** TODO (B4): remove this rule when login works. Until then the live site hides every admin page. */
export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  if (process.env.NODE_ENV === "production") notFound();
  return children;
}
