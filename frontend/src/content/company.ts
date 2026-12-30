import type { AboutContent, Integration, Testimonial } from "@/types/content";

/** Empty until VIRELTO confirms which CRMs it supports. Do not guess. */
export const integrations: Integration[] = [];

/** Placeholders. Real quotes need the client's written permission. */
export const testimonials: Testimonial[] = [1, 2, 3].map((n) => ({
  id: `placeholder-${n}`,
  quote: "Client quote goes here.",
  name: "Name, role and company",
  role: "",
  placeholder: true,
}));

/** Draft text for the About page. No history, numbers or certificates until the client sends them. */
export const about: AboutContent = {
  intro:
    "VIRELTO sets up the dialer, the voice routes and the reporting for outbound call centers. One team looks after the dialer and the lines it runs on, so there is one place to call when something needs fixing.",
  mission:
    "Help agents spend the shift talking to people instead of listening to the phone ring.",
  vision:
    "Outbound calling that is simple to run for the team and respectful to the person who answers.",
  values: [
    { icon: "internal-chat", title: "Plain answers", text: "We explain what a setup does and what it does not do, in simple words." },
    { icon: "dnc-lists", title: "Respect for the person called", text: "Do-not-call lists and calling hours come first, not last." },
    { icon: "home-services", title: "Fix it, then explain it", text: "When something breaks we sort it out, then tell you what happened." },
    { icon: "insurance", title: "Care with data", text: "Recordings and contact details are opened only by the people who need them." },
  ],
};
