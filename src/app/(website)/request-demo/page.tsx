import { ContactSection } from "@/components/website/ContactSection";
import { pageMetadata } from "@/lib/metadata";

const TEXT = "Say how many agents you have and who you call. We will show you a setup that fits.";

export const metadata = pageMetadata("Request a demo", TEXT, "/request-demo");

export default function RequestDemoPage() {
  return <ContactSection heading="h1" title="Request a demo" text={TEXT} startWith="demo" only />;
}
