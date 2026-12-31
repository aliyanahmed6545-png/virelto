import { ArrowRight, Phone } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { SoundWave } from "@/components/ui/SoundWave";
import { getAlt, getTexts } from "@/lib/data/site";
import { CallTimer } from "./CallTimer";

const STANDARD = { src: "/images/hero-call-center.jpg", alt: "Call center agents wearing headsets at a shared desk" };

export async function Hero() {
  const { heroTitle, heroText, heroImage } = await getTexts("home");
  const picture = heroImage ? { src: heroImage, alt: await getAlt(heroImage) } : STANDARD;
  const lines = heroTitle.split("\n").filter((line) => line.trim());
  return (
    <section className="relative grid min-h-[clamp(520px,72vh,690px)] items-center overflow-clip bg-navy px-[max(4vw,18px)] py-[clamp(40px,5vw,72px)] text-white max-[760px]:min-h-0 max-[760px]:pt-[min(66vw,330px)]">
      <div className="absolute inset-y-0 left-[27%] right-0 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_38%)] max-[760px]:inset-x-0 max-[760px]:bottom-auto max-[760px]:h-[min(80vw,400px)] max-[760px]:[mask-image:none]">
        <Image
          src={picture.src}
          alt={picture.alt}
          fill
          preload
          fetchPriority="high"
          sizes="(max-width: 760px) 100vw, 73vw"
          className="animate-zoom-slow object-cover object-[60%_30%] max-[760px]:object-[52%_20%]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,#0b1530_0,#0b153000_34%),linear-gradient(90deg,#0b1530b3,#0b153000_45%)] max-[760px]:bg-[linear-gradient(0deg,#0b1530_4%,#0b153000_60%)]" />
      </div>

      <div className="relative mx-auto w-full max-w-[1320px]">
        <div className="max-w-[560px]">
          <h1 className="text-[clamp(36px,4.5vw,58px)]">
            {lines.map((line, i) => (
              <span key={i} className="block overflow-hidden pb-[.1em]">
                <span className="block animate-line-up" style={{ animationDelay: `${i * 0.1}s` }}>
                  {line}{" "}
                </span>
              </span>
            ))}
          </h1>
          <p className="mb-7 mt-5 max-w-[44ch] text-lg">
            {heroText}
          </p>
          <div className="flex flex-wrap gap-3 max-[760px]:[&>a]:flex-auto max-[760px]:[&>a]:whitespace-nowrap max-[760px]:[&>a]:px-4">
            <ButtonLink href="/request-demo">
              Request a demo <ArrowRight aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/#products" variant="outline">
              Explore products
            </ButtonLink>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="absolute bottom-11 right-[max(4vw,18px)] flex animate-bubble items-center gap-3.5 rounded-card bg-white py-3 pl-3 pr-[18px] text-ink shadow-[0_18px_40px_#0008] [animation-delay:1s] max-[760px]:hidden"
      >
        <span className="tile size-[46px] rounded-[13px] bg-orange bg-none text-navy">
          <Phone className="size-[25px] animate-ring" strokeWidth={1.8} />
        </span>
        <div>
          <b className="block leading-tight">Call connected</b>
          <CallTimer />
        </div>
        <SoundWave />
      </div>
    </section>
  );
}
