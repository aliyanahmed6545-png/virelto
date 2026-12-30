"use server";

import { AdminProblem } from "@backend/admin-problem";
import { deleteItem, moveItem, saveItem, setItemStatus } from "@backend/catalog";
import { attemptChange, WRONG_DATA } from "@/lib/admin/attempt-change";
import { refreshContent } from "@/lib/data/refresh";
import { catalogSchemas, idSchema, sectionSchema } from "@/lib/validation/catalog";
import { CATALOG_SECTIONS, type AdminRecord, type CatalogSection } from "@/types/admin";

// Anybody can send a request to a Server Action, so each one checks the login first and then the data.

/** Does the work and refreshes the public pages of the sections it answers with. */
const change = (work: () => Promise<readonly CatalogSection[]>) =>
  attemptChange(async () => refreshContent(...(await work())));

/** Adds an item when id is null, or saves the changes of an existing one. */
export async function saveCatalogItem(section: CatalogSection, id: string | null, values: AdminRecord["values"]) {
  return change(async () => {
    const checkedSection = sectionSchema.safeParse(section);
    const checkedId = idSchema.nullable().safeParse(id);
    if (!checkedSection.success || !checkedId.success) throw new AdminProblem(WRONG_DATA);

    const checked = catalogSchemas[checkedSection.data].safeParse(values);
    if (!checked.success) {
      const { path, message } = checked.error.issues[0];
      throw new AdminProblem(message, path.length ? String(path[0]) : undefined);
    }
    const { publish, order, ...fields } = checked.data;
    const renamed = await saveItem(checkedSection.data, checkedId.data, { ...fields, status: publish }, order);
    return renamed ? CATALOG_SECTIONS : [checkedSection.data];
  });
}

export async function deleteCatalogItem(section: CatalogSection, id: string) {
  return change(async () => {
    await deleteItem(...target(section, id));
    return CATALOG_SECTIONS;
  });
}

export async function publishCatalogItem(section: CatalogSection, id: string, publish: boolean) {
  return change(async () => {
    const checked = target(section, id);
    await setItemStatus(...checked, publish === true ? "Published" : "Draft");
    return [checked[0]];
  });
}

export async function moveCatalogItem(section: CatalogSection, id: string, step: -1 | 1) {
  return change(async () => {
    const checked = target(section, id);
    await moveItem(...checked, step === -1 ? -1 : 1);
    return [checked[0]];
  });
}

function target(section: unknown, id: unknown): [CatalogSection, string] {
  const checkedSection = sectionSchema.safeParse(section);
  const checkedId = idSchema.safeParse(id);
  if (!checkedSection.success || !checkedId.success) throw new AdminProblem(WRONG_DATA);
  return [checkedSection.data, checkedId.data];
}
