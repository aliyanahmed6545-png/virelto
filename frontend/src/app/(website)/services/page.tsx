import { ListingPage } from "@/components/website/listing/ListingPage";
import { getServices } from "@/lib/data/catalog";
import { getTexts } from "@/lib/data/site";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata() {
  return pageMetadata("Services", (await getTexts("pages")).servicesText, "/services");
}

export default async function ServicesPage() {
  const [items, texts] = await Promise.all([getServices(), getTexts("pages")]);
  return <ListingPage icon="services" name="Services" title={texts.servicesTitle} text={texts.servicesText} base="/services" items={items} />;
}
