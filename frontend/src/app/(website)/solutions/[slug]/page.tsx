import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DetailPage } from "@/components/website/detail/DetailPage";
import { getSolutions, getSolutionBySlug } from "@/lib/data/catalog";
import { pageMetadata } from "@/lib/metadata";

// Only the slugs below exist. Any other address shows the 404 page.
export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getSolutions()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/solutions/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const item = await getSolutionBySlug(slug);
  return item ? pageMetadata(item.name, item.description, `/solutions/${slug}`) : {};
}

export default async function SolutionPage({ params }: PageProps<"/solutions/[slug]">) {
  const { slug } = await params;
  const item = await getSolutionBySlug(slug);
  if (!item) notFound();
  return <DetailPage item={item} group={{ name: "Solutions", href: "/solutions" }} />;
}
