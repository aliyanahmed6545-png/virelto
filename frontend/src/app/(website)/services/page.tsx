import { ListingPage } from "@/components/website/listing/ListingPage";
import { getServices } from "@/lib/data/catalog";
import { pageMetadata } from "@/lib/metadata";

const TEXT = "Help with your website, from building it to helping people find it.";

export const metadata = pageMetadata("Services", TEXT, "/services");

export default async function ServicesPage() {
  return (
    <ListingPage
      icon="services"
      name="Services"
      title="Websites and search"
      text={TEXT}
      base="/services"
      items={await getServices()}
    />
  );
}
