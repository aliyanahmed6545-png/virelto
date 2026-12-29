import { Container } from "@/components/ui/Container";
import type { CatalogItem } from "@/types/content";
import { PageHeader } from "../PageHeader";
import { CatalogGrid } from "./CatalogGrid";

interface ListingPageProps {
  icon: string;
  name: string;
  title: string;
  text: string;
  base: string;
  items: (CatalogItem & { group?: string })[];
}

export function ListingPage({ icon, name, title, text, base, items }: ListingPageProps) {
  return (
    <>
      <PageHeader icon={icon} name={name} title={title} text={text} />
      <section className="band pt-[clamp(24px,3vw,44px)]!">
        <Container>
          <CatalogGrid
            noun={name.toLowerCase()}
            items={items.map((item) => ({
              slug: item.slug,
              icon: item.icon,
              name: item.name,
              description: item.description,
              group: item.group,
              href: `${base}/${item.slug}`,
            }))}
          />
        </Container>
      </section>
    </>
  );
}
