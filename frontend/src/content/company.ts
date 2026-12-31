import type { Integration, Testimonial } from "@/types/content";

/** Empty until VIRELTO confirms which CRMs it supports. Do not guess. */
export const integrations: Integration[] = [];

/** Placeholders. Real quotes need the client's written permission. */
export const testimonials: Testimonial[] = [1, 2, 3].map((n) => ({
  id: `placeholder-${n}`,
  quote: "Client quote goes here.",
  name: "Name, role and company",
  role: "",
  photo: "",
  placeholder: true,
}));
