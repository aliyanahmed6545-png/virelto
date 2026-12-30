import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getIndustries, getProducts } from "@/lib/data/catalog";
import { IndustryTabs } from "./IndustryTabs";

export async function IndustriesSection() {
  const [industries, products] = await Promise.all([getIndustries(), getProducts()]);
  if (industries.length === 0) return null;
  return (
    <section id="industries" className="band bg-orange text-navy">
      <Container>
        <SectionHeading
          title="What a call sounds like in your industry"
          text="Sample conversations, written to show where the software helps the agent."
          textClass="text-navy"
        />
        <IndustryTabs
          industries={industries.map((item) => ({
            slug: item.slug,
            name: item.name,
            callTitle: item.callTitle,
            description: item.description,
            messages: item.sample.messages,
            product: item.suggestedProduct,
            productName: products.find((p) => p.slug === item.suggestedProduct)?.name ?? "",
          }))}
        />
      </Container>
    </section>
  );
}
