/**
 * A link that opens WhatsApp with a ready message.
 * While the company number is empty, WhatsApp asks the visitor to choose a contact.
 */
export function whatsappUrl(number: string, text: string): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

export const WHATSAPP_HELLO =
  "Hello VIRELTO, I'd like to know more about your call center solutions.";
