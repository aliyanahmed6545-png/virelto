import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { SwooshTop } from "@/components/ui/Swoosh";
import { getProducts, getServices, getSolutions } from "@/lib/data/catalog";
import { getSettings, getTexts } from "@/lib/data/site";
import { phoneUrl, WHATSAPP_HELLO, whatsappUrl } from "@/lib/whatsapp";
import { RequestForms, type RequestKind } from "./forms/RequestForms";

interface ContactSectionProps {
  /** The color of the section above, for the curve. */
  above?: string;
  title?: string;
  text?: string;
  heading?: "h1" | "h2";
  startWith?: RequestKind;
  /** Hide the two-button switch when the page needs one form only. */
  only?: boolean;
}

export async function ContactSection({
  above = "#fff",
  title,
  text,
  heading: Heading = "h2",
  startWith = "demo",
  only,
}: ContactSectionProps) {
  const [settings, texts, products, solutions, services] = await Promise.all([
    getSettings(), getTexts("home"), getProducts(), getSolutions(), getServices(),
  ]);
  const ways: { icon: ReactNode; label: string; value: ReactNode }[] = [
    {
      icon: <MessageCircle />,
      label: "WhatsApp",
      value: (
        <a href={whatsappUrl(settings.whatsapp, WHATSAPP_HELLO)} target="_blank" rel="noopener noreferrer" className="font-bold underline underline-offset-4">
          {settings.whatsapp ? `+${settings.whatsapp}` : "Start a WhatsApp chat"}
        </a>
      ),
    },
    {
      icon: <Phone />,
      label: "Phone",
      value: settings.phone ? <a href={phoneUrl(settings.phone)} className="font-bold">{settings.phone}</a> : "Company number to be added",
    },
    {
      icon: <Mail />,
      label: "Email",
      value: settings.email ? <a href={`mailto:${settings.email}`} className="font-bold [overflow-wrap:anywhere]">{settings.email}</a> : "Company email to be added",
    },
    ...(settings.address
      ? [{ icon: <MapPin />, label: "Address", value: <span className="whitespace-pre-line">{settings.address}</span> }]
      : []),
  ];

  return (
    <section id="contact" className="band relative bg-navy pt-[clamp(120px,15vw,220px)]! text-white">
      <SwooshTop above={above} />
      <div className="mx-auto grid max-w-[1240px] grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-[clamp(28px,6vw,90px)] max-[900px]:grid-cols-1">
        <div>
          <Heading className="text-[clamp(30px,4vw,48px)]">{title ?? texts.contactTitle}</Heading>
          <p className="mb-[26px] mt-4 text-[17px] text-on-navy">{text ?? texts.contactText}</p>
          <ul className="grid gap-1">
            {ways.map((way) => (
              <li key={way.label} className="flex min-h-[62px] items-center gap-4 border-t border-line-dark [&_svg]:size-[26px] [&_svg]:text-orange [&_svg]:[stroke-width:1.8]">
                <span aria-hidden="true">{way.icon}</span>
                <div>
                  <small className="block text-sm text-on-navy">{way.label}</small>
                  {way.value}
                </div>
              </li>
            ))}
          </ul>
        </div>
        <RequestForms
          startWith={startWith}
          only={only}
          whatsapp={settings.whatsapp}
          interests={[...products, ...solutions, ...services].map(({ slug, name }) => ({ slug, name }))}
        />
      </div>
    </section>
  );
}
