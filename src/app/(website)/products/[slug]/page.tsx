import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DetailPage } from "@/components/website/detail/DetailPage";
import { RelatedLinks } from "@/components/website/detail/RelatedLinks";
import { getLinksBySlug, getProductBySlug, getProducts } from "@/lib/data/catalog";
import { pageMetadata } from "@/lib/metadata";

// Only the slugs below exist. Any other address shows the 404 page.
export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getProducts()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const item = await getProductBySlug(slug);
  return item ? pageMetadata(item.name, item.description, `/products/${slug}`) : {};
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const item = await getProductBySlug(slug);
  if (!item) notFound();
  return (
    <DetailPage item={item} group={{ name: "Products", href: "/products" }}>
      <h2 className="mt-[clamp(48px,6vw,80px)] text-[28px]">Where teams use it</h2>
      <p className="mt-3 text-lg text-muted">Good for: {item.goodFor.toLowerCase()}.</p>
      <ul className="mt-5 grid grid-cols-3 gap-3 max-[900px]:grid-cols-1">
        {item.useCases.map((useCase) => (
          <li key={useCase} className="rounded-card border-2 border-line p-5 font-semibold">
            {useCase}
          </li>
        ))}
      </ul>
      <RelatedLinks title="Industries that use it" links={await getLinksBySlug(item.industries)} />
    </DetailPage>
  );
}
