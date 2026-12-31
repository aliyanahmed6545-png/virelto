import { Phone } from "lucide-react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { getIntegrations, getTexts } from "@/lib/data/site";

const RECORD = [
  ["Last call", "Asked for a callback"],
  ["Best time", "After 5 pm"],
  ["Interested in", "Solar quote"],
  ["Save result", "Appointment booked"],
];

export async function CrmSection() {
  const [integrations, texts] = await Promise.all([getIntegrations(), getTexts("home")]);
  return (
    <section id="integrations" className="band">
      <Container className="grid grid-cols-2 items-center gap-[clamp(28px,6vw,96px)] max-[860px]:grid-cols-1">
        <Reveal>
          <h2>{texts.crmTitle}</h2>
          <p className="mt-4 text-[17px] text-muted">
            {texts.crmText}
          </p>
          <ul className="mb-3.5 mt-[26px] grid grid-cols-3 gap-2.5">
            {integrations.length > 0
              ? integrations.slice(0, 6).map((item) => (
                  <li key={item.slug} className="relative grid h-16 place-items-center rounded-control border-2 border-line px-2 text-center text-sm font-semibold">
                    {item.logo ? <Image src={item.logo} alt={item.name} fill sizes="180px" className="object-contain p-3" /> : item.name}
                  </li>
                ))
              : Array.from({ length: 6 }, (_, i) => (
                  <li key={i} className="grid h-16 place-items-center rounded-control border-2 border-dashed border-dash text-center text-sm text-muted">
                    CRM logo
                  </li>
                ))}
          </ul>
          {integrations.length === 0 && (
            <p className="text-[13.5px] text-muted">Logos go here once VIRELTO confirms which CRMs it supports.</p>
          )}
        </Reveal>

        <Reveal className="relative overflow-hidden rounded-panel bg-blue p-7 text-white">
          <div className="flex w-fit items-center gap-3 rounded-[14px] bg-orange px-[18px] py-3 font-bold text-navy">
            <Phone aria-hidden="true" strokeWidth={1.8} className="size-[22px] animate-ring" />
            Call connected
          </div>
          <svg viewBox="0 0 80 54" aria-hidden="true" className="ml-9 block h-[54px] w-20">
            <path className="animate-flow" strokeDasharray="6 8" d="M2 0C2 40 40 14 40 54" fill="none" stroke="#fff" strokeWidth="3" />
          </svg>
          <div className="grid animate-record gap-3 rounded-card bg-white px-[22px] py-5 text-ink">
            <h3>Sample contact</h3>
            <dl className="grid gap-3">
              {RECORD.map(([label, value], i) => (
                <div key={label} className="flex justify-between gap-4 border-t border-line pt-2.5 text-[15px]">
                  <dt className="text-muted">{label}</dt>
                  <dd className={i === 3 ? "text-right font-bold text-deep" : "text-right font-bold"}>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
