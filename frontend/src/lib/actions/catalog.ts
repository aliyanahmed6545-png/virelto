"use server";

import { CatalogProblem, deleteItem, moveItem, saveItem, setItemStatus } from "@backend/catalog";
import { getAdmin } from "@/lib/auth/session";
import { refreshContent } from "@/lib/data/refresh";
import { catalogSchemas, idSchema, sectionSchema } from "@/lib/validation/catalog";
import { CATALOG_SECTIONS, type ActionResult, type AdminRecord, type CatalogSection } from "@/types/admin";

// Anybody can send a request to a Server Action, so each one checks the login first and then the data.
// There is one admin, who may change everything, so being logged in is the permission.

const LOGIN_ENDED = "Nothing was saved, because your login has ended. Log in again in a new tab, then try once more here.";
const NOT_SAVED = "Nothing was saved, because the database did not answer. Please try again in a moment.";
const WRONG_DATA = "Nothing was saved. Reload the page and try again.";

/** Checks the login, does the work, refreshes the public pages, and turns every problem into a clear message. */
async function change(work: () => Promise<readonly CatalogSection[]>): Promise<ActionResult> {
  try {
    if (!(await getAdmin())) return { ok: false, message: LOGIN_ENDED };
    refreshContent(...(await work()));
    return { ok: true };
  } catch (error) {
    if (error instanceof CatalogProblem) {
      return { ok: false, message: error.message, ...(error.field && { errors: { [error.field]: error.message } }) };
    }
    console.error("An admin change was not saved:", error instanceof Error ? `${error.name}: ${error.message}` : "unknown error");
    return { ok: false, message: NOT_SAVED };
  }
}

/** Adds an item when id is null, or saves the changes of an existing one. */
export async function saveCatalogItem(section: CatalogSection, id: string | null, values: AdminRecord["values"]) {
  return change(async () => {
    const checkedSection = sectionSchema.safeParse(section);
    const checkedId = idSchema.nullable().safeParse(id);
    if (!checkedSection.success || !checkedId.success) throw new CatalogProblem(WRONG_DATA);

    const checked = catalogSchemas[checkedSection.data].safeParse(values);
    if (!checked.success) {
      const { path, message } = checked.error.issues[0];
      throw new CatalogProblem(message, path.length ? String(path[0]) : undefined);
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
  if (!checkedSection.success || !checkedId.success) throw new CatalogProblem(WRONG_DATA);
  return [checkedSection.data, checkedId.data];
}
