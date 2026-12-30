import { features } from "@/content/features";
import { industries } from "@/content/industries";
import { products } from "@/content/products";
import { services } from "@/content/services";
import { solutions } from "@/content/solutions";
import type { CatalogItem, CatalogLink, Feature, Industry, Product, Service, Solution } from "@/types/content";

// Backend phase (B2): only the bodies of these functions change to MongoDB queries.

export async function getProducts(): Promise<Product[]> {
  return products;
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  return products.find((item) => item.slug === slug);
}

export async function getFeatures(): Promise<Feature[]> {
  return features;
}

export async function getFeatureBySlug(slug: string): Promise<Feature | undefined> {
  return features.find((item) => item.slug === slug);
}

export async function getIndustries(): Promise<Industry[]> {
  return industries;
}

export async function getIndustryBySlug(slug: string): Promise<Industry | undefined> {
  return industries.find((item) => item.slug === slug);
}

export async function getSolutions(): Promise<Solution[]> {
  return solutions;
}

export async function getSolutionBySlug(slug: string): Promise<Solution | undefined> {
  return solutions.find((item) => item.slug === slug);
}

export async function getServices(): Promise<Service[]> {
  return services;
}

export async function getServiceBySlug(slug: string): Promise<Service | undefined> {
  return services.find((item) => item.slug === slug);
}

export function toLinks(items: CatalogItem[], base: string): CatalogLink[] {
  return items.map(({ slug, icon, name }) => ({ slug, icon, name, href: `${base}/${slug}` }));
}

/** Turns slugs from any of the five types into links, in the same order. */
export async function getLinksBySlug(slugs: string[]): Promise<CatalogLink[]> {
  const all = [
    ...toLinks(await getProducts(), "/products"),
    ...toLinks(await getFeatures(), "/features"),
    ...toLinks(await getIndustries(), "/industries"),
    ...toLinks(await getSolutions(), "/solutions"),
    ...toLinks(await getServices(), "/services"),
  ];
  return slugs.flatMap((slug) => all.find((link) => link.slug === slug) ?? []);
}
