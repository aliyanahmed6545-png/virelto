import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getTestimonials, getTexts } from "@/lib/data/site";
import { TestimonialCard } from "../TestimonialCard";

export async function TestimonialsSection() {
  const [testimonials, texts] = await Promise.all([getTestimonials(), getTexts("home")]);
  if (testimonials.length === 0) return null;
  const waiting = testimonials.every((item) => item.placeholder);
  return (
    <section className="band pt-0!">
      <Container>
        <SectionHeading
          title={texts.testimonialsTitle}
          text={waiting ? "Real quotes, names and logos go here once VIRELTO's clients agree to them." : undefined}
        />
        <Reveal className="grid grid-cols-3 gap-4 max-[860px]:grid-cols-1 max-[860px]:[&>figure:nth-child(3)]:hidden">
          {testimonials.slice(0, 3).map((item) => (
            <TestimonialCard key={item.id} item={item} />
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
