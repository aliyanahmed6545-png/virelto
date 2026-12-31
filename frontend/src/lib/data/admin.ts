import { cache } from "react";
import { readCatalog, type StoredItem } from "@backend/catalog";
import { listRequests, readOverview, readRequest } from "@backend/admin-requests";
import { readContent } from "@backend/content";
import { readMedia } from "@backend/media";
import { toRecord } from "@/lib/admin/content-fields";
import { SOCIAL_NETWORKS, type FormName } from "@/lib/admin/forms";
import { requireAdmin } from "@/lib/auth/session";
import { CATALOG_SECTIONS, type AdminRecord, type CatalogSection, type ContentSection, type LinkOption, type MediaFile, type RequestKind } from "@/types/admin";
import { formatDate } from "@/lib/format-date";
import { officeDay } from "@/lib/office-time";
import { idSchema } from "@/lib/validation/catalog";
import { requestFilterSchema } from "@/lib/validation/request-filter";
import { chat } from "./chat";
import { getSettings, getTexts } from "./site";

// Every function here checks the login itself, so no page can show this data by mistake.

/** One page of the list. The filter comes from the page address, so it is checked here. */
export async function getRequests(kind: RequestKind, searchParams: Record<string, unknown>) {
  await requireAdmin();
  const filter = requestFilterSchema.parse(searchParams);
  return { filter, ...(await listRequests(kind, filter)) };
}

export async function getRequest(kind: RequestKind, id: string) {
  await requireAdmin();
  return idSchema.safeParse(id).success ? readRequest(kind, id) : null;
}

/** The numbers of the dashboard, with a count for each of the last days. */
export async function getOverview(days: number) {
  await requireAdmin();
  const today = Date.parse(`${officeDay(new Date())}T00:00:00Z`);
  const dates = Array.from({ length: days }, (_, i) => new Date(today - (days - 1 - i) * 86_400_000).toISOString().slice(0, 10));
  const { inquiry, demo, activity } = await readOverview(dates[0]);
  const perDay = dates.map((date) => ({
    label: formatDate(date),
    count: [...inquiry.days, ...demo.days].filter((day) => day._id === date).reduce((sum, day) => sum + day.count, 0),
  }));
  return { inquiry, demo, activity, perDay };
}

export async function getMedia(): Promise<MediaFile[]> {
  await requireAdmin();
  return readMedia();
}

/** One page load reads the five lists only once. Nothing is kept longer, so the admin always sees the newest state. */
const getCatalog = cache(readCatalog);

const isCatalogSection = (section: CatalogSection | ContentSection): section is CatalogSection => CATALOG_SECTIONS.some((item) => item === section);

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
export async function getSectionRecords(section: CatalogSection | ContentSection): Promise<AdminRecord[]> {
  await requireAdmin();
  if (isCatalogSection(section)) return getCatalogRecords(section);
  return (await readContent(section)).map((item) => toRecord(section, item));
}

/** What the fields of a form with settings or page texts contain now. */
export async function getFormValues(form: FormName): Promise<AdminRecord["values"]> {
  await requireAdmin();
  if (form !== "settings") return getTexts(form);
  const { social, ...settings } = await getSettings();
  const links = Object.entries(SOCIAL_NETWORKS).map(([key, label]) => [key, social.find((item) => item.name === label)?.url ?? ""]);
  return { ...settings, ...Object.fromEntries(links) };
}
