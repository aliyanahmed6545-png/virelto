import type { ReactNode } from "react";
import { getProducts } from "@/lib/data/catalog";
import { getMenu, getSettings, getTexts } from "@/lib/data/site";
import { FloatingButtons } from "./FloatingButtons";
import { Footer } from "./Footer";
import { Header } from "./Header";

/** Header, footer and floating buttons around every public page. */
export async function SiteShell({ children }: { children: ReactNode }) {
  const [menu, settings, products, texts] = await Promise.all([getMenu(), getSettings(), getProducts(), getTexts("chat")]);

  return (
    <>
      <a
        href="#content"
        className="fixed left-4 top-2 z-50 -translate-y-24 rounded-control bg-orange px-5 py-3 font-bold text-navy focus:translate-y-0"
      >
        Skip to content
      </a>
      <Header menu={menu} logo={settings.logo} companyName={settings.companyName} />
      <main id="content" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer />
      <FloatingButtons
        whatsapp={settings.whatsapp}
        logo={settings.logo}
        texts={texts}
        products={products.map(({ slug, name, description, goodFor }) => ({ slug, name, description, goodFor }))}
        features={menu.find((group) => group.title === "Features")?.items.map(({ slug, name }) => ({ slug, name })) ?? []}
      />
    </>
  );
}
