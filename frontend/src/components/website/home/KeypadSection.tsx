import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fillCount } from "@/lib/count-of";
import { getProducts } from "@/lib/data/catalog";
import { getTexts } from "@/lib/data/site";
import { Keypad } from "./Keypad";

export async function KeypadSection() {
  const [products, texts] = await Promise.all([getProducts(), getTexts("home")]);
  // A product without a key is in the menu and on the products page, but not here.
  const onKeypad = products.filter((product) => product.key);
  if (onKeypad.length === 0) return null;
  return (
    <section id="products" className="band bg-pale">
      <Container>
        <SectionHeading
          title={texts.keypadTitle}
          text={fillCount(texts.keypadText, products.length)}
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
