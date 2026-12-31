import { ContactSection } from "@/components/website/ContactSection";
import { BlogSection } from "@/components/website/home/BlogSection";
import { CrmSection } from "@/components/website/home/CrmSection";
import { FeaturesSection } from "@/components/website/home/FeaturesSection";
import { Hero } from "@/components/website/home/Hero";
import { IndustriesSection } from "@/components/website/home/IndustriesSection";
import { KeypadSection } from "@/components/website/home/KeypadSection";
import { SolutionsRow } from "@/components/website/home/SolutionsRow";
import { TestimonialsSection } from "@/components/website/home/TestimonialsSection";
import { WhyVirelto } from "@/components/website/home/WhyVirelto";
import { getArticles, getTexts } from "@/lib/data/site";
import { SimulationSection } from "@/components/website/simulation/SimulationSection";

export default async function HomePage() {
  const [{ simulationTitle }, articles] = await Promise.all([getTexts("home"), getArticles()]);
  return (
    <>
      <Hero />
      <SimulationSection title={simulationTitle} />
      <SolutionsRow />
      <KeypadSection />
      <WhyVirelto />
      <FeaturesSection />
      <IndustriesSection />
      <CrmSection />
      <TestimonialsSection />
      <BlogSection />
      <ContactSection above={articles.length ? "#E7EFFF" : "#fff"} />
    </>
  );
}
