import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { IconTile } from "@/components/ui/IconTile";
import { SiteShell } from "@/components/website/SiteShell";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <SiteShell>
      <section className="band grid justify-items-center gap-4 text-center">
        <IconTile icon="ringless-voicemail" size="lg" orange />
        <p className="font-bold text-deep">Error 404</p>
        <h1 className="text-[clamp(32px,4.6vw,54px)]">This number is not in service</h1>
        <p className="max-w-[46ch] text-lg text-muted">
          The page you are looking for does not exist, or its address has changed.
        </p>
        <div className="mt-3 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/">Back to the homepage</ButtonLink>
          <ButtonLink href="/products" variant="outline">
            See the products
          </ButtonLink>
        </div>
      </section>
    </SiteShell>
  );
}
