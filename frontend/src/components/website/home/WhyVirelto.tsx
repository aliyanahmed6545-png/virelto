import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getTexts } from "@/lib/data/site";

function Picture({ color, children }: { color: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 240 120" aria-hidden="true" className="mb-4 block h-auto w-full">
      <rect width="240" height="120" rx="16" fill={color} />
      {children}
    </svg>
  );
}

/** The pictures are fixed. The titles and texts are names of texts in content/site-texts.ts. */
const benefits = [
  {
    title: "why1Title",
    text: "why1Text",
    picture: (
      <Picture color="#1E5EF3">
        <path className="animate-draw-loop" pathLength="1" strokeDasharray="1" d="M0 70h60l10-34 16 60 12-40 8 14h134" fill="none" stroke="#fff" strokeWidth="5" strokeLinejoin="round" />
      </Picture>
    ),
  },
  {
    title: "why2Title",
    text: "why2Text",
    picture: (
      <Picture color="#0B1530">
        <rect x="24" y="34" width="192" height="20" rx="10" fill="#2A4386" />
        <rect className="animate-stretch" x="24" y="34" width="180" height="20" rx="10" fill="#FF8A35" />
        <rect x="24" y="68" width="192" height="20" rx="10" fill="#2A4386" />
        <rect className="animate-stretch" style={{ animationDelay: "-2s" }} x="24" y="68" width="150" height="20" rx="10" fill="#FF8A35" />
      </Picture>
    ),
  },
  {
    title: "why3Title",
    text: "why3Text",
    picture: (
      <Picture color="#FF8A35">
        {Array.from({ length: 21 }, (_, i) => {
          const column = i % 7;
          const row = Math.floor(i / 7);
          return (
            <circle key={i} className="animate-appear-loop" style={{ animationDelay: `${(column * 0.16 + row * 0.08).toFixed(2)}s` }} cx={30 + column * 30} cy={32 + row * 28} r="9" fill="#0B1530" />
          );
        })}
      </Picture>
    ),
  },
  {
    title: "why4Title",
    text: "why4Text",
    picture: (
      <Picture color="#CFE0FF">
        <path d="M30 28h110a12 12 0 0 1 12 12v18a12 12 0 0 1-12 12H56L38 84V70h-8a12 12 0 0 1-12-12V40a12 12 0 0 1 12-12z" fill="#1546C4" />
        <path className="animate-appear-loop" style={{ animationDelay: ".8s" }} d="M118 54h86a12 12 0 0 1 12 12v18a12 12 0 0 1-12 12h-6v12l-16-12h-64a12 12 0 0 1-12-12V66a12 12 0 0 1 12-12z" fill="#fff" />
        <path d="M40 49h84" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
        <path className="animate-appear-loop" style={{ animationDelay: "1.4s" }} d="M126 75h58" stroke="#0B1530" strokeWidth="5" strokeLinecap="round" />
      </Picture>
    ),
  },
] as const;

export async function WhyVirelto() {
  const texts = await getTexts("home");
  return (
    <section className="band">
      <Container>
        <SectionHeading
          title={texts.whyTitle}
          text={texts.whyText}
        />
        <Reveal className="grid grid-cols-4 gap-[clamp(20px,3vw,44px)] max-[1000px]:grid-cols-2 max-[520px]:grid-cols-1">
          {benefits.map((item) => (
            <div key={item.title}>
              {item.picture}
              <h3>{texts[item.title]}</h3>
              <p className="mt-1.5 text-muted">{texts[item.text]}</p>
            </div>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
