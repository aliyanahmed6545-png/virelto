import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DetailPage } from "@/components/website/detail/DetailPage";
import { RelatedLinks } from "@/components/website/detail/RelatedLinks";
import { getIndustries, getIndustryBySlug, getProducts, toLinks } from "@/lib/data/catalog";
import { pageMetadata } from "@/lib/metadata";

// These pages are built in advance. An item added later gets its page on the first visit.
export async function generateStaticParams() {
  return (await getIndustries()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/industries/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const item = await getIndustryBySlug(slug);
  return item ? pageMetadata(item.name, item.description, `/industries/${slug}`) : {};
}

export default async function IndustryPage({ params }: PageProps<"/industries/[slug]">) {
  const { slug } = await params;
  const item = await getIndustryBySlug(slug);
  if (!item) notFound();
  const suggested = (await getProducts()).filter(
    (product) => product.slug === item.suggestedProduct || product.industries.includes(slug),
  );

  return (
    <DetailPage item={item} group={{ name: "Industries", href: "/industries" }}>
      <RelatedLinks title="Suggested products" links={toLinks(suggested, "/products")} />
    </DetailPage>
  );
}
