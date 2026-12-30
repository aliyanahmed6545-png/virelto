import { ListingPage } from "@/components/website/listing/ListingPage";
import { countOf } from "@/lib/count-of";
import { getProducts } from "@/lib/data/catalog";
import { pageMetadata } from "@/lib/metadata";

const TEXT =
  "Dialers, phone systems and call center software. Open one to see what it does and a sample screen.";

export const metadata = pageMetadata("Products", TEXT, "/products");

export default async function ProductsPage() {
  const products = await getProducts();
  return (
    <ListingPage
      icon="products"
      name="Products"
      title={`${countOf(products.length, "tool")} for calling out`}
      text={TEXT}
      base="/products"
      items={products}
    />
  );
}
