import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SectionScreen } from "@/components/admin/SectionScreen";
import { sections } from "@/lib/admin/sections";
import { getSectionRecords } from "@/lib/data/admin";

export const dynamicParams = false;

export function generateStaticParams() {
  return sections.map(({ slug }) => ({ section: slug }));
}

export async function generateMetadata({ params }: PageProps<"/admin/[section]">): Promise<Metadata> {
  const { section } = await params;
  return { title: sections.find((item) => item.slug === section)?.title };
}

/** One page for products, features, solutions, services, industries, integrations, blog, testimonials and team. */
export default async function SectionPage({ params }: PageProps<"/admin/[section]">) {
  const { section } = await params;
  const config = sections.find((item) => item.slug === section);
  if (!config) notFound();
  return <SectionScreen key={section} config={config} records={await getSectionRecords(section)} />;
}
