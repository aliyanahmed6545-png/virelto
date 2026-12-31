import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SavedSection } from "@/components/admin/SavedSection";
import { sections } from "@/lib/admin/sections";
import { getLinkOptions, getSectionRecords } from "@/lib/data/admin";
import { requireAdmin } from "@/lib/auth/session";
import { CATALOG_SECTIONS, CONTENT_SECTIONS } from "@/types/admin";

export async function generateMetadata({ params }: PageProps<"/admin/[section]">): Promise<Metadata> {
  const { section } = await params;
  return { title: sections.find((item) => item.slug === section)?.title };
}

/** One page for products, features, solutions, services, industries, integrations, blog, testimonials and team. */
export default async function SectionPage({ params }: PageProps<"/admin/[section]">) {
  await requireAdmin();
  const { section } = await params;
  const config = sections.find((item) => item.slug === section);
  const name = [...CATALOG_SECTIONS, ...CONTENT_SECTIONS].find((item) => item === section);
  if (!config || !name) notFound();

  const hasLinks = config.fields.some((field) => field.from);
  const [records, links] = await Promise.all([getSectionRecords(name), hasLinks ? getLinkOptions() : []]);
  return <SavedSection key={name} section={name} config={config} records={records} links={links} />;
}
