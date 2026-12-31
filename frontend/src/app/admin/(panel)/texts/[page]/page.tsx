import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GroupForm } from "@/components/admin/GroupForm";
import { TEXT_GROUPS, textForms } from "@/lib/admin/forms";
import { requireAdmin } from "@/lib/auth/session";
import { cn } from "@/lib/cn";
import { getFormValues } from "@/lib/data/admin";

export const metadata: Metadata = { title: "Page texts" };

/** The texts of the homepage, the About page, the other pages and the chatbot. */
export default async function PageTextsPage({ params }: PageProps<"/admin/texts/[page]">) {
  await requireAdmin();
  const { page } = await params;
  const group = TEXT_GROUPS.find((name) => name === page);
  if (!group) notFound();

  return (
    <>
      <h1 className="mb-5 text-[clamp(28px,3vw,36px)]">Page texts</h1>
      <nav aria-label="Pages" className="mb-6 flex flex-wrap gap-2">
        {TEXT_GROUPS.map((name) => (
          <Link
            key={name}
            href={`/admin/texts/${name}`}
            aria-current={name === group ? "page" : undefined}
            className={cn(
              "flex min-h-11 items-center rounded-[10px] px-[18px] font-semibold no-underline transition-colors",
              name === group ? "bg-deep text-white" : "bg-pale hover:bg-sky",
            )}
          >
            {textForms[name].title}
          </Link>
        ))}
      </nav>
      <GroupForm key={group} form={group} saved={await getFormValues(group)} />
    </>
  );
}
