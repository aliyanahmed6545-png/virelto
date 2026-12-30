import * as models from "@backend/models";
import { countOf } from "@/lib/count-of";
import type { AboutContent, Article, Integration, MenuGroup, SiteSettings, TeamMember, Testimonial } from "@/types/content";
import { getFeatures, getIndustries, getProducts, getServices, getSolutions, toLinks } from "./catalog";
import { contentQuery, inOrder, published, toPlain } from "./query";

/** Items without a slug use their database id. */
const withId = <T>(items: ({ _id: string } & T)[]) => items.map(({ _id, ...values }) => ({ ...values, id: _id }));

const getSettingsDocument = contentQuery("settings", async () => {
  const [found] = await toPlain<SiteSettings & { about: AboutContent }>(
    models.WebsiteSettings.find({ _id: models.SETTINGS_ID })
      .select("-_id companyName footerText whatsapp phone email address social about"),
  );
  if (!found) throw new Error("The website settings are not in the database. Run: npm run db:seed");
  return found;
});

export async function getSettings(): Promise<SiteSettings> {
  const { companyName, footerText, whatsapp, phone, email, address, social } = await getSettingsDocument();
  return { companyName, footerText, whatsapp, phone, email, address, social };
}

export async function getAbout(): Promise<AboutContent> {
  return (await getSettingsDocument()).about;
}

export const getIntegrations = contentQuery("integrations", () =>
  toPlain<Integration>(
    models.Integration.find(published).sort(inOrder).select("-_id slug name category description logo url"),
  ),
);

export const getTestimonials = contentQuery("testimonials", async (): Promise<Testimonial[]> =>
  withId(
    await toPlain<{ _id: string } & Omit<Testimonial, "id">>(
      models.Testimonial.find(published).sort(inOrder).select("quote name role placeholder"),
    ),
  ),
);

export const getTeam = contentQuery("team", async (): Promise<TeamMember[]> =>
  withId(
    await toPlain<{ _id: string } & Omit<TeamMember, "id">>(
      models.TeamMember.find(published).sort(inOrder)
        .select("name role about photo whatsapp instagram facebook placeholder"),
    ),
  ),
);

/** Newest first. */
export const getArticles = contentQuery("blog", () =>
  toPlain<Article>(
    models.Blog.find(published).sort({ date: -1, title: 1 })
      .select("-_id slug title excerpt category cover author date body isSample"),
  ),
);

export async function getArticleBySlug(slug: string): Promise<Article | undefined> {
  return (await getArticles()).find((article) => article.slug === slug);
}

export async function getMenu(): Promise<MenuGroup[]> {
  const [products, features, industries, solutions, services] = await Promise.all([
    getProducts(), getFeatures(), getIndustries(), getSolutions(), getServices(),
  ]);
  const page = (slug: string, name: string) => ({ slug, icon: slug, name, href: `/${slug}` });
  return [
    { title: "Products", icon: "products", text: `${countOf(products.length, "tool")} for calling out`, href: "/products", items: toLinks(products, "/products") },
    { title: "Features", icon: "features", text: "What agents and managers use on every call", href: "/features", wide: true, items: toLinks(features, "/features") },
    { title: "Industries", icon: "industries", text: "See a sample call for each type of business", href: "/industries", items: toLinks(industries, "/industries") },
    { title: "Solutions", icon: "solutions", text: "Lines, routes and phone systems", href: "/solutions", items: toLinks(solutions, "/solutions") },
    { title: "Services", icon: "services", text: "Websites and search", href: "/services", items: toLinks(services, "/services") },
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
