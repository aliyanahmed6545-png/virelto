import { ListingPage } from "@/components/website/listing/ListingPage";
import { getIndustries } from "@/lib/data/catalog";
import { pageMetadata } from "@/lib/metadata";

const TEXT =
  "See a sample call and a suggested dialer for each type of business.";

export const metadata = pageMetadata("Industries", TEXT, "/industries");

export default async function IndustriesPage() {
  return (
    <ListingPage
      icon="industries"
      name="Industries"
      title="Calling for your kind of business"
      text={TEXT}
      base="/industries"
      items={await getIndustries()}
    />
  );
}
