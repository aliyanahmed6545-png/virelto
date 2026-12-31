import { ListingPage } from "@/components/website/listing/ListingPage";
import { getSolutions } from "@/lib/data/catalog";
import { getTexts } from "@/lib/data/site";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata() {
  return pageMetadata("Solutions", (await getTexts("pages")).solutionsText, "/solutions");
}

export default async function SolutionsPage() {
  const [items, texts] = await Promise.all([getSolutions(), getTexts("pages")]);
  return <ListingPage icon="solutions" name="Solutions" title={texts.solutionsTitle} text={texts.solutionsText} base="/solutions" items={items} />;
}
