import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getFeatures } from "@/lib/data/catalog";
import { getTexts } from "@/lib/data/site";
import { FeaturesGrid } from "./FeaturesGrid";

export async function FeaturesSection() {
  const [features, texts] = await Promise.all([getFeatures(), getTexts("home")]);
  return (
    <section id="features" className="band bg-navy text-white">
      <Container>
        <SectionHeading title={texts.featuresTitle} text={texts.featuresText} textClass="text-on-navy" />
        <FeaturesGrid
          features={features.map(({ slug, icon, name, description, group }) => ({ slug, icon, name, description, group }))}
        />
      </Container>
    </section>
  );
}
