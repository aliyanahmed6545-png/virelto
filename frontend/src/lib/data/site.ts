import * as models from "@backend/models";
import { fillCount } from "@/lib/count-of";
import { siteTexts } from "@/content/site-texts";
import type { Article, Integration, MenuGroup, SiteSettings, SiteTexts, StoredTexts, TeamMember, Testimonial, TextGroup } from "@/types/content";
import { getFeatures, getIndustries, getProducts, getServices, getSolutions, toLinks } from "./catalog";
import { contentQuery, inOrder, published, toPlain } from "./query";

/** Items without a slug use their database id. */
const withId = <T>(items: ({ _id: string } & T)[]) => items.map(({ _id, ...values }) => ({ ...values, id: _id }));

const getSettingsDocument = contentQuery("settings", async () => {
  const [found] = await toPlain<Partial<SiteSettings> & { texts?: StoredTexts }>(
    models.WebsiteSettings.find({ _id: models.SETTINGS_ID })
      .select("-_id companyName footerText whatsapp phone email address social logo seoTitle seoDescription seoImage texts"),
  );
  if (!found) throw new Error("The website settings are not in the database. Run: npm run db:seed");
  return found;
});

export async function getSettings(): Promise<SiteSettings> {
  const {
    companyName = "", logo = "", footerText = "", whatsapp = "", phone = "", email = "", address = "", social = [],
    seoTitle, seoDescription, seoImage = "",
  } = await getSettingsDocument();
  return {
    companyName, logo, footerText, whatsapp, phone, email, address, social, seoImage,
    seoTitle: seoTitle || companyName, seoDescription: seoDescription || footerText,
  };
}

/** The texts of one form. A text that was never saved in the admin is the standard one. */
export async function getTexts<Group extends TextGroup>(group: Group): Promise<SiteTexts[Group]> {
  const { texts } = await getSettingsDocument();
  return { ...siteTexts[group], ...texts?.[group] };
}

/** True until the admin has saved the texts of this form for the first time. */
export async function isDraftText(group: TextGroup): Promise<boolean> {
  return !(await getSettingsDocument()).texts?.[group];
}

/** The description of each uploaded picture, by its address. */
const getAltTexts = contentQuery("media", () => toPlain<{ src: string; alt: string }>(models.Media.find().select("-_id src alt")));

export async function getAlt(src: string): Promise<string> {
  return (await getAltTexts()).find((picture) => picture.src === src)?.alt ?? "";
}

export const getIntegrations = contentQuery("integrations", () =>
  toPlain<Integration>(
    models.Integration.find(published).sort(inOrder).select("-_id slug name category description logo url"),
  ),
);

export const getTestimonials = contentQuery("testimonials", async (): Promise<Testimonial[]> =>
  withId(
    await toPlain<{ _id: string } & Omit<Testimonial, "id">>(
      models.Testimonial.find(published).sort(inOrder).select("quote name role photo placeholder"),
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
      .select("-_id slug title excerpt category tags cover author date body seoTitle seoDescription isSample"),
  ),
);

export async function getArticleBySlug(slug: string): Promise<Article | undefined> {
  return (await getArticles()).find((article) => article.slug === slug);
}

export async function getMenu(): Promise<MenuGroup[]> {
  const [products, features, industries, solutions, services, texts] = await Promise.all([
    getProducts(), getFeatures(), getIndustries(), getSolutions(), getServices(), getTexts("pages"),
  ]);
  const page = (slug: string, name: string) => ({ slug, icon: slug, name, href: `/${slug}` });
  return [
    { title: "Products", icon: "products", text: fillCount(texts.productsMenu, products.length), href: "/products", items: toLinks(products, "/products") },
    { title: "Features", icon: "features", text: texts.featuresMenu, href: "/features", wide: true, items: toLinks(features, "/features") },
    { title: "Industries", icon: "industries", text: texts.industriesMenu, href: "/industries", items: toLinks(industries, "/industries") },
    { title: "Solutions", icon: "solutions", text: texts.solutionsMenu, href: "/solutions", items: toLinks(solutions, "/solutions") },
    { title: "Services", icon: "services", text: texts.servicesMenu, href: "/services", items: toLinks(services, "/services") },
    {
      title: "Company",
      icon: "company",
      text: texts.companyMenu,
      items: [
        page("integrations", "Integrations"),
        page("testimonials", "Client stories"),
        page("blog", "Blog"),
        page("contact", "Contact us"),
      ],
    },
  ];
}
