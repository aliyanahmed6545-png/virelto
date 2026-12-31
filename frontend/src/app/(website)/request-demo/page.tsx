import { ContactSection } from "@/components/website/ContactSection";
import { getTexts } from "@/lib/data/site";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata() {
  return pageMetadata("Request a demo", (await getTexts("pages")).demoText, "/request-demo");
}

export default async function RequestDemoPage() {
  const texts = await getTexts("pages");
  return <ContactSection heading="h1" title={texts.demoTitle} text={texts.demoText} startWith="demo" only />;
}
