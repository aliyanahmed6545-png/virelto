import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { IconTile } from "@/components/ui/IconTile";
import { SwooshBottom } from "@/components/ui/Swoosh";
import { getLinksBySlug } from "@/lib/data/catalog";
import { getSettings } from "@/lib/data/site";
import { whatsappUrl } from "@/lib/whatsapp";
import type { CatalogItem } from "@/types/content";
import { Breadcrumb } from "../Breadcrumb";
import { RelatedLinks } from "./RelatedLinks";
import { SampleScreen } from "./SampleScreen";

interface DetailPageProps {
  item: CatalogItem;
  group: { name: string; href: string };
  /** The orange button. Without it, the button asks for a demo of the item. */
  action?: { label: string; href: string };
  /** Extra parts for one type of page, shown before "Often used with". */
  children?: ReactNode;
}

/** The shared page for every product, feature, industry, solution and service. */
export async function DetailPage({ item, group, action, children }: DetailPageProps) {
  const [related, settings] = await Promise.all([getLinksBySlug(item.related), getSettings()]);

  return (
    <>
      <section className="relative overflow-clip bg-navy px-[max(5vw,18px)] pb-[clamp(110px,13vw,190px)] pt-[clamp(28px,4vw,54px)] text-white">
        <Container className="grid grid-cols-2 items-center gap-[clamp(28px,5vw,80px)] max-[900px]:grid-cols-1">
          <Breadcrumb className="col-span-full" trail={[group]} current={item.name} />
          <div>
            <IconTile icon={item.icon} size="lg" className="mb-[22px] animate-pop-in" />
            <h1 className="text-[clamp(36px,4.6vw,58px)]">{item.name}</h1>
            <p className="mb-7 mt-[18px] max-w-[50ch] text-lg text-[#dce6ff]">{item.description}</p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={action?.href ?? `/request-demo?interest=${item.slug}`}>
                {action?.label ?? "Request a demo"} <ArrowRight aria-hidden="true" />
              </ButtonLink>
              <ButtonLink
                variant="outline"
                href={whatsappUrl(settings.whatsapp, `Hello VIRELTO, I would like to know more about ${item.name}.`)}
              >
                Ask on WhatsApp
              </ButtonLink>
            </div>
          </div>
          <SampleScreen icon={item.icon} name={item.name} sample={item.sample} />
        </Container>
        <SwooshBottom />
      </section>

      <section className="band pt-[clamp(24px,3vw,44px)]!">
        <Container>
          <h2>What it does</h2>
          <ul className="mt-[34px] grid grid-cols-3 gap-[clamp(18px,3vw,44px)] max-[900px]:grid-cols-1">
            {item.points.map((point) => (
              <li key={point} className="border-t-4 border-blue pt-[18px] text-[19px] font-semibold leading-[1.4]">
                {point}
              </li>
            ))}
          </ul>
          {children}
          <RelatedLinks title="Often used with" links={related} />
        </Container>
      </section>
    </>
  );
}
