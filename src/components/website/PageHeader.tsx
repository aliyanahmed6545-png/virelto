import { Container } from "@/components/ui/Container";
import { IconTile } from "@/components/ui/IconTile";
import { SwooshBottom } from "@/components/ui/Swoosh";
import { Breadcrumb } from "./Breadcrumb";

/** The navy top of every page that is not the homepage or a detail page. */
export function PageHeader({ icon, title, text, name }: { icon: string; title: string; text: string; name: string }) {
  return (
    <section className="relative overflow-clip bg-navy px-[max(5vw,18px)] pb-[clamp(100px,12vw,170px)] pt-[clamp(28px,4vw,54px)] text-white">
      <Container>
        <Breadcrumb current={name} className="mb-6" />
        <div className="flex items-center gap-6 max-[640px]:flex-col max-[640px]:items-start">
          <IconTile icon={icon} size="lg" className="animate-pop-in" />
          <div>
            <h1 className="text-[clamp(36px,4.6vw,58px)]">{title}</h1>
            <p className="mt-3 max-w-[60ch] text-lg text-[#dce6ff]">{text}</p>
          </div>
        </div>
      </Container>
      <SwooshBottom />
    </section>
  );
}
