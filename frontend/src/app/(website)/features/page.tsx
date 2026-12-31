import { ListingPage } from "@/components/website/listing/ListingPage";
import { getFeatures } from "@/lib/data/catalog";
import { getTexts } from "@/lib/data/site";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata() {
  return pageMetadata("Features", (await getTexts("pages")).featuresText, "/features");
}

export default async function FeaturesPage() {
  const [items, texts] = await Promise.all([getFeatures(), getTexts("pages")]);
  return <ListingPage icon="features" name="Features" title={texts.featuresTitle} text={texts.featuresText} base="/features" items={items} />;
}
