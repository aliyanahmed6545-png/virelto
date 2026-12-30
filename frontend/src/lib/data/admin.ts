import { media, requests } from "@/content/admin-samples";
import { requireAdmin } from "@/lib/auth/session";
import type { AdminRecord, AdminRequest, MediaFile } from "@/types/admin";
import { getFeatures, getIndustries, getProducts, getServices, getSolutions } from "./catalog";
import { getArticles, getIntegrations, getTeam, getTestimonials } from "./site";

// Every function here checks the login itself, so no page can show this data by mistake.
// B5 to B7 replace the sample data with MongoDB queries.

export async function getRequests(kind?: AdminRequest["kind"]): Promise<AdminRequest[]> {
  await requireAdmin();
  return kind ? requests.filter((item) => item.kind === kind) : requests;
}

export async function getMedia(): Promise<MediaFile[]> {
  await requireAdmin();
  return media;
}

/** Turns the items of one section into the simple shape the admin forms use. */
export async function getSectionRecords(section: string): Promise<AdminRecord[]> {
  await requireAdmin();
  const toRecords = (items: Record<string, string | string[]>[]): AdminRecord[] =>
    items.map((values, i) => ({
      id: `${section}-${i + 1}`,
      values: { publish: "Published", order: String(i + 1), ...values },
    }));

  switch (section) {
    case "products":
      return toRecords((await getProducts()).map(({ name, slug, icon, description, points, goodFor, key }) => ({ name, slug, icon, description, points, goodFor, key })));
    case "features":
      return toRecords((await getFeatures()).map(({ name, slug, icon, description, points, group }) => ({ name, slug, icon, description, points, group })));
    case "solutions":
      return toRecords((await getSolutions()).map(({ name, slug, icon, description, points }) => ({ name, slug, icon, description, points })));
    case "services":
      return toRecords((await getServices()).map(({ name, slug, icon, description, points }) => ({ name, slug, icon, description, points })));
    case "industries":
      return toRecords((await getIndustries()).map(({ name, slug, icon, description, points, callTitle }) => ({ name, slug, icon, description, points, callTitle })));
    case "integrations":
      return toRecords((await getIntegrations()).map(({ name, slug, category, description, logo, url }) => ({ name, slug, category, description, logo, url })));
    case "blog":
      return toRecords((await getArticles()).map(({ title, slug, category, author, date, excerpt, body }) => ({
        name: title, slug, category, author, date, excerpt,
        body: body.map((part) => [part.heading, part.text].filter(Boolean).join("\n")).join("\n\n"),
      })));
    case "testimonials":
      return toRecords((await getTestimonials()).map(({ name, role, quote }) => ({ name, role, quote, publish: "Draft" })));
    case "team":
      return toRecords((await getTeam()).map(({ name, role, about, photo, whatsapp, instagram, facebook, placeholder }) => ({
        name, role, about, photo, whatsapp, instagram, facebook, publish: placeholder ? "Draft" : "Published",
      })));
    default:
      return [];
  }
}
