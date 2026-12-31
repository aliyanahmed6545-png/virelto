import type { Metadata } from "next";
import { getSettings } from "@/lib/data/site";
import type { SiteSettings } from "@/types/content";

const SIZE = { width: 1200, height: 630 };

/** Asks Cloudinary for the size and the file type that social networks expect. */
const toSharingSize = (src: string) => src.replace("/image/upload/", "/image/upload/c_fill,f_jpg,h_630,w_1200/");

/** The picture shown when a page is shared: its own one, the one from the settings, or the standard one. */
function sharingImage(settings: SiteSettings, own?: string) {
  const src = own || settings.seoImage;
  return src
    ? { url: toSharingSize(src), ...SIZE, alt: settings.companyName }
    : { url: "/images/social.jpg", ...SIZE, alt: "VIRELTO: dialers and phone lines for outbound call centers" };
}

/** Title, description and sharing data of the homepage. The other pages replace them with their own. */
export async function siteMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  const { seoTitle: title, seoDescription: description, companyName } = settings;
  return {
    // "absolute" is the title of the homepage itself, "template" is for the pages below it.
    title: { absolute: title, template: "%s | VIRELTO" },
    description,
    openGraph: { title, description, siteName: companyName, type: "website", images: [sharingImage(settings)] },
  };
}

/** Title, description and sharing data for one page. */
export async function pageMetadata(title: string, description: string, path: string, picture?: string): Promise<Metadata> {
  const settings = await getSettings();
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | VIRELTO`,
      description,
      url: path,
      siteName: settings.companyName,
      type: "website",
      images: [sharingImage(settings, picture)],
    },
  };
}
