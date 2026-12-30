export const REQUEST_STATUSES = ["New", "In progress", "Contacted", "Completed", "Rejected"] as const;
export type RequestStatus = (typeof REQUEST_STATUSES)[number];

export interface AdminRequest {
  id: string;
  kind: "inquiry" | "demo";
  name: string;
  email: string;
  phone: string;
  company: string;
  /** The subject of an inquiry, or the product a demo is for. */
  topic: string;
  country?: string;
  time?: string;
  message: string;
  source: string;
  date: string;
  status: RequestStatus;
}

export type FieldType =
  | "text" | "slug" | "textarea" | "url" | "whatsapp" | "number" | "date"
  | "select" | "icon" | "list" | "image" | "publish";

export interface FieldConfig {
  name: string;
  label: string;
  type: FieldType;
  options?: string[];
  required?: boolean;
  hint?: string;
}

/** A product, article and so on, as the admin forms see it. */
export interface AdminRecord {
  id: string;
  values: Record<string, string | string[]>;
}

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
}

export interface MediaFile {
  id: string;
  name: string;
  src: string;
  alt: string;
  size: string;
  usedOn: string;
}
