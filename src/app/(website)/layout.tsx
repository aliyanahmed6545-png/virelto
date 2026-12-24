import { SiteShell } from "@/components/website/SiteShell";

export default function WebsiteLayout({ children }: LayoutProps<"/">) {
  return <SiteShell>{children}</SiteShell>;
}
