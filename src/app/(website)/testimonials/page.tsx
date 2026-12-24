import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/website/PageHeader";
import { TestimonialCard } from "@/components/website/TestimonialCard";
import { getTestimonials } from "@/lib/data/site";
import { pageMetadata } from "@/lib/metadata";

const TEXT = "What call centers say about working with VIRELTO.";

export const metadata = pageMetadata("Client stories", TEXT, "/testimonials");

export default async function TestimonialsPage() {
  const testimonials = await getTestimonials();
  return (
    <>
      <PageHeader icon="testimonials" name="Client stories" title="What clients say" text={TEXT} />
      <section className="band pt-[clamp(24px,3vw,44px)]!">
        <Container>
          {testimonials.every((item) => item.placeholder) && (
            <p className="mb-8 max-w-[60ch] text-[17px] text-muted">
              Real quotes, names and logos go here once VIRELTO&apos;s clients agree to them.
            </p>
          )}
          <div className="grid grid-cols-3 gap-4 max-[860px]:grid-cols-1">
            {testimonials.map((item) => (
              <TestimonialCard key={item.id} item={item} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
