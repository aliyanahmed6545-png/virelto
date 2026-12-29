"use client";

import { useEffect } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { IconTile } from "@/components/ui/IconTile";

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="band grid justify-items-center gap-4 text-center">
      <IconTile icon="home-services" size="lg" orange />
      <h1 className="text-[clamp(32px,4.6vw,54px)]">The line dropped</h1>
      <p className="max-w-[46ch] text-lg text-muted">Something went wrong while loading this page. Please try again.</p>
      <div className="mt-3 flex flex-wrap justify-center gap-3">
        <Button onClick={() => retry()}>Try again</Button>
        <ButtonLink href="/" variant="outline">
          Back to the homepage
        </ButtonLink>
      </div>
    </section>
  );
}
