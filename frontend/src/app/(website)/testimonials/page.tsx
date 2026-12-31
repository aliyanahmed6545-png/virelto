import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageHeader } from "@/components/website/PageHeader";
import { TestimonialCard } from "@/components/website/TestimonialCard";
import { getTestimonials, getTexts } from "@/lib/data/site";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata() {
  return pageMetadata("Client stories", (await getTexts("pages")).testimonialsText, "/testimonials");
}

export default async function TestimonialsPage() {
  const [testimonials, texts] = await Promise.all([getTestimonials(), getTexts("pages")]);
  return (
    <>
      <PageHeader icon="testimonials" name="Client stories" title={texts.testimonialsTitle} text={texts.testimonialsText} />
      <section className="band pt-[clamp(24px,3vw,44px)]!">
        <Container>
          {testimonials.length === 0 && (
            <EmptyState icon="testimonials" title="No client stories yet" text="New stories will appear here." />
          )}
          {testimonials.some((item) => item.placeholder) && testimonials.every((item) => item.placeholder) && (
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
