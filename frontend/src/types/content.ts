import type { siteTexts } from "@/content/site-texts";

export type Tone = "good" | "attention" | "stopped";

export interface Message {
  from: "agent" | "customer";
  text: string;
}

export interface SampleRow {
  label: string;
  value: string;
  tone?: Tone;
}

/** The drawing shown on the right of a detail page. */
export type Sample =
  | { type: "board" }
  | { type: "phone" }
  | { type: "list"; rows: SampleRow[] }
  | { type: "record"; title: string; rows: SampleRow[] }
  | { type: "chart"; caption: string }
  | { type: "recording"; title: string }
  | { type: "conversation"; messages: Message[] };

/** Fields shared by products, features, solutions, services and industries. */
export interface CatalogItem {
  slug: string;
  /** A key of the map in lib/icons.ts. */
  icon: string;
  name: string;
  description: string;
  points: string[];
  sample: Sample;
  /** Slugs of items shown under "Often used with". */
  related: string[];
}

export interface Product extends CatalogItem {
  /** The key on the homepage keypad. */
  key: string;
  goodFor: string;
  usedIn: string;
  useCases: string[];
  industries: string[];
}

export type FeatureGroup = "Dialing" | "Agents" | "Records" | "Compliance";

export interface Feature extends CatalogItem {
  group: FeatureGroup;
}

export type Solution = CatalogItem;

/** Work that is not telecom, such as web development. */
export type Service = CatalogItem;

export interface Industry extends CatalogItem {
  callTitle: string;
  suggestedProduct: string;
  sample: { type: "conversation"; messages: Message[] };
}

/** A small link with an icon, used in menus and "Often used with". */
export interface CatalogLink {
  slug: string;
  icon: string;
  name: string;
  href: string;
}

export interface MenuGroup {
  title: string;
  icon: string;
  text: string;
  wide?: boolean;
  /** The listing page, when the group has one. */
  href?: string;
  items: CatalogLink[];
}

export interface Integration {
  slug: string;
  name: string;
  category: string;
  description: string;
  logo: string;
  url: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  /** Address of the picture, or empty. */
  photo: string;
  placeholder: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  about: string;
  /** Address of the picture. Empty shows a drawing of a person. */
  photo: string;
  /** Country code first, digits only. */
  whatsapp: string;
  /** Full addresses that start with https:// */
  instagram: string;
  facebook: string;
  placeholder: boolean;
}

/** The drawings an article can show in place of a photo. */
export const BLOG_DRAWINGS = ["routes", "lists", "caller-id"] as const;

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  tags: string[];
  /** The name of a drawing, or the address of an uploaded picture. */
  cover: string;
  author: string;
  date: string;
  /** HTML with only the few tags that lib/clean-html.ts allows. */
  body: string;
  /** For search engines. Empty means: use the title and the short summary. */
  seoTitle: string;
  seoDescription: string;
  isSample: boolean;
}

/** The texts that the admin can change, one group for each form. */
export type SiteTexts = typeof siteTexts;
export type TextGroup = keyof SiteTexts;
export type StoredTexts = { [Group in TextGroup]?: Partial<SiteTexts[Group]> };

export interface SiteSettings {
  companyName: string;
  /** Address of an uploaded logo. Empty shows the drawn VIRELTO logo. */
  logo: string;
  footerText: string;
  /** Country code first, digits only. Empty until the client sends it. */
  whatsapp: string;
  phone: string;
  email: string;
  address: string;
  social: { name: string; url: string }[];
  /** Title, description and sharing picture of the homepage. */
  seoTitle: string;
  seoDescription: string;
  seoImage: string;
}
