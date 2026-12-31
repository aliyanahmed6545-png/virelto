import { SiteShell } from "@/components/website/SiteShell";
import { siteMetadata } from "@/lib/metadata";

export const generateMetadata = siteMetadata;

export default function WebsiteLayout({ children }: LayoutProps<"/">) {
  return <SiteShell>{children}</SiteShell>;
}
