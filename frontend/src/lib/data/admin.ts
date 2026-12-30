import { cache } from "react";
import { readCatalog, type StoredItem } from "@backend/catalog";
import { media, requests } from "@/content/admin-samples";
import { requireAdmin } from "@/lib/auth/session";
import { CATALOG_SECTIONS, type AdminRecord, type AdminRequest, type CatalogSection, type LinkOption, type MediaFile } from "@/types/admin";
import { chat } from "./chat";
import { getArticles, getIntegrations, getTeam, getTestimonials } from "./site";

// Every function here checks the login itself, so no page can show this data by mistake.
// B6 and B7 replace the sample data that is left with MongoDB queries.

export async function getRequests(kind?: AdminRequest["kind"]): Promise<AdminRequest[]> {
  await requireAdmin();
  return kind ? requests.filter((item) => item.kind === kind) : requests;
}

export async function getMedia(): Promise<MediaFile[]> {
  await requireAdmin();
  return media;
}

/** One page load reads the five lists only once. Nothing is kept longer, so the admin always sees the newest state. */
const getCatalog = cache(readCatalog);

const isCatalogSection = (section: string): section is CatalogSection => CATALOG_SECTIONS.some((item) => item === section);

/** The items that the link fields can point to, drafts too. */
export async function getLinkOptions(): Promise<LinkOption[]> {
  await requireAdmin();
  const catalog = await getCatalog();
  return CATALOG_SECTIONS.flatMap((section) =>
    catalog[section].map(({ slug, name, status }) => ({ slug, name, section, draft: status === "Draft" })),
  );
}

async function getCatalogRecords(section: CatalogSection): Promise<AdminRecord[]> {
  const catalog = await getCatalog();
  const everything = CATALOG_SECTIONS.flatMap((name) => catalog[name]);
  const inChat = new Set(chat.quiz.goals.flatMap(({ small, large }) => [small, large]));

  const usedBy = ({ slug }: StoredItem) => [
    ...everything
      .filter((item) => item.related.includes(slug) || item.industries?.includes(slug) || item.suggestedProduct === slug)
      .map((item) => item.name),
    ...(section === "products" && inChat.has(slug) ? ["the chatbot"] : []),
  ];

  return catalog[section].map((item) => ({
    id: item._id,
    usedBy: usedBy(item),
    values: {
      name: item.name, slug: item.slug, icon: item.icon, description: item.description,
      points: item.points, related: item.related, publish: item.status, order: String(item.order),
      sample: item.sample.type,
      conversation: item.sample.type === "conversation" ? item.sample.messages.map(({ text }) => text) : [],
      key: item.key ?? "", goodFor: item.goodFor ?? "", usedIn: item.usedIn ?? "",
      useCases: item.useCases ?? [], industries: item.industries ?? [],
      group: item.group ?? "", callTitle: item.callTitle ?? "", suggestedProduct: item.suggestedProduct ?? "",
    },
  }));
}

/** Turns the items of one section into the simple shape the admin forms use. */
export async function getSectionRecords(section: string): Promise<AdminRecord[]> {
  await requireAdmin();
  if (isCatalogSection(section)) return getCatalogRecords(section);

  const toRecords = (items: Record<string, string | string[]>[]): AdminRecord[] =>
    items.map((values, i) => ({
      id: `${section}-${i + 1}`,
      values: { publish: "Published", order: String(i + 1), ...values },
    }));

  switch (section) {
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
