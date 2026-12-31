import type { FieldConfig, FormConfig } from "@/types/admin";
import type { SiteTexts, TextGroup } from "@/types/content";

type FormFields<Name extends string> = Omit<FormConfig, "groups"> & {
  groups: { title: string; fields: (FieldConfig & { name: Name })[] }[];
};

const title = <Name extends string>(name: Name, label = "Title") => ({ name, label, type: "text", required: true, max: 120 }) as const;
const text = <Name extends string>(name: Name, label = "Text", hint?: string) => ({ name, label, type: "textarea", required: true, hint }) as const;
const COUNT_HINT = "The website changes {products} and {tools} into the real number, such as Eleven products.";

const benefit = (n: 1 | 2 | 3 | 4) => [title(`why${n}Title`, `Title ${n}`), text(`why${n}Text`, `Text ${n}`)];
const value = (n: 1 | 2 | 3 | 4 | 5 | 6) => ({
  title: `Value ${n}`,
  fields: [
    { ...title(`value${n}Title`), required: false, hint: "Leave the title empty to hide this value." },
    { ...text(`value${n}Text`), required: false },
    { name: `value${n}Icon`, label: "Icon", type: "icon", required: true } as const,
  ],
});
const listPage = (name: "products" | "features" | "industries" | "solutions" | "services", label: string, hint?: string) => ({
  title: label,
  fields: [{ ...title(`${name}Title`), hint }, title(`${name}Menu`, "Small text in the menu"), text(`${name}Text`)],
});

/** The forms under "Page texts". Every field is a text from content/site-texts.ts. */
export const textForms: { [Group in TextGroup]: FormFields<keyof SiteTexts[Group] & string> } = {
  home: {
    title: "Homepage",
    href: "/",
    groups: [
      {
        title: "Top of the page",
        fields: [
          { ...text("heroTitle", "Title", "Three short lines look best. Each line here is a line on the page."), max: 120 },
          text("heroText"),
          { name: "heroImage", label: "Picture", type: "image", hint: "A wide photo. Without one, the call center photo is shown." },
        ],
      },
      { title: "Dialing animation and solutions", fields: [title("simulationTitle", "Title of the animation"), title("solutionsTitle", "Title of the solutions")] },
      { title: "Products keypad", fields: [title("keypadTitle"), text("keypadText", "Text", COUNT_HINT)] },
      { title: "Why VIRELTO (also on the About page)", fields: [title("whyTitle"), text("whyText"), ...benefit(1), ...benefit(2), ...benefit(3), ...benefit(4)] },
      { title: "Features", fields: [title("featuresTitle"), text("featuresText")] },
      { title: "Industries", fields: [title("industriesTitle"), text("industriesText")] },
      { title: "CRM", fields: [title("crmTitle"), text("crmText")] },
      { title: "Testimonials and blog", fields: [title("testimonialsTitle", "Title of the testimonials"), title("blogTitle", "Title of the blog")] },
      { title: "Contact form (also below other pages)", fields: [title("contactTitle"), text("contactText")] },
    ],
  },
  about: {
    title: "About page",
    text: "The note \"Draft text\" disappears from the page the first time you save this form.",
    href: "/about",
    groups: [
      { title: "Top of the page", fields: [title("title"), text("text"), text("intro", "First paragraph")] },
      { title: "Mission and vision", fields: [title("missionTitle", "Title 1"), text("mission", "Text 1"), title("visionTitle", "Title 2"), text("vision", "Text 2")] },
      { title: "Values", fields: [title("valuesTitle")] },
      ...([1, 2, 3, 4, 5, 6] as const).map(value),
      { title: "Team", fields: [title("teamTitle"), text("teamText")] },
    ],
  },
  pages: {
    title: "Other pages",
    text: "The text of a page is also its description in search engines.",
    href: "/products",
    groups: [
      listPage("products", "Products", COUNT_HINT),
      listPage("features", "Features"),
      listPage("industries", "Industries"),
      listPage("solutions", "Solutions"),
      listPage("services", "Services"),
      { title: "Integrations", fields: [title("integrationsTitle"), text("integrationsText")] },
      { title: "Client stories", fields: [title("testimonialsTitle"), text("testimonialsText")] },
      { title: "Blog", fields: [title("blogTitle"), text("blogText")] },
      { title: "Contact us", fields: [title("contactTitle"), text("contactText")] },
      { title: "Request a demo", fields: [title("demoTitle"), text("demoText")] },
      { title: "Company menu", fields: [title("companyMenu", "Small text in the menu")] },
    ],
  },
  chat: {
    title: "Chatbot",
    text: "The menu of the chatbot and the names of the products come from the website by themselves.",
    href: "/",
    groups: [
      {
        title: "Answers",
        fields: [
          text("hello", "First message"),
          text("price", "When a visitor asks about prices"),
          text("solutions", "When a visitor asks about solutions"),
          text("person", "When a visitor wants to talk to a person"),
          text("inbound", "When a visitor asks about incoming calls"),
          text("unknown", "When the chatbot does not know the answer"),
        ],
      },
    ],
  },
};

/** The names of the social networks that the settings form offers, with the field for each one. */
export const SOCIAL_NETWORKS = { facebook: "Facebook", linkedin: "LinkedIn", instagram: "Instagram", youtube: "YouTube", x: "X" };

export const settingsForm: FormConfig = {
  title: "Website settings",
  href: "/",
  groups: [
    {
      title: "Company",
      fields: [
        { name: "companyName", label: "Company name", type: "text", required: true, max: 80 },
        { name: "whatsapp", label: "WhatsApp number", type: "whatsapp", hint: "Any country. Digits only, with the country code first." },
        { name: "phone", label: "Phone", type: "phone", hint: "With the country code, for example +1 555 010 0000" },
        { name: "email", label: "Email", type: "email" },
        { name: "address", label: "Address", type: "textarea", max: 300 },
        { name: "logo", label: "Logo", type: "image", hint: "A PNG with a transparent background looks best. Without one, the VIRELTO logo is shown." },
      ],
    },
    {
      title: "Social links",
      fields: Object.entries(SOCIAL_NETWORKS).map(([name, label]) => ({ name, label, type: "url", hint: "Starts with https://" })),
    },
    { title: "Footer", fields: [{ name: "footerText", label: "Footer text", type: "textarea", required: true, max: 300 }] },
    {
      title: "Search engines and sharing",
      fields: [
        { name: "seoTitle", label: "Title of the homepage", type: "text", required: true, hint: "Up to 60 characters", max: 60 },
        { name: "seoDescription", label: "Description of the homepage", type: "textarea", required: true, hint: "Up to 160 characters", max: 160 },
        { name: "seoImage", label: "Picture when a page is shared", type: "image", hint: "1200 x 630 looks best. Without one, the VIRELTO picture is used." },
      ],
    },
  ],
};

export type FormName = "settings" | TextGroup;
export const TEXT_GROUPS = Object.keys(textForms) as TextGroup[];

export const formConfig = (name: FormName): FormConfig => (name === "settings" ? settingsForm : textForms[name]);
