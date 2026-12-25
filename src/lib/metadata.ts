import type { Metadata } from "next";

/** The public address of the site. Set SITE_URL in Vercel when the domain is known. */
export const siteUrl =
  process.env.SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

/** The picture shown when a page is shared. */
export const socialImage = {
  url: "/images/social.jpg",
  width: 1200,
  height: 630,
  alt: "VIRELTO: dialers and phone lines for outbound call centers",
};

/** Title, description and sharing data for one page. */
export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | VIRELTO`,
      description,
      url: path,
      siteName: "VIRELTO Telecom Solutions",
      type: "website",
      images: [socialImage],
    },
  };
}
