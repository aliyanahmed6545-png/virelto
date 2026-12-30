import { Mail, MessageCircle } from "lucide-react";
import { buttonClass, ButtonLink } from "@/components/ui/Button";
import { internationalNumber, whatsappUrl } from "@/lib/whatsapp";
import type { AdminRequest } from "@/types/admin";

/** Opens the email program or WhatsApp with a ready greeting. The website itself sends nothing. */
export function RequestReply({ request }: { request: AdminRequest }) {
  const { name, email, phone, topic } = request;
  const hello = `Hello ${name},\n\nThank you for your message to VIRELTO${topic ? ` about "${topic}"` : ""}.\n\n`;
  const number = internationalNumber(phone);
  const address = encodeURIComponent(email).replace("%40", "@");
  const mail = `mailto:${address}?subject=${encodeURIComponent(topic ? `VIRELTO: ${topic}` : "Your message to VIRELTO")}&body=${encodeURIComponent(hello)}`;

  return (
    <div>
      <div className="flex flex-wrap gap-3">
        {email && <a href={mail} className={buttonClass("blue")}><Mail aria-hidden="true" /> Reply by email</a>}
        {number && (
          <ButtonLink href={whatsappUrl(number, hello.trim())} variant="outline" className="text-deep">
            <MessageCircle aria-hidden="true" /> Reply on WhatsApp
          </ButtonLink>
        )}
      </div>
      {phone && !number && (
        <p className="mt-2 text-sm text-muted">The phone number has no country code, so WhatsApp cannot open it.</p>
      )}
    </div>
  );
}
