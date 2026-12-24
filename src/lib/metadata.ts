import type { Metadata } from "next";

/** The public address of the site. Set SITE_URL in Vercel when the domain is known. */
export const siteUrl =
  process.env.SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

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
    },
  };
}
