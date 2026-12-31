import { ListingPage } from "@/components/website/listing/ListingPage";
import { fillCount } from "@/lib/count-of";
import { getProducts } from "@/lib/data/catalog";
import { getTexts } from "@/lib/data/site";
import { pageMetadata } from "@/lib/metadata";

async function getPage() {
  const [products, texts] = await Promise.all([getProducts(), getTexts("pages")]);
  return {
    products,
    title: fillCount(texts.productsTitle, products.length),
    text: fillCount(texts.productsText, products.length),
  };
}

export async function generateMetadata() {
  return pageMetadata("Products", (await getPage()).text, "/products");
}

export default async function ProductsPage() {
  const { products, title, text } = await getPage();
  return <ListingPage icon="products" name="Products" title={title} text={text} base="/products" items={products} />;
}
