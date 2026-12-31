import { ListingPage } from "@/components/website/listing/ListingPage";
import { getIndustries } from "@/lib/data/catalog";
import { getTexts } from "@/lib/data/site";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata() {
  return pageMetadata("Industries", (await getTexts("pages")).industriesText, "/industries");
}

export default async function IndustriesPage() {
  const [items, texts] = await Promise.all([getIndustries(), getTexts("pages")]);
  return <ListingPage icon="industries" name="Industries" title={texts.industriesTitle} text={texts.industriesText} base="/industries" items={items} />;
}
