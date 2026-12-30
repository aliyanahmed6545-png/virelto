/** The five kinds of content that link to each other. The names are also the page addresses. */
export const CATALOG_SECTIONS = ["products", "features", "solutions", "services", "industries"] as const;
export type CatalogSection = (typeof CATALOG_SECTIONS)[number];

export const REQUEST_STATUSES = ["New", "In progress", "Contacted", "Completed", "Rejected"] as const;
export type RequestStatus = (typeof REQUEST_STATUSES)[number];

export type RequestKind = "inquiry" | "demo";

/** How each kind is called on the screens, and its part of the address: /admin/... */
export const REQUEST_NAMES: Record<RequestKind, { path: string; title: string; one: string; a: string; many: string; icon: string }> = {
  inquiry: { path: "inquiries", title: "Inquiries", one: "inquiry", a: "an inquiry", many: "inquiries", icon: "contact" },
  demo: { path: "demo-requests", title: "Demo requests", one: "demo request", a: "a demo request", many: "demo requests", icon: "vc-dialer" },
};

export interface AdminRequest {
  id: string;
  kind: RequestKind;
  name: string;
  email: string;
  phone: string;
  company: string;
  /** The subject of an inquiry, or the product a demo is for. */
  topic: string;
  country: string;
  time: string;
  message: string;
  source: string;
  /** The page the visitor was on. */
  page: string;
  /** Date and time, as "2026-12-31T09:05:00.000Z". */
  date: string;
  status: RequestStatus;
  archived: boolean;
  /** Only the admin sees them. */
  notes: string;
}

/** The parts of a request that the admin can change. */
export type RequestChange = Partial<Pick<AdminRequest, "status" | "notes" | "archived">>;

/** One line of "who changed what, and when". */
export interface ActivityLine {
  id: string;
  by: string;
  what: string;
  at: string;
}

export type FieldType =
  | "text" | "slug" | "textarea" | "url" | "whatsapp" | "number" | "date"
  | "select" | "icon" | "list" | "image" | "publish"
  /** A list of lines: the agent speaks first, then both take turns. */
  | "conversation"
  /** One item, or several items, from the sections in "from". The value is a slug. */
  | "link" | "links";

export interface FieldConfig {
  name: string;
  label: string;
  type: FieldType;
  options?: readonly string[];
  /** Friendlier names for options, when the value itself is not clear. */
  labels?: Record<string, string>;
  from?: readonly CatalogSection[];
  required?: boolean;
  hint?: string;
}

/** A product, article and so on, as the admin forms see it. */
export interface AdminRecord {
  id: string;
  values: Record<string, string | string[]>;
  /** Names of the other items that link to this one. */
  usedBy?: string[];
}

/** An item that a link field can point to. */
export interface LinkOption {
  slug: string;
  name: string;
  section: CatalogSection;
  draft: boolean;
}

/** The answer of a Server Action that changes something. */
export type ActionResult =
  | { ok: true }
  | { ok: false; message: string; errors?: Record<string, string> };

/** Describes one content screen: its table and its form. */
export interface SectionConfig {
  slug: string;
  title: string;
  singular: string;
  icon: string;
  /** The field used as the title of a row, and for making the slug. */
  nameField: string;
  /** A second column in the table. */
  detailField: string;
  fields: FieldConfig[];
  /** Its changes are saved in the database. The other screens still show samples. */
  saved?: boolean;
}

export interface MediaFile {
  id: string;
  name: string;
  src: string;
  alt: string;
  size: string;
  usedOn: string;
}
