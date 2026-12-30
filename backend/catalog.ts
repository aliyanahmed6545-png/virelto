import mongoose, { type ClientSession, type Model } from "@/lib/mongoose";
import { CATALOG_SECTIONS, type CatalogSection } from "@/types/admin";
import type { CatalogItem, Feature as FeatureFields, Industry as IndustryFields, Product as ProductFields } from "@/types/content";
import { connectToDatabase } from "./connect";
import { Feature, Industry, Product, Service, Solution } from "./models";
import type { Publishable } from "./models/shared";

// Everything the admin can do with products, features, solutions, services and industries.
// The Server Actions check the login and the data before they call these functions.

type OwnFields = Omit<ProductFields & FeatureFields & IndustryFields, keyof CatalogItem>;

/** An item of any of the five kinds. The fields that only one kind has are optional. */
export type StoredItem = CatalogItem & Publishable & Partial<OwnFields>;
export type ItemFields = Omit<StoredItem, "order">;

const models = {
  products: Product, features: Feature, solutions: Solution, services: Service, industries: Industry,
} as unknown as Record<CatalogSection, Model<StoredItem>>;

const inOrder = { order: 1, name: 1 } as const;

/** Something the admin can put right. The message is shown on the screen, next to the field if there is one. */
export class CatalogProblem extends Error {
  constructor(message: string, readonly field?: string) {
    super(message);
  }
}

const gone = () => new CatalogProblem("This item is no longer in the database. Reload the page.");

/** All items of the five kinds in display order, drafts too. */
export async function readCatalog(): Promise<Record<CatalogSection, (StoredItem & { _id: string })[]>> {
  await connectToDatabase();
  const lists = await Promise.all(
    CATALOG_SECTIONS.map(async (section) => [section, await models[section].find().sort(inOrder).lean()] as const),
  );
  return JSON.parse(JSON.stringify(Object.fromEntries(lists)));
}

/** A transaction: all changes inside it are saved together, or none of them. */
async function together(work: (session: ClientSession) => Promise<void>) {
  await connectToDatabase();
  await mongoose.connection.transaction(work);
}

/** Writes the order numbers 1, 2, 3 and so on, but only where they changed. */
async function setOrder(section: CatalogSection, session: ClientSession, arrange: (ids: string[]) => string[]) {
  const items = await models[section].find().sort(inOrder).select("order").session(session).lean();
  const now = new Map(items.map((item) => [String(item._id), item.order]));
  const writes = arrange([...now.keys()]).flatMap((id, i) =>
    now.get(id) === i + 1
      ? []
      : { updateOne: { filter: { _id: new mongoose.Types.ObjectId(id) }, update: { $set: { order: i + 1 } }, timestamps: false } },
  );
  if (writes.length) await models[section].bulkWrite(writes, { session });
}

/** Other items keep the slugs of the items they link to. This changes such a slug, or removes it. */
async function changeLinks(section: CatalogSection, slug: string, next: string | null, session: ClientSession) {
  const inList = (list: "related" | "industries", target: CatalogSection) =>
    next === null
      ? models[target].updateMany({ [list]: slug }, { $pull: { [list]: slug } }, { session })
      : models[target].updateMany(
          { [list]: slug },
          { $set: { [`${list}.$[link]`]: next } },
          { session, arrayFilters: [{ link: slug }] },
        );

  for (const target of CATALOG_SECTIONS) await inList("related", target);
  if (section === "industries") await inList("industries", "products");
  if (section === "products") {
    await models.industries.updateMany({ suggestedProduct: slug }, { $set: { suggestedProduct: next ?? "" } }, { session });
  }
}

/** Stops doubles, and leaves out links to items that do not exist. */
async function check(section: CatalogSection, id: string | null, fields: ItemFields): Promise<ItemFields> {
  const catalog = await readCatalog();
  // Links use only the slug, so it must be different from every item of all five kinds.
  for (const target of CATALOG_SECTIONS) {
    const same = catalog[target].find((item) => item.slug === fields.slug && item._id !== id);
    if (same) throw new CatalogProblem(`"${same.name}" in ${target} already uses this slug. Choose another one.`, "slug");
  }
  const sameKey = fields.key && catalog.products.find((item) => item.key === fields.key && item._id !== id);
  if (sameKey) {
    throw new CatalogProblem(`Key ${fields.key} belongs to "${sameKey.name}". Choose another key, or change that product first.`, "key");
  }

  const has = (target: CatalogSection, slug: string) => catalog[target].some((item) => item.slug === slug && item._id !== id);
  return {
    ...fields,
    related: fields.related.filter((slug) => CATALOG_SECTIONS.some((target) => has(target, slug))),
    ...(fields.industries && { industries: fields.industries.filter((slug) => has("industries", slug)) }),
    ...(fields.suggestedProduct && { suggestedProduct: has("products", fields.suggestedProduct) ? fields.suggestedProduct : "" }),
  };
}

/**
 * Adds an item (id is null) or changes one. Without a place, a new item comes last.
 * Answers true when the address changed, because then links on other pages changed too.
 */
export async function saveItem(section: CatalogSection, id: string | null, fields: ItemFields, place?: number): Promise<boolean> {
  const { sample, ...checked } = await check(section, id, fields);
  let renamed = false;
  try {
    await together(async (session) => {
      const item = id ? await models[section].findById(id).session(session) : new models[section]({ order: 0 });
      if (!item) throw gone();
      const oldSlug = id ? item.slug : fields.slug;
      renamed = oldSlug !== fields.slug;
      item.set(checked);
      // The text inside a sample screen is kept while its kind stays the same. Industries send the whole call.
      if (section === "industries" || item.sample?.type !== sample.type) item.set("sample", sample);
      await item.save({ session });
      if (renamed) await changeLinks(section, oldSlug, fields.slug, session);

      const own = String(item._id);
      if (place === undefined && id) return;
      await setOrder(section, session, (ids) => {
        const rest = ids.filter((other) => other !== own);
        rest.splice(place === undefined ? rest.length : place - 1, 0, own);
        return rest;
      });
    });
  } catch (error) {
    // 11000: another save took the slug in the same moment.
    if (error instanceof Error && "code" in error && error.code === 11000) {
      throw new CatalogProblem("Another item already uses this slug. Choose another one.", "slug");
    }
    throw error;
  }
  return renamed;
}

/** Deletes an item and every link to it. */
export async function deleteItem(section: CatalogSection, id: string) {
  await together(async (session) => {
    const item = await models[section].findByIdAndDelete(id, { session });
    if (!item) throw gone();
    await changeLinks(section, item.slug, null, session);
    await setOrder(section, session, (ids) => ids);
  });
}

export async function setItemStatus(section: CatalogSection, id: string, status: Publishable["status"]) {
  await connectToDatabase();
  const { matchedCount } = await models[section].updateOne({ _id: id }, { $set: { status } }, { runValidators: true });
  if (!matchedCount) throw gone();
}

/** Moves an item one place up (-1) or down (1). */
export async function moveItem(section: CatalogSection, id: string, step: -1 | 1) {
  await together((session) =>
    setOrder(section, session, (ids) => {
      const from = ids.indexOf(id);
      if (from < 0) throw gone();
      const to = from + step;
      if (to < 0 || to >= ids.length) return ids;
      const next = [...ids];
      [next[from], next[to]] = [next[to], next[from]];
      return next;
    }),
  );
}
