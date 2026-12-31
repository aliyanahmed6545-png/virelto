import { Container } from "@/components/ui/Container";
import { IconTile } from "@/components/ui/IconTile";
import { ContactSection } from "@/components/website/ContactSection";
import { WhyVirelto } from "@/components/website/home/WhyVirelto";
import { PageHeader } from "@/components/website/PageHeader";
import { TeamSection } from "@/components/website/team/TeamSection";
import { getTexts, isDraftText } from "@/lib/data/site";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata() {
  return pageMetadata("About us", (await getTexts("about")).text, "/about");
}

export default async function AboutPage() {
  const [about, isDraft] = await Promise.all([getTexts("about"), isDraftText("about")]);
  const values = ([1, 2, 3, 4, 5, 6] as const)
    .map((n) => ({ icon: about[`value${n}Icon`], title: about[`value${n}Title`], text: about[`value${n}Text`] }))
    .filter((value) => value.title);
  return (
    <>
      <PageHeader icon="about" name="About us" title={about.title} text={about.text} />
      <section className="band pb-0! pt-[clamp(24px,3vw,44px)]!">
        <Container>
          {isDraft && (
            <p className="mb-6 w-fit rounded-control border-2 border-dashed border-dash px-4 py-2 text-[15px] text-muted">
              Draft text: company facts to be confirmed by VIRELTO.
            </p>
          )}
          <p className="max-w-[62ch] text-[clamp(20px,2.2vw,26px)] font-semibold leading-snug">{about.intro}</p>
          <div className="mt-12 grid grid-cols-2 gap-5 max-[760px]:grid-cols-1">
            <div className="rounded-panel bg-navy p-8 text-white">
              <h2 className="text-[28px]">{about.missionTitle}</h2>
              <p className="mt-3 text-lg text-[#dce6ff]">{about.mission}</p>
            </div>
            <div className="rounded-panel bg-orange p-8 text-navy">
              <h2 className="text-[28px]">{about.visionTitle}</h2>
              <p className="mt-3 text-lg">{about.vision}</p>
            </div>
          </div>
          <h2 className="mt-[clamp(48px,6vw,80px)]">{about.valuesTitle}</h2>
          <ul className="mt-8 grid grid-cols-2 gap-x-10 gap-y-7 max-[760px]:grid-cols-1">
            {values.map((value) => (
              <li key={value.title} className="flex gap-4">
                <IconTile icon={value.icon} />
                <div>
                  <h3>{value.title}</h3>
                  <p className="mt-1 text-muted">{value.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <TeamSection />
      <WhyVirelto />
      <ContactSection />
    </>
  );
}
