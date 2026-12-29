import { ContactSection } from "@/components/website/ContactSection";
import { pageMetadata } from "@/lib/metadata";

const TEXT = "Ask a question or tell us about your call center.";

export const metadata = pageMetadata("Contact us", TEXT, "/contact");

export default function ContactPage() {
  return <ContactSection heading="h1" title="Contact us" text={TEXT} startWith="contact" />;
}
