import { CATALOG_SECTIONS, type FieldConfig, type SectionConfig } from "@/types/admin";

const name: FieldConfig = { name: "name", label: "Name", type: "text", required: true };
const slug: FieldConfig = { name: "slug", label: "Slug", type: "slug", required: true, hint: "The last part of the page address, made from the name. If you change it later, the old address stops working." };
const icon: FieldConfig = { name: "icon", label: "Icon", type: "icon", required: true };
const description: FieldConfig = { name: "description", label: "Description", type: "textarea", required: true };
const points: FieldConfig = { name: "points", label: "What it does", type: "list", required: true, hint: "Three short points work best." };
const related: FieldConfig = { name: "related", label: "Often used with", type: "links", from: CATALOG_SECTIONS, hint: "Links at the bottom of its page. Four look best." };
const sample: FieldConfig = {
  name: "sample", label: "Sample screen", type: "select", required: true,
  options: ["board", "phone", "list", "record", "chart", "recording", "conversation"],
  labels: {
    board: "Agent statusboard", phone: "Web phone", list: "List of numbers", record: "Contact record",
    chart: "Call chart", recording: "Recording player", conversation: "Conversation",
  },
  hint: "The drawing on its page. Another choice starts with standard sample text.",
};
const publish: FieldConfig = { name: "publish", label: "Visibility", type: "publish" };
const order: FieldConfig = { name: "order", label: "Display order", type: "number", hint: "1 is shown first." };

/** One entry for each content screen. A new screen needs only a new entry here. */
export const sections: SectionConfig[] = [
  {
    slug: "products", title: "Products", singular: "product", icon: "products", nameField: "name", detailField: "goodFor", saved: true,
    fields: [name, slug, icon, description, points,
      { name: "goodFor", label: "Good for", type: "text", required: true, hint: "For example: Small teams with a warm list" },
      { name: "usedIn", label: "Often used in", type: "text", hint: "For example: Fundraising, travel" },
      { name: "useCases", label: "Where teams use it", type: "list", hint: "Three short examples work best." },
      { name: "industries", label: "Industries that use it", type: "links", from: ["industries"] },
      related,
      {
        name: "key", label: "Key on the homepage keypad", type: "select",
        options: ["", "1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "0"], labels: { "": "Not on the keypad" },
        hint: "Each key can have one product.",
      },
      sample, publish, order],
  },
  {
    slug: "features", title: "Features", singular: "feature", icon: "features", nameField: "name", detailField: "group", saved: true,
    fields: [name, slug, icon,
      { name: "group", label: "Group", type: "select", options: ["Dialing", "Agents", "Records", "Compliance"], required: true },
      description, points, related, sample, publish, order],
  },
  {
    slug: "solutions", title: "Solutions", singular: "solution", icon: "sip-trunking", nameField: "name", detailField: "description", saved: true,
    fields: [name, slug, icon, description, points, related, sample, publish, order],
  },
  {
    slug: "services", title: "Services", singular: "service", icon: "services", nameField: "name", detailField: "description", saved: true,
    fields: [name, slug, icon, description, points, related, sample, publish, order],
  },
  {
    slug: "industries", title: "Industries", singular: "industry", icon: "industries", nameField: "name", detailField: "callTitle", saved: true,
    fields: [name, slug, icon,
      description, points,
      { name: "callTitle", label: "Title of the sample call", type: "text", required: true },
      { name: "suggestedProduct", label: "Suggested product", type: "link", from: ["products"] },
      { name: "conversation", label: "Sample call", type: "conversation", required: true, hint: "The agent speaks first, then the two take turns." },
      related, publish, order],
  },
  {
    slug: "integrations", title: "Integrations", singular: "integration", icon: "integrations", nameField: "name", detailField: "category",
    fields: [name, slug,
      { name: "category", label: "Category", type: "text", required: true },
      description,
      { name: "logo", label: "Logo", type: "image" },
      { name: "url", label: "Website", type: "url" },
      publish, order],
  },
  {
    slug: "blog", title: "Blog", singular: "article", icon: "blog", nameField: "name", detailField: "category",
    fields: [{ ...name, label: "Title" }, slug,
      { name: "category", label: "Category", type: "text", required: true },
      { name: "author", label: "Author", type: "text", required: true },
      { name: "date", label: "Date", type: "date", required: true },
      { name: "excerpt", label: "Short summary", type: "textarea", required: true },
      { name: "body", label: "Article text", type: "textarea", required: true },
      { name: "cover", label: "Cover image", type: "image" },
      publish],
  },
  {
    slug: "testimonials", title: "Testimonials", singular: "testimonial", icon: "testimonials", nameField: "name", detailField: "quote",
    fields: [{ ...name, label: "Name of the person" },
      { name: "role", label: "Role and company", type: "text" },
      { name: "quote", label: "Quote", type: "textarea", required: true, hint: "Only add a quote the client has agreed to." },
      { name: "photo", label: "Photo", type: "image" },
      publish, order],
  },
  {
    slug: "team", title: "Team", singular: "team member", icon: "team", nameField: "name", detailField: "role",
    fields: [name,
      { name: "role", label: "Role", type: "text", required: true },
      { name: "photo", label: "Photo", type: "image", hint: "A square photo looks best." },
      { name: "about", label: "Details", type: "textarea", hint: "One or two sentences, shown on the back of the card." },
      { name: "whatsapp", label: "WhatsApp number", type: "whatsapp", hint: "Country code first, digits only. Everyone can see it." },
      { name: "instagram", label: "Instagram link", type: "url", hint: "Starts with https://" },
      { name: "facebook", label: "Facebook link", type: "url", hint: "Starts with https://" },
      publish, order],
  },
];

/** True for a page whose changes are really saved. */
export const isSavedPage = (pathname: string) =>
  pathname === "/admin" ||
  /^\/admin\/(inquiries|demo-requests)(\/|$)/.test(pathname) ||
  sections.some((item) => item.saved && pathname === `/admin/${item.slug}`);

export const adminNav: { title: string; icon: string; href: string }[] = [
  { title: "Dashboard", icon: "call-statistics", href: "/admin" },
  ...sections.slice(0, 6).map(({ title, icon, slug }) => ({ title, icon, href: `/admin/${slug}` })),
  { title: "Inquiries", icon: "contact", href: "/admin/inquiries" },
  { title: "Demo requests", icon: "vc-dialer", href: "/admin/demo-requests" },
  ...sections.slice(6).map(({ title, icon, slug }) => ({ title, icon, href: `/admin/${slug}` })),
  { title: "Media", icon: "media", href: "/admin/media" },
  { title: "Settings", icon: "settings", href: "/admin/settings" },
];
