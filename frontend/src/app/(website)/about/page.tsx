import { Container } from "@/components/ui/Container";
import { IconTile } from "@/components/ui/IconTile";
import { ContactSection } from "@/components/website/ContactSection";
import { WhyVirelto } from "@/components/website/home/WhyVirelto";
import { PageHeader } from "@/components/website/PageHeader";
import { TeamSection } from "@/components/website/team/TeamSection";
import { getAbout } from "@/lib/data/site";
import { pageMetadata } from "@/lib/metadata";

const TEXT = "One team for the dialer and the phone lines it runs on.";

export const metadata = pageMetadata("About us", TEXT, "/about");

export default async function AboutPage() {
  const about = await getAbout();
  return (
    <>
      <PageHeader icon="about" name="About us" title="About VIRELTO" text={TEXT} />
      <section className="band pb-0! pt-[clamp(24px,3vw,44px)]!">
        <Container>
          <p className="mb-6 w-fit rounded-control border-2 border-dashed border-dash px-4 py-2 text-[15px] text-muted">
            Draft text: company facts to be confirmed by VIRELTO.
          </p>
          <p className="max-w-[62ch] text-[clamp(20px,2.2vw,26px)] font-semibold leading-snug">{about.intro}</p>
          <div className="mt-12 grid grid-cols-2 gap-5 max-[760px]:grid-cols-1">
            <div className="rounded-panel bg-navy p-8 text-white">
              <h2 className="text-[28px]">Our mission</h2>
              <p className="mt-3 text-lg text-[#dce6ff]">{about.mission}</p>
            </div>
            <div className="rounded-panel bg-orange p-8 text-navy">
              <h2 className="text-[28px]">Our vision</h2>
              <p className="mt-3 text-lg">{about.vision}</p>
            </div>
          </div>
          <h2 className="mt-[clamp(48px,6vw,80px)]">What we care about</h2>
          <ul className="mt-8 grid grid-cols-2 gap-x-10 gap-y-7 max-[760px]:grid-cols-1">
            {about.values.map((value) => (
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
