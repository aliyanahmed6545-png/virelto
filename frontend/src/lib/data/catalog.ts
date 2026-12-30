import * as models from "@backend/models";
import type { CatalogItem, CatalogLink, Feature, Industry, Product, Service, Solution } from "@/types/content";
import { contentQuery, inOrder, published, toPlain } from "./query";

// Only published items, in display order, and only the fields the pages use.
const FIELDS = "-_id slug icon name description points sample related";

export const getProducts = contentQuery("products", () =>
  toPlain<Product>(
    models.Product.find(published).sort(inOrder).select(`${FIELDS} key goodFor usedIn useCases industries`),
  ),
);

export const getFeatures = contentQuery("features", () =>
  toPlain<Feature>(models.Feature.find(published).sort(inOrder).select(`${FIELDS} group`)),
);

export const getIndustries = contentQuery("industries", () =>
  toPlain<Industry>(models.Industry.find(published).sort(inOrder).select(`${FIELDS} callTitle suggestedProduct`)),
);

export const getSolutions = contentQuery("solutions", () =>
  toPlain<Solution>(models.Solution.find(published).sort(inOrder).select(FIELDS)),
);

export const getServices = contentQuery("services", () =>
  toPlain<Service>(models.Service.find(published).sort(inOrder).select(FIELDS)),
);

// The lists are short and already in the cache, so one item is taken from its list.
const findBySlug = <T extends CatalogItem>(items: T[], slug: string) => items.find((item) => item.slug === slug);

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  return findBySlug(await getProducts(), slug);
}

export async function getFeatureBySlug(slug: string): Promise<Feature | undefined> {
  return findBySlug(await getFeatures(), slug);
}

export async function getIndustryBySlug(slug: string): Promise<Industry | undefined> {
  return findBySlug(await getIndustries(), slug);
}

export async function getSolutionBySlug(slug: string): Promise<Solution | undefined> {
  return findBySlug(await getSolutions(), slug);
}

export async function getServiceBySlug(slug: string): Promise<Service | undefined> {
  return findBySlug(await getServices(), slug);
}

export function toLinks(items: CatalogItem[], base: string): CatalogLink[] {
  return items.map(({ slug, icon, name }) => ({ slug, icon, name, href: `${base}/${slug}` }));
}

/** Turns slugs from any of the five types into links, in the same order. Drafts are left out. */
export async function getLinksBySlug(slugs: string[]): Promise<CatalogLink[]> {
  const [products, features, industries, solutions, services] = await Promise.all([
    getProducts(), getFeatures(), getIndustries(), getSolutions(), getServices(),
  ]);
  const all = [
    ...toLinks(products, "/products"),
    ...toLinks(features, "/features"),
    ...toLinks(industries, "/industries"),
    ...toLinks(solutions, "/solutions"),
    ...toLinks(services, "/services"),
  ];
  return slugs.flatMap((slug) => all.find((link) => link.slug === slug) ?? []);
}
