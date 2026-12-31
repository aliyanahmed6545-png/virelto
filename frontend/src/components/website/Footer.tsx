import Link from "next/link";
import type { ReactNode } from "react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { getProducts } from "@/lib/data/catalog";
import { getSettings } from "@/lib/data/site";
import { phoneUrl, WHATSAPP_HELLO, whatsappUrl } from "@/lib/whatsapp";

const linkClass = "flex min-h-11 items-center text-[15px] text-on-navy no-underline hover:text-white";

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="mb-2 text-base font-bold tracking-normal">{title}</h2>
      {children}
    </div>
  );
}

export async function Footer() {
  const [products, settings] = await Promise.all([getProducts(), getSettings()]);
  const missing = [!settings.address && "Address", !settings.social.length && "social links"].filter(Boolean);

  return (
    <footer className="bg-navy px-[max(5vw,18px)] pb-[110px] text-white">
      <div className="mx-auto grid max-w-[1240px] grid-cols-[minmax(0,2fr)_repeat(3,minmax(0,1fr))] gap-[34px] border-t border-line-dark pt-12 max-[800px]:grid-cols-2">
        <div className="max-[800px]:col-span-full">
          <BrandLogo src={settings.logo} name={settings.companyName} tone="white" className="mb-4 block w-[230px]" />
          <p className="max-w-[36ch] text-[15px] text-on-navy">{settings.footerText}</p>
        </div>
        <Column title="Products">
          {products.slice(0, 6).map((product) => (
            <Link key={product.slug} href={`/products/${product.slug}`} className={linkClass}>
              {product.name}
            </Link>
          ))}
        </Column>
        <Column title="Company">
          <Link href="/about" className={linkClass}>About us</Link>
          <Link href="/solutions" className={linkClass}>Solutions</Link>
          <Link href="/services" className={linkClass}>Services</Link>
          <Link href="/industries" className={linkClass}>Industries</Link>
          <Link href="/integrations" className={linkClass}>Integrations</Link>
          <Link href="/blog" className={linkClass}>Blog</Link>
        </Column>
        <Column title="Contact">
          <Link href="/request-demo" className={linkClass}>Request a demo</Link>
          <a href={whatsappUrl(settings.whatsapp, WHATSAPP_HELLO)} target="_blank" rel="noopener noreferrer" className={linkClass}>
            WhatsApp{settings.whatsapp && `: +${settings.whatsapp}`}
          </a>
          <Link href="/contact" className={linkClass}>Send an inquiry</Link>
          {settings.phone && <a href={phoneUrl(settings.phone)} className={linkClass}>{settings.phone}</a>}
          {settings.email && <a href={`mailto:${settings.email}`} className={`${linkClass} [overflow-wrap:anywhere]`}>{settings.email}</a>}
          {settings.address && <p className="whitespace-pre-line text-[15px] text-on-navy">{settings.address}</p>}
          {settings.social.map((item) => (
            <a key={item.name} href={item.url} target="_blank" rel="noopener noreferrer" className={linkClass}>
              {item.name}
            </a>
          ))}
          {missing.length > 0 && <p className="text-[15px] text-on-navy">{missing.join(" and ").replace(/^s/, "S")} to be added</p>}
        </Column>
        <p className="col-span-full text-[15px] text-on-navy">© {new Date().getFullYear()} {settings.companyName}</p>
      </div>
    </footer>
  );
}
