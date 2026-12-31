import { CATALOG_SECTIONS, type FieldConfig, type SectionConfig } from "@/types/admin";
import { BLOG_DRAWINGS } from "@/types/content";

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
/** An example is marked on the website, so nobody takes it for a real person or article. */
const kind = (what: string): FieldConfig => ({
  name: "kind", label: "Real or example", type: "select",
  options: ["real", "example"], labels: { real: `Real ${what}`, example: "Example, only to show the layout" },
  hint: "Choose Real after you have replaced the example text.",
});
const order: FieldConfig = { name: "order", label: "Display order", type: "number", hint: "1 is shown first." };

/** One entry for each content screen. A new screen needs only a new entry here. */
export const sections: SectionConfig[] = [
  {
    slug: "products", title: "Products", singular: "product", icon: "products", nameField: "name", detailField: "goodFor",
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
    slug: "features", title: "Features", singular: "feature", icon: "features", nameField: "name", detailField: "group",
    fields: [name, slug, icon,
      { name: "group", label: "Group", type: "select", options: ["Dialing", "Agents", "Records", "Compliance"], required: true },
      description, points, related, sample, publish, order],
  },
  {
    slug: "solutions", title: "Solutions", singular: "solution", icon: "sip-trunking", nameField: "name", detailField: "description",
    fields: [name, slug, icon, description, points, related, sample, publish, order],
  },
  {
    slug: "services", title: "Services", singular: "service", icon: "services", nameField: "name", detailField: "description",
    fields: [name, slug, icon, description, points, related, sample, publish, order],
  },
  {
    slug: "industries", title: "Industries", singular: "industry", icon: "industries", nameField: "name", detailField: "callTitle",
    fields: [name, slug, icon,
      description, points,
      { name: "callTitle", label: "Title of the sample call", type: "text", required: true },
      { name: "suggestedProduct", label: "Suggested product", type: "link", from: ["products"] },
      { name: "conversation", label: "Sample call", type: "conversation", required: true, hint: "The agent speaks first, then the two take turns." },
      related, publish, order],
  },
  {
    slug: "integrations", title: "Integrations", singular: "integration", icon: "integrations", nameField: "name", detailField: "category",
    fields: [{ ...name, hint: "Add only tools that VIRELTO really supports." },
      { name: "category", label: "Category", type: "text", required: true, hint: "For example: CRM", max: 60 },
      { ...description, max: 400 },
      { name: "logo", label: "Logo", type: "image", hint: "Without a logo, the name is shown." },
      { name: "url", label: "Website", type: "url", hint: "Starts with https://" },
      publish, order],
  },
  {
    slug: "blog", title: "Blog", singular: "article", icon: "blog", nameField: "title", detailField: "category",
    fields: [{ name: "title", label: "Title", type: "text", required: true }, { ...slug, hint: "The last part of the page address, made from the title. If you change it later, the old address stops working." },
      { name: "category", label: "Category", type: "text", required: true, hint: "Visitors can filter by category, so use the same spelling each time.", max: 60 },
      { name: "author", label: "Author", type: "text", required: true, max: 80 },
      { name: "date", label: "Date", type: "date", required: true },
      publish,
      { name: "excerpt", label: "Short summary", type: "textarea", required: true, max: 300 },
      { name: "body", label: "Article text", type: "richtext", required: true },
      { name: "cover", label: "Cover picture", type: "image", hint: "Without a picture, the article shows a drawing." },
      {
        name: "drawing", label: "Drawing", type: "select", options: BLOG_DRAWINGS,
        labels: { routes: "Lines and routes", lists: "Number list", "caller-id": "Phone" }, hint: "Used when there is no cover picture.",
      },
      { ...kind("article"), hint: "A sample article has a note for the visitors. Choose Real when the text is final." },
      { name: "tags", label: "Tags", type: "list", word: "tag", hint: "One or two words each, shown below the article." },
      { name: "seoTitle", label: "Title for search engines", type: "text", hint: "Empty means: use the title.", max: 70 },
      { name: "seoDescription", label: "Description for search engines", type: "textarea", hint: "Empty means: use the short summary.", max: 170 }],
  },
  {
    slug: "testimonials", title: "Testimonials", singular: "testimonial", icon: "testimonials", nameField: "name", detailField: "quote",
    fields: [{ ...name, label: "Name of the person" },
      { name: "role", label: "Role and company", type: "text" },
      { name: "quote", label: "Quote", type: "textarea", required: true, hint: "Only add a quote the client has agreed to." },
      { name: "photo", label: "Photo", type: "image", hint: "A square photo looks best." },
      kind("testimonial"), publish, order],
  },
  {
    slug: "team", title: "Team", singular: "team member", icon: "team", nameField: "name", detailField: "role",
    fields: [name,
      { name: "role", label: "Role", type: "text", required: true },
      { name: "photo", label: "Photo", type: "image", hint: "A square photo looks best." },
      { name: "about", label: "Details", type: "textarea", hint: "One or two sentences, shown on the back of the card.", max: 300 },
      { name: "whatsapp", label: "WhatsApp number", type: "whatsapp", hint: "Country code first, digits only. Everyone can see it." },
      { name: "instagram", label: "Instagram link", type: "url", hint: "Starts with https://" },
      { name: "facebook", label: "Facebook link", type: "url", hint: "Starts with https://" },
      kind("team member"), publish, order],
  },
];

export const adminNav: { title: string; icon: string; href: string }[] = [
  { title: "Dashboard", icon: "call-statistics", href: "/admin" },
  ...sections.slice(0, 6).map(({ title, icon, slug }) => ({ title, icon, href: `/admin/${slug}` })),
  { title: "Inquiries", icon: "contact", href: "/admin/inquiries" },
  { title: "Demo requests", icon: "vc-dialer", href: "/admin/demo-requests" },
  ...sections.slice(6).map(({ title, icon, slug }) => ({ title, icon, href: `/admin/${slug}` })),
  { title: "Media", icon: "media", href: "/admin/media" },
  { title: "Page texts", icon: "text-to-speech", href: "/admin/texts" },
  { title: "Settings", icon: "settings", href: "/admin/settings" },
];
