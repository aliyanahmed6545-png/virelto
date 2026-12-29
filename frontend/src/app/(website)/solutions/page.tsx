import { ListingPage } from "@/components/website/listing/ListingPage";
import { getSolutions } from "@/lib/data/catalog";
import { pageMetadata } from "@/lib/metadata";

const TEXT =
  "Everything between your agents and the phone network.";

export const metadata = pageMetadata("Solutions", TEXT, "/solutions");

export default async function SolutionsPage() {
  return (
    <ListingPage
      icon="solutions"
      name="Solutions"
      title="Lines, routes and phone systems"
      text={TEXT}
      base="/solutions"
      items={await getSolutions()}
    />
  );
}
