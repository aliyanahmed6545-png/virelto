/**
 * A link that opens WhatsApp with a ready message.
 * While the company number is empty, WhatsApp asks the visitor to choose a contact.
 */
export function whatsappUrl(number: string, text: string): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

export const WHATSAPP_HELLO =
  "Hello VIRELTO, I'd like to know more about your call center solutions.";

/** Digits with the country code, or an empty text when the number does not have one, such as 0300 1234567. */
export function internationalNumber(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (phone.trim().startsWith("+")) return digits;
  if (digits.startsWith("00")) return digits.slice(2);
  return digits.startsWith("0") || digits.length < 11 ? "" : digits;
}

/** A link that calls the number. Spaces and brackets are left out. */
export const phoneUrl = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;
