import { ContactSection } from "@/components/website/ContactSection";
import { getTexts } from "@/lib/data/site";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata() {
  return pageMetadata("Contact us", (await getTexts("pages")).contactText, "/contact");
}

export default async function ContactPage() {
  const texts = await getTexts("pages");
  return <ContactSection heading="h1" title={texts.contactTitle} text={texts.contactText} startWith="contact" />;
}
