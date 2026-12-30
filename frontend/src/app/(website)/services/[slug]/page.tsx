import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DetailPage } from "@/components/website/detail/DetailPage";
import { getServiceBySlug, getServices } from "@/lib/data/catalog";
import { pageMetadata } from "@/lib/metadata";

// Only the slugs below exist. Any other address shows the 404 page.
export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getServices()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const item = await getServiceBySlug(slug);
  return item ? pageMetadata(item.name, item.description, `/services/${slug}`) : {};
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const item = await getServiceBySlug(slug);
  if (!item) notFound();
  return (
    <DetailPage
      item={item}
      group={{ name: "Services", href: "/services" }}
      action={{ label: "Send an inquiry", href: "/contact" }}
    />
  );
}
