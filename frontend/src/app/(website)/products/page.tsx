import { ListingPage } from "@/components/website/listing/ListingPage";
import { getProducts } from "@/lib/data/catalog";
import { pageMetadata } from "@/lib/metadata";

const TEXT =
  "Dialers, phone systems and call center software. Open one to see what it does and a sample screen.";

export const metadata = pageMetadata("Products", TEXT, "/products");

export default async function ProductsPage() {
  return (
    <ListingPage
      icon="products"
      name="Products"
      title="Eleven tools for calling out"
      text={TEXT}
      base="/products"
      items={await getProducts()}
    />
  );
}
