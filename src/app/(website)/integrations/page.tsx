import Image from "next/image";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { CrmSection } from "@/components/website/home/CrmSection";
import { PageHeader } from "@/components/website/PageHeader";
import { getIntegrations } from "@/lib/data/site";
import { pageMetadata } from "@/lib/metadata";

const TEXT = "Connect your CRM, so the customer's record opens as the call connects.";

export const metadata = pageMetadata("Integrations", TEXT, "/integrations");

export default async function IntegrationsPage() {
  const integrations = await getIntegrations();
  return (
    <>
      <PageHeader icon="integrations" name="Integrations" title="Works with your CRM" text={TEXT} />
      <section className="band pb-0! pt-[clamp(24px,3vw,44px)]!">
        <Container>
          {integrations.length === 0 ? (
            <EmptyState
              icon="integrations"
              title="The list is being confirmed"
              text="Tell us which CRM you use, and the team will say whether it can be connected."
            >
              <ButtonLink href="/contact">Ask about your CRM</ButtonLink>
            </EmptyState>
          ) : (
            <ul className="grid grid-cols-3 gap-4 max-[900px]:grid-cols-2 max-[600px]:grid-cols-1">
              {integrations.map((item) => (
                <li key={item.slug} className="grid content-start justify-items-start gap-3 rounded-[20px] bg-pale p-6">
                  <Image src={item.logo} alt="" width={140} height={56} className="h-14 w-auto object-contain" />
                  <h2 className="text-xl tracking-normal">{item.name}</h2>
                  <Badge>{item.category}</Badge>
                  <p className="text-muted">{item.description}</p>
                  <a href={item.url} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center font-bold text-deep underline underline-offset-4">
                    Visit {item.name}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </Container>
      </section>
      <CrmSection />
    </>
  );
}
