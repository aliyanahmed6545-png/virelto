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
import { SimulationSection } from "@/components/website/simulation/SimulationSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <SimulationSection />
      <SolutionsRow />
      <KeypadSection />
      <WhyVirelto />
      <FeaturesSection />
      <IndustriesSection />
      <CrmSection />
      <TestimonialsSection />
      <BlogSection />
      <ContactSection above="#E7EFFF" />
    </>
  );
}
