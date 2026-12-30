import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SampleSection } from "@/components/admin/SampleSection";
import { SavedSection } from "@/components/admin/SavedSection";
import { sections } from "@/lib/admin/sections";
import { getLinkOptions, getSectionRecords } from "@/lib/data/admin";
import { requireAdmin } from "@/lib/auth/session";
import { CATALOG_SECTIONS } from "@/types/admin";

export async function generateMetadata({ params }: PageProps<"/admin/[section]">): Promise<Metadata> {
  const { section } = await params;
  return { title: sections.find((item) => item.slug === section)?.title };
}

/** One page for products, features, solutions, services, industries, integrations, blog, testimonials and team. */
export default async function SectionPage({ params }: PageProps<"/admin/[section]">) {
  await requireAdmin();
  const { section } = await params;
  const config = sections.find((item) => item.slug === section);
  if (!config) notFound();
  const records = await getSectionRecords(section);

  const saved = CATALOG_SECTIONS.find((name) => name === section);
  if (!saved) return <SampleSection key={section} config={config} records={records} />;
  return <SavedSection key={section} section={saved} config={config} records={records} links={await getLinkOptions()} />;
}
