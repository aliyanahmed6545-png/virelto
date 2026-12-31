import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getSolutions } from "@/lib/data/catalog";
import { getTexts } from "@/lib/data/site";
import { SolutionPicture } from "./SolutionPicture";

export async function SolutionsRow() {
  const [solutions, texts] = await Promise.all([getSolutions(), getTexts("home")]);
  return (
    <section className="band pt-[clamp(28px,4vw,56px)]!">
      <Container>
        <SectionHeading title={texts.solutionsTitle} />
        <Reveal>
          <ul className="grid grid-cols-5 max-[1000px]:grid-cols-1">
            {solutions.map((item) => (
              <li
                key={item.slug}
                className="border-line px-[22px] py-1.5 min-[1001px]:border-l-2 min-[1001px]:first:border-0 min-[1001px]:first:pl-0 max-[1000px]:grid max-[1000px]:grid-cols-[64px_minmax(0,1fr)] max-[1000px]:gap-x-[18px] max-[1000px]:border-b-2 max-[1000px]:px-0 max-[1000px]:py-[18px]"
              >
                <SolutionPicture slug={item.slug} icon={item.icon} />
                <h3 className="max-[1000px]:self-end">
                  <Link href={`/solutions/${item.slug}`} className="hover:text-deep hover:underline underline-offset-4">
                    {item.name}
                  </Link>
                </h3>
                <p className="mt-1.5 text-[15px] text-muted">{item.description}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
