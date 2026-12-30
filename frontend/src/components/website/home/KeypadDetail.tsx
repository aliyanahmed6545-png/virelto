import { ArrowRight, Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { IconTile } from "@/components/ui/IconTile";
import { cn } from "@/lib/cn";
import type { KeypadProduct } from "./Keypad";

/** The panel beside the keypad. Its parts slide in one after another. */
export function KeypadDetail({ product, animate }: { product: KeypadProduct; animate: boolean }) {
  const part = (order: number) => ({
    className: cn(animate && "animate-slide-in"),
    style: { animationDelay: `${order * 45}ms` },
  });

  return (
    <div aria-live="polite" className="min-h-[430px] content-center max-[900px]:min-h-[480px] max-[900px]:content-end">
      <div key={product.slug} className="grid gap-4">
        <div {...part(0)}>
          <div className="flex items-center gap-[18px]">
            <IconTile icon={product.icon} size="md" />
            <h3 className="text-[clamp(28px,3.4vw,42px)] font-extrabold leading-[1.08] tracking-[-.025em]">{product.name}</h3>
          </div>
        </div>
        <div {...part(1)}>
          <p className="max-w-[56ch] text-lg">{product.description}</p>
        </div>
        <div {...part(2)}>
          <ul className="grid gap-2.5">
            {product.points.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <Check aria-hidden="true" strokeWidth={2.6} className="mt-0.5 size-[22px] shrink-0 text-deep" />
                {point}
              </li>
            ))}
          </ul>
        </div>
        <div {...part(3)}>
          <p className="text-lg text-muted">
            <b className="text-ink">Good for:</b> {product.goodFor}
            {product.usedIn && (
              <>
                <br />
                <b className="text-ink">Often used in:</b> {product.usedIn}
              </>
            )}
          </p>
        </div>
        <div {...part(4)}>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={`/request-demo?interest=${product.slug}`}>
              Request a demo <ArrowRight aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href={`/products/${product.slug}`} variant="outline" className="text-deep">
              Full details
            </ButtonLink>
          </div>
        </div>
      </div>
    </div>
  );
}
