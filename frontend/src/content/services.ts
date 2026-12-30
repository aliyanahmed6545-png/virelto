import type { Service } from "@/types/content";

// Draft text, not from the approved design. The client must check it.
export const services: Service[] = [
  {
    slug: "web-development",
    icon: "web-development",
    name: "Web development",
    description: "Websites for your business, planned, designed and built to work well on phones and computers.",
    points: [
      "Pages designed around what your customers need",
      "Works on phones, tablets and computers",
      "Contact forms that make it easy to reach you",
    ],
    sample: {
      type: "record",
      title: "Website project",
      rows: [
        { label: "Page plan", value: "Agreed" },
        { label: "Design", value: "Approved" },
        { label: "Phone version", value: "In progress" },
        { label: "Launch", value: "Next step" },
      ],
    },
    related: ["seo"],
  },
  {
    slug: "seo",
    icon: "seo",
    name: "SEO",
    description: "Search engine optimization: work on your website that helps people find it on Google and other search engines.",
    points: [
      "Find the words your customers search for",
      "Improve page titles, text and speed",
      "Clear reports on what was changed",
    ],
    sample: {
      type: "record",
      title: "Website check",
      rows: [
        { label: "Page titles", value: "Done" },
        { label: "Page descriptions", value: "Done" },
        { label: "Page speed", value: "In progress" },
        { label: "Broken links", value: "Next step" },
      ],
    },
    related: ["web-development"],
  },
];
