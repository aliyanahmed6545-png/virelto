import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getFeatures } from "@/lib/data/catalog";
import { FeaturesGrid } from "./FeaturesGrid";

export async function FeaturesSection() {
  const features = await getFeatures();
  return (
    <section id="features" className="band bg-navy text-white">
      <Container>
        <SectionHeading title="The tools around every call" text="Pick a group to narrow the list." textClass="text-on-navy" />
        <FeaturesGrid
          features={features.map(({ slug, icon, name, description, group }) => ({ slug, icon, name, description, group }))}
        />
      </Container>
    </section>
  );
}
