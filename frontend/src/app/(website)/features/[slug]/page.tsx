import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DetailPage } from "@/components/website/detail/DetailPage";
import { getFeatures, getFeatureBySlug } from "@/lib/data/catalog";
import { pageMetadata } from "@/lib/metadata";

// Only the slugs below exist. Any other address shows the 404 page.
export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getFeatures()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/features/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const item = await getFeatureBySlug(slug);
  return item ? pageMetadata(item.name, item.description, `/features/${slug}`) : {};
}

export default async function FeaturePage({ params }: PageProps<"/features/[slug]">) {
  const { slug } = await params;
  const item = await getFeatureBySlug(slug);
  if (!item) notFound();
  return <DetailPage item={item} group={{ name: "Features", href: "/features" }} />;
}
