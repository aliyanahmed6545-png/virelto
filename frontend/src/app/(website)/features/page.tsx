import { ListingPage } from "@/components/website/listing/ListingPage";
import { getFeatures } from "@/lib/data/catalog";
import { pageMetadata } from "@/lib/metadata";

const TEXT =
  "The tools for agents and managers, from starting a campaign to finding a recording.";

export const metadata = pageMetadata("Features", TEXT, "/features");

export default async function FeaturesPage() {
  return (
    <ListingPage
      icon="features"
      name="Features"
      title="What teams use on every call"
      text={TEXT}
      base="/features"
      items={await getFeatures()}
    />
  );
}
