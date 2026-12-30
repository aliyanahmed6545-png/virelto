import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getProducts } from "@/lib/data/catalog";
import { Keypad } from "./Keypad";

export async function KeypadSection() {
  const products = await getProducts();
  if (products.length === 0) return null;
  return (
    <section id="products" className="band bg-pale">
      <Container>
        <SectionHeading
          title="Press a key to see each product"
          text="Eleven products, all built for calling out. Use the keypad, or type the number on your keyboard while it's selected."
        />
        <Keypad
          products={products.map(({ slug, icon, name, key, description, points, goodFor, usedIn }) => ({
            slug, icon, name, key, description, points, goodFor, usedIn,
          }))}
        />
      </Container>
    </section>
  );
}
