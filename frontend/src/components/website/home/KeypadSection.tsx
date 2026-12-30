import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { countOf } from "@/lib/count-of";
import { getProducts } from "@/lib/data/catalog";
import { Keypad } from "./Keypad";

export async function KeypadSection() {
  const products = await getProducts();
  // A product without a key is in the menu and on the products page, but not here.
  const onKeypad = products.filter((product) => product.key);
  if (onKeypad.length === 0) return null;
  return (
    <section id="products" className="band bg-pale">
      <Container>
        <SectionHeading
          title="Press a key to see each product"
          text={`${countOf(products.length, "product")}, all built for calling out. Use the keypad, or type the number on your keyboard while it's selected.`}
        />
        <Keypad
          products={onKeypad.map(({ slug, icon, name, key, description, points, goodFor, usedIn }) => ({
            slug, icon, name, key, description, points, goodFor, usedIn,
          }))}
        />
      </Container>
    </section>
  );
}
