import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DetailPage } from "@/components/website/detail/DetailPage";
import { getFeatures, getFeatureBySlug } from "@/lib/data/catalog";
import { pageMetadata } from "@/lib/metadata";

// These pages are built in advance. An item added later gets its page on the first visit.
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
