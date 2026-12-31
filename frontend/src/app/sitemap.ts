import type { MetadataRoute } from "next";
import { getFeatures, getIndustries, getProducts, getServices, getSolutions, toLinks } from "@/lib/data/catalog";
import { getArticles } from "@/lib/data/site";
import { siteUrl } from "@/lib/site-url";

const PAGES = [
  "", "/products", "/features", "/industries", "/solutions", "/services", "/integrations",
  "/testimonials", "/blog", "/about", "/contact", "/request-demo",
];

/** The list of public pages for search engines. Admin pages are not in it. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const details = [
    ...toLinks(await getProducts(), "/products"),
    ...toLinks(await getFeatures(), "/features"),
    ...toLinks(await getIndustries(), "/industries"),
    ...toLinks(await getSolutions(), "/solutions"),
    ...toLinks(await getServices(), "/services"),
  ].map((link) => link.href);
  const articles = (await getArticles()).filter((article) => !article.isSample).map((article) => `/blog/${article.slug}`);
  return [...PAGES, ...details, ...articles].map((path) => ({ url: `${siteUrl}${path}` }));
}
