import { articles } from "@/content/articles";
import { about, integrations, testimonials } from "@/content/company";
import { settings } from "@/content/settings";
import { team } from "@/content/team";
import type { Article, Integration, MenuGroup, SiteSettings, TeamMember, Testimonial } from "@/types/content";
import { getFeatures, getIndustries, getProducts, getServices, getSolutions, toLinks } from "./catalog";

export async function getSettings(): Promise<SiteSettings> {
  return settings;
}

export async function getIntegrations(): Promise<Integration[]> {
  return integrations;
}

export async function getTestimonials(): Promise<Testimonial[]> {
  return testimonials;
}

export async function getTeam(): Promise<TeamMember[]> {
  return team;
}

export async function getAbout(): Promise<typeof about> {
  return about;
}

export async function getArticles(): Promise<Article[]> {
  return [...articles].sort((a, b) => b.date.localeCompare(a.date));
}

export async function getArticleBySlug(slug: string): Promise<Article | undefined> {
  return articles.find((article) => article.slug === slug);
}

export async function getMenu(): Promise<MenuGroup[]> {
  const page = (slug: string, name: string) => ({ slug, icon: slug, name, href: `/${slug}` });
  return [
    { title: "Products", icon: "products", text: "Eleven tools for calling out", href: "/products", items: toLinks(await getProducts(), "/products") },
    { title: "Features", icon: "features", text: "What agents and managers use on every call", href: "/features", wide: true, items: toLinks(await getFeatures(), "/features") },
    { title: "Industries", icon: "industries", text: "See a sample call for each type of business", href: "/industries", items: toLinks(await getIndustries(), "/industries") },
    { title: "Solutions", icon: "solutions", text: "Lines, routes and phone systems", href: "/solutions", items: toLinks(await getSolutions(), "/solutions") },
    { title: "Services", icon: "services", text: "Websites and search", href: "/services", items: toLinks(await getServices(), "/services") },
    {
      title: "Company",
      icon: "company",
      text: "Who we are and how to reach us",
      items: [
        page("integrations", "Integrations"),
        page("testimonials", "Client stories"),
        page("blog", "Blog"),
        page("contact", "Contact us"),
      ],
    },
  ];
}
